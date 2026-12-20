// Render every frame of the Cautio demo video (150s at 30fps = 4500 frames),
// one deterministic PNG per frame, then let ffmpeg encode.
//
//   node scripts/render_frames.cjs            -> out/frames/000000.png ...
//   node scripts/render_frames.cjs 0 300      -> optional frame range [from, to)
const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'out', 'frames');
const W = 1920;
const H = 1080;
const FPS = 30;
const DURATION = 150;

async function main() {
  const from = Number(process.argv[2] || 0);
  const to = Number(process.argv[3] || DURATION * FPS);
  fs.mkdirSync(OUT, { recursive: true });

  const types = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.wav': 'audio/wav' };
  const server = http.createServer((req, res) => {
    const file = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((r) => server.listen(4173, '127.0.0.1', r));

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('http://127.0.0.1:4173/src/demo.html');
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });

  const t0 = Date.now();
  for (let f = from; f < to; f++) {
    await page.evaluate((tt) => { window.__setTime(tt); }, f / FPS);
    await page.screenshot({ path: path.join(OUT, `${String(f).padStart(6, '0')}.png`) });
    if ((f - from) % 300 === 0) {
      const rate = (f - from + 1) / ((Date.now() - t0) / 1000);
      console.log(`frame ${f} (${rate.toFixed(1)} fps render)`);
    }
  }
  await browser.close();
  server.close();
  if (errors.length) {
    console.error('PAGE ERRORS:\n' + errors.join('\n'));
    process.exit(1);
  }
  console.log(`done ${from}..${to} in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}

main().catch((e) => { console.error(e); process.exit(1); });
