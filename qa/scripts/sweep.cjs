// Responsive + interaction sweep against a running production server (default :3100).
// Usage: PW=<path to playwright-core> node qa/scripts/sweep.cjs
const { chromium } = require(process.env.PW || process.env.HOME + '/Desktop/decteen/influency-frontend/node_modules/playwright-core');
const path = require('path');
const base = process.env.BASE || 'http://localhost:3100';
const out = path.join(__dirname, '..', 'screenshots');
const pages = ['/', '/work/bssb', '/work/influency-dashboard', '/work/education-connect', '/work/order-management-system', '/work/abhiyan-basera', '/work/land-conversion-portal'];
const widths = [320, 375, 390, 768, 1024, 1280, 1440, 1920];
const shots = { '/': 'home', '/work/bssb': 'work-bssb', '/work/order-management-system': 'work-order-management-system', '/work/abhiyan-basera': 'work-abhiyan-basera', '/work/land-conversion-portal': 'work-land-conversion-portal' };
(async () => {
  const b = await chromium.launch();
  let fails = 0, n = 0;
  for (const scheme of ['light', 'dark']) for (const w of widths) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
    const pg = await ctx.newPage();
    const errs = [];
    pg.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    pg.on('requestfailed', (r) => errs.push('failed ' + r.url()));
    for (const p of pages) {
      n++;
      await pg.goto(base + p, { waitUntil: 'networkidle' });
      const r = await pg.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > innerWidth + 1;
        const small = [...document.querySelectorAll('a,button')].filter((e) => {
          const bb = e.getBoundingClientRect();
          return e.offsetParent && bb.width > 0 && (bb.width < 24 || bb.height < 24) && !e.closest('.sr-only');
        }).map((e) => (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 30));
        return { overflow, small, dark: document.documentElement.classList.contains('dark') };
      });
      if (r.overflow || r.small.length || errs.length || r.dark !== (scheme === 'dark')) {
        fails++;
        console.log(scheme, w, p, JSON.stringify(r), errs.splice(0));
      }
      if ([390, 768, 1440, 1920].includes(w) && shots[p]) {
        await pg.screenshot({ path: `${out}/${shots[p]}-${w}${scheme === 'dark' ? '-dark' : ''}.png`, fullPage: true });
      }
    }
    await ctx.close();
  }
  console.log(JSON.stringify({ checks: n, fails }));
  await b.close();
  process.exit(fails ? 1 : 0);
})();
