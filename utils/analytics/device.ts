import { Device } from '@capacitor/device';
import { App } from '@capacitor/app';
import { Preferences } from '@capacitor/preferences';
import { ANALYTICS_CONFIG } from './config';

const USER_ID_KEY = 'analytics_user_id';

function generateFallbackId(): string {
  const hex = () => Math.floor(Math.random() * 16).toString(16);
  return Array.from({ length: 32 }, hex).join('');
}

/**
 * Returns a stable device UUID (persists across restarts/updates).
 * Uses Capacitor Device.getId() on native; generates and stores one on web.
 */
export async function getStableUserId(): Promise<string> {
  try {
    const { value } = await Preferences.get({ key: USER_ID_KEY });
    if (value) return value;

    const { identifier } = await Device.getId();
    const id = identifier && identifier.length >= 8 ? identifier : generateFallbackId();
    await Preferences.set({ key: USER_ID_KEY, value: id });
    return id;
  } catch {
    const id = generateFallbackId();
    try {
      await Preferences.set({ key: USER_ID_KEY, value: id });
    } catch {
      // ignore
    }
    return id;
  }
}

/**
 * Human-readable user: "User_" + first 8 chars of user_id.
 */
export function getReadableUser(userId: string): string {
  const prefix = userId.slice(0, 8);
  return `User_${prefix}`;
}

/**
 * Device model + OS version string for analytics.
 */
export async function getDeviceString(): Promise<string> {
  try {
    const info = await Device.getInfo();
    const model = info.model ?? 'unknown';
    const os = info.osVersion ?? 'unknown';
    return `${model} ${os}`.trim();
  } catch {
    return 'unknown';
  }
}

/**
 * App version from Capacitor App plugin.
 */
export async function getAppVersion(): Promise<string> {
  try {
    const info = await App.getInfo();
    return info.version ?? '0.0.0';
  } catch {
    return '0.0.0';
  }
}

export { ANALYTICS_CONFIG };
