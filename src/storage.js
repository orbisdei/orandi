// Saved settings: survive app restarts in both the browser and the Android app.
const KEY = 'orandi.settings.v1';

export function loadSettings() {
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (e) {
    return {};
  }
}

export function saveSettings(patch) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ ...loadSettings(), ...patch }));
  } catch (e) { /* storage unavailable: keep working without persistence */ }
}

window.OrandiStorage = { loadSettings, saveSettings };
