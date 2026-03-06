import { useEffect, useRef } from 'react';
import { App } from '@capacitor/app';
import { Network } from '@capacitor/network';
import { syncAppOpen, flushSync, reportCrash, isOnline } from './sync';

let crashHandlerInstalled = false;

function installCrashHandler(): void {
  if (crashHandlerInstalled) return;
  crashHandlerInstalled = true;

  const report = () => {
    reportCrash().catch(() => {});
  };

  window.addEventListener('error', (event) => {
    if (event.error?.stack) report();
  });
  window.addEventListener('unhandledrejection', () => {
    report();
  });
}

const MIN_OPEN_INTERVAL_MS = 2000;

/**
 * One-liner analytics hook. Call once in your root component.
 * - Tracks app open (foreground + cold start)
 * - Syncs on open and on background (with exponential backoff)
 * - Listens to network; flushes when back online
 * - Registers global crash reporting
 */
export function useAnalytics(): void {
  const didInitialSync = useRef(false);
  const lastOpenAt = useRef(0);

  useEffect(() => {
    installCrashHandler();

    const onForeground = () => {
      const now = Date.now();
      if (now - lastOpenAt.current < MIN_OPEN_INTERVAL_MS) return;
      lastOpenAt.current = now;
      syncAppOpen().catch(() => {});
    };

    const onBackground = () => {
      flushSync().catch(() => {});
    };

    const onNetworkChange = async () => {
      if (await isOnline()) {
        flushSync().catch(() => {});
      }
    };

    // Cold start / first open
    if (!didInitialSync.current) {
      didInitialSync.current = true;
      onForeground();
    }

    const listeners: Array<Promise<{ remove: () => Promise<void> }>> = [];

    // Single listener for foreground (avoids duplicate sync when appStateChange + resume both fire)
    App.addListener('appStateChange', (state) => {
      if (state.isActive) onForeground();
    })
      .then((h) => listeners.push(Promise.resolve(h)))
      .catch(() => {});

    App.addListener('pause', onBackground)
      .then((h) => listeners.push(Promise.resolve(h)))
      .catch(() => {});

    Network.addListener('networkStatusChange', onNetworkChange)
      .then((h) => listeners.push(Promise.resolve(h)))
      .catch(() => {});

    return () => {
      listeners.forEach((p) => {
        p.then((h) => h.remove()).catch(() => {});
      });
    };
  }, []);
}
