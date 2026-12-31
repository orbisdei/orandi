// Fails the build when a language file does not line up with the base prayers.
globalThis.window = {};
await import('./src/prayer-data.js');
import { readdir } from 'node:fs/promises';
let bad = 0;
for (const f of await readdir('src/lang')) {
  const lang = (await import(`./src/lang/${f}`)).default;
  for (const p of window.PRAYERS) {
    const lines = lang.verses[p.id];
    if (!lines) { console.log(`${lang.code}: ${p.id} not translated`); continue; }
    if (lines.length !== p.verses.length || !lang.titles[p.id] || lines.some((l) => typeof l !== 'string')) {
      console.error(`${lang.code}: ${p.id} has ${lines.length} lines, expected ${p.verses.length}`); bad++;
    }
  }
}
for (const p of window.PRAYERS) for (const c of Object.keys(window.LANGS)) {
  if (!p.title[c] || p.verses.some((v) => typeof v[c] !== 'string')) { console.error(`${c}: ${p.id} incomplete`); bad++; }
}
process.exit(bad ? 1 : 0);
