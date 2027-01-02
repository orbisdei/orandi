# Orandi

A prayer translation and exploration app. Deployed at https://orandi.netlify.app.

- **Source:** https://github.com/orbisdei/orandi
- **Hosting:** Netlify, auto-deploys on push to `main`

## Project structure

```
orandi/
├── src/
│   ├── index.html        # Page shell (all addresses relative: the site is also served at orbisdei.org/pray)
│   ├── main.jsx          # Entry: saved settings, rotation, status bar, back button
│   ├── app.jsx           # UI: top bar, two synced panes, prayer / language sheets, settings
│   ├── guide.jsx         # Guided Rosary and Divine Mercy Chaplet: bead picture, Continue
│   ├── guides.js         # Their steps and where each bead is drawn (no prayer text)
│   ├── rosary-day.js     # Which mysteries belong to today (Sundays change in Advent and Lent)
│   ├── guided-texts.js   # Their prayer texts and mysteries
│   ├── private-texts.js  # Empty here; see "Texts that may not be published"
│   ├── languages.js      # Merges src/lang/*.js into the prayer data; flag images
│   ├── prayer-data.js    # Base prayers (en la es fr it de pt pl), categories, MASS_ORDER
│   ├── lang/             # One file per added language (id.js, ...)
│   └── storage.js        # localStorage key orandi.settings.v1
├── build.mjs             # esbuild bundle into www/ and generates www/sw.js
├── check-langs.mjs       # Build fails if a language file does not line up with the prayers
├── sw.js                 # Service worker template (asset list filled in by build.mjs)
├── manifest.json         # PWA manifest
├── icons/
├── android/              # Capacitor Android project (appId app.orandi)
├── capacitor.config.json
├── netlify.toml          # Netlify runs `npm run build` and publishes www/
└── .github/workflows/android.yml   # Builds the APK, publishes it to the android-latest release
```

## Building

```bash
npm install
npm run build        # checks language files, then writes www/
```

There is no CDN at runtime: React, fonts and flags are bundled.

## Deploying the web app

Push to `main`. Netlify builds and publishes `www/`. orbisdei.org/pray proxies to the Netlify site, so never use an address that starts with `/`.

## Android app

Every push to `main` (or a `claude/**` branch) builds the APK on GitHub. The Capacitor CLI needs Node 24. The APK is signed when the repository secrets `ORANDI_KEYSTORE_B64` and `ORANDI_KEYSTORE_PASSWORD` exist; otherwise it is published unsigned and must be signed with the same key before installing. Never commit the keystore: the repository is public.

## Adding a language

Copy `src/lang/id.js`, translate every prayer with the same number of lines, then register the file and its flag in `src/languages.js`. Existing languages are favorites by default (`DEFAULT_FAVORITES`).

Take prayer texts from published Catholic sources, never from memory, and record each source in `PRAYER_SOURCES.md`. Leave a prayer out if no text can be found; the app then shows the Latin.

## Texts that may not be published

The English and Spanish Divine Mercy Chaplet are copyright of the Marian Fathers. This repository, its releases and the website are public, so those texts never go in a commit. `ORANDI_PRIVATE_TEXTS=/path/to/file.js npm run build` adds them to a personal test build (John, 2027-01-02). Never publish that `www/`, and never build such an APK on GitHub: the workflow uploads every APK to a public release.

## App name

The app is called **Orandi** everywhere — in UI text, page titles, manifest, and documentation. Do not use "Prayer Translator" in any user-facing text.

## PWA setup

Users install the web app with "Add to Home Screen". The service worker precaches the built files; its cache name is derived from their content, so nothing needs bumping by hand.

## Platform targets

- Android: Samsung S23, Android 16, One UI 8.0
- iOS: iPhone (Safari)

## Known issues / history

- Originally built in Claude Design as "Prayer Translator" — renamed to Orandi.
- Initial deploy 404'd because entry point was named `Prayer Translator.html` instead of `index.html`; fixed by renaming.
- 2026-12: rebuilt as a bundled app with one slim top bar, saved settings, flags, favorite languages, Order of Mass, and a Capacitor Android app.
