# Reuse this analytics in another app

Quick steps to use the same analytics (PocketBase app_usage + IP from server) in a different Capacitor app.

---

## 1. Copy the analytics folder

Copy the entire **`utils/analytics`** folder into the other app (e.g. under `utils/analytics` again).

All of these files go with it:
- `config.ts`, `device.ts`, `index.ts`, `location.ts`, `pocketbase.ts`, `storage.ts`, `sync.ts`, `types.ts`, `useAnalytics.ts`
- `POCKETBASE_IP_HOOK.md` (for PocketBase hook setup)
- (Optional) `REUSE_IN_OTHER_APPS.md` (this file)

---

## 2. Change config per app

In the **other app**, open **`utils/analytics/config.ts`** and set:

| Setting | What to do |
|--------|------------|
| **appName** | Set to the **new app’s name** (e.g. `'MyOtherApp'`). This is stored in the `app` field in PocketBase. |
| **pocketbaseUrl** | Same as here (`https://pb06.uud.io`) if you use the same PocketBase server; otherwise your server URL. |
| **apiBasePath** | Usually leave `''`. Set only if your API is under a path (e.g. `'/pb'`). |
| **collectionIdOrName** | Usually leave `'app_usage'` if all apps write to the same collection. To separate by app, create a new collection in PocketBase and put its name or id here. |

That’s the only code you must change in the new app.

---

## 3. Call the hook in the new app

In the **other app’s** root component (e.g. `App.tsx`):

1. Import:
   ```ts
   import { useAnalytics } from '../utils/analytics';   // adjust path if your app structure differs
   ```
2. Call the hook once at the top of the component:
   ```ts
   useAnalytics();
   ```

No other wiring is needed.

---

## 4. Dependencies

The other app must be a **Capacitor** app and have these (they usually already do):

- `@capacitor/core`
- `@capacitor/preferences`
- `@capacitor/network`
- `@capacitor/device`
- `@capacitor/app`

If something is missing, install it, e.g.:
`npm install @capacitor/preferences @capacitor/network @capacitor/device @capacitor/app`

---

## 5. PocketBase

- **Same server and same collection (`app_usage`)**  
  - API Rules: List, Create, Update = allow (as now).  
  - Hooks: You already have the IP hooks on `app_usage`; they apply to all apps writing to that collection. No change.

- **Same server, new collection per app**  
  - Create the new collection (e.g. `app_usage_otherapp`) with the same fields as `app_usage`.  
  - Set **collectionIdOrName** in `config.ts` to that collection name/id.  
  - In PocketBase, add the **same IP hooks** (from `POCKETBASE_IP_HOOK.md`) for the new collection name (replace `"app_usage"` with the new collection name in the hook code).

- **Different PocketBase server**  
  - Set **pocketbaseUrl** (and **apiBasePath** if needed) in `config.ts`.  
  - On that server: create `app_usage` (or your chosen collection), set API Rules, and add the IP hooks as in `POCKETBASE_IP_HOOK.md`.

---

## Checklist

- [ ] Copied `utils/analytics` into the other app.
- [ ] Set **appName** (and optionally URL/collection) in `utils/analytics/config.ts`.
- [ ] Import and call **useAnalytics()** in the root component.
- [ ] Dependencies installed (Capacitor packages).
- [ ] PocketBase: same collection + existing hooks, or new collection + hooks for that collection.

After that, the other app will report usage to the same (or chosen) PocketBase and IP will be set by the server as in this app.
