const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
const base = new URL(process.env.PREVIEW_URL || 'http://127.0.0.1:4173').origin;
const pages = [
  ...fs.readdirSync(root).filter(name => name.endsWith('.html')).map(name => [name, name === 'index.html' ? '/' : '/' + name.slice(0, -5)]),
  ...fs.readdirSync(path.join(root, 'casos'), { recursive: true }).filter(name => name.endsWith('index.html')).map(name => [path.join('casos', name), '/casos/' + name.split(path.sep).slice(0, -1).map(encodeURIComponent).reduce((a, b) => a + b + '/', '')])
].filter(([file]) => /<main\b[^>]*\bid="main-content"/.test(fs.readFileSync(path.join(root, file), 'utf8')));
assert.ok(pages.length > 10, 'Expected the suite to cover the main templates and editorial pages');
const widths = [1440, 390];

(async () => {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.PLAYWRIGHT_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH }
      : { channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' })
  });
  let articles = 0;
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    // Restrict live requests to the local preview. The accessibility check does not need analytics or form providers.
    await page.route('**/*', route => new URL(route.request().url()).origin === base ? route.continue() : route.fulfill({ status: 200, body: '' }));
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      for (const [, route] of pages) {
        const label = `${route} @ ${width}px`;
        const response = await page.goto(base + route, { waitUntil: 'domcontentloaded' });
        assert.equal(response.status(), 200, label);
        const skip = page.getByRole('link', { name: 'Saltar al contenido principal', exact: true });
        assert.equal(await skip.count(), 1, label + ': expected one skip link');
        await page.keyboard.press('Tab');
        const state = await skip.evaluate(el => {
          const r = el.getBoundingClientRect();
          return { focused: el === document.activeElement, x: r.x, y: r.y, width: r.width, height: r.height };
        });
        assert.ok(state.focused && state.x >= 0 && state.y >= 0 && state.width > 40 && state.height > 15, label + ': first tab must reveal the skip link');
        await page.keyboard.press('Enter');
        assert.equal(await page.evaluate(() => document.activeElement.id), 'main-content', label + ': Enter must move focus to main');

        const isArticle = await page.locator('body[data-page="article"]').count();
        if (!isArticle) continue;
        const meta = page.locator('article div[class~="text-[11px]"][class~="tracking-widest"][class~="border-t"]');
        assert.equal(await meta.count(), 1, label + ': expected article metadata');
        const ratio = await meta.evaluate(el => {
          const rgb = color => color.match(/[\d.]+/g).map(Number);
          const fg = rgb(getComputedStyle(el).color);
          let background = [255, 255, 255];
          for (let box = el; box; box = box.parentElement) {
            const color = rgb(getComputedStyle(box).backgroundColor);
            if ((color[3] ?? 1) === 1) { background = color; break; }
          }
          const channels = fg.slice(0, 3).map((value, i) => value * (fg[3] ?? 1) + background[i] * (1 - (fg[3] ?? 1)));
          const luminance = c => c.slice(0, 3).reduce((sum, v, i) => {
            v /= 255;
            return sum + (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4) * [0.2126, 0.7152, 0.0722][i];
          }, 0);
          const lum = [luminance(channels), luminance(background)].sort((a, b) => b - a);
          return (lum[0] + 0.05) / (lum[1] + 0.05);
        });
        assert.ok(ratio >= 4.5, label + ': metadata text contrast ' + ratio.toFixed(2) + ':1 (minimum 4.5:1)');
        articles++;
      }
    }
    console.log(`PASS: keyboard skip link activates on ${pages.length} pages at ${widths.length} widths; ${articles} article contrast checks pass`);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
