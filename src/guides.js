// Step-by-step prayers on the beads: the Rosary and the Divine Mercy Chaplet.
// This file holds the order of the steps and where each bead is drawn. It holds no prayer text:
// the prayers come from PRAYERS and from src/guided-texts.js (sources in PRAYER_SOURCES.md).
import { prayerById, hasLang } from './languages.js';
import { GUIDED_TEXTS, GUIDED_TITLES, MYSTERIES } from './guided-texts.js';
import { PRIVATE_GUIDED_TEXTS as PRIVATE_TEXTS } from './private-texts.js';

export const MYSTERY_SETS = ['joyful', 'luminous', 'sorrowful', 'glorious'];
export const GUIDE_IDS = ['rosary', 'chaplet'];

// English names for the screen's own labels (the prayers themselves are shown in the chosen languages).
export const GUIDE_LABELS = { rosary: 'Rosary', chaplet: 'Divine Mercy Chaplet' };
export const SET_LABELS = {
  joyful: 'Joyful Mysteries', luminous: 'Luminous Mysteries',
  sorrowful: 'Sorrowful Mysteries', glorious: 'Glorious Mysteries',
};
// Plain labels, not quotations: the English Chaplet may not be published (see guided-texts.js).
const TEXT_LABELS = {
  signOfCross: 'Sign of the Cross',
  chapletOpening: 'Opening prayer',
  chapletBlood: 'Blood and Water',
  chapletLarge: 'Large bead',
  chapletSmall: 'Small bead',
  chapletHolyGod: 'Holy God',
  chapletClosing: 'Closing prayer',
  chapletTrust: 'Jesus, I trust in You',
  fatima: 'Fatima Prayer',
  rosaryClosing: 'Closing prayer',
};

// Sunday and Wednesday glorious, Monday and Saturday joyful, Tuesday and Friday sorrowful, Thursday luminous.
const BY_WEEKDAY = ['glorious', 'joyful', 'sorrowful', 'glorious', 'luminous', 'sorrowful', 'joyful'];
export const todaysSet = (date = new Date()) => BY_WEEKDAY[date.getDay()];

export const guideTitle = (guideId, code) =>
  (GUIDED_TITLES[guideId] && (GUIDED_TITLES[guideId][code] || GUIDED_TITLES[guideId].en)) || GUIDE_LABELS[guideId];
export const setTitle = (setId, code) => {
  const name = MYSTERIES[setId] && MYSTERIES[setId].name;
  return (name && (name[code] || name.en)) || SET_LABELS[setId];
};

// ─── Texts as prayer objects, in the shape the prayer view already shows ───
const cache = new Map();

function guidedPrayer(id) {
  const key = 'guided:' + id;
  if (cache.has(key)) return cache.get(key);
  const byLang = (GUIDED_TEXTS[id] || PRIVATE_TEXTS[id]) && { ...GUIDED_TEXTS[id], ...PRIVATE_TEXTS[id] };
  let prayer = null;
  if (byLang) {
    const base = byLang.en || byLang.la || Object.values(byLang)[0];
    const title = {};
    const verses = base.map(() => ({}));
    for (const [code, lines] of Object.entries(byLang)) {
      if (!Array.isArray(lines) || lines.length !== base.length) continue;
      title[code] = TEXT_LABELS[id] || id;
      lines.forEach((line, i) => { verses[i][code] = line; });
    }
    prayer = { id: key, title, verses };
  }
  cache.set(key, prayer);
  return prayer;
}

function mysteryPrayer(setId, index) {
  const key = `mystery:${setId}:${index}`;
  if (cache.has(key)) return cache.get(key);
  const set = MYSTERIES[setId];
  const item = set && set.items && set.items[index];
  let prayer = null;
  if (item) {
    const title = {};
    const verses = [{}, {}];
    for (const code of Object.keys(item)) {
      if (typeof item[code] !== 'string' || !set.name || typeof set.name[code] !== 'string') continue;
      title[code] = item[code];
      verses[0][code] = set.name[code];
      verses[1][code] = item[code];
    }
    prayer = { id: key, title, verses };
  }
  cache.set(key, prayer);
  return prayer;
}

export function prayerForStep(step) {
  if (step.kind === 'prayer') return prayerById(step.id);
  if (step.kind === 'mystery') return mysteryPrayer(step.set, step.index);
  return guidedPrayer(step.id);
}

// ─── The steps ───
// Bead names: cross; p1 (large), p2 p3 p4 (small), p5 (large) on the pendant; medal;
// d{0-4}b{0-9} the fifty small beads; L1 to L4 the large beads between the decades.
// The Glory Be and the Fatima Prayer have no bead of their own: they mark the next large bead (or the medal),
// so the picture always points at a real bead.
const largeBead = (d) => (d === 0 ? 'p5' : 'L' + d);
const afterDecade = (d) => (d === 4 ? 'medal' : 'L' + (d + 1));

function rosarySteps(setId) {
  const s = [];
  const add = (bead, kind, id, extra) => s.push({ bead, kind, id, ...extra });
  add('cross', 'guided', 'signOfCross');
  add('cross', 'prayer', 'apostlesCreed');
  add('p1', 'prayer', 'ourFather');
  for (let i = 0; i < 3; i++) add('p' + (i + 2), 'prayer', 'hailMary', { n: i + 1, of: 3 });
  add('p5', 'prayer', 'gloryBe');
  for (let d = 0; d < 5; d++) {
    const part = `Mystery ${d + 1} of 5`;
    s.push({ bead: largeBead(d), kind: 'mystery', set: setId, index: d, part });
    add(largeBead(d), 'prayer', 'ourFather', { part });
    for (let i = 0; i < 10; i++) add(`d${d}b${i}`, 'prayer', 'hailMary', { n: i + 1, of: 10, part });
    add(afterDecade(d), 'prayer', 'gloryBe', { part });
    add(afterDecade(d), 'guided', 'fatima', { part });
  }
  add('medal', 'prayer', 'salveRegina');
  add('medal', 'guided', 'rosaryClosing');
  add('cross', 'guided', 'signOfCross');
  return s;
}

function chapletSteps() {
  const s = [];
  const add = (bead, kind, id, extra) => s.push({ bead, kind, id, ...extra });
  add('cross', 'guided', 'signOfCross');
  add('p1', 'guided', 'chapletOpening', { optional: true });
  for (let i = 0; i < 3; i++) add('p1', 'guided', 'chapletBlood', { n: i + 1, of: 3, optional: true });
  add('p2', 'prayer', 'ourFather');
  add('p3', 'prayer', 'hailMary');
  add('p4', 'prayer', 'apostlesCreed');
  for (let d = 0; d < 5; d++) {
    const part = `Decade ${d + 1} of 5`;
    add(largeBead(d), 'guided', 'chapletLarge', { part });
    for (let i = 0; i < 10; i++) add(`d${d}b${i}`, 'guided', 'chapletSmall', { n: i + 1, of: 10, part });
  }
  for (let i = 0; i < 3; i++) add('medal', 'guided', 'chapletHolyGod', { n: i + 1, of: 3 });
  add('medal', 'guided', 'chapletClosing', { optional: true });
  for (let i = 0; i < 3; i++) add('medal', 'guided', 'chapletTrust', { n: i + 1, of: 3, optional: true });
  add('cross', 'guided', 'signOfCross');
  return s;
}

// An optional prayer is passed over when none of the languages on screen has it.
export const isShown = (step, langs) => !step.optional || langs.some((c) => hasLang(prayerForStep(step), c));

const stepCache = new Map();
// Steps whose text does not exist in any language are left out.
export function buildSteps(guideId, setId) {
  const key = guideId + ':' + setId;
  if (!stepCache.has(key)) {
    const raw = guideId === 'chaplet' ? chapletSteps() : rosarySteps(setId);
    stepCache.set(key, raw.filter((step) => prayerForStep(step)));
  }
  return stepCache.get(key);
}

export function stepName(step, code) {
  if (step.kind === 'mystery') return 'Mystery';
  if (step.kind === 'guided') return TEXT_LABELS[step.id] || step.id;
  const prayer = prayerById(step.id);
  return prayer.title[code] || prayer.title.en;
}

// ─── Where the beads are drawn ───
// The loop is an ellipse. Upright (beside the text on a sideways phone) the medal is at its foot and the
// pendant hangs down. Lying (above the text on an upright phone) the medal is at its left end and the
// pendant runs out to the left, which keeps the picture low.
const SMALL = 1;      // distance between two small beads, the unit of length
const AROUND_LARGE = 1.7;
const FROM_MEDAL = 2.2;

export function beadLayout(lying) {
  const W = lying ? 360 : 180;
  const H = lying ? 104 : 290;
  const rx = lying ? 128 : 74;
  const ry = lying ? 42 : 92;
  const cx = lying ? W - rx - 12 : W / 2;
  const cy = lying ? H / 2 : ry + 12;
  const startAngle = lying ? Math.PI : Math.PI / 2; // where the medal sits

  // Points along the ellipse at equal distances, so the beads are evenly spaced.
  const N = 720;
  const pts = [];
  const cum = [0];
  for (let i = 0; i <= N; i++) {
    const a = startAngle + (i / N) * 2 * Math.PI;
    pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    if (i) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  const at = (fraction) => {
    const target = fraction * cum[N];
    let i = 1;
    while (i < N && cum[i] < target) i++;
    const k = (target - cum[i - 1]) / (cum[i] - cum[i - 1] || 1);
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k];
  };

  const order = [];
  let len = 0;
  for (let d = 0; d < 5; d++) {
    for (let i = 0; i < 10; i++) {
      len += i === 0 ? (d === 0 ? FROM_MEDAL : AROUND_LARGE) : SMALL;
      order.push([`d${d}b${i}`, len, 'small']);
    }
    if (d < 4) { len += AROUND_LARGE; order.push(['L' + (d + 1), len, 'large']); }
  }
  len += FROM_MEDAL;
  const unit = cum[N] / len;

  const beads = {};
  for (const [name, l, size] of order) {
    const [x, y] = at(l / len);
    beads[name] = { x, y, size };
  }
  const [mx, my] = at(0);
  beads.medal = { x: mx, y: my, size: 'medal' };
  const dx = lying ? -1 : 0;
  const dy = lying ? 0 : 1;
  let dist = 0;
  const pendant = [['p5', FROM_MEDAL, 'large'], ['p4', AROUND_LARGE, 'small'], ['p3', SMALL, 'small'], ['p2', SMALL, 'small'], ['p1', AROUND_LARGE, 'large'], ['cross', 2.6, 'cross']];
  for (const [name, gap, size] of pendant) {
    dist += gap * unit;
    beads[name] = { x: mx + dx * dist, y: my + dy * dist, size };
  }
  return { W, H, cx, cy, rx, ry, beads, unit, lying };
}
