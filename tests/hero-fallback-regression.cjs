// Run against `npm run preview`; the Hero must remain legible when its canvas is late or unavailable.
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4173';
const routes = ['/', '/servicios', '/recursos', '/sobre-aripa', '/casos/'];
const maxPixels = 512 * 512;

(async () => {
  const executablePath = process.env.PLAYWRIGHT_EXECUTABLE;
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : { channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' }),
  });
  try {
    const context = await browser.newContext();
    await context.route('**/*', route => new URL(route.request().url()).origin === base
      ? route.continue()
      : route.fulfill({ contentType: 'text/javascript', body: '' }));
    await context.route('**/assets/js/hero-gradient.js*', route => route.abort());
    const page = await context.newPage();
    for (const width of [375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        await page.goto(base + route, { waitUntil: 'domcontentloaded' });
        const initial = await page.locator('#hero-section').evaluate(hero => ({
          background: getComputedStyle(hero).backgroundImage,
          heading: getComputedStyle(hero.querySelector('h1')).color,
        }));
        assert.match(initial.background, /rgb\((?:14, 18, 64|16, 25, 71)\)/, `${route}: dark CSS fallback at ${width}px`);
        assert.equal(initial.heading, 'rgb(255, 255, 255)', `${route}: white heading at ${width}px`);
      }
    }
    await context.unroute('**/assets/js/hero-gradient.js*');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const route of routes) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(base + route, { waitUntil: 'domcontentloaded' });
      for (const width of [1440, 390]) {
        await page.setViewportSize({ width, height: 900 });
        const backing = await page.waitForFunction(({ maxPixels, width }) => {
          const canvas = document.querySelector('#hero-gradient-canvas');
          const hero = document.querySelector('#hero-section');
          if (!canvas || !hero || hero.clientWidth !== width) return false;
          const { clientWidth, clientHeight } = hero;
          const expectedScale = Math.min(1, Math.sqrt(maxPixels / (clientWidth * clientHeight)));
          if (canvas.width !== Math.floor(clientWidth * expectedScale) || canvas.height !== Math.floor(clientHeight * expectedScale)) return false;
          const pixel = canvas.getContext('2d').getImageData(0, 0, 1, 1).data;
          if (!pixel[3]) return false; // The canvas must actually have painted.
          return {
            raster: canvas.width * canvas.height,
            original: clientWidth * clientHeight,
            display: canvas.getBoundingClientRect().width,
          };
        }, { maxPixels, width });
        const { raster, original, display } = await backing.jsonValue();
        assert.equal(display, width, `${route}: scale affects raster, not display size`);
        assert.ok(raster <= Math.min(maxPixels, original), `${route}: bounded raster at ${width}px`);
        if (width === 1440) {
          console.log(`${route}: ${original} → ${raster} backing pixels/frame (${Math.round((1 - raster / original) * 100)}% reduction)`);
          assert.ok(raster <= original * .4, `${route}: desktop raster work reduced by at least 60%`);
        }
      }
    }
    console.log('PASS: readable CSS fallback at 375/768/1024/1440px and initialized, bounded hero on five pages.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
