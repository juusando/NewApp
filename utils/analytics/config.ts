/**
 * Analytics config — change appName per app when copying this folder to another project.
 *
 * PocketBase API Rules (app_usage): List, Create, Update = allow. View/Delete can stay Superusers only.
 *
 * IP on native (iOS/Android): The app does not call external IP APIs on device (they fail).
 * IP is set by PocketBase when the app creates/updates records. Add beforeCreate + beforeUpdate hooks
 * on app_usage that set record.ip from the request (e.realIP() or e.remoteIP()). See POCKETBASE_IP_HOOK.md.
 */
export const ANALYTICS_CONFIG = {
  appName: 'Zilapp',
  pocketbaseUrl: 'https://pb06.uud.io',
  /** Leave "" if API is at pocketbaseUrl/api/...; set e.g. "/pb" if at pocketbaseUrl/pb/api/... */
  apiBasePath: '',
  /** Collection name or id. Use the id from Pocketbase Admin if "app_usage" returns 404. */
  collectionIdOrName: 'app_usage',
  /** Server-side geo endpoint: GET returns { country, city, timezone?, ip? }. Optional; app falls back to ipapi.co for IP. */
  get geoEndpoint(): string {
    return `${this.pocketbaseUrl}${this.apiBasePath}/analytics/geo`;
  },
} as const;
