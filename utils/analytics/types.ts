/** Pocketbase app_usage record (API shape). */
export interface AppUsageRecord {
  id?: string;
  app: string;
  user: string;
  user_id: string;
  location: string;
  uses: number;
  days_use: number;
  first_use: string;
  last_use: string;
  device: string;
  app_version: string;
  crashed: number;
  /** User IP (add an "ip" text field in Pocketbase if you want to store it). */
  ip?: string;
  /** City and country from IP (e.g. "Shiki, Japan"). Filled via IPregistry/ipapi.co. */
  city_country?: string;
  created?: string;
  updated?: string;
}

/** Pending updates to sync when back online. */
export interface PendingSync {
  pending_uses: number;
  pending_days_increment: number;
  last_day_use: string;
}
