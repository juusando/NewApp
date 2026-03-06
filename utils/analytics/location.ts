import { Preferences } from '@capacitor/preferences';
import { Capacitor } from '@capacitor/core';
import { ANALYTICS_CONFIG } from './config';

const LOCATION_CACHE_KEY = 'analytics_location';
const IP_CACHE_KEY = 'analytics_ip';
const CITY_COUNTRY_CACHE_KEY = 'analytics_city_country';

const GEO_REQUEST_TIMEOUT_MS = 15000;
const DEBUG = true;
function log(msg: string, data?: unknown): void {
  if (DEBUG) console.log(`[Analytics Geo] ${msg}`, data !== undefined ? data : '');
}

/**
 * Get timezone fallback string, e.g. "Unknown-America/New_York".
 */
function getTimezoneFallback(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? 'unknown';
    return `Unknown-${tz}`;
  } catch {
    return 'Unknown-unknown';
  }
}

/**
 * Build "City, Country" string.
 */
function buildCityCountry(city: string | null | undefined, country: string): string {
  const c = country || 'Unknown';
  if (city && city.trim()) return `${city.trim()}, ${c}`;
  return c;
}

/** Response from GET /analytics/geo (your server) or client geo APIs (web only). */
interface GeoResponse {
  country?: string;
  city?: string;
  timezone?: string;
  ip?: string;
}

const IPAPI_URL = 'https://ipapi.co/json';
const IPINFO_URL = 'https://ipinfo.io/json';
const CLIENT_GEO_TIMEOUT_MS = 8000;

function parseIp(s: unknown): string | undefined {
  if (typeof s !== 'string' || s.length < 7 || s.length > 45) return undefined;
  if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(s)) return s;
  if (s.includes(':') && !s.includes(' ')) return s;
  return undefined;
}

/**
 * Server geo: GET your server's /analytics/geo. Only this works reliably on native (iOS/Android).
 * Implement that route to return { ip, country?, city?, timezone? } from the request's client IP.
 */
async function fetchGeoFromServer(): Promise<GeoResponse | null> {
  const url = ANALYTICS_CONFIG.geoEndpoint;
  log('Fetching geo from server:', url);
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), GEO_REQUEST_TIMEOUT_MS);
    const res = await fetch(url, { method: 'GET', signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) {
      log('Geo endpoint non-OK:', res.status);
      return null;
    }
    const data = (await res.json()) as GeoResponse;
    log('Geo response:', data);
    return data;
  } catch (err: unknown) {
    const e = err as { message?: string; name?: string };
    log('Geo request failed:', { message: e?.message, name: e?.name });
    return null;
  }
}

/**
 * Client geo (web only). On native we never call external APIs — IP is set by PocketBase hooks when the app creates/updates records.
 */
async function fetchGeoFromClient(): Promise<GeoResponse | null> {
  if (Capacitor.isNativePlatform()) return null;

  const tryUrl = async (url: string): Promise<GeoResponse | null> => {
    try {
      const controller = new AbortController();
      const t = setTimeout(() => controller.abort(), CLIENT_GEO_TIMEOUT_MS);
      const res = await fetch(url, { method: 'GET', signal: controller.signal });
      clearTimeout(t);
      if (!res.ok) return null;
      const data = (await res.json()) as Record<string, unknown>;
      const country = (data.country_name as string) || (data.country_code as string) || (data.country as string) || 'Unknown';
      const ip = parseIp(data.ip);
      return {
        ip: ip ?? undefined,
        city: (data.city as string) || undefined,
        country,
        timezone: (data.timezone as string) || undefined,
      };
    } catch {
      return null;
    }
  };

  const fromIpApi = await tryUrl(IPAPI_URL);
  if (fromIpApi?.ip) return fromIpApi;
  const fromIpInfo = await tryUrl(IPINFO_URL);
  if (fromIpInfo?.ip) return fromIpInfo;
  return null;
}

/**
 * Get and cache location. On native: only server geo is used; if 404, timezone fallback. IP on native comes from PocketBase hooks (set record.ip from request on create/update).
 */
export async function getAndCacheLocation(): Promise<string> {
  const { value: cachedLocation } = await Preferences.get({ key: LOCATION_CACHE_KEY });
  const { value: cachedCityCountry } = await Preferences.get({ key: CITY_COUNTRY_CACHE_KEY });
  const { value: cachedIp } = await Preferences.get({ key: IP_CACHE_KEY });

  if (cachedLocation && cachedCityCountry) {
    if (!cachedIp && !Capacitor.isNativePlatform()) {
      const clientGeo = await fetchGeoFromClient();
      if (clientGeo?.ip) await Preferences.set({ key: IP_CACHE_KEY, value: clientGeo.ip });
    }
    return cachedLocation;
  }

  const geo = await fetchGeoFromServer();
  if (geo) {
    const country = geo.country ?? 'Unknown';
    const city = geo.city ?? '';
    const timezone = geo.timezone ?? '';
    const location = timezone ? `${country}-${timezone}` : country;
    const city_country = buildCityCountry(city || null, country);
    await Preferences.set({ key: LOCATION_CACHE_KEY, value: location });
    await Preferences.set({ key: CITY_COUNTRY_CACHE_KEY, value: city_country });
    if (geo.ip && typeof geo.ip === 'string') {
      await Preferences.set({ key: IP_CACHE_KEY, value: geo.ip });
    } else if (!Capacitor.isNativePlatform()) {
      const clientGeo = await fetchGeoFromClient();
      if (clientGeo?.ip) await Preferences.set({ key: IP_CACHE_KEY, value: clientGeo.ip });
    }
    return location;
  }

  if (!Capacitor.isNativePlatform()) {
    const clientGeo = await fetchGeoFromClient();
    if (clientGeo) {
      const country = clientGeo.country ?? 'Unknown';
      const city = clientGeo.city ?? '';
      const timezone = clientGeo.timezone ?? '';
      const location = timezone ? `${country}-${timezone}` : country;
      const city_country = buildCityCountry(city || null, country);
      await Preferences.set({ key: LOCATION_CACHE_KEY, value: location });
      await Preferences.set({ key: CITY_COUNTRY_CACHE_KEY, value: city_country });
      if (clientGeo.ip) await Preferences.set({ key: IP_CACHE_KEY, value: clientGeo.ip });
      return location;
    }
  }

  const fallback = getTimezoneFallback();
  await Preferences.set({ key: LOCATION_CACHE_KEY, value: fallback });
  return fallback;
}

export async function getCachedIp(): Promise<string | null> {
  const { value } = await Preferences.get({ key: IP_CACHE_KEY });
  return value ?? null;
}

export async function getCachedCityCountry(): Promise<string | null> {
  const { value } = await Preferences.get({ key: CITY_COUNTRY_CACHE_KEY });
  return value ?? null;
}
