import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';

function readArg(flag, fallback) {
  const prefix = `--${flag}=`;
  const match = process.argv.find((arg) => arg.startsWith(prefix));
  return match ? match.slice(prefix.length) : fallback;
}

const outDir = join(tmpdir(), 'retro-vibes-snap');
const detailSlug = readArg('slug', 'the-witcher-3');
const rawQuery = readArg('query', '');
const query = rawQuery ? (rawQuery.startsWith('?') ? rawQuery : `?${rawQuery}`) : '';

const CAPTURES = [
  { name: 'mobile-shelf', width: 393, height: 852, scale: 2, hash: '' },
  { name: 'mobile-detail', width: 393, height: 852, scale: 2, hash: `#title/${detailSlug}` },
  {
    name: 'mobile-landscape-detail',
    width: 852,
    height: 393,
    scale: 2,
    hash: `#title/${detailSlug}`,
  },
  { name: 'desktop-shelf', width: 1440, height: 900, scale: 1, hash: '' },
  { name: 'desktop-detail', width: 1440, height: 900, scale: 1, hash: `#title/${detailSlug}` },
];

async function launchBrowser() {
  try {
    return await chromium.launch({ channel: 'chrome', headless: true });
  } catch {
    return await chromium.launch({ headless: true });
  }
}

mkdirSync(outDir, { recursive: true });

const server = await createServer({
  logLevel: 'error',
  server: { host: '127.0.0.1', port: 0 },
});
await server.listen();

const address = server.httpServer?.address();
const port = typeof address === 'object' && address ? address.port : 5173;
const baseUrl = `http://127.0.0.1:${port}/`;

let browser;
let hasFailure = false;

try {
  browser = await launchBrowser();

  for (const cap of CAPTURES) {
    const context = await browser.newContext({
      viewport: { width: cap.width, height: cap.height },
      deviceScaleFactor: cap.scale,
    });
    const page = await context.newPage();
    const errors = [];

    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });

    const url = `${baseUrl}${query}${cap.hash}`;
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts?.ready);

    const checks = await page.evaluate((expectDetail) => {
      const doc = document.documentElement;
      const overflowPx = Math.max(0, doc.scrollWidth - doc.clientWidth);
      const imgs = Array.from(document.querySelectorAll('img')).filter((img) => {
        if (img.offsetParent === null) return false;
        if (img.loading === 'lazy') {
          const rect = img.getBoundingClientRect();
          if (rect.top > window.innerHeight || rect.bottom < 0) return false;
        }
        return true;
      });
      const brokenImgs = imgs
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src') ?? '(missing src)');

      let backButtonHidden = false;
      if (expectDetail) {
        const backBtn = document.querySelector('.back-btn');
        if (!backBtn) {
          backButtonHidden = true;
        } else {
          const rect = backBtn.getBoundingClientRect();
          backButtonHidden =
            rect.width === 0 ||
            rect.height === 0 ||
            rect.top < 0 ||
            rect.bottom > window.innerHeight ||
            rect.left < 0 ||
            rect.right > window.innerWidth;
        }
      }

      return { overflowPx, visibleImgCount: imgs.length, brokenImgs, backButtonHidden };
    }, Boolean(cap.hash));

    const filePath = join(outDir, `${cap.name}.png`);
    await page.screenshot({ path: filePath, fullPage: false });
    await context.close();

    const issues = [];
    if (checks.overflowPx > 0) issues.push(`horizontal overflow ${checks.overflowPx}px`);
    if (checks.brokenImgs.length > 0) issues.push(`broken images: ${checks.brokenImgs.join(', ')}`);
    if (checks.backButtonHidden) issues.push('back button is not visible inside viewport');
    if (errors.length > 0) issues.push(errors.join('; '));

    const status = issues.length === 0 ? 'OK' : `FAIL (${issues.join(' | ')})`;
    if (issues.length > 0) hasFailure = true;

    console.log(`${status}  ${cap.width}x${cap.height}  ${filePath}`);
  }
} finally {
  await browser?.close();
  await server.close();
}

if (hasFailure) {
  process.exitCode = 1;
}
