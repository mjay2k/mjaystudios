// Screenshot the Kentucky Dom site at phone + desktop widths.
// usage: node scripts/shoot-kyd.mjs [route-filter] [outdir] [base]
//   base defaults to the path-prefixed preview, http://localhost:3000/kyd.
//   Pass http://kyd.localhost:3000 to shoot it the way kentuckydom.com serves it.
import puppeteer from 'puppeteer';
import { mkdirSync } from 'fs';

const filter = process.argv[2] ?? '';
const OUT = process.argv[3] ?? '/tmp/kyd-shots';
const BASE = (process.argv[4] ?? 'http://localhost:3000/kyd').replace(/\/$/, '');
mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: 'new',
  args: ['--no-sandbox'],
});

const routes = [
  ['home', '/'],
  ['music', '/music'],
  ['about', '/about'],
  ['book', '/book'],
  ['missing', '/nothing-here'],
].filter(([n]) => n.includes(filter));

async function shoot(name, path, w, h, tag) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.log(`  [${name}-${tag}] page error: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && console.log(`  [${name}-${tag}] console: ${m.text().slice(0, 200)}`));
  await page.goto(`${BASE}${path === '/' ? '' : path}` || BASE, { waitUntil: 'networkidle2', timeout: 90000 });
  // Above-the-fold frame first, then walk the page so lazy images load.
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: `${OUT}/${name}-${tag}-fold.png` });
  await page.evaluate(async () => {
    await new Promise((r) => {
      let y = 0;
      const t = setInterval(() => {
        window.scrollTo(0, y);
        y += 600;
        if (y > document.body.scrollHeight) { clearInterval(t); r(); }
      }, 60);
    });
  });
  await new Promise((r) => setTimeout(r, 900));
  await page.screenshot({ path: `${OUT}/${name}-${tag}.png`, fullPage: true });
  await page.close();
  console.log(`${name}-${tag}.png`);
}

for (const [name, path] of routes) {
  await shoot(name, path, 390, 844, 'phone');
  await shoot(name, path, 1440, 900, 'desktop');
}
await browser.close();
