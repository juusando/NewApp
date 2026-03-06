import { Preferences } from '@capacitor/preferences';

const WALKTHROUGH_SEEN_KEY = 'walkthrough_seen';

export async function hasSeenWalkthrough(): Promise<boolean> {
  try {
    const { value } = await Preferences.get({ key: WALKTHROUGH_SEEN_KEY });
    return value === 'true';
  } catch {
    return localStorage.getItem(WALKTHROUGH_SEEN_KEY) === 'true';
  }
}

export async function setWalkthroughSeen(): Promise<void> {
  try {
    await Preferences.set({ key: WALKTHROUGH_SEEN_KEY, value: 'true' });
  } catch {
    localStorage.setItem(WALKTHROUGH_SEEN_KEY, 'true');
  }
}
