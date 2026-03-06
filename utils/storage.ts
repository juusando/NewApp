import { Preferences } from '@capacitor/preferences';

export interface TimerHistory {
    id: string;
    taskName: string;
    durationMinutes: number;
    completedAt: string;
    completionPercentage?: number;
    status?: 'completed' | 'interrupted';
}

const HISTORY_KEY = 'focus_timer_history';

export const getHistory = async (): Promise<TimerHistory[]> => {
    try {
        const { value } = await Preferences.get({ key: HISTORY_KEY });
        
        if (value) {
            return JSON.parse(value);
        }

        // Migration fallback: check localStorage if Preferences is empty
        const localData = localStorage.getItem(HISTORY_KEY);
        if (localData) {
            console.log('Migrating history from localStorage to Capacitor Preferences');
            const parsed = JSON.parse(localData);
            await Preferences.set({ key: HISTORY_KEY, value: localData });
            // Optional: clear localStorage after successful migration
            // localStorage.removeItem(HISTORY_KEY); 
            return parsed;
        }

        return [];
    } catch (e) {
        console.error('Failed to load history', e);
        return [];
    }
};

export const saveHistoryItem = async (item: TimerHistory) => {
    try {
        console.log('Saving history item:', item);
        const history = await getHistory();
        const newHistory = [item, ...history];
        await Preferences.set({
            key: HISTORY_KEY,
            value: JSON.stringify(newHistory)
        });
        console.log('History saved. Total items:', newHistory.length);
    } catch (e) {
        console.error('Failed to save history', e);
    }
};

export const deleteHistoryItem = async (id: string) => {
    try {
        const history = await getHistory();
        const newHistory = history.filter(item => item.id !== id);
        await Preferences.set({
            key: HISTORY_KEY,
            value: JSON.stringify(newHistory)
        });
        return newHistory;
    } catch (e) {
        console.error('Failed to delete history item', e);
        return [];
    }
};

export const clearHistory = async () => {
    await Preferences.remove({ key: HISTORY_KEY });
    localStorage.removeItem(HISTORY_KEY);
};
