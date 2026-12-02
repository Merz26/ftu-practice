export interface AppSettings {
  displayMode: 'single' | 'continuous';
  autoAdvanceOnSubmit: boolean;
  autoAdvanceDelayMs: number;
  showExplanationsImmediately: boolean;
  chunkSize: number;
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  displayMode: 'single',
  autoAdvanceOnSubmit: true,
  autoAdvanceDelayMs: 1500,
  showExplanationsImmediately: false,
  chunkSize: 15,
};

const SETTINGS_STORAGE_KEY = 'shtt_user_settings_v1';

export function getAppSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_APP_SETTINGS,
        ...parsed,
      };
    }
  } catch (e) {
    console.error('Failed to load user settings from localStorage', e);
  }
  return DEFAULT_APP_SETTINGS;
}

export function saveAppSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save user settings to localStorage', e);
  }
}
