// Deterministic still renderer for the Cautio demo video.
//
// Loads demo.html in real Chromium (Playwright), sets window.__t to an exact
// time, waits for fonts and images, and screenshots at 1920x1080.
//
//   node render_stills.cjs 2.0 12.5 30   -> out/still-002.00.png ...
//   node render_stills.cjs --all         -> the stills listed in STILLS
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const W = 1920;
const H = 1080;

// Frames for the stills gate (seconds).
const STILLS = {
  hook: 3.0,
  match: 50.0,
  stop: 65.0,
  endcard: 140.0,
  terminal: 86.0,
};

async function render(times, { prefix = 'still', outDir = OUT } = {}) {
  fs.mkdirSync(outDir, { recursive: true });
  // file:// blocks CSS mask url() fetches (CORS), so serve the folder over HTTP
  const http = require('http');
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.wav': 'audio/wav' };
  const server = http.createServer((req, res) => {
    const file = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((r) => server.listen(4173, '127.0.0.1', r));

  const browser = await chromium.launch({ args: ['--force-device-scale-factor=1'] });
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://127.0.0.1:4173/src/demo.html');
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
  for (const t of times) {
    await page.evaluate((tt) => { window.__setTime(tt); }, t);
    await page.waitForTimeout(160); // paint + any image decode
    const name = `${prefix}-${t.toFixed(2).padStart(6, '0')}.png`;
    await page.screenshot({ path: path.join(outDir, name) });
    console.log('still', name);
  }
  await browser.close();
  server.close();
  if (errors.length) {
    console.error('PAGE ERRORS:\n' + errors.join('\n'));
    process.exit(1);
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === '--all') {
    await render(Object.values(STILLS), { prefix: 'still' });
  } else {
    const times = args.map(Number).filter((n) => Number.isFinite(n));
    if (!times.length) {
      console.error('usage: node render_stills.cjs <seconds...> | --all');
      process.exit(1);
    }
    await render(times, { prefix: 'still' });
  }
}

module.exports = { render, STILLS, W, H };

if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
