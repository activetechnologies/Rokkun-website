/** An iPhone (iOS 26 and later) draws the page behind the clock and the battery. It continues the header up there only if everything from the header's
    top edge to its fixed or sticky box is free of backdrop-filter and that box has a plain, solid background colour (WebKit, fixedContainerEdges).
    With a glass header the page's text showed above it (Akshay, 26 Dec 2026). A simulated browser has no clock, so this measures the condition itself. */
import { expect, test } from '@playwright/test';
import { pages } from './pages';

for (const { path } of pages) test(`${path}: the scrolled header is solid, so nothing shows above it on an iPhone`, async ({ browser }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, colorScheme, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(path);
    await page.evaluate(() => scrollTo({ top: Math.min(900, document.documentElement.scrollHeight - innerHeight), behavior: 'instant' }));
    await expect(page.locator('#rk-hd')).toHaveClass(/\brk-sc\b/);
    await page.waitForTimeout(400);
    const found = await page.evaluate(() => {
      const chain: Element[] = [];
      let e: Element | null = document.elementFromPoint(innerWidth / 2, 4);
      while (e?.shadowRoot) { const inner: Element | null = e.shadowRoot.elementFromPoint(innerWidth / 2, 4); if (!inner || inner === e) break; e = inner; }
      while (e) { chain.push(e); if (/fixed|sticky/.test(getComputedStyle(e).position)) break; e = e.parentElement ?? ((e.getRootNode() as ShadowRoot).host || null); }
      const box = chain.at(-1)!, rect = box.getBoundingClientRect();
      return { id: box.id, top: rect.top, wide: rect.width === innerWidth, colour: getComputedStyle(box).backgroundColor, glass: chain.filter((x) => getComputedStyle(x).backdropFilter !== 'none').length };
    });
    expect(found, colorScheme).toEqual({ id: 'rk-hd', top: 0, wide: true, colour: colorScheme === 'dark' ? expect.stringMatching(/^rgb\(/) : 'rgb(255, 255, 255)', glass: 0 });
    await context.close();
  }
});

test('light and dark are set up alike: page, body and the browser bar share one plain colour', async ({ browser }) => {
  for (const colorScheme of ['light', 'dark'] as const) for (const path of ['/', '/ai-transformation/ai-strategy', '/tech-startups/ai-engineering', '/digital-twins/operations', '/about/our-story']) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, colorScheme, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(path);
    await page.evaluate(() => scrollTo({ top: 900, behavior: 'instant' }));
    await expect(page.locator('#rk-hd')).toHaveClass(/\brk-sc\b/);
    const plain = colorScheme === 'dark' ? 'rgb(11, 17, 32)' : 'rgb(255, 255, 255)';
    await expect(page.locator('html')).toHaveCSS('background-color', plain);
    await expect(page.locator('body')).toHaveCSS('background-color', plain);
    await expect(page.locator('meta[name=theme-color]')).toHaveAttribute('content', colorScheme === 'dark' ? '#0B1120' : '#ffffff');
    await context.close();
  }
});

/* The rules a browser other than Safari reads are taken out of the page, so this sees what Safari sees. */
test('Safari is never told "light only", which shows the text above the header on a phone set to dark', async ({ browser }) => {
  for (const colorScheme of ['light', 'dark'] as const) for (const path of ['/', '/ai-transformation/ai-strategy', '/insights/guides', '/contact']) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, colorScheme, reducedMotion: 'reduce' });
    await context.addInitScript(() => localStorage.setItem('rk-theme', 'light'));
    const page = await context.newPage();
    await page.route((u) => u.pathname === path, async (route) => {
      const answer = await route.fetch(), body = await answer.text();
      expect(body).toContain('@supports not (font:-apple-system-body)');
      await route.fulfill({ response: answer, body: body.replace(/@supports not \(font:-apple-system-body\)\{[^}]*\}\}/, '') });
    });
    await page.goto(path);
    await expect(page.locator('meta[name=color-scheme]')).toHaveCount(0);
    for (const part of ['html', '#rk-hd']) await expect(page.locator(part), `${path} ${part}`).toHaveCSS('color-scheme', 'normal');
    await context.close();
  }
});
