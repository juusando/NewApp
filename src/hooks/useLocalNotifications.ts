import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { useCallback, useRef } from 'react';

type NotificationBaseOptions = {
  title: string;
  body?: string;
  id?: number;
  channelId?: string;
};

type NotificationAtOptions = NotificationBaseOptions & {
  extra?: Record<string, unknown>;
};

export function useLocalNotifications() {
  const ensuredRef = useRef(false);

  const ensurePermissionsAndChannel = useCallback(async () => {
    if (!Capacitor.isNativePlatform()) return;
    if (!ensuredRef.current) {
      const perm = await LocalNotifications.checkPermissions();
      if (perm.display !== 'granted') {
        await LocalNotifications.requestPermissions();
      }
      if (Capacitor.getPlatform() === 'android') {
        try {
          await LocalNotifications.createChannel({
            id: 'default',
            name: 'General',
            importance: 5,
            vibration: true,
            visibility: 1,
            lights: true,
            sound: 'sound01',
          });
        } catch {
          // ignore
        }
      }
      ensuredRef.current = true;
    }
  }, []);

  const scheduleIn = useCallback(
    async (seconds: number, opts: NotificationBaseOptions) => {
      if (!Capacitor.isNativePlatform()) return;
      await ensurePermissionsAndChannel();
      const id = opts.id ?? Date.now() % 2147483647;
      await LocalNotifications.schedule({
        notifications: [
          {
            id,
            title: opts.title,
            body: opts.body ?? '',
            schedule: { at: new Date(Date.now() + seconds * 1000) },
            channelId: opts.channelId ?? 'default',
          },
        ],
      });
      return id;
    },
    [ensurePermissionsAndChannel]
  );

  const scheduleAt = useCallback(
    async (at: Date, opts: NotificationAtOptions) => {
      if (!Capacitor.isNativePlatform()) return;
      await ensurePermissionsAndChannel();
      const id = opts.id ?? Date.now() % 2147483647;

       const extra = opts.extra ?? {};
       const useSound =
        typeof (extra as any).sound === 'boolean' ? (extra as any).sound : true;

      await LocalNotifications.schedule({
        notifications: [
          {
            id,
            title: opts.title,
            body: opts.body ?? '',
            schedule: { at, allowWhileIdle: true },
            channelId: opts.channelId ?? 'default',
            sound: useSound ? 'sound01.wav' : undefined,
            extra: opts.extra,
          },
        ],
      });
      return id;
    },
    [ensurePermissionsAndChannel]
  );

  const cancelNotification = useCallback(async (id: number) => {
    if (!Capacitor.isNativePlatform()) return;
    try {
      await LocalNotifications.cancel({
        notifications: [{ id }],
      });
    } catch {
      // ignore
    }
  }, []);

  return { ensurePermissionsAndChannel, scheduleIn, scheduleAt, cancelNotification };
}
