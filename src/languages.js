// Merges the extra language files into the base prayer data and exposes flags.
import './prayer-data.js';
import id from './lang/id.js';
import tl from './lang/tl.js';
import vi from './lang/vi.js';
import nl from './lang/nl.js';
import hr from './lang/hr.js';
import hu from './lang/hu.js';
import cs from './lang/cs.js';
import sk from './lang/sk.js';
import ro from './lang/ro.js';
import sw from './lang/sw.js';

import flagGb from 'flag-icons/flags/4x3/gb.svg';
import flagVa from 'flag-icons/flags/4x3/va.svg';
import flagEs from 'flag-icons/flags/4x3/es.svg';
import flagFr from 'flag-icons/flags/4x3/fr.svg';
import flagIt from 'flag-icons/flags/4x3/it.svg';
import flagDe from 'flag-icons/flags/4x3/de.svg';
import flagPt from 'flag-icons/flags/4x3/pt.svg';
import flagPl from 'flag-icons/flags/4x3/pl.svg';
import flagId from 'flag-icons/flags/4x3/id.svg';
import flagPh from 'flag-icons/flags/4x3/ph.svg';
import flagVn from 'flag-icons/flags/4x3/vn.svg';
import flagNl from 'flag-icons/flags/4x3/nl.svg';
import flagHr from 'flag-icons/flags/4x3/hr.svg';
import flagHu from 'flag-icons/flags/4x3/hu.svg';
import flagCz from 'flag-icons/flags/4x3/cz.svg';
import flagSk from 'flag-icons/flags/4x3/sk.svg';
import flagRo from 'flag-icons/flags/4x3/ro.svg';
import flagTz from 'flag-icons/flags/4x3/tz.svg';

const EXTRA = [id, tl, vi, nl, hr, hu, cs, sk, ro, sw];

export const FLAGS = {
  gb: flagGb, va: flagVa, es: flagEs, fr: flagFr, it: flagIt,
  de: flagDe, pt: flagPt, pl: flagPl, id: flagId, ph: flagPh, vn: flagVn,
  nl: flagNl, hr: flagHr, hu: flagHu, cz: flagCz,
  sk: flagSk, ro: flagRo, tz: flagTz,
};

export const PRAYERS = window.PRAYERS;
export const PRAYER_CATEGORIES = window.PRAYER_CATEGORIES;
export const MASS_ORDER = window.MASS_ORDER;
export const LANGS = { ...window.LANGS };

// The languages the app shipped with stay favorites by default.
export const DEFAULT_FAVORITES = Object.keys(window.LANGS);

for (const lang of EXTRA) {
  LANGS[lang.code] = { name: lang.name, en: lang.en, flag: lang.flag, plainTitles: !!lang.plainTitles };
  for (const prayer of PRAYERS) {
    const lines = lang.verses[prayer.id];
    // Only attach a translation when it lines up with the other languages.
    if (!lines || lines.length !== prayer.verses.length || !lang.titles[prayer.id]) continue;
    prayer.title[lang.code] = lang.titles[prayer.id];
    prayer.verses.forEach((verse, i) => { verse[lang.code] = lines[i]; });
  }
}

export const prayerById = (pid) => PRAYERS.find((p) => p.id === pid);
export const hasLang = (prayer, code) => typeof prayer.title[code] === 'string';
