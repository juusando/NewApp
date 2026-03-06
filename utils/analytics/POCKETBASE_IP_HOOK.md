# Set IP from request in PocketBase (fixes “no IP” on iOS)

On native apps (iOS/Android), the device cannot reliably call external IP APIs. **IP is set on the server** when the app creates or updates an `app_usage` record.

If you see `ReferenceError: onRecordBeforeCreateRequest is not defined`, use **onRecordCreateRequest** / **onRecordUpdateRequest** instead (no "Before" in the name).

## Steps

1. Open **PocketBase Admin** → **Settings** → **Hooks** (or your collection’s API Hooks).
2. Add two hooks for the **app_usage** collection.

### Option A: JavaScript hooks (PocketBase JSVM)

In your `pb_hooks` file (e.g. `app_usage.pb.js`), use the hooks below. They read the client IP from `realIP()` / `remoteIP()` first, then **from `requestInfo().headers["x_forwarded_for"]`** when behind Traefik or a reverse proxy (where `realIP` can be undefined but the proxy sends the real IP in that header).

**Helper + both hooks** (paste this entire block into `app_usage.pb.js`):

```javascript
function getClientIP(e) {
  if (typeof e.realIP === "function") {
    const v = e.realIP();
    if (v) return v;
  }
  if (typeof e.remoteIP === "function") {
    const v = e.remoteIP();
    if (v) return v;
  }
  const info = e.requestInfo && e.requestInfo();
  if (info && info.headers) {
    const raw = info.headers["x_forwarded_for"] || info.headers["X-Forwarded-For"];
    if (raw && typeof raw === "string") {
      const first = raw.split(",")[0].trim();
      if (first) return first;
    }
  }
  return "";
}

onRecordCreateRequest((e) => {
  if (e.collection?.name === "app_usage" && e.record) {
    const ip = getClientIP(e);
    if (ip) e.record.set("ip", ip);
  }
  e.next();
}, "app_usage");

onRecordUpdateRequest((e) => {
  if (e.collection?.name === "app_usage" && e.record) {
    const ip = getClientIP(e);
    if (ip) e.record.set("ip", ip);
  }
  e.next();
}, "app_usage");
```

- **Traefik:** If you have a middleware that sets `X-Real-IP=` to empty, `realIP()` will be undefined. The hook above uses `X-Forwarded-For` from `requestInfo().headers`, so IP will still be set. To make `realIP()` work as well, see **Traefik fix** below.
- If your PocketBase does not accept the second argument `"app_usage"`, remove it from both `onRecordCreateRequest` and `onRecordUpdateRequest`.

---

### Traefik: stop clearing X-Real-IP (optional)

Your middleware currently sets `X-Real-IP` to **empty**, so PocketBase’s `realIP()` is undefined. You can fix that in either of these ways.

**Option 1 – Remove the middleware from the router (simplest)**  
If `pb06-headers` only existed to set that header, stop using it:

- In your Docker Compose / Traefik labels, **remove** the line that applies the middleware:
  - Delete: `traefik.http.routers.pb06.middlewares=pb06-headers`
- Keep the rest of the router and service labels. Traefik will still send `X-Forwarded-For` with the client IP; the PocketBase hook will keep using it.

**Option 2 – Keep the middleware but stop setting X-Real-IP**  
If you use `pb06-headers` for other headers, only remove the empty `X-Real-IP`:

- Delete this label from the `pocketbase` service:
  ```yaml
  traefik.http.middlewares.pb06-headers.headers.customrequestheaders.X-Real-IP=
  ```
- Keep the other `pb06-headers` labels and `traefik.http.routers.pb06.middlewares=pb06-headers`. Traefik may then set `X-Real-IP` itself from the client, and PocketBase’s `realIP()` can work.

**Option 3 – Set X-Real-IP from the client (plugin)**  
If you want Traefik to explicitly set `X-Real-IP` from the first `X-Forwarded-For` entry, use a Traefik plugin (e.g. “X-Real-IP from X-Forwarded-For”) and point the router’s middleware to it. Your current hook already works without this by reading `x_forwarded_for` in the hook.

After any change, recreate/restart the Traefik container so the new labels apply.

### Option B: Go hooks (if you run PocketBase from source)

Register hooks that set the record’s `ip` from the request’s client IP (e.g. from the request context / `realIP()`). The exact code depends on your PocketBase version.

## Result

- The app sends create/update requests **without** filling `ip` when it doesn’t have it.
- The hook runs on the server and sets `record.ip` from the request.
- The stored record then has the client IP. No client-side IP fetch needed on native.
