import { Preferences } from '@capacitor/preferences';
import type { PendingSync } from './types';

const PREFIX = 'analytics_';
const PENDING_KEY = `${PREFIX}pending`;
const RECORD_ID_KEY = `${PREFIX}record_id`;

const DEFAULT_PENDING: PendingSync = {
  pending_uses: 0,
  pending_days_increment: 0,
  last_day_use: '',
};

export async function getPendingSync(): Promise<PendingSync> {
  try {
    const { value } = await Preferences.get({ key: PENDING_KEY });
    if (value) return JSON.parse(value) as PendingSync;
  } catch {
    // ignore
  }
  return { ...DEFAULT_PENDING };
}

export async function setPendingSync(data: PendingSync): Promise<void> {
  await Preferences.set({ key: PENDING_KEY, value: JSON.stringify(data) });
}

export async function getCachedRecordId(): Promise<string | null> {
  const { value } = await Preferences.get({ key: RECORD_ID_KEY });
  return value ?? null;
}

export async function setCachedRecordId(id: string): Promise<void> {
  await Preferences.set({ key: RECORD_ID_KEY, value: id });
}

export async function clearCachedRecordId(): Promise<void> {
  await Preferences.remove({ key: RECORD_ID_KEY });
}

export function todayString(): string {
  return new Date().toISOString().slice(0, 10);
}
