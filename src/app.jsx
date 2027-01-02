import React from 'react';
import {
  PRAYERS, PRAYER_CATEGORIES, MASS_ORDER, LANGS, FLAGS, prayerById, hasLang,
} from './languages.js';
import { GUIDE_LABELS, MYSTERY_SETS, todaysSet, guideTitle, setTitle } from './guides.js';
import { GuideView } from './guide.jsx';

// ═══════════════════════════════════════════════════════
// THEMES
// ═══════════════════════════════════════════════════════
export const THEMES = {
  sepia: {
    appBg:'#F2E8CC', headerBg:'#5C1A2E', headerText:'#F5ECD7', headerDark:true,
    divider:'#C8A96E', text:'#2C1810', textMuted:'#7A5C44', accent:'#B8943F',
    paneA:'#F5ECD7', paneB:'#EDE0C4',
    rowHover:'rgba(184,148,63,0.1)', rowBorder:'rgba(184,148,63,0.3)',
    barBg:'#E8D5B0', shadow:'rgba(92,26,46,0.18)', headingMark:'#5C1A2E', headingBg:'#5C1A2E', headingText:'#F5ECD7', inputBg:'rgba(0,0,0,0.06)',
  },
  dark: {
    appBg:'#12121C', headerBg:'#1A1428', headerText:'#E8D9C0', headerDark:true,
    divider:'#6B5030', text:'#E8D9C0', textMuted:'#A294C0', accent:'#C9A84C',
    paneA:'#12121C', paneB:'#0F0F18',
    rowHover:'rgba(201,168,76,0.09)', rowBorder:'rgba(201,168,76,0.18)',
    barBg:'#1A1428', shadow:'rgba(0,0,0,0.5)', headingMark:'#EAD08A', headingBg:'#3A2F5C', headingText:'#EAD08A', inputBg:'rgba(255,255,255,0.08)',
  },
  light: {
    appBg:'#FFFFFF', headerBg:'#FAFAFA', headerText:'#2C1810', headerDark:false,
    divider:'#D4B896', text:'#1A1008', textMuted:'#75603F', accent:'#7A3B1E',
    paneA:'#FFFFFF', paneB:'#FAF7F3',
    rowHover:'rgba(122,59,30,0.05)', rowBorder:'rgba(212,184,150,0.55)',
    barBg:'#F5F0E8', shadow:'rgba(44,24,16,0.1)', headingMark:'#7A3B1E', headingBg:'#7A3B1E', headingText:'#FFFFFF', inputBg:'rgba(0,0,0,0.05)',
  },
};

const CINZEL = 'Cinzel, serif';
const GARAMOND = '"EB Garamond", Georgia, serif';

// ═══════════════════════════════════════════════════════
// ICONS
// ═══════════════════════════════════════════════════════
const svg = (w, h, children, extra = {}) => (
  <svg aria-hidden="true" width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...extra}>{children}</svg>
);
const IC = {
  chevDown:  () => svg(10, 6, <path d="M1 1l4 4 4-4" />),
  chevLeft:  () => svg(9, 16, <path d="M8 1L1 8l7 7" />),
  chevRight: () => svg(9, 16, <path d="M1 1l7 7-7 7" />),
  swap:      () => svg(18, 18, <path d="M3 6h11l-3-3M15 12H4l3 3" />, { strokeWidth: 1.6 }),
  more:      () => svg(18, 18, <><circle cx="9" cy="3.5" r="1.6" /><circle cx="9" cy="9" r="1.6" /><circle cx="9" cy="14.5" r="1.6" /></>, { fill: 'currentColor', stroke: 'none' }),
  star:      (filled) => svg(22, 22, <path d="M11 2.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L11 15.9l-5.2 2.8 1-5.9L2.5 8.7l5.9-.8z" />, { strokeWidth: 1.5, fill: filled ? 'currentColor' : 'none' }),
};

const btnReset = { border:'none', background:'none', cursor:'pointer', padding:0, margin:0, font:'inherit', color:'inherit' };

function Flag({ code, size = 26 }) {
  const lang = LANGS[code];
  return (
    <img src={FLAGS[lang.flag]} alt="" width={size} height={Math.round(size * 0.75)}
      style={{ display:'block', borderRadius:3, boxShadow:'0 0 0 1px rgba(0,0,0,0.25)', objectFit:'cover' }} />
  );
}

// Prayer names follow the first (top) language; the second language's name goes underneath.
const titleLang = (topLang) => topLang;
const subLang = (state) => (state.panes === 2 && state.bottomLang !== state.topLang ? state.bottomLang : null);
const subTitleOf = (prayer, state, main) => {
  const code = subLang(state);
  const sub = code ? titleOf(prayer, code) : null;
  return sub && sub !== main ? sub : null;
};

// One language or two: shown in settings and at the top of the language list.
function PaneSwitch({ t, state, set, style }) {
  const btn = (n, label) => (
    <button onClick={() => set({ panes: n })} aria-pressed={state.panes === n} style={{
      ...btnReset, flex:1, minHeight:40, borderRadius:20, fontFamily:CINZEL, fontSize:13, letterSpacing:.5,
      background: state.panes === n ? t.accent : 'transparent', color: state.panes === n ? t.appBg : t.text, fontWeight:600,
    }}>{label}</button>
  );
  return (
    <div style={{ display:'flex', gap:4, padding:3, borderRadius:23, background:t.inputBg, flexShrink:0, ...style }}>
      {btn(1, 'One Language')}
      {btn(2, 'Two Languages')}
    </div>
  );
}
const titleOf = (prayer, code) => prayer.title[code] || prayer.title.en;
// The display font lacks some alphabets (Vietnamese); those titles use the text font.
const titleFont = (prayer, code) => (prayer.title[code] && LANGS[code].plainTitles ? GARAMOND : CINZEL);

// ═══════════════════════════════════════════════════════
// BOTTOM SHEET
// ═══════════════════════════════════════════════════════
function Sheet({ t, title, onClose, children, header }) {
  return (
    <div style={{ position:'absolute', inset:0, zIndex:100, display:'flex', flexDirection:'column', justifyContent:'flex-end', alignItems:'center', background:'rgba(0,0,0,0.55)' }} onClick={onClose}>
      <div role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()} style={{
        background:t.appBg, borderRadius:'18px 18px 0 0', maxHeight:'88%', width:'100%', maxWidth:560,
        display:'flex', flexDirection:'column', boxShadow:`0 -6px 30px ${t.shadow}`,
      }}>
        <div style={{ width:36, height:4, background:t.divider, borderRadius:2, margin:'10px auto 4px', opacity:.5, flexShrink:0 }} />
        {header}
        <div style={{ overflowY:'auto', flex:1, minHeight:0, paddingBottom:'calc(16px + var(--sab))' }}>{children}</div>
      </div>
    </div>
  );
}

// Headings in the lists are solid bars, so they cannot be taken for one of the items.
const sectionLabel = (t) => ({
  fontFamily:CINZEL, fontSize:13, fontWeight:600, letterSpacing:1.5, textTransform:'uppercase',
  background:t.headingBg, color:t.headingText, padding:'7px 20px',
});

// ═══════════════════════════════════════════════════════
// PRAYER PICKER — all prayers, or the Order of Mass
// ═══════════════════════════════════════════════════════
function PrayerSheet({ t, state, onPick, onGuide, onClose }) {
  const [tab, setTab] = React.useState(state.mode);
  const tLang = titleLang(state.topLang);

  const row = (prayer, mode, number) => {
    const isCur = prayer.id === state.prayerId && mode === state.mode;
    const main = titleOf(prayer, tLang);
    const sub = subTitleOf(prayer, state, main);
    return (
      <button key={mode + prayer.id} onClick={() => onPick(prayer.id, mode)} style={{
        ...btnReset, width:'100%', minHeight:52, padding:'7px 20px', textAlign:'left',
        display:'flex', alignItems:'center', gap:14,
        background: isCur ? `${t.accent}22` : 'transparent', borderBottom:`1px solid ${t.rowBorder}`,
      }}>
        {number != null && <span style={{ fontFamily:CINZEL, fontSize:13, color:t.accent, width:18, textAlign:'right', flexShrink:0 }}>{number}</span>}
        <span style={{ flex:1, minWidth:0 }}>
          <span style={{ display:'block', fontFamily:titleFont(prayer, tLang), fontSize: LANGS[tLang].plainTitles ? 18 : 16, color:t.text, fontWeight:600 }}>{main}</span>
          {sub && <span style={{ display:'block', fontFamily:GARAMOND, fontSize:16, color:t.textMuted, fontStyle:'italic', marginTop:1 }}>{sub}</span>}
        </span>
        {isCur && <span style={{ color:t.accent, fontSize:17 }}>✓</span>}
      </button>
    );
  };

  // The Rosary and the Chaplet, prayed one bead at a time.
  const today = todaysSet();
  const guideRow = (guideId, setId) => {
    const isCur = state.mode === 'guide' && state.guide.id === guideId && (guideId !== 'rosary' || state.guide.set === setId);
    const main = guideId === 'rosary' ? setTitle(setId, tLang) : guideTitle(guideId, tLang);
    const second = subLang(state);
    const other = second ? (guideId === 'rosary' ? setTitle(setId, second) : guideTitle(guideId, second)) : null;
    const sub = other && other !== main ? other : null;
    return (
      <button key={guideId + (setId || '')} onClick={() => onGuide(guideId, setId || state.guide.set)} style={{
        ...btnReset, width:'100%', minHeight:52, padding:'7px 20px', textAlign:'left', display:'flex', alignItems:'center', gap:14,
        background: isCur ? `${t.accent}22` : 'transparent', borderBottom:`1px solid ${t.rowBorder}`,
      }}>
        <span style={{ flex:1, minWidth:0 }}>
          <span style={{ display:'block', fontFamily: LANGS[tLang].plainTitles ? GARAMOND : CINZEL, fontSize: LANGS[tLang].plainTitles ? 18 : 16, color:t.text, fontWeight:600 }}>{main}</span>
          {sub && <span style={{ display:'block', fontFamily:GARAMOND, fontSize:16, color:t.textMuted, fontStyle:'italic', marginTop:1 }}>{sub}</span>}
        </span>
        {guideId === 'rosary' && setId === today && (
          <span style={{ fontFamily:CINZEL, fontSize:13, fontWeight:600, color:t.headingMark, flexShrink:0 }}>Today</span>
        )}
        {isCur && <span style={{ color:t.accent, fontSize:17 }}>✓</span>}
      </button>
    );
  };
  const guideRows = (
    <>
      <div style={sectionLabel(t)}>{GUIDE_LABELS.rosary}</div>
      {[today, ...MYSTERY_SETS.filter((s) => s !== today)].map((s) => guideRow('rosary', s))}
      <div style={sectionLabel(t)}>Chaplet</div>
      {guideRow('chaplet')}
    </>
  );

  const tabBtn = (id, label) => (
    <button onClick={() => setTab(id)} aria-pressed={tab === id} style={{
      ...btnReset, flex:'1 1 auto', minHeight:40, borderRadius:20, fontFamily:CINZEL, fontSize:12, lineHeight:1.15, letterSpacing:.2, padding:'0 6px',
      background: tab === id ? t.accent : 'transparent', color: tab === id ? t.appBg : t.text, fontWeight:600,
    }}>{label}</button>
  );

  return (
    <Sheet t={t} title="Choose a prayer" onClose={onClose} header={
      <div style={{ display:'flex', gap:4, margin:'8px 16px 6px', padding:3, borderRadius:23, background:t.inputBg, flexShrink:0 }}>
        {tabBtn('all', 'All Prayers')}
        {tabBtn('mass', 'Order of Mass')}
        {tabBtn('guide', 'Rosary &\u00A0Chaplet')}
      </div>
    }>
      {tab === 'guide' ? (
        <>
          <div style={{ fontFamily:GARAMOND, fontSize:16, color:t.textMuted, fontStyle:'italic', padding:'8px 20px 12px' }}>
            One bead at a time. A picture of the beads shows where you are; tap Continue after each prayer.
          </div>
          {guideRows}
        </>
      ) : tab === 'mass' ? (
        <>
          <div style={{ fontFamily:GARAMOND, fontSize:16, color:t.textMuted, fontStyle:'italic', padding:'8px 20px 10px' }}>
            The people's prayers of the Mass, in order. Swipe or use the arrows to move to the next one.
          </div>
          {MASS_ORDER.map((pid, i) => row(prayerById(pid), 'mass', i + 1))}
        </>
      ) : PRAYER_CATEGORIES.map((cat) => (
        <div key={cat.id}>
          <div style={sectionLabel(t)}>{cat.label}</div>
          {cat.prayers.map((pid) => row(prayerById(pid), 'all'))}
        </div>
      )).concat(<div key="guides">{guideRows}</div>)}
    </Sheet>
  );
}

// ═══════════════════════════════════════════════════════
// LANGUAGE PICKER — favorites first, star to add or remove
// ═══════════════════════════════════════════════════════
function LangSheet({ t, side, isLandscape, state, set, onPick, onToggleFavorite, onClose }) {
  const single = state.panes === 1;
  const current = side === 'top' ? state.topLang : state.bottomLang;
  const other = side === 'top' ? state.bottomLang : state.topLang;
  const favs = state.favorites.filter((c) => LANGS[c]);
  const rest = Object.keys(LANGS).filter((c) => !favs.includes(c))
    .sort((a, b) => LANGS[a].name.localeCompare(LANGS[b].name));
  const where = single ? '' : (isLandscape ? (side === 'top' ? 'Left' : 'Right') : (side === 'top' ? 'Top' : 'Bottom'));

  const row = (code) => {
    const lang = LANGS[code];
    const isCur = code === current;
    const isFav = favs.includes(code);
    return (
      <div key={code} style={{ display:'flex', alignItems:'center', borderBottom:`1px solid ${t.rowBorder}`, background: isCur ? `${t.accent}22` : 'transparent' }}>
        <button onClick={() => onPick(code)} style={{ ...btnReset, flex:1, minWidth:0, minHeight:52, padding:'6px 8px 6px 20px', display:'flex', alignItems:'center', gap:14, textAlign:'left' }}>
          <Flag code={code} size={30} />
          <span style={{ flex:1, minWidth:0 }}>
            <span style={{ display:'block', fontFamily: lang.plainTitles ? GARAMOND : CINZEL, fontSize: lang.plainTitles ? 19 : 16, color:t.text, fontWeight:600 }}>{lang.name}</span>
            {lang.en !== lang.name && <span style={{ display:'block', fontFamily:GARAMOND, fontSize:16, color:t.textMuted, fontStyle:'italic' }}>{lang.en}</span>}
          </span>
          {isCur && <span style={{ color:t.accent, fontSize:17 }}>✓</span>}
          {code === other && !isCur && !single && <span style={{ fontFamily:CINZEL, fontSize:11, fontWeight:600, color:t.textMuted, textTransform:'uppercase', letterSpacing:1 }}>other pane</span>}
        </button>
        <button onClick={() => onToggleFavorite(code)} aria-pressed={isFav}
          aria-label={isFav ? `Remove ${lang.en} from favorites` : `Add ${lang.en} to favorites`}
          style={{ ...btnReset, width:52, height:52, display:'flex', alignItems:'center', justifyContent:'center', color: isFav ? t.accent : t.textMuted, flexShrink:0 }}>
          {IC.star(isFav)}
        </button>
      </div>
    );
  };

  return (
    <Sheet t={t} title={`${where} language`.trim()} onClose={onClose} header={
      <>
        <div style={{ fontFamily:CINZEL, fontSize:14, fontWeight:600, color:t.text, textTransform:'uppercase', letterSpacing:2, textAlign:'center', padding:'8px 0 8px', flexShrink:0 }}>{`${where} Language`.trim()}</div>
        <PaneSwitch t={t} state={state} set={set} style={{ margin:'0 16px 6px' }} />
      </>
    }>
      {favs.length > 0 && <div style={sectionLabel(t)}>Favorites</div>}
      {favs.map(row)}
      {rest.length > 0 && <div style={sectionLabel(t)}>{favs.length > 0 ? 'More Languages' : 'Languages'}</div>}
      {rest.map(row)}
    </Sheet>
  );
}

// ═══════════════════════════════════════════════════════
// SETTINGS
// ═══════════════════════════════════════════════════════
function Toggle({ on, onChange, accent, label }) {
  return (
    <button role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} style={{
      ...btnReset, width:48, height:28, borderRadius:14, background: on ? accent : '#9a9a9a', position:'relative', transition:'background 0.2s', flexShrink:0,
    }}>
      <span style={{ position:'absolute', top:3, left: on ? 23 : 3, width:22, height:22, borderRadius:'50%', background:'#fff', transition:'left 0.2s', boxShadow:'0 1px 3px rgba(0,0,0,0.25)' }} />
    </button>
  );
}

function Settings({ t, state, set, canLockRotation, onClose }) {
  const label = { fontFamily:CINZEL, fontSize:14, fontWeight:600, color:t.text, textTransform:'uppercase', letterSpacing:1.5, marginBottom:10, marginTop:24 };
  const row = { display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, padding:'12px 0', borderBottom:`1px solid ${t.rowBorder}` };
  const choice = (active) => ({
    ...btnReset, flex:1, minHeight:46, borderRadius:8, fontFamily:CINZEL, fontSize:14, fontWeight:600,
    border:`${active ? 2 : 1}px solid ${active ? t.accent : t.divider}`, background: active ? `${t.accent}33` : 'transparent', color:t.text,
  });

  return (
    <div role="dialog" aria-label="Settings" style={{ position:'absolute', inset:0, zIndex:200, background:t.appBg, display:'flex', flexDirection:'column', paddingTop:'var(--sat)', paddingLeft:'var(--sal)', paddingRight:'var(--sar)' }}>
      <div style={{ height:52, padding:'0 8px', display:'flex', alignItems:'center', justifyContent:'space-between', borderBottom:`1px solid ${t.rowBorder}`, flexShrink:0 }}>
        <button onClick={onClose} style={{ ...btnReset, minHeight:44, padding:'0 12px', color:t.text, fontFamily:CINZEL, fontSize:15, fontWeight:600, display:'flex', alignItems:'center', gap:8 }}>
          <IC.chevLeft /> Back
        </button>
        <span style={{ fontFamily:CINZEL, fontSize:16, fontWeight:600, letterSpacing:2, color:t.text, textTransform:'uppercase' }}>Settings</span>
        <div style={{ width:80 }} />
      </div>

      <div style={{ flex:1, overflowY:'auto', padding:'4px 18px calc(32px + var(--sab))' }}>
        <div style={{ maxWidth:560, margin:'0 auto' }}>
          <div style={label}>Languages</div>
          <PaneSwitch t={t} state={state} set={set} />
          <div style={{ fontFamily:GARAMOND, fontSize:16, color:t.textMuted, marginTop:8 }}>
            One Language fills the screen with a single language. Two Languages shows a second one alongside, line by line.
          </div>

          <div style={label}>Text Size</div>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <span style={{ fontFamily:GARAMOND, fontSize:15, color:t.text }}>A</span>
            <input type="range" aria-label="Text size" min={13} max={30} step={1} value={state.fontSize}
              onChange={(e) => set({ fontSize: +e.target.value })} style={{ flex:1, height:32, accentColor:t.accent }} />
            <span style={{ fontFamily:GARAMOND, fontSize:24, color:t.text }}>A</span>
            <span style={{ fontFamily:CINZEL, fontSize:15, fontWeight:600, color:t.text, minWidth:24, textAlign:'right' }}>{state.fontSize}</span>
          </div>
          <div style={{ fontFamily:GARAMOND, color:t.text, marginTop:10, padding:'10px 14px', background:t.barBg, borderRadius:8, lineHeight:1.5, fontSize:state.fontSize }}>
            Pater noster, qui es in caelis, sanctificetur nomen tuum.
          </div>

          <div style={label}>Theme</div>
          <div style={{ display:'flex', gap:8 }}>
            {[['sepia', 'Parchment'], ['dark', 'Night'], ['light', 'Day']].map(([id, name]) => (
              <button key={id} onClick={() => set({ theme: id })} aria-pressed={state.theme === id} style={choice(state.theme === id)}>{name}</button>
            ))}
          </div>

          {canLockRotation && (
            <>
              <div style={label}>Rotation</div>
              <div style={{ display:'flex', gap:8 }}>
                {[['auto', 'Follow Phone'], ['portrait', 'Upright'], ['landscape', 'Sideways']].map(([id, name]) => (
                  <button key={id} onClick={() => set({ rotation: id })} aria-pressed={state.rotation === id} style={choice(state.rotation === id)}>{name}</button>
                ))}
              </div>
              <div style={{ fontFamily:GARAMOND, fontSize:16, color:t.textMuted, marginTop:8 }}>
                Sideways shows the two languages in columns. Follow Phone uses your phone's auto-rotate setting.
              </div>
            </>
          )}

          <div style={label}>Display</div>
          {[
            ['showVerseNumbers', 'Line Numbers', 'Number before each line'],
            ['highlightActive', 'Highlight on Touch', 'Mark the line you touch'],
          ].map(([key, name, sub]) => (
            <div key={key} style={row}>
              <div>
                <div style={{ fontFamily:CINZEL, fontSize:15, fontWeight:600, color:t.text }}>{name}</div>
                <div style={{ fontFamily:GARAMOND, fontSize:16, color:t.textMuted, marginTop:1 }}>{sub}</div>
              </div>
              <Toggle on={state[key]} onChange={(v) => set({ [key]: v })} accent={t.accent} label={name} />
            </div>
          ))}

          <div style={{ fontFamily:GARAMOND, fontSize:14, color:t.textMuted, textAlign:'center', fontStyle:'italic', paddingTop:28 }}>
            Orandi · Pray around the world
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// SPLIT PRAYER VIEW — two scroll-synced panes with aligned lines
// ═══════════════════════════════════════════════════════
export function SplitPrayerView({ t, prayer, state, isLandscape, next, onNext, onPrev }) {
  const { topLang, bottomLang, fontSize, showVerseNumbers, highlightActive } = state;
  const aRef = React.useRef();
  const bRef = React.useRef();
  const syncing = React.useRef(false);
  const touch = React.useRef(null);
  const [active, setActive] = React.useState(null);

  React.useLayoutEffect(() => {
    const equalize = () => {
      if (!aRef.current) return;
      const av = aRef.current.querySelectorAll('[data-vi]');
      av.forEach((el) => { el.style.minHeight = ''; });
      if (!bRef.current) return;
      const bv = bRef.current.querySelectorAll('[data-vi]');
      bv.forEach((el) => { el.style.minHeight = ''; });
      for (let i = 0; i < av.length; i++) {
        if (!bv[i]) continue;
        const h = Math.max(av[i].getBoundingClientRect().height, bv[i].getBoundingClientRect().height);
        av[i].style.minHeight = h + 'px';
        bv[i].style.minHeight = h + 'px';
      }
    };
    equalize();
    const t1 = setTimeout(equalize, 200);
    const t2 = setTimeout(equalize, 800);
    window.addEventListener('resize', equalize);
    return () => { clearTimeout(t1); clearTimeout(t2); window.removeEventListener('resize', equalize); };
  }, [prayer.id, topLang, bottomLang, fontSize, isLandscape, showVerseNumbers, !!next, state.panes]);

  React.useEffect(() => {
    if (aRef.current) aRef.current.scrollTop = 0;
    if (bRef.current) bRef.current.scrollTop = 0;
  }, [prayer.id]);

  const sync = (src, dst) => {
    if (syncing.current) return;
    syncing.current = true;
    if (dst.current) dst.current.scrollTop = src.current.scrollTop;
    requestAnimationFrame(() => { syncing.current = false; });
  };

  // A sideways swipe moves to the next or previous prayer.
  const onTouchStart = (e) => {
    const p = e.touches[0];
    touch.current = { x: p.clientX, y: p.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const p = e.changedTouches[0];
    const dx = p.clientX - touch.current.x;
    const dy = p.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) (dx < 0 ? onNext : onPrev)();
  };

  const pane = (lang, ref, other, bg, isSecond) => {
    const missing = !hasLang(prayer, lang);
    // A few prayers have no Latin text: then fall back to English, or whatever exists.
    const shown = missing ? (['la', 'en', ...Object.keys(prayer.title)].find((c) => hasLang(prayer, c)) || 'la') : lang;
    return (
      <div ref={ref} lang={shown} onScroll={() => sync(ref, other)} style={{ flex:1, minHeight:0, minWidth:0, overflowY:'auto', overflowX:'hidden', WebkitOverflowScrolling:'touch', background:bg }}>
        {missing && (
          <div style={{ padding:'8px 16px', fontFamily:GARAMOND, fontSize:14, fontStyle:'italic', color:t.textMuted, borderBottom:`1px solid ${t.rowBorder}` }}>
            Not yet available in {LANGS[lang].en}. Showing {LANGS[shown].en}.
          </div>
        )}
        {prayer.verses.map((verse, i) => (
          <div key={i} data-vi={i} style={{
            padding:'8px 16px', paddingLeft: showVerseNumbers ? 34 : 16,
            fontSize, lineHeight:1.5, fontFamily:GARAMOND, color:t.text,
            borderBottom:`1px solid ${t.rowBorder}`, overflowWrap:'break-word',
            boxSizing:'border-box', position:'relative', transition:'background 0.15s',
            background: (active === i && highlightActive) ? t.rowHover : 'transparent',
            fontStyle: shown === 'la' ? 'italic' : 'normal',
          }}
            onTouchStart={() => setActive(i)}
            onTouchEnd={() => setTimeout(() => setActive((a) => (a === i ? null : a)), 600)}
          >
            {showVerseNumbers && (
              <span aria-hidden="true" style={{ position:'absolute', left:8, top:'0.9em', fontFamily:CINZEL, fontSize:10, color:t.textMuted, userSelect:'none', lineHeight:1 }}>{i + 1}</span>
            )}
            {verse[shown] || '\u00A0'}
          </div>
        ))}
        <div style={{ minHeight:76, display:'flex', alignItems:'center', justifyContent:'center', padding:'14px 16px calc(14px + var(--pane-pad-bottom, 0px))', boxSizing:'border-box' }}>
          {next && isSecond ? (
            <button onClick={onNext} style={{
              ...btnReset, minHeight:48, padding:'0 20px', borderRadius:24, border:`1px solid ${t.accent}`,
              fontFamily:CINZEL, fontSize:13, color:t.text, display:'flex', alignItems:'center', gap:10, maxWidth:'100%',
            }}>
              <span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>Next: {next}</span>
              <span style={{ color:t.accent, display:'flex' }}><IC.chevRight /></span>
            </button>
          ) : <span aria-hidden="true" style={{ color:t.divider, fontSize:18, userSelect:'none' }}>✦</span>}
        </div>
      </div>
    );
  };

  return (
    <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
      style={{ flex:1, display:'flex', flexDirection: isLandscape ? 'row' : 'column', overflow:'hidden', minHeight:0 }}>
      {pane(topLang, aRef, bRef, t.paneA, state.panes === 1)}
      {state.panes === 2 && (
        <>
          <div style={{ background:t.divider, flexShrink:0, opacity:.6, width: isLandscape ? 2 : '100%', height: isLandscape ? '100%' : 2 }} />
          {pane(bottomLang, bRef, aRef, t.paneB, true)}
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// APP
// ═══════════════════════════════════════════════════════
export function PrayerApp({ state, set, isLandscape, canLockRotation, overlay, setOverlay }) {
  const t = THEMES[state.theme];
  const prayer = prayerById(state.prayerId) || PRAYERS[0];
  const tLang = titleLang(state.topLang);
  const barSub = subTitleOf(prayer, state, titleOf(prayer, tLang));

  const inGuide = state.mode === 'guide';
  const guide = state.guide;
  const inMass = state.mode === 'mass' && MASS_ORDER.includes(prayer.id);
  const sequence = inMass ? MASS_ORDER : PRAYERS.map((p) => p.id);
  const index = sequence.indexOf(prayer.id);
  const prevId = sequence[index - 1];
  const nextId = sequence[index + 1];
  const go = (pid) => { if (pid) set({ prayerId: pid }); };

  const barH = isLandscape ? 44 : 52;
  const onHeader = t.headerDark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.06)';
  const onHeaderLine = t.headerDark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.14)';
  const arrow = (dir, target) => (
    <button onClick={() => go(target)} disabled={!target}
      aria-label={dir === 'prev' ? 'Previous prayer of the Mass' : 'Next prayer of the Mass'}
      style={{ ...btnReset, width:36, height:44, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, opacity: target ? 1 : 0.3, cursor: target ? 'pointer' : 'default' }}>
      {dir === 'prev' ? <IC.chevLeft /> : <IC.chevRight />}
    </button>
  );
  const flagBtn = (side, code) => (
    <button onClick={() => setOverlay({ type:'lang', side })}
      aria-label={`${state.panes === 1 ? '' : (isLandscape ? (side === 'top' ? 'Left ' : 'Right ') : (side === 'top' ? 'Top ' : 'Bottom '))}language: ${LANGS[code].en}. Change`}
      style={{ ...btnReset, width:42, height:36, display:'flex', alignItems:'center', justifyContent:'center' }}>
      <Flag code={code} />
    </button>
  );

  return (
    <div style={{ width:'100%', height:'100%', display:'flex', flexDirection:'column', background:t.headerBg, overflow:'hidden', position:'relative', '--pane-pad-bottom':'0px' }}>
      <div style={{ height:'var(--sat)', flexShrink:0 }} />
      <div style={{ flex:1, minHeight:0, display:'flex', flexDirection:'column', paddingLeft:'var(--sal)', paddingRight:'var(--sar)' }}>
        <div style={{ height:barH, flexShrink:0, display:'flex', alignItems:'center', gap:2, padding:'0 2px 0 4px', color:t.headerText, borderBottom:`1px solid ${onHeaderLine}` }}>
          {inMass && arrow('prev', prevId)}
          {inGuide ? (
            <button onClick={() => setOverlay({ type:'prayer' })} aria-label={`${GUIDE_LABELS[guide.id]}. Choose a prayer`}
              style={{ ...btnReset, minWidth:0, minHeight:44, padding:'0 10px', display:'flex', alignItems:'center', gap:8, textAlign:'left', flex:'0 1 auto' }}>
              <span style={{ minWidth:0 }}>
                <span style={{ display:'block', fontFamily: LANGS[tLang].plainTitles ? GARAMOND : CINZEL, fontSize: LANGS[tLang].plainTitles ? 18 : 15, fontWeight:600, letterSpacing:.5, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{guideTitle(guide.id, tLang)}</span>
                {guide.id === 'rosary' && <span style={{ display:'block', fontFamily: LANGS[tLang].plainTitles ? GARAMOND : CINZEL, fontSize: LANGS[tLang].plainTitles ? 13 : 10, letterSpacing: LANGS[tLang].plainTitles ? 0 : 1.2, textTransform: LANGS[tLang].plainTitles ? 'none' : 'uppercase', opacity:.85, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{setTitle(guide.set, tLang)}</span>}
              </span>
              <span style={{ flexShrink:0, display:'flex' }}><IC.chevDown /></span>
            </button>
          ) : (
          <button onClick={() => setOverlay({ type:'prayer' })} aria-label={`${titleOf(prayer, tLang)}. Choose a prayer`}
            style={{ ...btnReset, minWidth:0, minHeight:44, padding: inMass ? '0 4px' : '0 10px', display:'flex', alignItems:'center', gap:8, textAlign: inMass ? 'center' : 'left', flex: inMass ? 1 : '0 1 auto' }}>
            <span style={{ minWidth:0, flex: inMass ? 1 : '0 1 auto' }}>
              <span style={{ display:'block', fontFamily:titleFont(prayer, tLang), fontSize: LANGS[tLang].plainTitles ? 18 : 15, fontWeight:600, letterSpacing:.5, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{titleOf(prayer, tLang)}</span>
              {inMass && <span style={{ display:'block', fontFamily:CINZEL, fontSize:10, letterSpacing:1.5, textTransform:'uppercase', opacity:.85 }}>Mass · {index + 1} of {sequence.length}</span>}
              {!inMass && barSub && <span style={{ display:'block', fontFamily:GARAMOND, fontSize:13, fontStyle:'italic', lineHeight:1.15, opacity:.85, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{barSub}</span>}
            </span>
            {!inMass && <span style={{ flexShrink:0, display:'flex' }}><IC.chevDown /></span>}
          </button>
          )}
          {inMass && arrow('next', nextId)}
          {!inMass && <div style={{ flex:1 }} />}
          <div style={{ display:'flex', alignItems:'center', height:36, borderRadius:18, background:onHeader, border:`1px solid ${onHeaderLine}`, flexShrink:0, marginLeft:4 }}>
            {flagBtn('top', state.topLang)}
            {state.panes === 2 && (
              <>
                <button onClick={() => set({ topLang: state.bottomLang, bottomLang: state.topLang })} aria-label="Swap the two languages"
                  style={{ ...btnReset, width:28, height:36, display:'flex', alignItems:'center', justifyContent:'center', opacity:.85 }}>
                  <IC.swap />
                </button>
                {flagBtn('bottom', state.bottomLang)}
              </>
            )}
          </div>
          <button onClick={() => setOverlay({ type:'settings' })} aria-label="Settings: text size, theme, rotation"
            style={{ ...btnReset, width:40, height:44, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <IC.more />
          </button>
        </div>

        {inGuide ? (
          <GuideView t={t} guide={guide} nameLang={tLang} langs={[state.topLang, subLang(state)].filter(Boolean)} isLandscape={isLandscape}
            onStep={(step) => set({ guide: { ...guide, step } })}
            onFinish={() => set({ guide: { ...guide, step: 0 } })}
            renderText={(stepPrayer, onNext, onPrev, only) => (
              <SplitPrayerView t={t} prayer={stepPrayer} state={only ? { ...state, panes: 1, topLang: only } : state} isLandscape={isLandscape} next={null} onNext={onNext} onPrev={onPrev} />
            )} />
        ) : (
          <SplitPrayerView t={t} prayer={prayer} state={state} isLandscape={isLandscape}
            next={inMass && nextId ? titleOf(prayerById(nextId), tLang) : null}
            onNext={() => go(nextId)} onPrev={() => go(prevId)} />
        )}
      </div>
      <div style={{ height:'var(--sab)', flexShrink:0, background:t.paneB }} />

      {overlay?.type === 'prayer' && (
        <PrayerSheet t={t} state={state} onClose={() => setOverlay(null)}
          onPick={(prayerId, mode) => { set({ prayerId, mode }); setOverlay(null); }}
          onGuide={(id, setId) => { set({ mode: 'guide', guide: { id, set: setId, step: 0 } }); setOverlay(null); }} />
      )}
      {overlay?.type === 'lang' && (
        <LangSheet t={t} side={overlay.side} isLandscape={isLandscape} state={state} set={set} onClose={() => setOverlay(null)}
          onToggleFavorite={(code) => set({
            favorites: state.favorites.includes(code) ? state.favorites.filter((c) => c !== code) : [...state.favorites, code],
          })}
          onPick={(code) => {
            const mine = overlay.side === 'top' ? 'topLang' : 'bottomLang';
            const theirs = overlay.side === 'top' ? 'bottomLang' : 'topLang';
            // Picking the language already shown in the other pane swaps the two.
            set(state[theirs] === code ? { [mine]: code, [theirs]: state[mine] } : { [mine]: code });
            setOverlay(null);
          }} />
      )}
      {overlay?.type === 'settings' && (
        <Settings t={t} state={state} set={set} canLockRotation={canLockRotation} onClose={() => setOverlay(null)} />
      )}
    </div>
  );
}
