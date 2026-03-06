import type { AppUsageRecord } from './types';
import { ANALYTICS_CONFIG } from './config';

const { pocketbaseUrl, apiBasePath, collectionIdOrName } = ANALYTICS_CONFIG;

function baseUrl(): string {
  return `${pocketbaseUrl}${apiBasePath}/api/collections/${collectionIdOrName}/records`;
}

/**
 * Get a single record by id (for cached-id path). Returns null on 404.
 */
export async function getRecordById(id: string): Promise<AppUsageRecord | null> {
  const url = `${baseUrl()}/${encodeURIComponent(id)}`;
  const res = await fetch(url);
  if (res.status === 404) return null;
  if (!res.ok) {
    const text = await res.text();
    console.warn('[Analytics] getRecordById failed', res.status, text);
    throw new Error(`getRecordById ${res.status}`);
  }
  return (await res.json()) as AppUsageRecord;
}

/**
 * Find existing record by user_id (one row per user per app).
 * PocketBase: ensure API Rules allow List (read) for unauthenticated (or your auth).
 */
export async function findRecordByUserId(userId: string): Promise<AppUsageRecord | null> {
  const url = `${baseUrl()}?filter=(user_id='${encodeURIComponent(userId)}')&perPage=1`;
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text();
    console.warn('[Analytics] findRecordByUserId failed', res.status, text);
    throw new Error(`findRecord ${res.status}`);
  }
  const data = (await res.json()) as { items?: AppUsageRecord[] };
  const items = data.items;
  if (!items || items.length === 0) return null;
  return items[0] ?? null;
}

/**
 * Create new app_usage record.
 * PocketBase: ensure API Rules allow Create for unauthenticated (or your auth).
 */
export async function createRecord(record: AppUsageRecord): Promise<AppUsageRecord> {
  const url = baseUrl();
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record),
  });
  if (!res.ok) {
    const text = await res.text();
    console.warn('[Analytics] createRecord failed', res.status, text);
    throw new Error(`createRecord ${res.status} ${text}`);
  }
  return (await res.json()) as AppUsageRecord;
}

/**
 * Update existing record by id.
 * PocketBase: ensure API Rules allow Update for unauthenticated (or your auth).
 */
export async function updateRecord(
  id: string,
  patch: Partial<Pick<AppUsageRecord, 'uses' | 'days_use' | 'last_use' | 'app_version' | 'crashed' | 'ip' | 'city_country'>>
): Promise<void> {
  const url = `${baseUrl()}/${encodeURIComponent(id)}`;
  const res = await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  });
  if (!res.ok) {
    const text = await res.text();
    console.warn('[Analytics] updateRecord failed', res.status, text);
    throw new Error(`updateRecord ${res.status} ${text}`);
  }
}
