/**
 * Never two level lines close together with nothing between them (docs/STYLE.md, "Lines"). Measured on every page as it loads
 * and again after each row, tab and drawer is opened, because most pairs only show when something is open. How it finds them: tests/lines.ts.
 */
import { test, expect } from '@playwright/test';
import { doubleLines } from './lines';
import { pages } from './pages';

const screens = [{ name: 'desktop', width: 1440, height: 900 }, { name: 'tablet', width: 768, height: 1024 }, { name: 'phone', width: 390, height: 844 }];

/** Looked at and right: the edge of a part in a picture under the edge of the picture's frame, a switch in its bar, and the mark on an open tab. */
const fine = [
  /\.pk-sv \(top\) \+ /, // drawer: the tinted sample and its first box
  /\.rk-ct-bar \(bottom\) \+ /, // the bar of a sample screen and the first box in it
  /\.rgm-tr>i \+ |\.rgx-tr>i \+ /, // the empty bar "Traffic on new modules" in its box
  /\.rt-sw\.st-sw \(bottom\) \+ /, // the switch in the bar of the sample
  /\(top\) \+ .*button[^ ]*::before, 0px/, // the blue line on top of the open cell
  /button[^ ]*::before \+ .*\.rk-jt \(bottom\), 0px/, // the blue line under the open tab
  /\.rkc-ts \(bottom\) \+ .*\.shot-phone[^ ]* \(top\)/, // the tabs of the case studies and the frame of a drawn phone under them
  /\.shot-[^ ]* \(bottom\) \+ .*\.rkc-cv\.rkc-sh \(bottom\)/, // phones: the screen of a case study runs off its frame and has faded out there (rk-cases.css)
  /button[^ ]* \(bottom\) \+ .*button[^ ]*::before, 1\dpx/, // two cards, the lower one open
];

for (const s of screens) {
  test.describe(s.name, () => {
    test.use({ viewport: { width: s.width, height: s.height }, isMobile: s.width < 981, hasTouch: s.width < 981 });
    for (const { path } of pages) {
      test(`${path} has no double lines`, async ({ page }) => {
        await page.addInitScript(`window.__name = (f) => f; window.doubleLines = ${doubleLines.toString()}`);
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(300);
        const found = await page.evaluate(async () => {
          const look = (window as unknown as { doubleLines: (root?: string) => string[] }).doubleLines;
          const got = new Map<string, string>(), drawer = '.rk-pop.on .rk-pop-b';
          const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
          /** What counts is what stands there when the movement is over (it takes about half a second), so end it at once. */
          const still = async (ms: number) => {
            await wait(ms);
            for (const m of document.getAnimations()) if (Number.isFinite(Number(m.effect?.getComputedTiming().endTime))) m.finish();
            await wait(10);
          };
          const seen = (e: Element) => e.checkVisibility({ visibilityProperty: true });
          const note = (when: string, root?: string) => look(root).forEach((x) => { const pair = x.replace(/, at -?\d+$/, ''); if (!got.has(pair)) got.set(pair, `${x} (${when})`); });
          const words = (e: Element) => (e.textContent ?? '').trim().slice(0, 40);
          document.addEventListener('click', (e) => { if ((e.target as Element).closest('a[href]')) e.preventDefault(); }, true);
          note('as loaded');
          const controls = [...document.querySelectorAll<HTMLElement>('[aria-expanded],summary,[role=tab],[aria-haspopup=dialog],[aria-pressed],.sf-row>button')];
          for (const c of controls) {
            if (c.closest('header') || !c.isConnected || !seen(c)) continue;
            c.click(); await still(30);
            const open = document.querySelector(drawer);
            if (!open) { note(`after "${words(c)}"`); continue; }
            note(`drawer "${words(c)}"`, drawer);
            for (const row of open.querySelectorAll<HTMLElement>('[aria-expanded],summary,[role=tab]')) {
              if (!seen(row)) continue;
              row.click(); await still(30); note(`drawer "${words(c)}", "${words(row)}"`, drawer);
            }
            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await wait(40);
          }
          return [...got.values()];
        });
        expect(found.filter((x) => !fine.some((f) => f.test(x)))).toEqual([]);
      });
    }
  });
}

/* The first text under a line inside an opened row has room (Akshay, 27 Dec 2026: "text too close to line"). The shared row takes the space of every
   paragraph and list in it away (rk-std.css), so a part with its own line has to ask for it again. */
for (const s of screens.slice(1)) {
  test.describe(`rows on a ${s.name}`, () => {
    test.use({ viewport: { width: s.width, height: s.height }, isMobile: true, hasTouch: true });
    for (const { path } of pages) {
      test(`${path}: text in an open row stands clear of the line above it`, async ({ page }) => {
        await page.goto(path);
        const close = await page.evaluate(() => {
          document.querySelectorAll('details').forEach((d) => { d.removeAttribute('name'); d.open = true; });
          return [...document.querySelectorAll<HTMLElement>('.rk-row-p :is(p,ul,ol,dl)')].filter((e) => {
            const c = getComputedStyle(e);
            return e.checkVisibility() && parseFloat(c.borderTopWidth) > 0 && c.borderTopStyle !== 'none' && parseFloat(c.paddingTop) < 12;
          }).map((e) => `${e.tagName}.${e.className}: ${getComputedStyle(e).paddingTop} above "${e.innerText.trim().slice(0, 30)}"`);
        });
        expect(close).toEqual([]);
      });
    }
  });
}
