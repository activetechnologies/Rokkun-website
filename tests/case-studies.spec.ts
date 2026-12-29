/** Case studies: the filters, the steps in the stories, the name request, and no client named anywhere. */
import { expect, test } from '@playwright/test';
import { routes } from '../src/config/routes';
import { offerGroups, offers, offersOf } from '../src/content/pages/case-offers';
import { picks } from '../src/content/pages/case-picks';
import { texts } from '../src/content/pages/case-texts';
import { perPage } from '../src/content/site/paging';
import { caseById, cases, sectors } from '../src/content/pages/case-studies';

const PAGE = '/insights/case-studies';
const STORIES = [`${PAGE}/press-monitoring`, `${PAGE}/dental-screening`];

for (const [name, width, height] of [['desktop', 1440, 900], ['phone', 390, 844]] as const) {
  test(`industry and offering filter together, count, and stay in the address, on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(PAGE);
    const shown = page.locator('.ks-c:visible'), count = page.locator('#ks-count'), box = (k: string) => page.locator(`[data-pick="${k}"]`);
    const choose = async (k: string, v: string) => { await box(k).locator('.ks-pick-b').click(); await box(k).locator(`[data-v="${v}"]`).click(); };
    const fits = (c: (typeof cases)[number], industry: string, offering: string) => (!industry || (c.sectors as string[]).includes(industry)) && (!offering || offers[c.id].some(([r]) => r === offering));
    const said = (n: number) => (n === 1 ? '1 project' : `${n} projects`);
    await expect(shown).toHaveCount(perPage);
    await expect(count).toHaveText(said(cases.length));
    for (const { id } of sectors) {
      const n = cases.filter((c) => fits(c, id, '')).length;
      expect(n, id).toBeGreaterThan(0);
      await choose('industry', id);
      await expect(shown).toHaveCount(Math.min(n, perPage));
      await expect(count).toHaveText(said(n));
    }
    await choose('industry', '');
    for (const client of ['enterprise', 'startup']) {
      await choose('client', client);
      await expect(shown).toHaveCount(Math.min(cases.filter((c) => c.client === client).length, perPage));
    }
    await expect(page).toHaveURL(/\?client=startup$/);
    await choose('industry', 'healthcare');
    await expect(shown).toHaveCount(Math.min(cases.filter((c) => c.client === 'startup' && fits(c, 'healthcare', '')).length, perPage));
    await choose('client', '');
    for (const id of [...offerGroups.engineering, ...offerGroups.enterprise, ...offerGroups.startups]) {
      expect(cases.some((c) => fits(c, '', id)), id).toBe(true);
      const n = cases.filter((c) => fits(c, 'healthcare', id)).length, option = box('offering').locator(`[data-v="${id}"]`);
      if (!n) { await box('offering').locator('.ks-pick-b').click(); await expect(option).toBeHidden(); await page.keyboard.press('Escape'); continue; }
      await choose('offering', id);
      await expect(shown).toHaveCount(Math.min(n, perPage));
    }
    await choose('offering', 'ai-engineering');
    await expect(page).toHaveURL(/\?industry=healthcare&offering=ai-engineering$/);
    await page.reload();
    await expect(shown).toHaveCount(Math.min(cases.filter((c) => fits(c, 'healthcare', 'ai-engineering')).length, perPage));
    await expect(box('industry').locator('.ks-pick-b')).toContainText('Healthcare');
    await page.locator('#ks-clear').click();
    await expect(shown).toHaveCount(perPage);
    expect(new URL(page.url()).search).toBe('');
    // every project stands on one of the pages, once
    const seen: string[] = [], last = Math.ceil(cases.length / perPage), bar = page.locator('.st-pages');
    for (let n = 1; n <= last; n++) {
      await expect(page.locator('.st-pages-r')).toHaveText(`Projects ${(n - 1) * perPage + 1} to ${Math.min(n * perPage, cases.length)} of ${cases.length}`);
      seen.push(...await shown.locator('h3').allTextContents());
      if (n < last) await bar.getByRole('button', { name: 'Next' }).click();
    }
    expect(seen).toEqual(cases.map((c) => c.title));
    await expect(bar.getByRole('button', { name: 'Next' })).toBeDisabled();
    await expect(page).toHaveURL(new RegExp(`\\?page=${last}$`));
    await expect(shown.first().locator('h3 a')).toBeFocused();
    expect(await page.locator('.ks-now').evaluate((e) => e.getBoundingClientRect().top)).toBeGreaterThan(60);
    await page.reload();
    await expect(shown.first().locator('h3')).toHaveText(cases[(last - 1) * perPage].title);
    // a filter starts on the first page again
    await choose('client', 'startup');
    await expect(page).toHaveURL(/\?client=startup$/);
  });

  test(`the filter lists work with the keyboard, on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(PAGE);
    const button = page.locator('[data-pick=industry] .ks-pick-b'), panel = page.locator('#ks-industry');
    await button.focus();
    await page.keyboard.press('ArrowDown');
    await expect(panel).toBeVisible();
    await page.keyboard.press('ArrowDown');
    await expect(panel.locator(`[data-v="${sectors[0].id}"]`)).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(button).toBeFocused();
    await button.click();
    await page.locator('#top h1').click();
    await expect(panel).toBeHidden();
  });

  test(`"Ask who" sends the project with the request, on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    let sent: { need: string; message: string; email: string } | undefined;
    await page.route('**/api/enquiry', async (r) => { sent = r.request().postDataJSON(); await r.fulfill({ json: { sent: true } }); });
    await page.goto(STORIES[1]);
    const ask = page.locator('.ks-ask').first(), pop = page.locator('#ks-pop');
    await ask.click();
    await expect(pop).toContainText(cases[1].title);
    await pop.getByRole('button', { name: 'Send request' }).click();
    await expect(pop.locator('[name=name]')).toHaveAttribute('aria-invalid', 'true');
    expect(sent).toBeUndefined();
    await pop.locator('[name=name]').fill('Test Person');
    await pop.locator('[name=email]').fill('person@example.com');
    await pop.getByRole('button', { name: 'Send request' }).click();
    await expect(pop.locator('#ks-s')).toContainText('person@example.com');
    expect(sent!.need).toBe('Case study name request');
    expect(sent!.message).toContain(cases[1].title);
    await page.keyboard.press('Escape');
    await expect(ask).toBeFocused();
  });

  test(`the steps change the picture and never the height, on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const url of STORIES) {
      await page.goto(url);
      const play = page.locator('[data-play]'), tabs = play.getByRole('tab'), box = () => play.evaluate((e) => (e as HTMLElement).offsetHeight);
      const h = await box();
      await tabs.first().focus();
      for (let i = 1; i < await tabs.count(); i++) {
        await page.keyboard.press('ArrowDown');
        await expect(play).toHaveAttribute('data-s', String(i));
        await expect(tabs.nth(i)).toBeFocused();
        expect(await box()).toBe(h);
      }
    }
  });
}

test('the overview links to every story, and only a story has "Ask who"', async ({ page }) => {
  await page.goto(PAGE);
  await expect(page.locator('.ks-ask')).toHaveCount(0);
  const paths = routes.filter((r) => r.parent === 'case-studies').map((r) => r.path);
  expect(cases.filter((c) => c.route)).toHaveLength(paths.length);
  for (const url of paths) {
    await expect(page.locator(`.ks-c h3 a[href="${url}"]`)).toHaveCount(1);
    const story = await page.request.get(url);
    expect(story.status()).toBe(200);
    expect(await story.text(), url).toContain('data-ask=');
  }
});

test('every case study says what we engineered and links to their pages', async ({ page }) => {
  const path = (id: string) => routes.find((r) => r.id === id)!.path;
  await page.goto(PAGE);
  for (const c of cases.filter((x) => x.route)) {
    await page.goto(path(c.route!));
    expect(await page.locator('#offerings li a').evaluateAll((l) => l.map((a) => a.getAttribute('href')))).toEqual(offers[c.id].map(([r]) => path(r)));
    expect(offers[c.id].every(([, name, how]) => name && how)).toBe(true);
  }
});

test('every offering page shows case studies that fit it', () => {
  for (const [offering, ids] of Object.entries(picks)) {
    expect(ids.length, offering).toBeGreaterThan(1);
    for (const id of ids) expect(offersOf(id), `${offering}: ${id}`).toContain(offering);
    expect(new Set(ids.map((id) => caseById(id).industry)).size, `${offering}: one project per industry`).toBe(ids.length);
    if (offerGroups.engineering.includes(offering) || offerGroups.startups.includes(offering)) for (const id of ids) expect(caseById(id).client, `${offering}: ${id}`).toBe('startup');
  }
});

test('every project has its written story: a title, an opening, three passages and the idea', async ({ page }) => {
  for (const c of cases) {
    const t = texts[c.id], words = [t.open, ...t.parts.flat(), t.idea].join(' ').split(/\s+/).length;
    expect(t.parts, c.id).toHaveLength(3);
    expect(words, c.id).toBeGreaterThan(100);
    expect(words, c.id).toBeLessThan(270);
  }
  for (const s of STORIES) {
    await page.goto(s);
    await expect(page.locator('#project h2')).toBeVisible();
    await expect(page.locator('#project h3')).toHaveCount(3);
  }
});

test('the project in short: three closed rows, one open at a time; the next story in its own light blue band', async ({ page }) => {
  await page.goto('/insights/case-studies/background-checks');
  const rows = page.locator('.ks-rows button');
  await expect(rows).toHaveCount(3);
  await expect(page.locator('.ks-rows [aria-expanded=true]')).toHaveCount(0);
  await expect(page.locator('#ks-p1')).toBeHidden();
  await rows.nth(1).click();
  await expect(page.locator('#ks-p1')).toBeVisible();
  await rows.nth(2).click();
  await expect(page.locator('#ks-p2')).toBeVisible();
  await expect(page.locator('#ks-p1')).toBeHidden();
  await rows.nth(2).click();
  await expect(page.locator('.ks-rows [aria-expanded=true]')).toHaveCount(0);
  await expect(page.locator('#next')).toHaveCSS('background-color', 'rgb(228, 237, 255)');
  await expect(page.locator('#next .btn')).toHaveAttribute('href', /^\/insights\/case-studies\/.+/);
});

test('case studies stand on the blue band with the arrows on every page; on the homepage only on phones', async ({ page }) => {
  for (const [path, id, band] of [['/', 'work', 'phone'], ['/tech-startups/qa-engineering', 'cases', true], ['/ai-transformation/put-ai-to-work', 'proof', true]] as const) {
    for (const width of [390, 1440]) {
      await page.goto('about:blank'); // a page reloads itself when it changes layout
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const section = page.locator(`section#${id}:visible`), blue = band === true || width < 981;
      await expect(section).toHaveCSS('background-color', blue ? 'rgb(228, 237, 255)' : 'rgb(255, 255, 255)');
      await expect(section.locator('.st-arr')).toBeVisible({ visible: blue });
    }
  }
});

/* From the headline to the choices, the homepage's case studies fit the screen under the header, and no words are cut (Akshay, 25 Dec 2026) */
/* phones: the height that Safari leaves with its bars showing */
test('homepage: the case studies fit one screen', async ({ browser }) => {
  for (const [width, height] of [[390, 664], [393, 659], [390, 745], [430, 739], [820, 1180], [1366, 768], [1440, 900], [1920, 950]]) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto('/', { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const size = await page.evaluate(() => {
      const box = (s: string) => document.querySelector(s)!.getBoundingClientRect();
      const cut = [...document.querySelectorAll<HTMLElement>('#work .se')].filter(s => {
        const [words, end] = [...s.querySelector('.tx')!.children].map(e => e as HTMLElement);
        return words.offsetTop + words.offsetHeight > end.offsetTop + 1 || end.offsetTop + end.offsetHeight > s.querySelector<HTMLElement>('.tx')!.offsetHeight + 1;
      }).length;
      return { seen: box('#work .cfp').bottom - box('#work').top, cut };
    });
    expect(size.seen, `${width}x${height}: height down to the end of the choices`).toBeLessThanOrEqual(height + 1);
    expect(size.cut, `${width}x${height}: stories with cut words`).toBe(0);
    await page.close();
  }
});

/* The same on every inner page (Akshay, 25 Dec 2026): from the small title to the end of the card, under the header (64 on phones) and, on a computer, the chapter bar (129) */
const offerings = [...Object.keys(picks), 'private-and-sovereign-ai'].map((id) => routes.find((r) => r.id === id)!.path);
for (const [width, height] of [[390, 664], [430, 739], [820, 1180], [1366, 650], [1366, 768], [1440, 900], [1920, 950]] as const) {
  test(`inner pages: the case studies fit one screen at ${width}x${height}`, async ({ browser }) => {
    for (const path of offerings) {
      const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
      await page.goto(path, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const size = await page.evaluate(() => {
        const s = [...document.querySelectorAll<HTMLElement>('section:is(#cases, #proof)')].find((e) => e.offsetHeight)!;
        const card = s.querySelector('.rkc-w, .rkc-i, .ph-cd')!.getBoundingClientRect(), stage = s.querySelector('.rkc-st, .rkc-ps, .pk-ps')!.getBoundingClientRect();
        const last = [...s.querySelectorAll('.rkc-b, .ph-cs')].map((b) => b.lastElementChild!.getBoundingClientRect().bottom);
        return { tall: card.bottom - s.querySelector('.eb')!.getBoundingClientRect().top, cut: last.filter((y) => y > stage.bottom + 1).length };
      });
      expect(size.tall, `${path}: height from the small title to the end of the card`).toBeLessThanOrEqual(height - (width > 980 ? 129 : 64) + 4);
      expect(size.cut, `${path}: stories with cut words`).toBe(0);
      await page.close();
    }
  });
}

test('inner pages: the case studies on a computer change on a click only, never by themselves', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  await page.goto('/ai-first-software/build');
  const tabs = page.locator('[data-rkc] .rkc-tb [role=tab]');
  await tabs.first().evaluate((e) => e.closest('section')!.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await page.waitForTimeout(9500); // they used to change after 8 seconds
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-rkc] .rkc-p.on')).toHaveCount(1);
  await page.close();
});
