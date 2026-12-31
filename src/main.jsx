import './globals.js';
import '@fontsource/cinzel/400.css';
import '@fontsource/cinzel/500.css';
import '@fontsource/cinzel/600.css';
import '@fontsource/cinzel/700.css';
import '@fontsource/eb-garamond/400.css';
import '@fontsource/eb-garamond/500.css';
import '@fontsource/eb-garamond/600.css';
import '@fontsource/eb-garamond/400-italic.css';
import '@fontsource/eb-garamond/500-italic.css';
import { loadSettings, saveSettings } from './storage.js';
import '../prayer-data.js';
import '../prayer-app-core.js';

const DEFAULTS = {
  theme: 'sepia',
  fontSize: 17,
  leftLang: 'en',
  rightLang: 'la',
  showVerseNumbers: false,
  highlightActive: true,
};

function initialTweaks() {
  const saved = loadSettings();
  const out = { ...DEFAULTS };
  for (const k of Object.keys(DEFAULTS)) {
    if (typeof saved[k] === typeof DEFAULTS[k]) out[k] = saved[k];
  }
  if (!window.THEMES[out.theme]) out.theme = DEFAULTS.theme;
  if (!window.LANG_NAMES[out.leftLang]) out.leftLang = DEFAULTS.leftLang;
  if (!window.LANG_NAMES[out.rightLang]) out.rightLang = DEFAULTS.rightLang;
  return out;
}

const isLandscapeNow = () => window.matchMedia('(orientation: landscape)').matches;

function Root() {
  const [isLandscape, setIsLandscape] = React.useState(isLandscapeNow);
  const [tweakState, setTweakState] = React.useState(initialTweaks);
  const tweaks = {
    ...tweakState,
    _set: (u) => setTweakState((p) => {
      const next = { ...p, ...u };
      saveSettings(next);
      return next;
    }),
  };

  React.useEffect(() => {
    const mq = window.matchMedia('(orientation: landscape)');
    const handler = () => setIsLandscape(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const PrayerApp = window.PrayerApp;
  return (
    <PrayerApp
      isLandscape={isLandscape}
      width="100%"
      height="100%"
      onToggleOrientation={() => setIsLandscape((l) => !l)}
      tweaks={tweaks}
    />
  );
}

window.ReactDOM.createRoot(document.getElementById('root')).render(<Root />);

// Offline cache for the web version only; the Android app ships its files inside the APK.
if ('serviceWorker' in navigator && !window.Capacitor?.isNativePlatform?.()) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
