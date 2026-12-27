/**
 * Industries: one list (src/content/site/industries.ts) drives every place that names them, and each page works:
 * use cases open from a link, the software boxes and the questions are drawn from the page's data, links lead somewhere.
 */
import { test, expect, type Page } from '@playwright/test';
import { routes } from '../src/config/routes';
import { industries, industryRoute } from '../src/content/site/industries';
import { industryContent, caseAnchor } from '../src/content/industries';

const names = industries.map((i) => i.name) as string[];
const paths = industries.map((i) => `/industries/${i.id}`);
const hrefs = (page: Page, selector: string) => page.locator(selector).evaluateAll((l) => l.map((a) => a.getAttribute('href')));

test('every industry of the list is on the overview, the footer and the contact form', async ({ page }) => {
  for (const i of industries) expect(routes.find((r) => r.id === industryRoute(i.id))?.path).toBe(`/industries/${i.id}`);
  await page.goto('/industries');
  expect(await hrefs(page, '.ig a.ic')).toEqual(paths);
  await expect(page.locator('.ig a.ic h3')).toHaveText(names);
  await page.goto('/');
  expect((await hrefs(page, 'footer a')).filter((h) => h?.startsWith('/industries/'))).toEqual(paths);
  await page.goto('/contact');
  const form = JSON.parse((await page.locator('#ctData').textContent())!);
  expect(JSON.stringify(form)).toContain('"label":"Hospitality"');
  for (const n of names) expect(JSON.stringify(form)).toContain(`"label":"${n}"`);
});

test('the overview: each shared problem shows its answer for the industries, and opens the right use case', async ({ page }) => {
  await page.goto('/industries');
  const tabs = page.locator('.sp-t button');
  for (let k = 0; k < (await tabs.count()); k++) {
    await tabs.nth(k).click();
    await expect(page.locator('.sp-p.on')).toHaveCount(1);
    await expect(page.locator('.sp-p.on')).toHaveAttribute('id', `spp${k}`);
  }
  const link = page.locator('.sp-p.on li a').first();
  const target = (await link.getAttribute('href'))!;
  await link.click();
  await page.waitForURL(`**${target}`);
  await expect(page.locator(`#${target.split('#')[1]}`)).toBeVisible();
});

for (const { id } of industries) {
  test(`${id}: use cases, software, questions and links`, async ({ page }) => {
    const c = industryContent[id];
    const last = c.useCases.groups.at(-1)!.items.at(-1)!;
    await page.goto(`/industries/${id}#${caseAnchor(last.name)}`);
    // a link opens its use case, over its kind
    await expect(page.locator('#cs article:visible h3')).toHaveText(last.headline);
    await page.keyboard.press('Escape');
    await expect(page.locator('.ug-t [aria-selected=true] b')).toHaveText(c.useCases.groups.at(-1)!.name);
    // every kind shows its use cases with a sample, and stays as tall as the others
    const height = (await page.locator('.ug').boundingBox())!.height;
    for (const [g, t] of c.useCases.groups.entries()) {
      await page.locator('.ug-t button').nth(g).click();
      await expect(page.locator('button.ug-c:visible .ug-w b')).toHaveText(t.items.map((u) => u.name));
      await expect(page.locator('button.ug-c:visible .sm')).toHaveCount(t.items.length);
      expect((await page.locator('.ug').boundingBox())!.height).toBe(height);
    }
    // the eight software boxes and the questions
    await expect(page.locator('#rk-bento article.t')).toHaveCount(8);
    await expect(page.locator('.faq-i')).toHaveCount(c.faq.questions.length);
    // links drawn by scripts are not seen by the link check
    const known = new Set(routes.map((r) => r.path));
    for (const h of await hrefs(page, '.faq-i a, #rk-bento a')) {
      if (/^https:/.test(h!)) continue;
      const [path, hash] = h!.split('#');
      if (path) expect(known, h!).toContain(path);
      else await expect(page.locator(`#${hash}`), h!).toHaveCount(1);
    }
  });
}

for (const { id } of industries) {
  test(`${id} on a phone: use cases, drawer, inbox, systems and first steps`, async ({ page }) => {
    const c = industryContent[id];
    const items = c.useCases.groups.flatMap((t) => t.items);
    const last = items.at(-1)!;
    await page.setViewportSize({ width: 390, height: 844 });
    // a link opens its use case in the drawer, and Previous goes back through the kinds
    await page.goto(`/industries/${id}#${caseAnchor(last.name)}`);
    await expect(page.locator('#cs')).toHaveClass(/\bon\b/);
    await expect(page.locator('#cs article:visible h3')).toHaveText(last.headline);
    // the cross answers on 44px
    const cross = (await page.locator('#cs .rk-pop-x').boundingBox())!;
    expect(Math.min(cross.width, cross.height)).toBeGreaterThanOrEqual(44);
    await page.locator('.cs-p').click();
    await expect(page.locator('#cs article:visible h3')).toHaveText(items.at(-2)!.headline);
    await page.keyboard.press('Escape');
    // every kind has its own cards to swipe, starting at the first, and a card opens its use case
    for (const [g, t] of c.useCases.groups.entries()) {
      await page.locator('.ug-t button').nth(g).click();
      await expect(page.locator('button.ug-c:visible .ug-w b')).toHaveText(t.items.map((u) => u.name));
      await expect(page.locator('.ug .sf-nav:visible span')).toHaveText(`1 of ${t.items.length}`);
      await page.locator('.ug .sf-nav:visible button').last().click();
      await expect(page.locator('.ug .sf-nav:visible span')).toHaveText(`2 of ${t.items.length}`);
      await page.locator('button.ug-c:visible').last().click();
      await expect(page.locator('#cs article:visible h3')).toHaveText(t.items.at(-1)!.headline);
      await page.keyboard.press('Escape');
    }
    // a tap hands a piece of work to the team and opens the next one
    await page.locator('.ib li').nth(0).locator('.ib-s').click();
    await expect(page.locator('.ib li').nth(0)).toHaveClass(/\bdone\b/);
    await expect(page.locator('.ib li').nth(1)).toHaveClass(/\bon\b/);
    await page.locator('.or-m button').nth(4).click();
    await expect(page.locator('.or-g .on h3')).toHaveText(c.systems.items[4].name);
    await page.locator('.mv .rk-sw button').nth(1).click();
    // the four steps are rows on a phone: the open one shows its text, and each other one opens with a tap
    for (const [k, step] of c.start.steps.entries()) {
      if (k) await page.locator('.mv li .sf-b').nth(k).click();
      await expect(page.locator('.mv li.sf-on p:visible')).toHaveText(step.text[1]);
    }
    if (c.founders) {
      // founders: the next card comes up, and a swipe to the right brings the first one back
      await page.locator('.fk-x').click();
      await expect(page.locator('.fk li.on h4')).toHaveText(`“${c.founders.needs[1].need}”`);
      const card = (await page.locator('.fk li.on').boundingBox())!;
      await page.mouse.move(card.x + 60, card.y + 60);
      await page.mouse.down();
      await page.mouse.move(card.x + 260, card.y + 60, { steps: 5 });
      await page.mouse.up();
      await expect(page.locator('.fk li.on h4')).toHaveText(`“${c.founders.needs[0].need}”`);
    } else await expect(page.locator('#founders, .abd-l a[href="#founders"]')).toHaveCount(0);
    // the link in an open software box leads to the enquiry form, because phones have no closing section
    await page.locator('#rk-bento article.t').first().click();
    await expect(page.locator('a:visible', { hasText: 'Talk to us about this' }).first()).toHaveAttribute('href', '/contact');
    await expect(page.locator('#rk-bento article.t')).toHaveCount(8);
    await expect(page.locator('.faq-i')).toHaveCount(c.faq.questions.length);
  });
}

test('no kind of use case holds more than six', () => {
  for (const { id } of industries) for (const g of industryContent[id].useCases.groups) expect(g.items.length, `${id}, ${g.name}`).toBeLessThanOrEqual(6);
});

test('words that name a use case or a drawing match one that exists', () => {
  for (const { id } of industries) {
    const c = industryContent[id];
    const cases = c.useCases.groups.flatMap((t) => t.items.map((u) => u.name));
    expect(new Set(cases.map(caseAnchor)).size, `${id}: two use cases share an address`).toBe(cases.length);
    for (const n of [...c.overview.top, ...Object.values(c.overview.same)]) expect(cases, id).toContain(n);
    expect(c.software.items, id).toHaveLength(8);
    expect(c.systems.items, id).toHaveLength(6);
    expect(c.problem.cards, id).toHaveLength(4);
  }
});

/* A heading that shows, blinks off and fades back in is what made these pages feel broken on a phone. */
test('nothing blinks off while a phone scrolls down the page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto('/industries/healthcare');
  const blinked = await page.evaluate(async () => {
    const parts = [...document.querySelectorAll<HTMLElement>('main.im .rk-sh, main.im .hv li *, main.im .faq-i, main.im .rkw h2, main.im .nxc')];
    const shown = new Set<HTMLElement>(), out = new Set<string>();
    for (let last = -1; last !== scrollY; ) {
      last = scrollY;
      scrollBy({ top: 60, behavior: 'instant' });
      await new Promise((r) => requestAnimationFrame(r));
      for (const e of parts) {
        const r = e.getBoundingClientRect(), o = Number(getComputedStyle(e).opacity);
        if (r.bottom < 0 || r.top > innerHeight) shown.delete(e);
        else if (o > 0.9) shown.add(e);
        else if (o < 0.6 && shown.has(e)) out.add(e.className || e.tagName);
      }
    }
    return [...out];
  });
  expect(blinked).toEqual([]);
});
