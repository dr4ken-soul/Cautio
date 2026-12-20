// Cautio demo video: deterministic timeline.
//
//   window.__setTime(t)  renders the exact frame state at t seconds
//   window.__ready      true once fonts and images are loaded
//
// No CSS animations and no time-based JS: every element is placed from t, so
// any frame can be rendered alone at any speed. 1920x1080, 30fps, 120 BPM
// (beat 0.5s, bar 2s).

const FPS = 30;
const PAPER = '#F5F2EB';
const INK = '#1C1B19';
const CLEAR = '#2F5D50';
const REVIEW = '#806020';
const STOP = '#8E3B32';

const scene = document.getElementById('scene');
const chipEl = document.getElementById('chip');
const capEl = document.getElementById('caption');

// ---------- easing ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const linear = (x) => x;
const expoOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
const cubicOut = (x) => 1 - Math.pow(1 - x, 3);
const quartInOut = (x) => (x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2);
const backOut = (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };

/** progress of t through [a, b], eased */
const p = (t, a, b, ease = cubicOut) => ease(clamp((t - a) / (b - a)));

// ---------- tiny DOM builder ----------
function el(tag, style = {}, html = '') {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  if (html) node.innerHTML = html;
  return node;
}
function text(tag, str, style = {}) {
  const node = el(tag, style);
  node.textContent = str;
  return node;
}

// ---------- assets ----------
const A = '../assets/ui/';
const IMG = {
  landing: A + 's1-landing.png',
  appEmpty: A + 's2-app-empty.png',
  appTyped: A + 's3-app-typed.png',
  match: A + 's4-app-result-match-viewport.png',
  stop: A + 's5-app-result-stop-viewport.png',
  review: A + 's6-app-result-review-viewport.png',
  history: A + 's8-history.png',
  signin: A + 's9-signin.png',
  preSend: A + 'pre-send-opay-100.jpg',
};

// ---------- scenes ----------
// Each scene returns a DOM subtree already positioned for time t.
// Scenes are absolutely positioned layers; show() decides which are visible.

function panel(url, imgSrc, style, opts = {}) {
  // opts.focus: { x, y, w, h } in source-image pixels. The panel shows that
  // region at a readable scale instead of the whole page shrunk to nothing.
  const wrap = el('div', { position: 'absolute', ...style });
  wrap.className = 'panel';
  if (!opts.chrome) {
    wrap.style.border = 'none';
    wrap.style.boxShadow = 'none';
    wrap.style.background = 'transparent';
  } else {
    const bar = el('div', {});
    bar.className = 'bar';
    bar.appendChild(el('i'));
    bar.appendChild(el('i'));
    bar.appendChild(el('i'));
    bar.appendChild(text('span', url));
    wrap.appendChild(bar);
  }
  const box = el('div', { position: 'relative', overflow: 'hidden' });
  wrap.appendChild(box);
  const img = el('img', {});
  img.src = imgSrc;
  img.loading = 'eager';
  if (opts.focus) {
    const { x, y, w, h } = opts.focus;
    const scale = (opts.scale || 1);
    img.style.position = 'absolute';
    img.style.left = `${-x * scale}px`;
    img.style.top = `${-y * scale}px`;
    img.style.width = `${opts.naturalW * scale}px`;
    img.style.height = 'auto';
    box.style.width = `${w * scale}px`;
    box.style.height = `${h * scale}px`;
  } else {
    img.style.display = 'block';
    img.style.width = '100%';
    img.style.height = 'auto';
  }
  box.appendChild(img);
  return wrap;
}

// natural sizes of the captures (2x device scale)
const NAT = { full: [2880, 1800] };

function caption(str) {
  capEl.textContent = str;
}

function chip(str) {
  chipEl.textContent = str;
}

// S0 Hook: 0-6s. Pre-send screenshot in a phone, headline right, red box on the name.
function sceneHook(t) {
  const layer = el('div', {});
  layer.className = 'layer';
  const phone = el('div', { left: '150px', top: '190px', transform: `translateY(${(1 - p(t, 0.2, 0.8)) * 30}px)` });
  phone.className = 'phone';
  const img = el('img', {});
  img.src = IMG.preSend;
  phone.appendChild(img);
  layer.appendChild(phone);

  // red hairline box over the recipient name row (measured: y 175-215 of 1474, scaled 1.5x)
  const boxProg = p(t, 1.0, 1.2, expoOut);
  const phoneScale = (470 - 24) / 720;  // rendered width / source width
  const boxTop = 190 + 160 * phoneScale;  // name text measured at y 166-181 in the 720x1474 source
  const box = el('div', {
    position: 'absolute', left: `${150 + 12 + 96 * phoneScale}px`, top: `${boxTop - 6}px`,
    width: `${380 * phoneScale * boxProg}px`, height: `${32 * phoneScale}px`,
    border: `2px solid ${STOP}`, borderRadius: '4px', opacity: boxProg,
  });
  layer.appendChild(box);

  // headline: one block, per-word spans with real spaces preserved
  const head = el('div', { position: 'absolute', left: '760px', top: '330px', width: '1030px',
    fontSize: '104px', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: '1.0' });
  const words = 'The money leaves before you check the name.'.split(' ');
  words.forEach((w, i) => {
    const pr = p(t, 0.4 + i * 0.12, 0.9 + i * 0.12, expoOut);
    const span = text('span', w, {
      display: 'inline-block', color: w === 'name.' ? STOP : INK,
      opacity: pr, transform: `translateY(${(1 - pr) * 26}px)`,
    });
    head.appendChild(span);
    if (i < words.length - 1) head.appendChild(document.createTextNode(' '));
  });
  layer.appendChild(head);
  return layer;
}

// S1 Setup: 6-20s. Pre-send card large, account line, then hero headline and CTA.
function sceneSetup(t) {
  const layer = el('div', {});
  layer.className = 'layer';
  // phone card scales from its hook position
  const scale = 1 + 0.25 * p(t, 6, 7.5, quartInOut) - 0.25 * p(t, 10, 11.5, quartInOut);
  const phone = el('div', {
    left: `${150 + 20 * p(t, 6, 7.5)}px`, top: `${190 + 10 * p(t, 6, 7.5)}px`,
    transform: `scale(${scale})`, transformOrigin: 'top left',
  });
  phone.className = 'phone';
  const img = el('img', {});
  img.src = IMG.preSend;
  phone.appendChild(img);
  layer.appendChild(phone);

  // account-number highlight line
  const hl = p(t, 8, 8.5, expoOut);
  layer.appendChild(el('div', {
    position: 'absolute', left: '168px', top: '560px', height: '3px', width: `${300 * hl}px`,
    background: INK, opacity: 0.85,
  }));

  // right column: eyebrow, hero, meta
  const col = el('div', { position: 'absolute', left: '900px', top: '300px', width: '900px' });
  const eye = text('div', 'CAUTIO  /  BEFORE YOU SEND', {});
  eye.className = 'eyebrow';
  eye.style.opacity = p(t, 7, 7.6);
  col.appendChild(eye);

  const heroLines = ['Check the', 'name before', 'the money leaves.'];
  heroLines.forEach((line, i) => {
    const pr = p(t, 7.4 + i * 0.35, 8.0 + i * 0.35, expoOut);
    const h = text('div', line, {
      fontSize: '88px', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: '0.98', marginTop: i === 0 ? '26px' : '0',
      opacity: pr, transform: `translateY(${(1 - pr) * 24}px)`,
    });
    col.appendChild(h);
  });

  const meta = text('div', 'Paste the alert. See the reason. Decide.', {});
  meta.className = 'meta';
  meta.style.marginTop = '34px';
  meta.style.opacity = p(t, 8.6, 9.2) * 0.7;
  col.appendChild(meta);
  layer.appendChild(col);
  return layer;
}

// S2 Paste: 20-32s. Panel with the real app, typed alert.
function scenePaste(t) {
  const layer = el('div', {});
  layer.className = 'layer';
  const zoom = 1 + 0.08 * p(t, 20, 32, quartInOut);
  const wrap = el('div', { position: 'absolute', inset: '0', transform: `scale(${zoom})`, transformOrigin: '30% 40%' });
  const panelStyle = { left: '134px', top: '110px', width: '1652px' };
  wrap.appendChild(panel('cautio-nine.vercel.app/app', IMG.appEmpty, { ...panelStyle, height: '820px' }, { chrome: true }));
  layer.appendChild(wrap);

  // typed overlay: a mono text block over the textarea area
  const full = 'Transfer successful\nNGN 100.00 credited\nRecipient: OLUWATOBILOBA AGBEDE\nAccount: 8105673062\nBank: OPAY 3';
  const chars = Math.floor(full.length * p(t, 21, 28, linear));
  const typed = full.slice(0, chars);
  const block = el('div', {
    position: 'absolute', left: '200px', top: '470px', width: '1150px', fontFamily: 'var(--mono)',
    fontSize: '30px', lineHeight: '1.55', whiteSpace: 'pre-wrap', color: INK, opacity: 0.92,
  });
  block.textContent = typed;
  layer.appendChild(block);

  // cursor press on Check
  const press = p(t, 29, 29.25, expoOut) * (1 - p(t, 29.5, 29.75));
  layer.appendChild(el('div', {
    position: 'absolute', left: '1190px', top: '640px', width: '18px', height: '18px', borderRadius: '50%',
    background: INK, transform: `scale(${1 - 0.15 * press})`, opacity: p(t, 28.5, 29),
  }));
  return layer;
}

// S3 Read: 32-44s. Fields land one by one.
function sceneRead(t) {
  const layer = el('div', {});
  layer.className = 'layer';
  const panelStyle = { left: '134px', top: '110px', width: '1652px' };
  layer.appendChild(panel('cautio-nine.vercel.app/app', IMG.appTyped, { ...panelStyle, height: '820px' }, { chrome: true }));

  const fields = ['ACCOUNT NUMBER', 'BANK', 'AMOUNT', 'RECIPIENT NAME'];
  fields.forEach((f, i) => {
    const pr = p(t, 33 + i * 0.9, 33.5 + i * 0.9, expoOut);
    const row = el('div', {
      position: 'absolute', left: '200px', top: `${470 + i * 74}px`, display: 'flex', gap: '24px', alignItems: 'baseline',
      opacity: pr * 0.9, transform: `translateX(${(1 - pr) * -16}px)`,
      fontFamily: 'var(--mono)', fontSize: '28px',
    });
    row.appendChild(text('span', f, { letterSpacing: '0.14em', opacity: 0.6 }));
    row.appendChild(text('span', i === 0 ? '8105673062' : i === 1 ? 'OPAY 3' : i === 2 ? 'NGN 100.00' : 'OLUWATOBILOBA AGBEDE', {}));
    layer.appendChild(row);
  });
  return layer;
}

// S4 Match: 44-58s. The verdict rows + Clear card.
function sceneMatch(t) {
  const layer = el('div', {});
  layer.className = 'layer';
  const zoom = 1 + 0.05 * p(t, 44, 58, quartInOut);
  const wrap = el('div', { position: 'absolute', inset: '0', transform: `scale(${zoom})`, transformOrigin: '50% 50%' });
  wrap.appendChild(panel('cautio-nine.vercel.app/app', IMG.match, { left: '134px', top: '150px' }, {
    focus: { x: 560, y: 1000, w: 1760, h: 700 }, scale: 0.9, naturalW: 2880,
  }));
  layer.appendChild(wrap);

  // spotlight ring on the verdict word (inside the focused crop)
  const ring = p(t, 47.5, 48, expoOut);
  layer.appendChild(el('div', {
    position: 'absolute', left: '236px', top: '462px', width: '810px', height: '90px', border: `2px solid ${CLEAR}`,
    borderRadius: '6px', opacity: ring * 0.9,
  }));

  // registered name callout
  const call = p(t, 50, 50.5, expoOut);
  const box = el('div', {
    position: 'absolute', right: '134px', top: '250px', padding: '26px 30px', background: '#fff',
    border: '1px solid rgba(28,27,25,0.18)', opacity: call, transform: `translateY(${(1 - call) * 18}px)`,
    fontFamily: 'var(--mono)', fontSize: '26px', lineHeight: '1.5', boxShadow: '0 20px 60px rgba(28,27,25,0.14)',
  });
  box.innerHTML = `<div style="opacity:.6;letter-spacing:.14em;font-size:20px">BANK SAYS</div>
<div style="margin-top:6px">OLUWATOBILOBA AGBEDE</div>
<div style="opacity:.6;letter-spacing:.14em;font-size:20px;margin-top:10px">YOU TYPED</div>
<div style="margin-top:6px">OLUWATOBILOBA AGBEDE</div>`;
  layer.appendChild(box);
  return layer;
}

// S5 Stop: 58-70s. Same layout, failed row, Stop card.
function sceneStop(t) {
  const layer = el('div', {});
  layer.className = 'layer';
  layer.appendChild(panel('cautio-nine.vercel.app/app', IMG.stop, { left: '134px', top: '150px' }, {
    focus: { x: 560, y: 1000, w: 1760, h: 700 }, scale: 0.9, naturalW: 2880,
  }));

  const flash = 1 - p(t, 62, 62.6);
  layer.appendChild(el('div', { position: 'absolute', inset: '0', background: STOP, opacity: flash * 0.08 }));

  const ring = p(t, 61.5, 62, expoOut);
  layer.appendChild(el('div', {
    position: 'absolute', left: '690px', top: '700px', width: '540px', height: '190px', border: `2px solid ${STOP}`,
    borderRadius: '6px', opacity: ring * 0.9,
  }));

  const reason = p(t, 64, 64.6, expoOut);
  layer.appendChild(text('div', 'The name does not match this account.', {
    position: 'absolute', right: '134px', top: '812px', width: '520px', padding: '24px 28px', background: '#fff',
    border: '1px solid rgba(28,27,25,0.18)', fontFamily: 'var(--mono)', fontSize: '26px', lineHeight: '1.5',
    opacity: reason, transform: `translateY(${(1 - reason) * 18}px)`, boxShadow: '0 20px 60px rgba(28,27,25,0.14)',
  }));
  return layer;
}

// S6 Pressure: 70-80s. Review, matched pressure words highlighted.
function scenePressure(t) {
  const layer = el('div', {});
  layer.className = 'layer';
  layer.appendChild(panel('cautio-nine.vercel.app/app', IMG.review, { left: '134px', top: '150px' }, {
    focus: { x: 560, y: 1000, w: 1760, h: 700 }, scale: 0.9, naturalW: 2880,
  }));
  const words = ['URGENT', 'last chance', 'Send now'];
  words.forEach((w, i) => {
    const pr = p(t, 72 + i * 0.7, 72.3 + i * 0.7, expoOut);
    layer.appendChild(text('span', w, {
      position: 'absolute', right: '134px', top: `${250 + i * 76}px`, padding: '10px 18px',
      fontFamily: 'var(--mono)', fontSize: '28px', background: 'rgba(128,96,32,0.18)', color: REVIEW,
      opacity: pr, transform: `translateY(${(1 - pr) * 12}px)`,
    }));
  });
  return layer;
}

// S7 API: 80-92s. Terminal, real output.
function sceneApi(t) {
  const layer = el('div', {});
  layer.className = 'layer ground-dark';
  const term = el('div', { left: '134px', top: '180px', width: '1652px' });
  term.className = 'term';
  const cmd = `curl -s -X POST https://cautio-nine.vercel.app/api/check/account \\
  -H 'Content-Type: application/json' \\
  -d '{"recipientName":"OLUWATOBILOBA AGBEDE",\\
       "accountNumber":"8105673062","bankCode":"999992"}'`;
  const resp1 = `{"result":"match","row":"Matched"}`;
  const cmd2 = `# same account, wrong name
-d '{"recipientName":"ADEBAYO ADEOLA",...}'`;
  const resp2 = `{"result":"no_match","row":"Failed"}`;

  const typed1 = Math.floor(cmd.length * p(t, 80.5, 84, linear));
  const r1 = p(t, 84.3, 84.6, expoOut);
  const typed2 = Math.floor(cmd2.length * p(t, 86, 88, linear));
  const r2 = p(t, 88.3, 88.6, expoOut);

  const line1 = el('div', {});
  line1.innerHTML = `<span class="p">$ </span>${escapeHtml(cmd.slice(0, typed1))}`;
  term.appendChild(line1);

  if (r1 > 0) {
    const out = el('div', { opacity: r1, marginTop: '10px' });
    out.innerHTML = `<span class="ok">${escapeHtml(resp1)}</span>`;
    term.appendChild(out);
  }
  if (typed2 > 0) {
    const l2 = el('div', { marginTop: '26px', opacity: 0.9 });
    l2.innerHTML = `<span class="p">$ </span>${escapeHtml(cmd2.slice(0, typed2))}`;
    term.appendChild(l2);
  }
  if (r2 > 0) {
    const out2 = el('div', { opacity: r2, marginTop: '10px' });
    out2.innerHTML = `<span class="no">${escapeHtml(resp2)}</span>`;
    term.appendChild(out2);
  }
  layer.appendChild(term);

  // caret
  const blink = Math.floor(t * 2) % 2 === 0 ? 1 : 0;
  if (typed1 > 0 && t < 84.5) {
    const lastLine = cmd.slice(0, typed1).split('\n').pop();
    const lineIdx = cmd.slice(0, typed1).split('\n').length - 1;
    layer.appendChild(el('div', {
      position: 'absolute', left: `${172 + lastLine.length * 18.1}px`, top: `${220 + lineIdx * 48.6}px`,
      width: '16px', height: '34px', background: '#E8E4DA', opacity: blink * 0.7,
    }));
  }
  return layer;
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// S8 History: 92-102s. Real history page.
function sceneHistory(t) {
  const layer = el('div', {});
  layer.className = 'layer';
  layer.appendChild(panel('cautio-nine.vercel.app/app/history', IMG.history, { left: '134px', top: '110px', width: '1652px', height: '820px' }, { chrome: true }));
  const pr = p(t, 94, 94.6, expoOut);
  layer.appendChild(text('div', 'Saved checks live here, and only you can read them.', {
    position: 'absolute', right: '134px', top: '250px', width: '520px', padding: '24px 28px', background: '#fff',
    border: '1px solid rgba(28,27,25,0.18)', fontFamily: 'var(--mono)', fontSize: '26px', lineHeight: '1.5',
    opacity: pr, transform: `translateY(${(1 - pr) * 18}px)`, boxShadow: '0 20px 60px rgba(28,27,25,0.14)',
  }));
  return layer;
}

// S9 Architecture and scope: 102-130s. Dark, 3 nodes, then the scope list.
function sceneArchitecture(t) {
  const layer = el('div', {});
  layer.className = 'layer ground-dark';

  // nodes draw in sequence
  const nodes = [
    { x: 300, y: 220, title: 'NEXT.JS ON VERCEL', sub: 'the app: UI, API routes' },
    { x: 1160, y: 150, title: 'SUPABASE', sub: 'auth, saved_checks, RLS' },
    { x: 1160, y: 330, title: 'MONNIFY SANDBOX', sub: 'bank name enquiry' },
    { x: 1160, y: 510, title: 'VISION MODEL', sub: 'reads the alert' },
  ];
  nodes.forEach((nd, i) => {
    const pr = p(t, 103 + i * 1.2, 103.6 + i * 1.2, expoOut);
    const node = el('div', { left: `${nd.x}px`, top: `${nd.y}px`, width: '470px', opacity: pr, transform: `translateY(${(1 - pr) * 16}px)` });
    node.className = 'node';
    node.innerHTML = `<b>${nd.title}</b><i>${nd.sub}</i>`;
    layer.appendChild(node);
    if (i > 0) {
      const wp = p(t, 103.6 + i * 1.2, 104.2 + i * 1.2, quartInOut);
      const x0 = nd.x, y0 = nd.y + 40, x1 = 770, y1 = 300;
      const len = Math.hypot(x1 - x0, y1 - y0);
      const angle = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
      layer.appendChild(el('div', {
        position: 'absolute', left: `${x0}px`, top: `${y0}px`, width: `${len * wp}px`, height: '1px',
        background: i === 2 ? 'rgba(156,199,168,0.8)' : 'rgba(245,242,235,0.35)', transform: `rotate(${angle}deg)`,
        transformOrigin: '0 0',
      }));
    }
  });

  // scope list
  const items = [
    ['Name check', 'Monnify sandbox today. Live keys drop in.'],
    ['Verdicts', 'Rules you can read, not a black box.'],
    ['Money', 'It never moves funds.'],
    ['Screenshot', 'Read, then discarded. Never stored.'],
    ['Inbox', 'No SMS or email access. You paste.'],
  ];
  const wrap = el('div', { left: '134px', top: '660px', width: '1652px', opacity: p(t, 112, 112.6, expoOut) });
  wrap.className = 'scope';
  items.forEach(([k, v], i) => {
    const pr = p(t, 112.6 + i * 1.4, 113.2 + i * 1.4, expoOut);
    const row = el('div', { opacity: pr, transform: `translateY(${(1 - pr) * 10}px)` });
    row.className = 'item';
    row.innerHTML = `<span class="term-name">${k}</span><span class="plain">${v}</span>`;
    wrap.appendChild(row);
  });
  layer.appendChild(wrap);
  return layer;
}

// S10 Endcard: 130-150s. Claim, URL, repo, restraint, logo last.
function sceneEndcard(t) {
  const layer = el('div', {});
  layer.className = 'layer';
  const center = el('div', { position: 'absolute', left: '0', right: '0', top: '250px', textAlign: 'center' });

  const lines = ['Check the name', 'before the money leaves.'];
  lines.forEach((line, i) => {
    const pr = p(t, 130.5 + i * 0.5, 131.1 + i * 0.5, expoOut);
    center.appendChild(text('div', line, {
      fontSize: '84px', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: '1.02',
      opacity: pr, transform: `translateY(${(1 - pr) * 22}px)`,
    }));
  });

  const urlPr = p(t, 133, 133.8, expoOut);
  center.appendChild(text('div', 'cautio-nine.vercel.app', {
    fontFamily: 'var(--mono)', fontSize: '44px', marginTop: '44px', letterSpacing: '0.02em',
    opacity: urlPr, clipPath: `inset(0 ${(1 - urlPr) * 100}% 0 0)`,
  }));
  const repoPr = p(t, 134, 134.8, expoOut);
  center.appendChild(text('div', 'github.com/dr4ken-soul/Cautio', {
    fontFamily: 'var(--mono)', fontSize: '26px', marginTop: '16px', opacity: repoPr * 0.65,
  }));
  const restraint = p(t, 136, 136.8, expoOut);
  center.appendChild(text('div', 'It does not move money, and it does not keep your screenshot.', {
    fontSize: '28px', marginTop: '40px', opacity: restraint * 0.75,
  }));
  layer.appendChild(center);

  // logo builds last: scale in with a small overshoot
  const logoPr = p(t, 138, 138.8, backOut);
  const logo = el('div', {
    position: 'absolute', left: '900px', top: '760px', width: '120px', height: '120px',
    transform: `scale(${logoPr})`, transformOrigin: 'center', opacity: clamp(logoPr * 2),
  });
  logo.className = 'logo';
  layer.appendChild(logo);
  return layer;
}

// ---------- schedule ----------
const SCENES = [
  { start: 0, end: 6, build: sceneHook, chip: '', cap: () => '' },
  { start: 6, end: 20, build: sceneSetup, chip: '', cap: () => 'A REAL BANK ALERT' },
  { start: 20, end: 32, build: scenePaste, chip: '01 PASTE', cap: () => 'PASTE THE ALERT' },
  { start: 32, end: 44, build: sceneRead, chip: '02 READ', cap: () => 'FIELDS EXTRACTED' },
  { start: 44, end: 58, build: sceneMatch, chip: '03 BANK CHECK', cap: () => 'BANK SAYS THE NAME' },
  { start: 58, end: 70, build: sceneStop, chip: '04 VERDICT', cap: () => 'NO MATCH: STOP' },
  { start: 70, end: 80, build: scenePressure, chip: '05 PRESSURE', cap: () => 'PRESSURE WORDS: REVIEW' },
  { start: 80, end: 92, build: sceneApi, chip: '06 API', cap: () => 'LIVE API, REAL OUTPUT' },
  { start: 92, end: 102, build: sceneHistory, chip: '07 HISTORY', cap: () => 'YOUR HISTORY, YOUR CALL' },
  { start: 102, end: 130, build: sceneArchitecture, chip: '08 SCOPE', cap: (t) => (t < 112 ? 'UNDER THE HOOD' : 'HONEST SCOPE') },
  { start: 130, end: 150, build: sceneEndcard, chip: '', cap: () => '' },
];

window.__setTime = (t) => {
  scene.innerHTML = '';
  const active = SCENES.find((s) => t >= s.start && t < s.end) || SCENES[SCENES.length - 1];
  const layer = active.build(t);
  // ambient life: every scene drifts and breathes slightly, so no hold is dead
  const drift = 1 + 0.004 * Math.sin(t * 0.5) + 0.006 * ((t - active.start) / (active.end - active.start));
  layer.style.transformOrigin = '50% 50%';
  layer.style.transform = `scale(${drift})`;
  scene.appendChild(layer);
  chip(active.chip);
  // the step chip breathes with the beat (120 BPM)
  const beat = 1 + 0.012 * Math.pow(1 - ((t * 2) % 1), 4);
  chipEl.style.transform = `scale(${beat})`;
  caption(active.cap(t));
};

window.__ready = false;
Promise.all([
  document.fonts.load('700 100px "Instrument Sans"'),
  document.fonts.load('400 30px "IBM Plex Mono"'),
  ...Object.values(IMG).map((src) => new Promise((res) => {
    const im = new Image();
    im.onload = res;
    im.onerror = res;
    im.src = src;
  })),
]).then(() => {
  window.__setTime(0);
  window.__ready = true;
});
