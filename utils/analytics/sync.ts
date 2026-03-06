import { Network } from '@capacitor/network';
import {
  getStableUserId,
  getReadableUser,
  getDeviceString,
  getAppVersion,
} from './device';
import { getAndCacheLocation, getCachedIp, getCachedCityCountry } from './location';
import { getPendingSync, setPendingSync, getCachedRecordId, setCachedRecordId, todayString } from './storage';
import { findRecordByUserId, createRecord, updateRecord } from './pocketbase';
import { ANALYTICS_CONFIG } from './config';
import type { AppUsageRecord } from './types';

const BACKOFF_MS = [1000, 2000, 4000, 8000];
const MAX_ATTEMPTS = 5;

export async function isOnline(): Promise<boolean> {
  const status = await Network.getStatus();
  return status.connected;
}

async function withBackoff<T>(fn: () => Promise<T>): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i < MAX_ATTEMPTS; i++) {
    try {
      return await fn();
    } catch (e) {
      lastErr = e;
      if (i < BACKOFF_MS.length) {
        await new Promise((r) => setTimeout(r, BACKOFF_MS[i]));
      }
    }
  }
  throw lastErr;
}

export async function ensureLocation(): Promise<string> {
  return getAndCacheLocation();
}

/** Only one sync (syncAppOpen or flushSync) runs at a time to avoid duplicate creates. */
let syncLock: Promise<void> = Promise.resolve();

/** Get existing record by user_id. Uses List only (no View) so PocketBase View rule can stay Superusers only. */
async function getExistingRecord(userId: string): Promise<AppUsageRecord | null> {
  return findRecordByUserId(userId);
}

/**
 * Record an app open: increment uses, update last_use, maybe days_use.
 * If offline, updates pending state and returns without throwing.
 */
export async function syncAppOpen(): Promise<void> {
  const userId = await getStableUserId();
  const user = getReadableUser(userId);
  const today = todayString();
  const pending = await getPendingSync();

  let newPendingUses = pending.pending_uses + 1;
  let newPendingDays = pending.pending_days_increment;
  if (today !== pending.last_day_use) {
    newPendingDays = 1;
  }
  const newLastDayUse = today;
  await setPendingSync({
    pending_uses: newPendingUses,
    pending_days_increment: newPendingDays,
    last_day_use: newLastDayUse,
  });

  const online = await isOnline();
  if (!online) return;

  syncLock = syncLock.then(() =>
    withBackoff(async () => {
      const location = await ensureLocation();
      const ip = await getCachedIp();
      const city_country = await getCachedCityCountry();
      const device = await getDeviceString();
      const appVersion = await getAppVersion();
      const appName = ANALYTICS_CONFIG.appName;

      const existing = await getExistingRecord(userId);
      const usesToAdd = newPendingUses;
      const daysToAdd = newPendingDays;
      const prevUses = Number(existing?.uses ?? 0);
      const prevDays = Number(existing?.days_use ?? 0);

      if (existing && existing.id) {
        const patch: Parameters<typeof updateRecord>[1] = {
          uses: prevUses + usesToAdd,
          days_use: prevDays + daysToAdd,
          last_use: new Date().toISOString(),
          app_version: appVersion,
        };
        if (ip) patch.ip = ip;
        if (city_country) patch.city_country = city_country;
        await updateRecord(existing.id, patch);
        await setCachedRecordId(existing.id);
      } else {
      const now = new Date().toISOString();
      const record: AppUsageRecord = {
        app: appName,
        user,
        user_id: userId,
        location,
        uses: usesToAdd,
        days_use: daysToAdd,
        first_use: now,
        last_use: now,
        device,
        app_version: appVersion,
        crashed: 0,
      };
      if (ip) record.ip = ip;
      if (city_country) record.city_country = city_country;
      const created = await createRecord(record);
      if (created.id) await setCachedRecordId(created.id);
    }

    await setPendingSync({
      pending_uses: 0,
      pending_days_increment: 0,
      last_day_use: newLastDayUse,
    });
    })
  ).catch((e) => {
    console.warn('[Analytics] syncAppOpen failed', e);
  });
}

/**
 * Flush pending state to server (e.g. on app background).
 */
export async function flushSync(): Promise<void> {
  const online = await isOnline();
  if (!online) return;

  const pending = await getPendingSync();
  if (pending.pending_uses === 0 && pending.pending_days_increment === 0) return;

  try {
    syncLock = syncLock.then(async () => {
      await withBackoff(async () => {
        const userId = await getStableUserId();
        const user = getReadableUser(userId);
        const location = await ensureLocation();
        const ip = await getCachedIp();
        const city_country = await getCachedCityCountry();
        const device = await getDeviceString();
        const appVersion = await getAppVersion();
        const appName = ANALYTICS_CONFIG.appName;

        const existing = await getExistingRecord(userId);
        const prevUses = Number(existing?.uses ?? 0);
        const prevDays = Number(existing?.days_use ?? 0);
        if (existing && existing.id) {
          const patch: Parameters<typeof updateRecord>[1] = {
            uses: prevUses + pending.pending_uses,
            days_use: prevDays + pending.pending_days_increment,
            last_use: new Date().toISOString(),
            app_version: appVersion,
          };
          if (ip) patch.ip = ip;
          if (city_country) patch.city_country = city_country;
          await updateRecord(existing.id, patch);
        } else {
          const now = new Date().toISOString();
          const record: AppUsageRecord = {
            app: appName,
            user,
            user_id: userId,
            location,
            uses: pending.pending_uses,
            days_use: pending.pending_days_increment,
            first_use: now,
            last_use: now,
            device,
            app_version: appVersion,
            crashed: 0,
          };
          if (ip) record.ip = ip;
          if (city_country) record.city_country = city_country;
          const created = await createRecord(record);
          if (created.id) await setCachedRecordId(created.id);
        }
        await setPendingSync({
          pending_uses: 0,
          pending_days_increment: 0,
          last_day_use: pending.last_day_use,
        });
      });
    }).catch((e) => {
      console.warn('[Analytics] flushSync failed', e);
    });
  } catch {
    // ignore
  }
}

/**
 * Report a crash (increment crashed on server). Best-effort.
 */
export async function reportCrash(): Promise<void> {
  const online = await isOnline();
  if (!online) return;

  const userId = await getStableUserId();
  const recordId = await getCachedRecordId();
  if (!recordId) return;

  try {
    await withBackoff(async () => {
      const existing = await findRecordByUserId(userId);
      if (existing?.id) {
        await updateRecord(existing.id, { crashed: (existing.crashed ?? 0) + 1 });
      }
    });
  } catch (e) {
    console.warn('[Analytics] reportCrash failed', e);
  }
}
