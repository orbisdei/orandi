// Builds the self-contained app into www/ (used by Netlify and by the Android app).
import { build } from 'esbuild';
import { cp, mkdir, rm, readdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const out = 'www';
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

await build({
  entryPoints: { app: 'src/main.jsx' },
  outdir: out,
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['chrome90', 'safari14'],
  jsx: 'transform',
  loader: { '.js': 'jsx', '.woff2': 'file', '.woff': 'file' },
  assetNames: 'fonts/[name]',
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'info',
});

await cp('src/index.html', path.join(out, 'index.html'));
await cp('manifest.json', path.join(out, 'manifest.json'));
await cp('icons', path.join(out, 'icons'), { recursive: true });

// Service worker: precache every built file, versioned by content.
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  }));
  return files.flat();
}
const files = (await walk(out)).map((f) => path.relative(out, f).split(path.sep).join('/')).sort();
const hash = createHash('sha256');
for (const f of files) hash.update(f).update(await readFile(path.join(out, f)));
const sw = (await readFile('sw.js', 'utf8'))
  .replace('__CACHE_VERSION__', hash.digest('hex').slice(0, 12))
  .replace('__ASSETS__', JSON.stringify(['./', ...files.filter((f) => !f.endsWith('.woff') && f !== 'sw.js')], null, 2));
await writeFile(path.join(out, 'sw.js'), sw);
console.log(`Built ${files.length + 1} files into ${out}/`);
