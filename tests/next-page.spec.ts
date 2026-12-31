/** Phones and upright tablets: the next page rises out of the chapter bar once 60% of the page has been seen or on a race down, and goes when the reader turns back up (docs/STYLE.md, "Next page"). */
import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { routeById } from '../src/config/routes';
import { cases } from '../src/content/pages/case-studies';
import { overview } from '../src/content/guides';
import { find, solutions } from '../src/content/site/find-page';
import { prices } from '../src/content/site/prices';
import { nextOf } from '../src/config/next-page';
import { kindOf } from '../src/config/page-kind';
import worker, { type Env } from '../worker/index';
import { pages } from './pages';

const NO_BAR = ['/', '/contact', '/insights/white-papers', '/insights/guides', '/insights/case-studies'];
const phone = { viewport: { width: 390, height: 664 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' as const };
const ROW = '.nxp.on .nxp-w:visible', MORE = '.nxp.on .nxp-m', BAR = ':is(#dk,#abD,.pk-dock).on';
/** Scrolls by `by` pixels in `steps` frames, as a finger does when `finger` is set. */
const scroll = (page: Page, by: number, steps: number, finger = true) => page.evaluate(async ([d, n, f]) => {
  if (f) document.querySelector('main')!.dispatchEvent(new Event('touchstart', { bubbles: true }));
  for (let i = 0; i < n; i++) { scrollBy({ top: d / n, behavior: 'instant' }); await new Promise((r) => { requestAnimationFrame(r); }); }
  await new Promise((r) => { setTimeout(r, 80); });
}, [by, steps, finger] as const);
/** To the last screen before the footer, slowly enough not to count as a race. */
const nearEnd = async (page: Page) => {
  await page.evaluate(() => scrollTo({ top: scrollY + document.querySelector('footer')!.getBoundingClientRect().top - innerHeight * 1.6, behavior: 'instant' }));
  await page.waitForTimeout(80);
  await scroll(page, 300, 10, false);
  // a page that ends in its own form has no bar until the form has passed
  if (await page.locator('#enquiry[data-nodock]').count()) await scroll(page, await page.evaluate(() => document.querySelector('footer')!.getBoundingClientRect().top - innerHeight + 200), 12, false);
};

for (const { id, path } of pages) {
  const next = nextOf(id);
  test(`${path}: the way to the next page`, async ({ browser }) => {
    for (const width of [320, 390, 820]) {
      const context = await browser.newContext({ ...phone, viewport: { width, height: width > 640 ? 1180 : 664 } }), page = await context.newPage();
      await page.goto(path); await page.waitForTimeout(200);
      await expect(page.locator(ROW)).toHaveCount(0);
      await nearEnd(page);
      if (NO_BAR.includes(path) || !next) { await expect(page.locator('.nxp')).toHaveCount(0); await context.close(); continue; }
      const row = page.locator(ROW), bar = page.locator(BAR);
      await expect(row).toBeVisible();
      const [r, b] = [(await row.boundingBox())!, (await bar.boundingBox())!];
      expect(Math.abs(r.y + r.height - b.y), 'stands on the bar').toBeLessThanOrEqual(1);
      expect(r.height, 'the small line and two more at most').toBeLessThanOrEqual(78);
      expect(await row.evaluate((a) => a.scrollWidth - a.clientWidth), 'no word is cut').toBeLessThanOrEqual(0);
      const to = next.links[0]?.path, more = page.locator(MORE);
      await expect(more).toHaveCount(next.ask && to ? 1 : 0);
      const all = await page.locator('.nxp.on > div').boundingBox();
      expect(Math.abs(all!.x - b.x) + Math.abs(all!.width - b.width), `as wide as the bar, ${width}px`).toBeLessThanOrEqual(1);
      if (to) await expect(row).toHaveAttribute('href', to); else await expect(row).toHaveText(/Where to next\?/);
      await scroll(page, -120, 6);
      await expect(page.locator(ROW), 'gone after turning back up').toHaveCount(0);
      if (width === 390) {
        await scroll(page, 60, 4);
        await page.locator(ROW).tap();
        if (to) await page.waitForURL(`**${to}`);
        else await expect(page.locator('.nxp-pop.on .rk-pop-p')).toBeInViewport();
      }
      await context.close();
    }
  });
}

test.describe('on a long page', () => {
  test.use(phone);
  const path = '/ai-transformation/ai-strategy';
  /** Past the banner, where the bar stands. */
  const start = async (page: Page) => { await page.goto(path); await page.waitForTimeout(200); await scroll(page, 900, 60, false); await page.waitForTimeout(1100); await expect(page.locator(BAR)).toBeVisible(); };

  test('a race down shows it, Chapters and Get in touch stay where they are', async ({ page }) => {
    await start(page);
    const places = () => page.locator(`${BAR} > :is(button,a)`).evaluateAll((x) => x.map((e) => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }));
    const before = await places();
    expect(before).toHaveLength(2);
    await scroll(page, 664 * 3, 12);
    await expect(page.locator(ROW)).toBeVisible();
    expect(await places()).toEqual(before);
    await scroll(page, -120, 6);
    await expect(page.locator(ROW)).toHaveCount(0);
  });
  test('it comes when 60% of the page has been seen, not before', async ({ page }) => {
    await start(page);
    const to = (part: number) => page.evaluate(async (p) => { scrollTo({ top: (document.querySelector('footer')!.getBoundingClientRect().top + scrollY) * p - innerHeight, behavior: 'instant' }); await new Promise((r) => { setTimeout(r, 100); }); }, part);
    await to(0.57);
    await expect(page.locator(ROW)).toHaveCount(0);
    await to(0.62);
    await expect(page.locator(ROW)).toBeVisible();
  });
  test('reading speed does not', async ({ page }) => {
    await start(page);
    for (let i = 0; i < 4; i++) { await scroll(page, 500, 20); await page.waitForTimeout(600); }
    await expect(page.locator(ROW)).toHaveCount(0);
  });
  test('a jump to a chapter does not', async ({ page }) => {
    await start(page);
    await page.locator(`${BAR} > button`).tap();
    await page.locator('.pk-dl a').nth(3).tap();
    await page.waitForTimeout(700);
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(664 * 3);
    await expect(page.locator(ROW)).toHaveCount(0);
  });
  test('one steady answer: slow, fast, up and down again, it names the same next page', async ({ page }) => {
    await start(page);
    const same = () => expect(page.locator(ROW)).toHaveAttribute('href', '/ai-transformation/prepare-your-data-and-systems');
    await scroll(page, 664 * 3, 12); await same();                         // a race
    await scroll(page, -120, 6); await scroll(page, 664 * 3, 12); await same(); // up, and another race
    await nearEnd(page); await same();
    await scroll(page, -120, 6); await scroll(page, 60, 4); await same();
  });
  test('someone who came from the next page without reading it is still offered it', async ({ page }) => {
    await page.goto('/ai-transformation/prepare-your-data-and-systems');
    await page.evaluate((to) => { const a = document.createElement('a'); a.href = to; document.body.append(a); a.click(); }, path);
    await page.waitForURL(`**${path}`); await page.waitForTimeout(300); await nearEnd(page);
    await expect(page.locator(ROW)).toHaveAttribute('href', '/ai-transformation/prepare-your-data-and-systems');
  });
  test('pages read in an earlier visit, in a tab that stayed open, do not count', async ({ page }) => {
    const all = ['ai-strategy', 'prepare-your-data-and-systems', 'put-ai-to-work', 'run-and-scale'].map((p) => `/ai-transformation/${p}`);
    for (const old of [all, { at: Date.now() - 31 * 60_000, pages: all }]) {
      await page.goto(path); await page.evaluate((v) => sessionStorage.setItem('rk-read', JSON.stringify(v)), old);
      await page.reload(); await page.waitForTimeout(200); await nearEnd(page);
      await expect(page.locator(ROW)).toHaveAttribute('href', '/ai-transformation/prepare-your-data-and-systems');
    }
  });
  test('More beside the next page: every section, with the next page on top', async ({ page }) => {
    await start(page);
    await scroll(page, 664 * 3, 12);
    await page.locator(MORE).tap();
    const rows = page.locator('.nxp-pop.on li a:visible');
    await expect(rows).toHaveCount(6);
    await expect(rows.first()).toHaveAttribute('href', '/ai-transformation/prepare-your-data-and-systems');
    await rows.nth(2).tap();
    await page.waitForURL('**/digital-twins/physical-assets');
  });
  test('MOVE read to the end: the drawer has the other sections, enterprises first', async ({ page }) => {
    for (const p of ['ai-strategy', 'prepare-your-data-and-systems', 'put-ai-to-work', 'run-and-scale']) { await page.goto(`/ai-transformation/${p}`); await page.waitForTimeout(200); await nearEnd(page); await expect(page.locator(ROW)).toBeVisible(); }
    await page.locator(ROW).tap();
    await expect(page.locator('.nxp-pop.on b:visible')).toHaveText(['Private and sovereign AI', 'Digital twins', 'AI-first software', 'Engineering', 'Teams and deployment']);
    await expect(page.locator('.nxp-pop.on .nxp-g > p')).toHaveText(['For enterprises', 'For tech startups']);
    await page.locator('.nxp-pop .rk-pop-x').tap();
    await expect(page.locator('.nxp-pop.on')).toHaveCount(0);
  });
  test('someone who lands on the last page of a section is offered its first one, and startups come first there', async ({ page }) => {
    await page.goto('/tech-startups/cybersecurity-and-ai-security'); await page.waitForTimeout(200); await nearEnd(page);
    await page.locator(ROW).tap();
    await expect(page.locator('.nxp-pop.on li a:visible').first()).toHaveAttribute('href', '/tech-startups/ai-engineering');
    await expect(page.locator('.nxp-pop.on .nxp-g > p:visible').first()).toHaveText('For tech startups');
  });
  test('our AI finds the pages for what someone types: all that fit, never the one they are on', async ({ page }) => {
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(MORE).tap();
    await page.locator('#nxpQ').press('Enter');
    await expect(page.locator('.nxp-r')).toHaveText('Please write a few words.');
    await page.locator('#nxpQ').fill('digital twins for my business');
    await page.locator('.nxp-f button').tap();
    await expect(page.locator('.nxp-a')).toHaveText('We build live copies of machines and of whole operations.');
    await expect(page.locator('.nxp-r a b')).toHaveText(['Digital twins for physical assets', 'Digital twins for operations']);
    await expect(page.locator('.nxp-r a small')).toHaveText(['Digital twins', 'Digital twins']);
    await expect(page.locator('.nxp-g:visible'), 'the answer stands alone').toHaveCount(0);
    await page.locator('.nxp-all').tap();
    await expect(page.locator('.nxp-g:visible'), 'one tap brings the sections back').toHaveCount(2);
    await expect(page.locator('.nxp-r a')).toHaveCount(0);
    await page.locator('#nxpQ').fill('digital twins for my business'); await page.locator('#nxpQ').press('Enter');
    await page.locator('.nxp-r a').nth(1).tap();
    await page.waitForURL('**/digital-twins/operations');
  });
  test('pages come while someone types, without the AI, and the last words win', async ({ page }) => {
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(MORE).tap();
    let ai = 0; await page.route('**/api/guide', (r) => { ai++; return r.fulfill({ json: {} }); });
    await page.route('**/api/find', async (r) => {
      const { text } = r.request().postDataJSON(), slow = text === 'digital';
      if (slow) await new Promise((x) => { setTimeout(x, 600); });
      await r.fulfill({ json: { pages: [{ path: slow ? '/industries' : '/digital-twins/operations', title: slow ? 'Old' : 'Digital twins for operations', kind: 'Digital twins' }] } });
    });
    const field = page.locator('#nxpQ');
    await field.fill('digital'); await page.waitForTimeout(300); await field.fill('digital twin');
    await expect(page.locator('.nxp-r a b')).toHaveText(['Digital twins for operations']);
    await page.waitForTimeout(700);
    await expect(page.locator('.nxp-r a b'), 'a late answer to earlier words is dropped').toHaveText(['Digital twins for operations']);
    await expect(field, 'the field keeps the focus and what was typed').toHaveValue('digital twin');
    expect(ai).toBe(0);
  });
  test('a question: one line, and one link to the section that answers it', async ({ page }) => {
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(MORE).tap();
    await page.route('**/api/guide', (r) => r.fulfill({ json: { ai: true, answer: '₹3 lakh to ₹8 lakh for one task.', pages: [{ path: '/insights/guides/ai-agents-for-business#price', title: 'AI agents for business', kind: 'Guide' }] } }));
    await page.locator('#nxpQ').fill('how much does it cost to build an AI agent'); await page.locator('#nxpQ').press('Enter');
    await expect(page.locator('.nxp-a')).toHaveText('₹3 lakh to ₹8 lakh for one task.');
    await expect(page.locator('.nxp-r a')).toHaveCount(1);
    await page.locator('.nxp-r a').tap();
    await page.waitForURL('**/insights/guides/ai-agents-for-business#price');
    await expect(page.locator('#price h2')).toBeInViewport();
  });
  test('the next question: the field is empty at once, one question and its answer show at a time, and a swipe leads back', async ({ page }) => {
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(MORE).tap();
    await page.route('**/api/find', (r) => r.fulfill({ json: { pages: [{ path: '/industries', title: 'Industries', kind: 'Industry' }] } }));
    await page.route('**/api/guide', (r) => { const { text } = r.request().postDataJSON(); return r.fulfill({ json: { ai: true, answer: `Answer to ${text}.`, pages: (text === 'two' ? [0, 1] : [0]).map((i) => ({ path: ['/contact', '/industries'][i], title: 'A page', kind: 'Rokkun' })) } }); });
    const field = page.locator('#nxpQ'), cards = page.locator('.nxp-c'), row = page.locator('.nxp-cs'), line = page.locator('.nxp-n');
    /** How far each card stands from the left edge of the field: 0 is the one that is read. */
    const from = () => cards.evaluateAll((all) => all.map((c) => Math.round(c.getBoundingClientRect().left - document.querySelector('.nxp-f')!.getBoundingClientRect().left)));
    const asks = async (q: string) => { await field.fill(q); await field.press('Enter'); await expect(cards.first().locator('.nxp-a')).toHaveText(`Answer to ${q}.`); };
    await asks('one');
    await expect(field, 'nothing to select or delete').toHaveValue('');
    await expect(field).toHaveAttribute('placeholder', 'Ask the next question');
    await expect(cards.locator('.nxp-q')).toHaveText('one');
    await expect(line, 'one question needs no swipe').toBeHidden();
    // what is read and what is tapped never look alike
    const look = (sel: string) => cards.first().locator(sel).first().evaluate((e) => getComputedStyle(e).color + getComputedStyle(e.closest('.nxp-t,.nxp-l')!).backgroundColor);
    expect(await look('.nxp-a')).not.toBe(await look('a b')); await expect(cards.first().locator('.nxp-l > p')).toHaveText('Related page');
    await asks('two'); await expect(line).toBeVisible(); await asks('three');
    await expect(cards.locator('.nxp-q'), 'the newest first').toHaveText(['three', 'two', 'one']);
    await expect.poll(async () => (await from())[0]).toBe(0);
    const next = (await cards.nth(1).boundingBox())!;
    expect(next.x, 'the edge of the one before shows').toBeLessThan(390 - 24); expect(next.x).toBeGreaterThan(390 * 0.8);
    const heights = await cards.evaluateAll((all) => all.map((c) => c.getBoundingClientRect().height)); expect(new Set(heights).size, 'all of one height').toBe(1);
    const top = (await field.boundingBox())!.y;
    // a finger to the left, as the phone scrolls the row
    await row.evaluate((e) => e.scrollBy({ left: e.clientWidth * 0.8, behavior: 'instant' }));
    await expect.poll(async () => (await from())[1]).toBe(0);
    expect((await field.boundingBox())!.y).toBe(top);
    // the row tells of its scroll a frame later, or more on a slow machine
    await expect.poll(() => line.evaluate((e) => Math.round((e.firstElementChild!.getBoundingClientRect().left - e.getBoundingClientRect().left) / e.clientWidth * 10)), 'the line follows').toBeGreaterThanOrEqual(3);
    // while the next one is typed its pages take the place of the cards, and an emptied field brings back the card they left
    await field.fill('four'); await expect(page.locator('.nxp-r a b')).toHaveText(['Industries']); await expect(cards).toHaveCount(0);
    await field.fill(''); await expect.poll(async () => (await from())[1]).toBe(0);
    // the edge of a card takes a tap too
    await page.touchscreen.tap(8, (await cards.nth(0).boundingBox())!.y + 20);
    await expect.poll(async () => (await from())[0]).toBe(0);
    expect(await page.locator('.nxp-pop .rk-pop-b').evaluate((e) => e.scrollWidth - e.clientWidth), 'only the row moves sideways').toBe(0);
  });
  test('at the second question the cards move once, to show the swipe', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(MORE).tap();
    await page.route('**/api/guide', (r) => r.fulfill({ json: { ai: true, answer: 'Yes.', pages: [] } }));
    const cards = page.locator('.nxp-c'), nudge = page.locator('.nxp-cs.nudge');
    for (const [i, moves] of [0, 1, 0].entries()) {
      await page.locator('#nxpQ').fill(`question ${i}`); await page.locator('#nxpQ').press('Enter');
      await expect(cards.first().locator('.nxp-a')).toHaveText('Yes.');
      await expect(nudge).toHaveCount(moves);
      if (!moves) continue;
      const left = () => cards.first().evaluate((e) => e.getBoundingClientRect().left);
      await expect.poll(left, { intervals: [30] }).toBeLessThan(-5);
      await expect(nudge, 'once').toHaveCount(0);
      expect(Math.round(await left()), 'and back on the edge').toBe(20);
    }
  });
  test('the field is one box with the arrow inside, and the light says what the AI is doing', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(MORE).tap();
    let answer = () => {}; const until = new Promise<void>((r) => { answer = r; });
    await page.route('**/api/find', (r) => r.fulfill({ json: { pages: [] } }));
    await page.route('**/api/guide', async (r) => { await until; await r.fulfill({ json: { ai: true, answer: 'Yes.', pages: [{ path: '/industries', kind: 'Industry', title: 'Industries' }] } }); });
    const room = await page.locator('.nxp-i').evaluate((e) => {
      const box = e.firstElementChild!, b = e.querySelector('button')!, o = box.getBoundingClientRect(), i = b.getBoundingClientRect(), p = parseFloat(getComputedStyle(b).paddingTop), s = getComputedStyle(box);
      return { sides: [i.top + p - o.top, o.right - i.right + p, o.bottom - i.bottom + p], edge: new Set([s.borderTop, s.borderRight, s.borderBottom, s.borderLeft]).size };
    });
    expect(new Set(room.sides.map(Math.round)).size, `the same room on three sides: ${room.sides.join(', ')}`).toBe(1); expect(room.edge, 'one edge all around').toBe(1);
    const field = page.locator('#nxpQ'), around = page.locator('.nxp-i .nxp-lr'), circle = page.locator('.nxp-c > .nxp-lr'), all = page.locator('.nxp-lr,.nxp-lg,.nxp-lh,.nxp-le,.nxp-ld');
    await expect(all).toHaveCount(0);
    await field.tap(); await expect(around).toHaveCount(1);
    expect(await page.locator('.nxp-i *').evaluateAll((e) => e.filter((x) => getComputedStyle(x).filter !== 'none').length), 'Safari cuts a blurred layer off at a hard edge').toBe(0);
    await field.fill('one'); await field.press('Enter');
    await expect(circle).toHaveCount(1); await expect(around).toHaveCount(0);
    answer(); await expect(page.locator('.nxp-a')).toHaveText('Yes.');
    await expect(all, 'nothing is left when the answer stands').toHaveCount(0);
    await expect.poll(() => page.locator('.nxp-c').evaluate((e) => e.getAnimations({ subtree: true }).length), 'and nothing goes on moving').toBe(0);
  });
  test('less motion: the line around the field, words while the AI reads, and nothing moves', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(MORE).tap();
    let answer = () => {}; const until = new Promise<void>((r) => { answer = r; });
    await page.route('**/api/guide', async (r) => { await until; await r.fulfill({ json: { ai: true, answer: 'Yes.', pages: [] } }); });
    const field = page.locator('#nxpQ'); await field.tap(); await expect(page.locator('.nxp-i .nxp-lr')).toHaveCount(1);
    await field.fill('one'); await field.press('Enter');
    expect((await page.locator('.nxp-c .nxp-q + p').boundingBox())!.width).toBeGreaterThan(100); await expect(page.locator('.nxp-c > .nxp-lr')).toHaveCount(0);
    answer(); await expect(page.locator('.nxp-a')).toHaveText('Yes.');
  });
  test('too many questions in a minute: the words go back into the field', async ({ page }) => {
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(MORE).tap();
    await page.route('**/api/guide', (r) => r.fulfill({ status: 429, json: {} }));
    await page.locator('#nxpQ').fill('what does it cost'); await page.locator('#nxpQ').press('Enter');
    await expect(page.locator('.nxp-r')).toHaveText('That was a lot of questions. Please wait a minute and try again.');
    await expect(page.locator('#nxpQ')).toHaveValue('what does it cost');
  });
  test('the answer stands further down on the page they are reading: the drawer closes and the page goes there', async ({ page }) => {
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(MORE).tap();
    await page.route('**/api/guide', (r) => r.fulfill({ json: { ai: true, answer: 'Yes.', pages: [{ path: `${path}#faq-1`, title: 'AI strategy', kind: 'Rokkun MOVE™ step 1' }] } }));
    await page.locator('#nxpQ').fill('do we need this'); await page.locator('#nxpQ').press('Enter');
    await page.locator('.nxp-r a').tap();
    await expect(page.locator('.nxp-pop.on')).toHaveCount(0);
    await expect(page.locator('#faq-1')).toBeInViewport();
  });
  test('no page for it: Get in touch opens the form here, with the question in it', async ({ page }) => {
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(MORE).tap();
    await page.route('**/api/guide', (r) => r.fulfill({ json: { ai: true, answer: '', pages: [] } }));
    await page.locator('#nxpQ').fill('do you build satellites'); await page.locator('#nxpQ').press('Enter');
    await page.locator('.nxp-r a').tap();
    await expect(page.locator('.nxp-pop.on')).toHaveCount(0);
    await expect(page.locator('.rk-pop.on #gdMsg')).toHaveValue('do you build satellites');
    expect(new URL(page.url()).pathname).toBe(path);
  });
  test('the only page that fits is the one they are reading', async ({ page }) => {
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(MORE).tap();
    await page.route('**/api/guide', (r) => r.fulfill({ json: { ai: true, pages: [{ path, title: 'AI strategy', kind: 'Rokkun MOVE™ step 1' }] } }));
    await page.locator('#nxpQ').fill('ai strategy'); await page.locator('#nxpQ').press('Enter');
    await expect(page.locator('.nxp-r')).toContainText('You are on the page for this');
    await expect(page.locator('.nxp-r a')).toHaveAttribute('href', '/contact#enquiry');
  });
  test('no page fits, or the server is away: the way to a person, never a dead end', async ({ page }) => {
    await start(page); await scroll(page, 664 * 3, 12); await page.locator(MORE).tap();
    for (const answer of [{ json: { ai: true, pages: [] } }, { status: 503, json: {} }]) {
      await page.route('**/api/guide', (r) => r.fulfill(answer));
      await page.locator('#nxpQ').fill('pizza recipes'); await page.locator('#nxpQ').press('Enter');
      await expect(page.locator('.nxp-c').first().locator('a')).toHaveAttribute('href', '/contact#enquiry');
      await expect(page.locator('.nxp-c').first()).toContainText('our specialists can help');
      await page.unroute('**/api/guide');
    }
  });
  /* An iPhone moves the page, and the drawer with it, for a field that its keyboard would cover. Chrome cannot show that, so this asks for what makes it needless */
  for (const [width, height] of [[402, 714], [375, 553], [320, 480]]) test(`the keyboard, ${width}×${height}: the field already stands above it, and nothing jumps`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await start(page); await scroll(page, height * 3, 12); await page.locator(MORE).tap();
    const field = page.locator('#nxpQ'), top = async () => (await field.boundingBox())!.y, y = await page.evaluate(() => scrollY);
    await expect(page.locator('.nxp-pop .rk-pop-x')).toBeFocused();
    expect((await page.locator('.nxp-pop .rk-pop-p').boundingBox())!.y).toBe(0);
    const before = await top();
    expect(before + 52, 'in the upper half').toBeLessThan(height / 2);
    await field.tap(); await expect(field).toBeFocused();
    expect(await top()).toBe(before); expect(await page.evaluate(() => scrollY)).toBe(y);
    // a finger on the list puts the keyboard away
    await page.evaluate(() => { const at = document.querySelector('.nxp-pop li a')!; for (const [type, clientY] of [['touchstart', 300], ['touchmove', 260]] as const) at.dispatchEvent(new TouchEvent(type, { bubbles: true, touches: [new Touch({ identifier: 1, target: at, clientX: 100, clientY })] })); });
    await expect(field).not.toBeFocused();
  });
  test('back on a page: what has been read since is no longer offered', async ({ page }) => {
    await start(page); await nearEnd(page);
    await expect(page.locator(ROW)).toHaveAttribute('href', '/ai-transformation/prepare-your-data-and-systems');
    await page.evaluate(() => { sessionStorage.setItem('rk-read', JSON.stringify({ at: Date.now(), pages: ['/ai-transformation/prepare-your-data-and-systems'] })); dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); });
    await expect(page.locator(ROW)).toHaveAttribute('href', '/ai-transformation/put-ai-to-work');
  });
});

test.describe('the server behind it', () => {
  test.describe.configure({ mode: 'serial' }); // one stand-in for the network
  const real = globalThis.fetch;
  let asked: Record<string, unknown> = {}, answer: () => Response;
  test.beforeAll(() => { globalThis.fetch = async (_, init) => { asked = JSON.parse(String(init?.body)); return answer(); }; });
  test.afterAll(() => { globalThis.fetch = real; });
  type Answer = { ai: boolean; answer: string; pages: { path: string; title: string; kind: string }[] };
  /** The files of the last build, as the site's own server reads them. */
  const ASSETS = { fetch: async (r: Request) => new Response(readFileSync(new URL(`../out${new URL(r.url).pathname}`, import.meta.url))) };
  const guide = async (text: unknown, { key = 'shared-key', country = 'IN', api = 'guide', check = undefined as unknown } = {}) => {
    const body = JSON.stringify({ text, check });
    const r = await worker.fetch(new Request(`https://site.test/api/${api}`, { method: 'POST', body, headers: { Origin: 'https://site.test', 'Content-Type': 'application/json', 'Content-Length': String(body.length), 'X-Visitor-Place': encodeURIComponent(JSON.stringify({ country })) } }), { ASSETS, DESKMATE_URL: 'https://deskmate.test', DESKMATE_KEY: key, SITE_ENV: 'staging' } as Env);
    const b = (await r.json()) as Answer;
    return { status: r.status, body: b, ids: (b.pages ?? []).map((p) => pages.find((x) => x.path === p.path.split('#')[0])?.id) };
  };
  const needOf = (id: string) => find.find((f) => f.ids[0] === id)!.need;
  const claude = (o: object) => { answer = () => Response.json({ kind: 'enquiry', asks: 'topic', need: '', industry: '', answer: '', sources: [], ...o }); };
  const away = () => { answer = () => Response.json({ error: 'unavailable' }, { status: 503 }); };

  test('every page exists and says what kind it is, and the needs fit what Deskmate takes', () => {
    expect(find.length).toBeLessThanOrEqual(40);
    expect(new Set(find.map((f) => f.need)).size).toBe(find.length);
    for (const f of find) { expect(f.need.length, f.need).toBeLessThanOrEqual(60); for (const id of f.ids) { expect(routeById(id).status).toBe('live'); expect(kindOf(id), id).toBeTruthy(); } }
  });
  test('Claude chooses from our pages only, and every page carries its marker', async () => {
    claude({ need: needOf('digital-twin-physical-assets') });
    const r = await guide('the press stops every week');
    expect(asked.needs).toEqual(find.map((f) => f.need));
    expect(r.body.ai).toBe(true);
    expect(r.body.pages[0]).toEqual({ path: '/digital-twins/physical-assets', title: 'Digital twins for physical assets', kind: 'Digital twins' });
    claude({ need: 'https://elsewhere.test' });
    expect((await guide('something else entirely')).ids).toEqual([]);
  });
  type Sent = { n: number; page: string; heading: string; text: string };
  /** Claude answers from the section it was sent that has these words. */
  const from = (words: string, line: string, more = {}) => { answer = () => { const s = (asked.sections as Sent[]).find((x) => x.text.includes(words)); return Response.json({ kind: 'enquiry', asks: 'question', need: '', industry: '', answer: line, sources: s ? [s.n] : [], ...more }); }; };
  const COST = 'how much does it cost to build an AI agent';
  test('what an AI agent costs: Claude gets the prices, and the visitor one line and one link to them', async () => {
    from('One task, one system', '₹3 lakh to ₹8 lakh for one task.');
    const r = await guide(COST);
    expect((asked.sections as Sent[]).length).toBeLessThanOrEqual(8);
    expect(r.body.answer).toBe('₹3 lakh to ₹8 lakh for one task.');
    expect(r.body.pages).toEqual([{ path: '/insights/guides/ai-agents-for-business#price', title: 'AI agents for business', kind: 'Guide' }]);
  });
  test('"how much" brings the price sections, also without the word price', async () => {
    claude({}); await guide('How much is one AI agent?', { country: 'IN' });
    expect((asked.sections as Sent[]).some((x) => x.text.includes('₹3 lakh'))).toBe(true);
  });
  test('the price of an agent for recruitment agencies goes only to somebody who names that business', async () => {
    const trade = async (q: string) => { claude({}); await guide(q, { country: 'US' }); return (asked.sections as Sent[]).filter((x) => /recruitment/i.test(x.page)).length; };
    for (const q of ['How much is one AI agent?', 'what does an ai agent cost a month']) expect(await trade(q), q).toBe(0);
    for (const q of ['What does an AI agent cost for a recruitment agency?', 'ai for recruitment agencies']) expect(await trade(q), q).toBeGreaterThan(0);
  });
  test('an invented number, or more than a short line, never reaches the visitor; the link does', async () => {
    for (const line of ['₹4 lakh for one task.', 'It costs ₹3 lakh. '.repeat(9)]) { from('One task, one system', line); const r = await guide(COST); expect(r.body.answer).toBe(''); expect(r.ids).toEqual(['guide-ai-agents-for-business']); }
  });
  test('Claude names the wrong section for a price that stands in another one: the answer stays, and leads to that one', async () => {
    answer = () => { const all = asked.sections as Sent[], n = all.find((s) => !s.text.includes('₹'))!.n; return Response.json({ kind: 'enquiry', asks: 'question', need: '', industry: '', answer: '₹3 lakh to ₹8 lakh for one task.', sources: [n] }); };
    const r = await guide(COST);
    expect(r.body.answer).toBe('₹3 lakh to ₹8 lakh for one task.'); expect(['guide-ai-agents-for-business', 'guide-ai-implementation-cost-india']).toContain(r.ids[0]);
  });
  test('one line with the prices of two sections stays, and our own test questions hear why there is none', async () => {
    from('One task, one system', '₹3 lakh to ₹8 lakh for one task; our fixed-cost projects start at ₹10 lakh.');
    const both = await guide(COST);
    expect(both.body.answer).toContain('₹10 lakh'); expect(both.ids).toEqual(['guide-ai-agents-for-business']);
    from('One task, one system', '₹77 lakh for one task.');
    expect((await guide(COST, { check: true })).body).toMatchObject({ answer: '', why: 'a number that stands in no section: ₹77lakh' });
    expect((await guide(COST)).body).not.toHaveProperty('why');
  });
  test('a price stands right before a time in our tables, and a range may name its currency once', async () => {
    from('A$300,000', 'About A$50,000 to A$300,000.'); expect((await guide('how much does AI consulting cost in Australia', { country: 'AU' })).body.answer).toBe('About A$50,000 to A$300,000.');
    from('One task, one system', '₹3 to 8 lakh for one task.'); expect((await guide(COST)).body.answer).toBe('₹3 to 8 lakh for one task.');
    from('One task, one system', '₹3 to 4 lakh for one task.'); expect((await guide(COST)).body.answer).toBe('');
  });
  test('a source that was never sent is dropped', async () => {
    claude({ asks: 'question', answer: 'Yes.', sources: [99, 'x'] });
    expect((await guide('do you build satellites')).ids).toEqual([]);
  });
  test('something that is not for us gets no answer and no page', async () => {
    claude({ kind: 'other', answer: 'Roses are red.', sources: [1] });
    expect((await guide('write me a poem about the sea')).body).toMatchObject({ answer: '', pages: [] });
  });
  test('an answer saved in Deskmate is said word for word, with its price in the visitor’s currency and its own page', async () => {
    const saved = (says: string, page = '/contact') => claude({ asks: 'question', need: needOf('digital-twin-physical-assets'), saved: { says, page }, sources: [1] });
    saved('Our projects start at ₹2.5 lakh.', '/tech-startups/ai-engineering');
    const r = await guide('what is the smallest project you take');
    expect(r.body.answer).toBe('Our projects start at ₹2.5 lakh.'); expect(r.body.pages.map((p) => p.path)).toEqual(['/tech-startups/ai-engineering']);
    expect((await guide('what is the smallest project you take', { country: 'US' })).body.answer).toBe('Our projects start at about US$2,700.');
    saved('A senior engineer costs about ₹1.5 lakh to ₹2.5 lakh a month.');
    expect((await guide('what does an engineer cost', { country: 'US' })).body.answer).toBe('A senior engineer costs about US$1,600 to US$2,700 a month.');
    // Akshay's hourly rates are in dollars (27 Dec 2026)
    const rates = async (country: string) => { saved('AI engineering costs $50 to $75 an hour, all other engineering $35 to $50.'); return (await guide('what is your hourly rate', { country })).body.answer; };
    expect(await rates('US')).toBe('AI engineering costs US$50 to US$75 an hour, all other engineering US$35 to US$50.');
    expect(await rates('IN')).toBe('AI engineering costs about ₹4,600 to ₹7,000 an hour, all other engineering ₹3,300 to ₹4,600.');
    expect(await rates('GB')).toBe('AI engineering costs about £39 to £59 an hour, all other engineering £27 to £39.');
    // a price for a month is never the answer to the hourly rate (rokkun.io, 27 Dec 2026)
    for (const q of ['What do you charge per hour?', 'your hourly rates', 'what is your day rate']) {
      saved('A senior engineer costs ₹3,500 to ₹7,000 a month.');
      const r = await guide(q, { country: 'US' });
      expect(r.body.answer, q).toBe('AI engineering costs US$50 to US$75 an hour, all other engineering US$35 to US$50.'); expect(r.body.pages[0].path).toBe(prices.page);
    }
    saved('A senior engineer costs ₹5 lakh to ₹7.5 lakh a month.');
    expect((await guide('What does a senior engineer cost a month?', { country: 'IN' })).body.answer).toBe('A senior engineer costs ₹5 lakh to ₹7.5 lakh a month.');
    // the smallest project has a price of its own in four countries, as Akshay set it (27 Dec 2026); elsewhere it is converted
    for (const [country, price] of [['IN', '₹10 lakh'], ['US', 'US$10,000'], ['AU', 'A$15,000'], ['GB', '£8,000'], ['DE', 'about €9,300'], ['AE', 'about AED\u00a037,000']]) {
      saved('Our projects start at $10,000, and we agree the scope first.');
      expect((await guide('what is the smallest project you take', { country })).body.answer).toBe(`Our projects start at ${price}, and we agree the scope first.`);
      // the guides name the four prices together: none of them is converted
      saved('From ₹10 lakh in India, A$15,000 in Australia and £8,000 in the UK.');
      expect((await guide('what is the smallest project you take', { country })).body.answer).toBe('From ₹10 lakh in India, A$15,000 in Australia and £8,000 in the UK.');
      saved('Our projects start at $10,000.');
      expect((await guide('what is the smallest project you take', { country })).body.answer).toBe(`Our projects start at ${price}.`);
    }
    saved('₹3 lakh to ₹8 lakh.', '/insights/guides/ai-agents-for-business#price');
    expect((await guide('and an agent')).body.pages[0].path).toBe('/insights/guides/ai-agents-for-business#price');
    // no page of its own: the page the question is about, and never an address that is not ours
    for (const page of ['', '/gone', 'https://elsewhere.test']) { saved('We answer within a day.', page); const b = (await guide('digital twins, how fast do you answer?')).body; expect(b.answer).toBe('We answer within a day.'); expect(b.pages).toHaveLength(1); expect(b.pages[0].path).toMatch(/^\//); }
    for (const odd of [{ says: '' }, { says: 5 }, 'x', null]) { claude({ asks: 'question', saved: odd }); expect((await guide('do you build satellites')).body.answer).toBe(''); }
  });
  test('Rokkun’s own prices: a question about money brings them to Claude, in the visitor’s currency, with the page that explains them', async () => {
    const line = async (says: string, country: string) => { from('What Rokkun itself charges', says); return guide('what is your hourly rate', { country }); };
    const own = () => (asked.sections as Sent[]).find((s) => s.text.includes('What Rokkun itself charges'))!.text;
    const us = await line('AI engineering costs US$50 to US$75 an hour, other engineering US$35 to US$50.', 'US');
    expect(us.body.answer).toContain('US$50 to US$75'); expect(us.body.pages[0].path).toBe(prices.page);
    for (const part of ['US$50 to US$75 an hour', 'US$35 to US$50 an hour', '8 hours', 'US$10,000', 'US$1,500 a month']) expect(own()).toContain(part);
    expect((await line('Fixed-cost projects start at ₹10 lakh.', 'IN')).body.answer).toBe('Fixed-cost projects start at ₹10 lakh.');
    for (const part of ['₹4,600 to ₹7,000 an hour', 'Fixed-cost projects start at ₹10 lakh', '₹1.4 lakh a month']) expect(own()).toContain(part);
    // Australia gets the prices of its market, and ours
    expect((await line('AI engineering costs about A$77 to A$120 an hour.', 'AU')).body.answer).toContain('A$77');
    for (const q of ['what is the smallest project you take', 'do you work on a monthly retainer', 'how do we pay you']) { claude({}); await guide(q); expect(own(), q).toContain('What Rokkun itself charges'); }
    claude({}); await guide('do you build digital twins'); expect((asked.sections as Sent[]).some((x) => x.text.includes('What Rokkun itself charges'))).toBe(false);
    // never a number of its own
    expect((await line('It costs US$51 an hour.', 'US')).body.answer).toBe('');
  });
  test('a few plain words count for more than a page Claude picks wrongly', async () => {
    claude({ need: needOf('remote-teams') });
    expect((await guide('forward deployed engineer')).ids[0]).toBe('forward-deployment-engineering');
    claude({ need: needOf('run-and-scale'), industry: 'Legal' });
    expect((await guide('law firm')).ids[0]).toBe('industry-legal');
    claude({ need: needOf('run-and-scale') });
    expect((await guide('we lose hours typing invoices into SAP')).ids[0], 'nothing bears it out').toBe('put-ai-to-work');
    claude({ need: needOf('run-and-scale') });
    expect((await guide('our AI bill grows every month')).ids[0], '"AI" alone says too little to overrule Claude').toBe('run-and-scale');
    claude({ need: 'New custom software for a company' });
    expect((await guide('website development')).ids[0]).toBe('product-engineering');
    claude({ need: needOf('digital-twin-physical-assets'), industry: 'Manufacturing' });
    expect((await guide('pumps fail without warning')).ids[0], 'Claude understands what our list does not').toBe('digital-twin-physical-assets');
  });
  test('one word is a topic, also when Claude calls it a question that nothing answers, or not for us', async () => {
    for (const o of [{ asks: 'question', gap: true }, { kind: 'other' }]) for (const [word, id] of [['contact', 'contact'], ['white papers', 'white-papers'], ['data engineering', 'data-engineering']]) { claude(o); expect((await guide(word)).ids[0], word).toBe(id); }
    claude({ asks: 'question', gap: true }); expect((await guide('who are you')).ids[0]).toBe('our-story');
    claude({ kind: 'other', answer: 'Hello.' }); expect((await guide('asdfgh')).body).toMatchObject({ answer: '', pages: [] });
  });
  test('who are you, where is your office: Claude gets the page that says it, and the company facts as a section', async () => {
    from('founded in 2008', 'In Bengaluru, London and Fremont.');
    expect((await guide('who are you')).ids).toEqual(['our-story']);
    expect((asked.sections as Sent[]).some((x) => x.heading === 'Company facts')).toBe(true);
    from('Phone', 'Call +91 98868 73001.'); expect((await guide('what is your phone number')).ids).toEqual(['contact']);
    claude({ asks: 'topic', gap: true }); expect((await guide('ONICX')).ids).toContain('ai-strategy');
  });
  test('no place is ever called our headquarters, whatever Claude writes; a rule about headquarters stays', async () => {
    const cities = 'We work out of the San Francisco Bay Area, London and Bengaluru.';
    for (const line of ['No, Rokkun is headquartered in Fremont, California, with offices in London and Bengaluru.', 'Fremont, London and Bengaluru; headquarters is Fremont in the San Francisco Bay Area.', 'Rokkun has no headquarters; offices are in Fremont, London and Bengaluru.', 'Based in Fremont, with offices in London and Bengaluru.',
      'In Fremont, London and Bengaluru, with Bengaluru the main base.', 'Yes, Rokkun is based in Bengaluru, India, with offices also in Fremont and London.', 'Fremont, London and Bengaluru, but primarily Bengaluru.', 'Bengaluru is our home base; we also work in London and Fremont.', 'Yes, Rokkun is based in Bengaluru, India.', 'Our main location is Bengaluru.']) {
      from('founded in 2008', line); const { body } = await guide('Is Rokkun headquartered in Bengaluru?');
      expect(body.answer, line).toBe(cities); expect(body.pages.map((p) => p.path), line).toEqual(['/contact#offices']);
    }
    for (const line of ['Fremont in the San Francisco Bay Area, London and Bengaluru.', 'Saudi Arabia asks foreign firms for a regional headquarters before large government contracts.', 'Our engineers work in Bengaluru, mostly with your hours.', 'Most roles are based in Bengaluru.', 'Yes, we have an office in London, on City Road.', 'Rokkun works with companies in more than eight countries.']) { from('founded in 2008', line); expect((await guide('Where are you based?')).body.answer, line).toBe(line); }
  });
  test('a guide for one market comes after the general page, and higher for a visitor who is there', async () => {
    claude({});
    const market = routeById('guide-ai-consulting-uae-saudi-arabia-oman').path, general = routeById('private-and-sovereign-ai').path;
    const order = async (country: string) => { await guide('can sovereign AI run without the internet', { country }); return (asked.sections as { path: string }[]).map((s) => s.path); };
    const us = await order('US'), gulf = await order('AE');
    const at = (list: string[]) => (list.includes(market) ? list.indexOf(market) : 99);
    expect(us.indexOf(general)).toBeLessThan(at(us)); expect(gulf).toContain(market); expect(at(gulf)).toBeLessThan(at(us));
    const cost = routeById('guide-ai-implementation-cost-india').path;
    await guide('what does an AI project cost', { country: 'US' });
    expect((asked.sections as { path: string }[])[0].path, 'our prices, converted, for a visitor outside India').toBe(cost);
  });
  test('nothing answers it: no guess and no half-fitting page, so the visitor gets Get in touch', async () => {
    claude({ asks: 'question', need: needOf('digital-twin-physical-assets'), gap: true, answer: 'Certainly.' });
    expect((await guide('do you rent out drones')).body).toMatchObject({ ai: true, answer: '', pages: [] });
  });
  test('Deskmate gets each section with its address, and hears when the question is our own test', async () => {
    claude({}); await guide(COST);
    expect((asked.sections as { path: string }[]).every((x) => pages.some((p) => p.path === x.path))).toBe(true); expect(asked.check).toBe(false);
    await guide(COST, { check: true }); expect(asked.check).toBe(true);
    await guide(COST, { check: 'yes' }); expect(asked.check).toBe(false);
  });
  test('prices come in the currency of the visitor, or the one they name', async () => {
    claude({});
    const prices = async (text: string, country: string) => { await guide(text, { country }); return (asked.sections as Sent[]).map((s) => s.text).join('\n'); };
    expect(await prices(COST, 'IN')).toContain('₹3 lakh to ₹8 lakh');
    const us = await prices(COST, 'US'); expect(us).toContain('US$3,200 to US$8,600'); expect(us).not.toContain('₹'); expect(asked.note).toMatch(/from India/);
    expect(await prices(COST, 'DE')).toContain('€3,000 to €8,000');
    expect(await prices('AI agent price in India', 'US')).toContain('₹3 lakh');
    expect(await prices(`${COST} in dollars`, 'IN')).toContain('US$3,200');
  });
  test('Australia and the Gulf get the prices of their own market, never converted rupees', async () => {
    claude({});
    for (const [country, own, id] of [['AU', 'A$50,000 to A$300,000', 'guide-ai-consulting-australia'], ['AE', 'AED\u00a075,000 to AED\u00a0300,000', 'guide-ai-consulting-uae-saudi-arabia-oman']]) {
      await guide(COST, { country });
      const all = (asked.sections as Sent[]).map((s) => s.text).join('\n').replace(/AED /g, 'AED\u00a0');
      expect(all, country).toContain(own); expect(all).not.toContain('₹'); expect(asked.note, 'nothing was converted').toBe('');
      expect((await guide(COST, { country, api: 'find' })).ids[0]).toBe(id);
      expect((await guide(COST, { country })).ids[0], 'also when Claude has no answer').toBe(id);
    }
  });
  test('while typing: our own search, no AI, and half a word is enough', async () => {
    answer = () => { throw new Error('Claude was asked'); };
    expect((await guide('digital twin co', { api: 'find' })).ids).toEqual(expect.arrayContaining(['digital-twin-physical-assets', 'digital-twin-operations']));
    expect((await guide('difference between RAG and fine', { api: 'find' })).ids[0]).toBe('guide-rag-vs-fine-tuning');
    expect((await guide('asdfgh', { api: 'find' })).ids).toEqual([]);
  });
  test('digital twins for my business: both pages, whichever one Claude names', async () => {
    for (const need of ['', needOf('digital-twin-physical-assets'), needOf('digital-twin-operations')]) {
      claude({ need });
      expect((await guide('digital twins for my business')).ids, need).toEqual(expect.arrayContaining(['digital-twin-physical-assets', 'digital-twin-operations']));
    }
  });
  test('an industry brings its own page', async () => {
    claude({ industry: 'Healthcare' });
    expect((await guide('we run several wards')).body.pages.map((p) => p.kind)).toEqual(['Industry', 'Rokkun MOVE™ step 3', 'For enterprises', 'Case study']);
    claude({ need: needOf('put-ai-to-work'), industry: 'Healthcare' });
    expect((await guide('less paperwork on our wards')).ids.slice(0, 2)).toEqual(['put-ai-to-work', 'industry-healthcare']);
  });
  test('manufacturing solutions: the industry, both digital twins and a project, also without Claude and for a wide question', async () => {
    const all = ['industry-manufacturing', 'digital-twin-physical-assets', 'digital-twin-operations', 'case-press-monitoring'];
    away(); expect((await guide('Manufacturing solutions')).ids).toEqual(all);
    claude({ industry: 'Manufacturing' }); expect((await guide('Manufacturing solutions')).ids).toEqual(all);
    claude({ need: find.at(-1)!.need, industry: 'Manufacturing' }); expect((await guide('AI for manufacturing')).ids).toEqual(all);
  });
  test('every industry has its solutions, and a project does not say Case study twice', async () => {
    away();
    for (const [name, ids] of Object.entries(solutions)) {
      expect(ids, name).toHaveLength(2);
      const r = await guide(name.replace('-', ' '));
      expect(r.ids.slice(0, 3), name).toEqual([`industry-${name}`, ...ids]);
      for (const p of r.body.pages) expect(p.title).not.toMatch(/^case study/i);
    }
  });
  test('never more than four, never one twice', async () => {
    claude({ need: needOf('digital-twin-physical-assets'), industry: 'Manufacturing' });
    const { ids } = await guide('digital twin cost, security, testing, cloud, private ai for our factory');
    expect(ids).toHaveLength(4); expect(new Set(ids).size).toBe(4);
  });
  /** Also when Claude is away or names nothing, the words people type lead to the right page first. */
  const words: [string, string][] = [
    ['our machines keep stopping', 'digital-twin-physical-assets'], ['automate invoices', 'put-ai-to-work'], ['we want to hire developers', 'remote-teams'],
    ['where do we start with AI', 'ai-strategy'], ['our old system is slow, legacy code', 'modernise-existing-systems'], ['our data must not leave the building', 'private-and-sovereign-ai'],
    ['healthcare', 'industry-healthcare'], ['We are a bank', 'industry-fintech'], ['manufacturing', 'industry-manufacturing'], ['hotel', 'industry-hospitality'], ['contact', 'contact'], ['phone number', 'contact'],
    ['pricing', 'contact'], ['how much does a digital twin cost', 'guide-digital-twin-cost'], ['case studies', 'case-studies'], ['who are your clients', 'case-studies'],
    ['white papers', 'white-papers'], ['guides', 'guides'], ['who are you', 'our-story'], ['what do you do', 'our-story'], ['how do you work', 'how-we-work'], ['Rokkun MOVE', 'ai-strategy'],
    ['website development', 'product-engineering'], ['mobile app', 'product-engineering'], ['chatbot', 'put-ai-to-work'], ['careers', 'careers'], ['penetration test', 'cybersecurity-ai-security'], ['ISO 27001', 'cybersecurity-ai-security'], ['how much does it cost to build an AI agent', 'guide-ai-agents-for-business'],
    ['aws cost is too high', 'devops-cloud-engineering'], ['test automation', 'qa-engineering'], ['dashboards for our product', 'data-engineering'], ['AI', 'ai-strategy'], ['automate our back office', 'put-ai-to-work'], ['WhatsApp bot that answers customers', 'put-ai-to-work'], ['too many bugs after every release', 'qa-engineering'], ['how do you work with clients', 'how-we-work'], ['our system is twenty years old', 'modernise-existing-systems'], ['predictive maintenance', 'digital-twin-physical-assets'],
  ];
  test('simple words find the page when Claude does not, and it is not called AI', async () => {
    for (const [text, id] of words) { away(); const r = await guide(text); expect(r.body.ai).toBe(false); expect.soft(r.ids[0], text).toBe(id); claude({}); expect.soft((await guide(text)).ids[0], `${text}, Claude names nothing`).toBe(id); }
    away(); expect((await guide('pizza recipes')).ids).toEqual([]);
    for (const [text, id] of [['do you work with companies in Dubai', 'guide-ai-consulting-uae-saudi-arabia-oman'], ['do you sign an NDA', 'trust-and-security']]) expect((await guide(text)).ids[0], text).toBe(id);
    expect((await guide('a')).status).toBe(400);
  });
});

test.describe('which page follows', () => {
  test('every page has the marker of its kind', () => {
    for (const [id, kind] of [['ai-strategy', 'Rokkun MOVE™ step 1'], ['run-and-scale', 'Rokkun MOVE™ step 4'], ['digital-twin-operations', 'Digital twins'], ['modernise-existing-systems', 'AI-first software'], ['private-and-sovereign-ai', 'For enterprises'], ['qa-engineering', 'Engineering'], ['remote-teams', 'Teams and deployment'], ['guide-rag-vs-fine-tuning', 'Guide'], ['case-press-monitoring', 'Case study'], ['industry-legal', 'Industry'], ['white-papers', 'Insights'], ['our-story', 'About Rokkun'], ['contact', 'Contact']]) expect(kindOf(id), id).toBe(kind);
  });
  test('a guide leads to one on the same topic first, then to any other', () => {
    const topic = (path: string) => overview.items.find((g) => path.endsWith(`/${g.slug}`))!.topic.split(' ');
    for (const g of overview.items) {
      const main = g.topic.split(' ')[0], links = nextOf(`guide-${g.slug}`)!.links, others = overview.items.filter((x) => x.topic.split(' ').includes(main)).length - 1;
      expect(links.length, g.slug).toBeGreaterThan(0);
      if (others) expect(topic(links[0].path), g.slug).toContain(main);
    }
  });
  test('a case study leads to one from the same industry when there is one, and says what it is', () => {
    for (const c of cases) {
      const link = nextOf(c.route!)!.links[0], to = cases.find((x) => routeById(x.route!).path === link.path)!;
      const kin: string[] = c.sectors.filter((x) => x !== 'other');
      if (cases.some((x) => x !== c && x.sectors.some((y) => kin.includes(y)))) expect(to.sectors.some((x) => kin.includes(x)), c.id).toBe(true);
      expect(link.name).toBe(to.title.replace(/\.$/, ''));
    }
  });
  test('an industry leads to a project from that industry, never to another industry when there is one', () => {
    for (const id of ['manufacturing', 'healthcare', 'fintech', 'real-estate', 'recruitment', 'education', 'hospitality'] as const) {
      const to = cases.find((x) => routeById(x.route!).path === nextOf(`industry-${id}`)!.links[0].path);
      expect(to?.sectors, id).toContain(id);
    }
  });
  test('walking on from any guide or case study reaches every other one', () => {
    for (const ids of [overview.items.map((g) => `guide-${g.slug}`), cases.map((c) => c.route!)]) {
      const read = new Set([ids[0]]); let at = ids[0];
      while (read.size < ids.length) { const to = nextOf(at)!.links.map((l) => ids.find((x) => routeById(x).path === l.path)!).find((x) => !read.has(x)); if (!to) break; read.add(at = to); }
      expect(read.size).toBe(ids.length);
    }
  });
});
