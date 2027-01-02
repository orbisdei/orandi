// The guided screen: a picture of the beads, the prayer of the current bead, and Continue.
import React from 'react';
import { beadLayout, buildSteps, isShown, prayerForStep, stepName } from './guides.js';
import { LANGS, hasLang } from './languages.js';

const CINZEL = 'Cinzel, serif';
const btnReset = { border:'none', background:'none', cursor:'pointer', padding:0, margin:0, font:'inherit', color:'inherit' };

const RADIUS = { small: 3.5, large: 5.2 };

// ═══════════════════════════════════════════════════════
// BEADS — prayed ones filled, the current one ringed, the rest open
// ═══════════════════════════════════════════════════════
export function Beads({ t, steps, index, lying }) {
  const layout = React.useMemo(() => beadLayout(lying), [lying]);
  const { W, H, cx, cy, rx, ry, beads } = layout;

  // The last step said on each bead tells whether the bead is behind us.
  const lastUse = React.useMemo(() => {
    const m = {};
    steps.forEach((s, i) => { if (!s.bead.includes('|')) m[s.bead] = i; });
    return m;
  }, [steps]);

  const current = steps[index].bead;
  const ending = index === steps.length - 1;
  let spot;
  if (current.includes('|')) {
    const [a, b] = current.split('|').map((n) => beads[n]);
    spot = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, r: 5.5, chain: true };
  } else {
    const b = beads[current];
    spot = { x: b.x, y: b.y, r: b.size === 'small' ? 8 : b.size === 'large' ? 10 : 12.5 };
  }

  const done = (name) => lastUse[name] != null && (lastUse[name] < index || (ending && name !== 'cross'));
  const fillOf = (name) => (name === current ? t.accent : done(name) ? t.accent : t.paneA);
  const opacityOf = (name) => (name === current ? 1 : done(name) ? 0.5 : 1);
  const cross = beads.cross;
  const medal = beads.medal;
  const arm = 7;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet"
      style={{ display:'block', width:'100%', height:'100%' }}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={t.divider} strokeWidth="1" />
      <line x1={medal.x} y1={medal.y} x2={cross.x} y2={cross.y} stroke={t.divider} strokeWidth="1" />

      <circle cx={spot.x} cy={spot.y} r={spot.r + 4} fill={t.accent} opacity="0.28" />
      <circle cx={spot.x} cy={spot.y} r={spot.r} fill={spot.chain ? t.accent : 'none'} stroke={t.accent} strokeWidth="1.8" />

      {Object.entries(beads).map(([name, b]) => {
        if (b.size === 'cross') {
          const col = name === current || done(name) ? t.accent : t.textMuted;
          // The cross points away from the beads: to the left when lying, downward when upright.
          const long = lying ? [[b.x - arm - 3, b.y], [b.x + arm, b.y]] : [[b.x, b.y - arm], [b.x, b.y + arm + 3]];
          const short = lying ? [[b.x + 1, b.y - 5], [b.x + 1, b.y + 5]] : [[b.x - 5, b.y - 1], [b.x + 5, b.y - 1]];
          return (
            <g key={name} stroke={col} strokeWidth="2.6" strokeLinecap="round" opacity={opacityOf(name)}>
              <line x1={long[0][0]} y1={long[0][1]} x2={long[1][0]} y2={long[1][1]} />
              <line x1={short[0][0]} y1={short[0][1]} x2={short[1][0]} y2={short[1][1]} />
            </g>
          );
        }
        if (b.size === 'medal') {
          return <ellipse key={name} cx={b.x} cy={b.y} rx={lying ? 5.5 : 7} ry={lying ? 7 : 5.5}
            fill={fillOf(name)} fillOpacity={opacityOf(name)} stroke={t.textMuted} strokeWidth="1.2" />;
        }
        return <circle key={name} cx={b.x} cy={b.y} r={RADIUS[b.size]}
          fill={fillOf(name)} fillOpacity={opacityOf(name)} stroke={t.textMuted} strokeWidth="1.1" />;
      })}
    </svg>
  );
}

// ═══════════════════════════════════════════════════════
// GUIDED VIEW
// ═══════════════════════════════════════════════════════
// renderText(prayer, onNext, onPrev, only) draws the prayer in the chosen languages, or in `only`.
export function GuideView({ t, guide, nameLang, langs, isLandscape, onStep, onFinish, renderText }) {
  // guide.step counts all steps, so the place is kept when a change of language hides or shows one.
  const all = buildSteps(guide.id, guide.set);
  const steps = all.filter((s) => isShown(s, langs));
  const at = Math.min(Math.max(0, guide.step), all.length - 1);
  const found = steps.findIndex((s) => all.indexOf(s) >= at);
  const index = found < 0 ? steps.length - 1 : found;
  const goTo = (i) => onStep(all.indexOf(steps[i]));
  const step = steps[index];
  const isLast = index === steps.length - 1;
  // A prayer that only one of the two languages has is shown once, in that language, not twice.
  const prayer = prayerForStep(step);
  const lacking = langs.filter((c) => !hasLang(prayer, c));
  const advance = () => { if (!isLast) goTo(index + 1); };
  const back = () => { if (index > 0) goTo(index - 1); };

  const name = stepName(step, nameLang);
  const count = step.of ? ` ${step.n} of ${step.of}` : '';
  const caption = (
    <div aria-live="polite" style={{ padding: isLandscape ? '6px 8px 0' : '0 14px 7px', textAlign:'center', fontFamily:CINZEL, color:t.text, lineHeight:1.3 }}>
      <div style={{ fontSize:13, fontWeight:600, letterSpacing:.4 }}>
        {name}<span style={{ color:t.accent, whiteSpace:'nowrap' }}>{count}</span>
      </div>
      <div style={{ fontSize:10, letterSpacing:1.4, textTransform:'uppercase', color:t.textMuted, marginTop:2 }}>
        {[step.part, step.optional ? 'Optional' : null, lacking.length === 1 && langs.length === 2 ? `No ${LANGS[lacking[0]].en} text yet` : null, `Step ${index + 1} of ${steps.length}`].filter(Boolean).join(' · ')}
      </div>
    </div>
  );

  const buttons = (
    <div style={{ flexShrink:0, display:'flex', gap:10, padding:'8px 12px', background:t.barBg, borderTop:`1px solid ${t.rowBorder}` }}>
      <button onClick={back} disabled={index === 0} aria-label="Back one step" style={{
        ...btnReset, width:64, minHeight:50, borderRadius:25, border:`1px solid ${t.rowBorder}`, color:t.text,
        fontFamily:CINZEL, fontSize:12, fontWeight:600, opacity: index === 0 ? 0.35 : 1, cursor: index === 0 ? 'default' : 'pointer',
      }}>Back</button>
      <button onClick={isLast ? onFinish : advance} style={{
        ...btnReset, flex:1, minHeight:50, borderRadius:25, background:t.accent, color:t.appBg,
        fontFamily:CINZEL, fontSize:15, fontWeight:600, letterSpacing:1.5, textTransform:'uppercase',
      }}>{isLast ? 'Start again' : 'Continue'}</button>
    </div>
  );

  const text = renderText(prayer, advance, back, lacking.length === 1 && langs.length === 2 ? langs.find((c) => !lacking.includes(c)) : null);

  if (isLandscape) {
    return (
      <div style={{ flex:1, minHeight:0, display:'flex', background:t.paneA }}>
        <div style={{ width:'30%', maxWidth:230, minWidth:150, flexShrink:0, display:'flex', flexDirection:'column', borderRight:`1px solid ${t.rowBorder}` }}>
          {caption}
          <div style={{ flex:1, minHeight:0, padding:'2px 6px 6px' }}><Beads t={t} steps={steps} index={index} lying={false} /></div>
        </div>
        <div style={{ flex:1, minWidth:0, display:'flex', flexDirection:'column' }}>
          {text}
          {buttons}
        </div>
      </div>
    );
  }
  return (
    <div style={{ flex:1, minHeight:0, display:'flex', flexDirection:'column', background:t.paneA }}>
      <div style={{ flexShrink:0, borderBottom:`1px solid ${t.rowBorder}` }}>
        <div style={{ height:104, maxWidth:420, margin:'0 auto', padding:'2px 8px 0', boxSizing:'border-box' }}>
          <Beads t={t} steps={steps} index={index} lying />
        </div>
        {caption}
      </div>
      {text}
      {buttons}
    </div>
  );
}
