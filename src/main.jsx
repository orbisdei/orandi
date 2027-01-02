import React from 'react';
import { createRoot } from 'react-dom/client';
import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';
import { App as NativeApp } from '@capacitor/app';
import { ScreenOrientation } from '@capacitor/screen-orientation';
import '@fontsource/cinzel/400.css';
import '@fontsource/cinzel/600.css';
import '@fontsource/eb-garamond/400.css';
import '@fontsource/eb-garamond/400-italic.css';
import '@fontsource/eb-garamond/600.css';
import { loadSettings, saveSettings } from './storage.js';
import { LANGS, PRAYERS, DEFAULT_FAVORITES } from './languages.js';
import { PrayerApp, THEMES } from './app.jsx';
import { GUIDE_IDS, MYSTERY_SETS, todaysSet } from './guides.js';

const isNative = Capacitor.isNativePlatform();

// Latin above, English below, as the starting point.
const DEFAULTS = {
  theme: 'sepia',
  fontSize: 19,
  topLang: 'la',
  bottomLang: 'en',
  panes: 2,
  showVerseNumbers: false,
  highlightActive: true,
  prayerId: 'ourFather',
  mode: 'all',
  // The Rosary or Chaplet in progress: which one, which mysteries, and the step reached.
  guide: { id: 'rosary', set: todaysSet(), step: 0 },
  rotation: 'auto',
  favorites: DEFAULT_FAVORITES,
};

function initialState() {
  const saved = loadSettings();
  const out = { ...DEFAULTS };
  for (const k of Object.keys(DEFAULTS)) {
    if (k === 'favorites') {
      if (Array.isArray(saved.favorites)) out.favorites = saved.favorites.filter((c) => LANGS[c]);
    } else if (k === 'guide') {
      const g = saved.guide;
      if (g && GUIDE_IDS.includes(g.id) && MYSTERY_SETS.includes(g.set) && Number.isInteger(g.step) && g.step >= 0) {
        out.guide = { id: g.id, set: g.set, step: g.step };
      }
    } else if (typeof saved[k] === typeof DEFAULTS[k]) out[k] = saved[k];
  }
  if (!THEMES[out.theme]) out.theme = DEFAULTS.theme;
  if (!LANGS[out.topLang]) out.topLang = DEFAULTS.topLang;
  if (!LANGS[out.bottomLang]) out.bottomLang = DEFAULTS.bottomLang;
  if (!PRAYERS.some((p) => p.id === out.prayerId)) out.prayerId = DEFAULTS.prayerId;
  if (!['all', 'mass', 'guide'].includes(out.mode)) out.mode = 'all';
  if (!['auto', 'portrait', 'landscape'].includes(out.rotation)) out.rotation = 'auto';
  if (![1, 2].includes(out.panes)) out.panes = 2;
  out.fontSize = Math.min(30, Math.max(13, out.fontSize));
  return out;
}

const landscapeQuery = window.matchMedia('(orientation: landscape)');

function Root() {
  const [state, setState] = React.useState(initialState);
  const [isLandscape, setIsLandscape] = React.useState(landscapeQuery.matches);
  const [overlay, setOverlay] = React.useState(null);
  const overlayRef = React.useRef(overlay);
  overlayRef.current = overlay;

  const set = React.useCallback((patch) => setState((prev) => ({ ...prev, ...patch })), []);

  // Everything the person last chose is kept for the next launch.
  React.useEffect(() => { saveSettings(state); }, [state]);

  React.useEffect(() => {
    const handler = () => setIsLandscape(landscapeQuery.matches);
    landscapeQuery.addEventListener('change', handler);
    return () => landscapeQuery.removeEventListener('change', handler);
  }, []);

  // Rotation lock (Android app only): follow the phone, or hold one layout.
  React.useEffect(() => {
    if (!isNative) return;
    const run = state.rotation === 'auto'
      ? ScreenOrientation.unlock()
      : ScreenOrientation.lock({ orientation: state.rotation });
    run.catch(() => {});
  }, [state.rotation]);

  // Status bar icons must contrast with the header colour.
  React.useEffect(() => {
    const t = THEMES[state.theme];
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.headerBg);
    document.body.style.background = t.headerBg;
    if (!isNative) return;
    SystemBars.setStyle({ style: t.headerDark ? SystemBarsStyle.Dark : SystemBarsStyle.Light }).catch(() => {});
  }, [state.theme]);

  // Android back button: close whatever is open, otherwise leave the app.
  React.useEffect(() => {
    if (!isNative) return undefined;
    const sub = NativeApp.addListener('backButton', () => {
      if (overlayRef.current) setOverlay(null);
      else NativeApp.minimizeApp();
    });
    return () => { sub.then((s) => s.remove()); };
  }, []);

  return (
    <PrayerApp state={state} set={set} isLandscape={isLandscape} canLockRotation={isNative}
      overlay={overlay} setOverlay={setOverlay} />
  );
}

createRoot(document.getElementById('root')).render(<Root />);

// Offline cache for the web version only; the Android app ships its files inside the APK.
if ('serviceWorker' in navigator && !isNative) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
