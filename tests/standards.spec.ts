/**
 * Site standards: the 15 choices of 23 Dec 2026, measured on every page as the browser draws it.
 * check-rules.ts reads the stylesheets; this file reads the result, so a page style that wins over a shared one is caught too.
 * An exception needs a written reason in EXCEPTIONS and Akshay's approval.
 */
import { guides } from '../src/content/guides';
import { routes } from '../src/config/routes';
import { expect, test, type Page } from '@playwright/test';
import { pages, widths } from './pages';

/**
 * Desktop: the two faint vertical lines must run down every section between the hero and the closing band, whichever
 * stylesheet draws them. Read from the drawn page, so a new section or page type without them fails. Returns the sections without.
 */
async function sectionsWithoutGuides(page: Page): Promise<string[]> {
  const HERO = '.hero, .hx, .ab-hero, .lg-hero, .ct-hero, .wp-stand, .ks-top, .gd-hero';
  const count = await page.evaluate((hero) => {
    const all = [...document.querySelectorAll<HTMLElement>('main section, main .lg-grid, main .wp-wall')].filter((s) => !s.parentElement!.closest('section:not(.wp-stand), .lg-grid')
      && s.checkVisibility() && s.getBoundingClientRect().height > 60 && !s.matches(hero) && s.id !== 'contact' && s.id !== 'enquiry');
    all.forEach((s, i) => s.setAttribute('data-guide', String(i)));
    return all.length;
  }, HERO);
  const missing: string[] = [];
  for (let i = 0; i < count; i++) {
    const at = await page.evaluate((k) => {
      const e = document.querySelector<HTMLElement>(`[data-guide="${k}"]`)!;
      e.scrollIntoView({ behavior: 'instant', block: 'start' });
      window.scrollBy({ top: -140, behavior: 'instant' });
      const r = e.getBoundingClientRect();
      return { name: e.id || e.className, top: Math.ceil(Math.max(140, r.top + 8)), bottom: Math.floor(Math.min(innerHeight - 8, r.bottom - 8)) };
    }, i);
    const height = at.bottom - at.top;
    if (height < 20) continue;
    await page.waitForTimeout(80);
    for (const [side, x] of [['left', 136], ['right', 1288]] as const) {
      const shot = (await page.screenshot({ clip: { x, y: at.top, width: 16, height } })).toString('base64');
      const drawn = await page.evaluate(async (b64) => {
        const img = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
        const canvas = new OffscreenCanvas(img.width, img.height);
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0);
        const { data, width, height: rows } = ctx.getImageData(0, 0, img.width, img.height);
        const light = (px: number, y: number) => data[(y * width + px) * 4] + data[(y * width + px) * 4 + 1] + data[(y * width + px) * 4 + 2];
        let best = 0;
        for (let px = 2; px < width - 2; px++) {
          let n = 0;
          for (let y = 0; y < rows; y++) if (Math.min(light(px - 2, y), light(px + 2, y)) - light(px, y) >= 9) n++;
          best = Math.max(best, n);
        }
        return best / rows > 0.6;
      }, shot);
      if (!drawn) missing.push(`column-guides: #${at.name} (no ${side} line)`);
    }
  }
  return missing;
}

/**
 * Desktop: one hairline, 1080px wide, between two white sections; none where the colour changes and none right under the
 * chapter bar, which has its own. The closing section starts with its pattern instead. Read from the drawn page.
 * The homepage has a dashed line above every section after the client logos, also where the colour changes (Akshay, 25 Dec 2026).
 */
async function wrongSeparators(page: Page): Promise<string[]> {
  const home = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.B > section:not(.hero, .wall, #contact)')].map((s) => {
    const line = getComputedStyle(s, '::after');
    const drawn = line.content !== 'none' && line.display !== 'none' && line.borderTopStyle === 'dashed' && parseFloat(line.borderTopWidth) >= 1;
    return { name: s.id, drawn, width: Math.round(parseFloat(line.width)) };
  }));
  if (home.length) return home.filter((s) => !s.drawn || s.width !== 1080).map((s) => `separator: #${s.name} (${s.drawn ? `dashed line ${s.width}px wide` : 'no dashed line above it'})`);
  const pairs = await page.evaluate(() => {
    const all = [...document.querySelectorAll<HTMLElement>('main section, main .lg-grid, main .wp-wall')].filter((s) => !s.parentElement!.closest('section:not(.wp-stand), .lg-grid')
      && s.checkVisibility() && s.getBoundingClientRect().height > 60);
    all.forEach((s, i) => s.setAttribute('data-line', String(i)));
    return all.map((s, i) => ({ i, name: s.id || s.className, closing: s.id === 'contact' || s.id === 'enquiry',
      touches: i > 0 && Math.abs(s.getBoundingClientRect().top - all[i - 1].getBoundingClientRect().bottom) < 2,
      doubled: !!s.previousElementSibling?.matches('.pnav') && !!s.querySelector('.sep')?.checkVisibility() }));
  });
  const wrong = pairs.filter((s) => s.doubled).map((s) => `separator: #${s.name} (a second line under the chapter bar)`);
  for (const { i, name } of pairs.filter((s) => s.touches && !s.closing)) {
    const y = await page.evaluate((k) => {
      const e = document.querySelector<HTMLElement>(`[data-line="${k}"]`)!;
      window.scrollTo({ top: Math.round(e.getBoundingClientRect().top + scrollY) - 450, behavior: 'instant' });
      return Math.round(e.getBoundingClientRect().top);
    }, i);
    if (y < 160) continue;
    await page.waitForTimeout(80);
    const shot = (await page.screenshot({ clip: { x: 150, y: y - 14, width: 1140, height: 28 } })).toString('base64');
    const seen = await page.evaluate(async (b64) => {
      const img = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
      const canvas = new OffscreenCanvas(img.width, img.height);
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      const { data, width } = ctx.getImageData(0, 0, img.width, img.height);
      const light = (x: number, row: number) => data[(row * width + x) * 4] + data[(row * width + x) * 4 + 1] + data[(row * width + x) * 4 + 2];
      const middle = (row: number) => [...Array(width).keys()].map((x) => light(x, row)).sort((a, b) => a - b)[width >> 1];
      let line: number[] = [];
      for (let row = 11; row <= 17; row++) {
        const on = [...Array(width).keys()].filter((x) => Math.min(light(x, row - 2), light(x, row + 2)) - light(x, row) >= 9);
        if (on.length > line.length) line = on;
      }
      return { sameColour: Math.abs(middle(2) - middle(25)) <= 15, share: line.length / 1080, from: line[0] + 150, to: line[line.length - 1] + 150 };
    }, shot);
    if (seen.sameColour && seen.share < 0.95) wrong.push(`separator: #${name} (no line above it)`);
    else if (seen.sameColour && (Math.abs(seen.from - 180) > 1 || Math.abs(seen.to - 1259) > 1)) wrong.push(`separator: #${name} (line runs from ${seen.from} to ${seen.to})`);
    else if (!seen.sameColour && seen.share > 0.5) wrong.push(`separator: #${name} (a line where the colour changes)`);
  }
  return wrong;
}

/** "page path | check | selector the message names": reason */
const EXCEPTIONS: Record<string, string> = {
  '/ | card-swipe | #clients div.sg-m': 'client logos drift by on their own; there is nothing to swipe',
};

const SIZES = {
  desktop: { headline: 48, intro: 18, closing: 32 },
  phone: { headline: 32, intro: 16, closing: 28 },
};

/** The case studies: the overview and every story. */
const CASES = routes.filter((r) => r.id === 'case-studies' || r.parent === 'case-studies').map((r) => r.path);
/** The About menu, moved on 24 Dec 2026. */
const ABOUT = ['/about/our-story', '/about/how-we-work', '/about/trust-and-security', '/about/life-at-rokkun', '/careers', '/contact'];
/** Pages in the studio theme (docs/STYLE.md, 24 Dec 2026). Larger headlines and one size for sentences: 16px. */
const STUDIO = new Set(['/', '/ai-transformation/ai-strategy', '/ai-transformation/prepare-your-data-and-systems',
  '/ai-transformation/put-ai-to-work', '/ai-transformation/run-and-scale', '/ai-transformation/private-and-sovereign-ai',
  '/digital-twins/physical-assets', '/digital-twins/operations',
  '/tech-startups/ai-engineering', '/tech-startups/product-and-software-engineering', '/tech-startups/data-engineering',
  '/tech-startups/devops-and-cloud-engineering', '/tech-startups/qa-engineering', '/tech-startups/cybersecurity-and-ai-security',
  '/tech-startups/forward-deployment-engineering', '/tech-startups/remote-engineering-teams',
  '/ai-first-software/build', '/ai-first-software/modernise', '/privacy', '/terms',
  ...ABOUT, ...CASES]);
/** Studio pages whose lead lines follow the rule of 24 Dec 2026: Inter, 18px on every screen. Add a page here when its lead lines are moved. */
const INTER_LEAD = new Set(['/', '/ai-transformation/prepare-your-data-and-systems',
  '/ai-transformation/put-ai-to-work', '/ai-transformation/run-and-scale', '/ai-transformation/private-and-sovereign-ai',
  '/digital-twins/physical-assets', '/digital-twins/operations',
  '/tech-startups/ai-engineering', '/tech-startups/product-and-software-engineering', '/tech-startups/data-engineering',
  '/tech-startups/devops-and-cloud-engineering', '/tech-startups/qa-engineering', '/tech-startups/cybersecurity-and-ai-security',
  '/tech-startups/forward-deployment-engineering', '/tech-startups/remote-engineering-teams',
  '/ai-first-software/build', '/ai-first-software/modernise', '/privacy', '/terms',
  ...ABOUT, ...CASES]);
const STUDIO_SIZES = {
  desktop: { headline: 52, intro: 20, closing: 36 },
  phone: { headline: 32, intro: 18, closing: 28 },
};
/** The pages of the Insights menu: White papers, the guides, the Industries overview and the eight industries. */
const INSIGHTS = ['/insights/white-papers', '/insights/guides', '/insights/guides/digital-twin-cost', ...Object.keys(guides).map((slug) => `/insights/guides/${slug}`), '/industries', ...['manufacturing', 'healthcare', 'fintech', 'real-estate', 'legal', 'recruitment', 'education', 'hospitality'].map((id) => `/industries/${id}`)];
/** The overview service pages are built from the same parts as the guides. */
const COMPANY = ['/digital-twins/company-in-india', '/ai-transformation/company-in-india'];
for (const path of [...INSIGHTS, ...COMPANY]) { STUDIO.add(path); INTER_LEAD.add(path); }

for (const w of widths) {
  for (const p of pages) {
    test(`${p.path} follows the site standards at ${w.name}`, async ({ page }) => {
      test.setTimeout(60_000);
      await page.setViewportSize({ width: w.width, height: w.height });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(p.path);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(300);

      const measure = () => page.evaluate(({ size, phone, studio }) => {
        const out: { check: string; at: string; saw: string }[] = [];
        const shown = (e: Element) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getBoundingClientRect().width > 1;
        const name = (e: Element) => {
          const own = e.id ? '#' + e.id : e.tagName.toLowerCase() + (e.classList[0] ? '.' + e.classList[0] : '');
          const sec = e.closest('section[id]');
          return sec && sec !== e ? `#${sec.id} ${own}` : own;
        };
        const px = (e: Element) => parseFloat(getComputedStyle(e).fontSize);
        const add = (check: string, e: Element, saw: string) => out.push({ check, at: name(e), saw });

        // 1. headlines, and the text beside them (legal pages are documents with their own sizes)
        const legal = /^\/(privacy|terms)/.test(location.pathname);
        const contact = location.pathname.startsWith('/contact');
        for (const h of document.querySelectorAll(studio ? 'section[id] h2, section[id] .oxs-h3, section[id] h3.h2' : 'section[id] h2')) {
          if (!shown(h) || h.closest('header, footer, nav, form, li')) continue;
          if (h.closest('.ct-card')) continue; // the title of the enquiry form
          const closing = !contact && h.closest('#contact') !== null;
          if (legal && !closing) continue;
          const want = closing ? size.closing : size.headline;
          if (px(h) !== want) add('headline-size', h, `${px(h)}px, should be ${want}px`);
          if (!getComputedStyle(h).fontFamily.includes('Space Grotesk')) add('headline-font', h, getComputedStyle(h).fontFamily);
          if (studio) {
            const c = getComputedStyle(h);
            if (c.fontWeight !== '500') add('headline-weight', h, c.fontWeight);
            const eb = h.previousElementSibling;
            const gap = eb?.matches('.eb') ? Math.round(h.getBoundingClientRect().top - eb.getBoundingClientRect().bottom) : null;
            if (gap !== null && gap !== (phone ? 12 : 16)) add('headline-gap', h, `${gap}px under the small title, should be ${phone ? 12 : 16}px`);
          }
        }
        for (const t of document.querySelectorAll('.rk-lead, .ab-intro, .fq-intro, .ld')) {
          if (!shown(t) || t.closest('#contact, #top') || t.matches('.st-lead')) continue;
          if (px(t) !== size.intro) add('intro-size', t, `${px(t)}px, should be ${size.intro}px`);
        }

        // lead lines (docs/STYLE.md, assets/ds/st-lead.css): on a page that uses the shared style, every lead has it and looks the same
        const leads = [...document.querySelectorAll('.st-lead')].filter(shown);
        for (const t of leads.length ? document.querySelectorAll('.lead, .rk-lead, .fq-intro, .ld, .nxc-t, .head > p') : []) if (shown(t) && !t.matches('.st-lead')) add('lead-class', t, 'a lead line without st-lead');
        for (const t of leads) {
          for (const e of [t, ...t.querySelectorAll('*')]) {
            if (e.closest('.gd-src')) continue; // the small number of a source, in the guides
            const c = getComputedStyle(e);
            const saw = `${c.fontFamily.split(',')[0]} ${c.fontWeight} ${c.fontSize} ${c.color}`;
            if (saw !== 'Inter 500 18px rgb(61, 76, 104)') add('lead-style', e, saw);
          }
        }
        // desktop, above a full-width block (not in a case study or on a legal page): headline and lead line take two lines each, the longer
        // one 60% to 80% of the content width, so the right side is not empty (docs/STYLE.md, "Line breaks"); [data-short] marks a head that Akshay asked to be shorter
        if (!phone) {
          for (const head of document.querySelectorAll('main section:not(#contact) :is(.st-head, .rkw-head):not(.ks *, [data-short])')) {
            const width = head.getBoundingClientRect().width;
            if (width < 1000) continue;
            for (const e of head.querySelectorAll(':scope h2.h2, :scope > .st-lead')) {
              if (!shown(e) || e.closest('[role="tabpanel"]')) continue;
              const range = document.createRange();
              range.selectNodeContents(e);
              const rows = new Map<number, [number, number]>();
              for (const q of [...range.getClientRects()].filter((c) => c.width > 1)) {
                const key = [...rows.keys()].find((k) => Math.abs(k - q.bottom) < 14) ?? q.bottom;
                const row = rows.get(key) ?? [q.left, q.right];
                rows.set(key, [Math.min(row[0], q.left), Math.max(row[1], q.right)]);
              }
              const share = Math.max(...[...rows.values()].map(([l, right]) => right - l)) / width;
              if (rows.size !== 2 || share < 0.6 || share > 0.8) add('two-lines', e, `${rows.size} lines, ${Math.round(share * 100)}% of the width: write it for two lines of about 70%`);
            }
          }
        }
        // the lead stands directly under its headline, on the same left edge (in the next step card it stands above the button)
        for (const t of leads) {
          if (!phone && t.closest('.st-side')) continue; // homepage: beside the headline, on the edge of the last column
          // desktop, a headline above a full-width block: both take two even lines that fill about 70% of the width
          if (!phone && t.parentElement!.matches('.st-head:not(.ks *)')) {
            const a = t.parentElement!.querySelector('h1, h2')!.getBoundingClientRect(), b = t.getBoundingClientRect();
            if (Math.abs(a.left - b.left) > 1.5) add('lead-edge', t, `starts at ${Math.round(b.left)}px, the headline at ${Math.round(a.left)}px`);
            if (Math.round(b.top - a.bottom) !== 20) add('lead-gap', t, `${Math.round(b.top - a.bottom)}px below the headline, should be 20px`);
            continue;
          }
          const h = t.closest('section')!.querySelector('h1, h2:not(.phz-h)') ?? t.closest('.phz')?.querySelector('.phz-n button');
          if (!h || (!phone && t.closest('#contact')) || !(h.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
          const a = h.getBoundingClientRect(), b = t.getBoundingClientRect();
          if (Math.abs(a.left - b.left) > 1.5) add('lead-edge', t, `starts at ${Math.round(b.left)}px, the headline at ${Math.round(a.left)}px`);
          if (b.top < a.bottom) add('lead-under', t, 'beside the headline, should be under it');
          const joined = t.previousElementSibling === h || t.parentElement!.matches('.st-head');
          const gap = Math.round(b.top - a.bottom);
          if (joined && gap !== (phone ? 16 : 24)) add('lead-gap', t, `${gap}px below the headline, should be ${phone ? 16 : 24}px`);
        }

        // the FAQ moves on scroll: the headline column stays in place while the longer column of questions passes it
        for (const l of studio && !phone ? document.querySelectorAll<HTMLElement>('#faq .fq-left') : []) {
          if (!shown(l)) continue;
          const list = l.closest('section')!.querySelector<HTMLElement>('.fq-list')!;
          if (getComputedStyle(l).position !== 'sticky') add('faq-still', l, 'the headline column does not stay in place');
          if (list.offsetHeight - l.offsetHeight < 200) add('faq-still', l, `only ${list.offsetHeight - l.offsetHeight}px of movement, should be 200px or more`);
          if (l.parentElement!.querySelector('.fq-card')) add('faq-still', l, 'the card stands in the same block, so the headline slides over it');
        }

        // the questions: weight 400 on a computer (Akshay, 24 Dec 2026), 500 and 17px on phones (25 Dec 2026)
        for (const q of studio ? document.querySelectorAll('#faq .fq-q, #faq .fa > button > span') : []) {
          if (shown(q) && innerWidth <= 980 && getComputedStyle(q).fontSize !== '17px') add('question-size', q, getComputedStyle(q).fontSize);
          if (shown(q) && getComputedStyle(q).fontWeight !== (innerWidth > 980 ? '400' : '500')) add('question-weight', q, getComputedStyle(q).fontWeight);
        }

        // banner: the button never sits right under the lead line
        const lead = document.querySelector('#top .st-lead'), cta = document.querySelector('#top .btn');
        if (studio && lead && cta && shown(lead) && shown(cta)) {
          const gap = Math.round(cta.getBoundingClientRect().top - lead.getBoundingClientRect().bottom);
          if (gap >= 0 && gap < 28) add('banner-gap', cta, `${gap}px under the lead line, should be 32px`);
        }

        // words with a list on one side, a graphic on the other: both are centred on one line, so neither hangs too high
        for (const e of studio && !phone ? document.querySelectorAll('.rk-pick, .tw-rl') : []) {
          let g: Element | null = shown(e) ? e.parentElement : null;
          while (g && !(getComputedStyle(g).display === 'grid' && g.children.length === 2 && g.querySelector('h2'))) g = g.parentElement;
          if (!g || g.matches('section') || ![...g.children].some((x) => x.contains(e) && x.querySelector('h2'))) continue;
          const [a, b] = [...g.children].map((x) => x.getBoundingClientRect());
          const off = Math.round(Math.abs(a.top + a.height / 2 - b.top - b.height / 2));
          if (off > 24) add('side-by-side', g, `the graphic is ${off}px off the middle of the words`);
        }

        // sentences inside sections and cards: 15px, notes 13px, headline text 18px or 16px, nothing in between
        const text = studio ? [12, 13, 14, 16] : phone ? [12, 13, 15, 16] : [12, 13, 15, 18];
        for (const t of legal || contact ? [] : document.querySelectorAll('section p, section li')) {
          if (!shown(t) || t.matches('.st-lead') || t.closest('#top, .hx, .hero, .ab-hero, [aria-hidden="true"]') || !getComputedStyle(t).fontFamily.startsWith('Inter')) continue;
          if (studio && px(t) === size.intro && t.matches('.rk-lead, .ld, .nxc-t, .rkh-hd > p, .head > p')) continue; // a lead line, on its own size
          const words = [...t.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue!.trim()).join(' ');
          if (words.length > 30 && !text.includes(px(t))) add('text-size', t, `${px(t)}px: "${words.slice(0, 40)}"`);
        }

        // 2. the selected switch or tab is never filled with navy or blue
        for (const e of document.querySelectorAll('[aria-selected="true"], [aria-pressed="true"], [role="radio"][aria-checked="true"]')) {
          if (!shown(e)) continue;
          const m = getComputedStyle(e).backgroundColor.match(/[\d.]+/g)!.map(Number);
          if ((m[3] ?? 1) > 0.1 && Math.max(m[0], m[1], m[2]) - Math.min(m[0], m[1], m[2]) > 14) add('selected-fill', e, getComputedStyle(e).backgroundColor);
        }

        // tabs over a panel: the line sits under the open tab, and the open tab has the same background as the others
        const seen = (c: string) => !/^(none|normal)$/.test(c);
        for (const e of document.querySelectorAll(`.hb.on, .rkc-tb [aria-selected="true"], .ts-q-tabs .on, .cv-t.on, .se-mt [aria-selected="true"], .rk-jt [aria-selected="true"]${phone ? '' : ', .sz-tab.on, .mvx-t.on, .sg-s.on'}`)) {
          if (!shown(e) || e.closest('.se-chips') && !phone) continue;
          const box = e.getBoundingClientRect();
          const real = e.querySelector('i.cv-pg, .rkc-tb i') ?? (e.closest('.se-mt') ? e.parentElement!.querySelector('.se-ind') : null);
          const line = real && !e.closest('.se-mt') ? getComputedStyle(real) : (['::before', '::after'] as const).map((q) => getComputedStyle(real ?? e, q)).find((c) => seen(c.content) && c.height === '2px');
          if (!line) add('tab-line', e, 'no gradient line');
          else if (Math.abs(parseFloat(line.bottom)) > 2 || parseFloat(line.top) < box.height / 2) add('tab-line', e, `line ${line.top} from the top, should be underneath`);
          const other = [...e.parentElement!.children].find((x) => x !== e && x.tagName === e.tagName && !x.matches(':hover'));
          if (other && !e.matches(':hover') && getComputedStyle(other).backgroundColor !== getComputedStyle(e).backgroundColor) add('tab-fill', e, `${getComputedStyle(e).backgroundColor}, the other tabs are ${getComputedStyle(other).backgroundColor}`);
        }

        // lists you pick from: a line on the left of the picked row, no fill, names 20px in the studio theme (Akshay, 24 Dec 2026), 18px before it
        for (const e of phone ? [] : document.querySelectorAll('.rk-pick [aria-selected="true"]')) {
          if (!shown(e)) continue;
          const row = e.parentElement!.matches('li') ? e.parentElement! : e;
          const line = getComputedStyle(row, '::before');
          if (line.width !== '2px' || line.left !== '-2px' || line.transform !== 'none') add('list-line', e, `width ${line.width}, left ${line.left}, ${line.transform}`);
          if (!row.matches(':hover') && [row, e].some((x) => getComputedStyle(x).backgroundColor !== 'rgba(0, 0, 0, 0)')) add('list-fill', e, 'the picked row has a background');
          const b = e.querySelector('b, .t');
          const name = studio ? 20 : 18;
          if (b && px(b) !== name) add('list-name', e, `${px(b)}px, should be ${name}px`);
        }

        // How we work on phones: one step showing at a time
        for (const c of document.querySelectorAll('.rkh-c')) {
          const n = [...c.querySelectorAll('.rkh-v > li')].filter(shown).length;
          if (shown(c) && n !== 1) add('one-step', c, `${n} steps showing`);
        }

        // 3. phones: cards are swiped only in the shared part made for it (Swipe, src/components/phone/kit.tsx), whose next card shows at the edge.
        //    Rows of tabs may scroll; any other row of cards may not
        if (phone) {
          for (const e of document.querySelectorAll('section *')) {
            if (!shown(e) || !/auto|scroll/.test(getComputedStyle(e).overflowX) || e.scrollWidth <= e.clientWidth + 8) continue;
            if ((e.matches('.sf-sw,.wyl') || e.parentElement!.matches('[data-swipe]')) && e.children[1].getBoundingClientRect().left < innerWidth - 24) continue;
            const tabs = e.matches('[role="tablist"]') || e.querySelector('button, [role="tab"]') !== null;
            if (!tabs || e.clientHeight > 120) add('card-swipe', e, `${e.scrollWidth}px wide in ${e.clientWidth}px`);
          }
        }

        // 4. nothing runs off the page, and no words are cut by the box around them
        const over = document.documentElement.scrollWidth - innerWidth;
        if (over > 0) out.push({ check: 'sideways-scroll', at: 'page', saw: `${over}px too wide` });
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const r = document.createRange();
        while (walk.nextNode()) {
          const el = walk.currentNode.parentElement!;
          if (!walk.currentNode.nodeValue!.trim() || !el.closest('section') || el.closest('[aria-hidden="true"], script, style, title, [inert]') || !shown(el)) continue;
          r.selectNodeContents(walk.currentNode);
          const t = r.getBoundingClientRect();
          if (t.width < 2) continue;
          let scroller = false;
          for (let a: Element | null = el; a && a !== document.body; a = a.parentElement) {
            const s = getComputedStyle(a);
            if (/auto|scroll/.test(s.overflowX + s.overflowY)) {
              scroller = true;
              break;
            }
            if (!/hidden|clip/.test(s.overflowX + s.overflowY)) continue;
            const b = a.getBoundingClientRect();
            if (b.width < 4 || b.height < 4 || t.bottom <= b.top + 2 || t.top >= b.bottom - 2 || t.right <= b.left + 2 || t.left >= b.right - 2) break;
            const cut = Math.max(t.right - b.right, b.left - t.left, t.bottom - b.bottom - 3, b.top - t.top - 3);
            if (cut > 2) {
              add('cut-text', el, `"${walk.currentNode.nodeValue!.trim().slice(0, 40)}" cut ${Math.round(cut)}px by ${name(a)}`);
              break;
            }
          }
          // the page itself hides what runs past the screen, so look for that too
          if (!scroller && el.closest('.lg-mq') === null && (t.right > innerWidth + 2 || t.left < -2) && t.left < innerWidth && t.right > 0) {
            add('cut-text', el, `"${walk.currentNode.nodeValue!.trim().slice(0, 40)}" runs off the screen`);
          }
        }
        return out;
      }, { size: { ...(STUDIO.has(p.path) ? STUDIO_SIZES : SIZES)[w.name as 'desktop' | 'phone'], ...(INTER_LEAD.has(p.path) && { intro: 18 }) }, phone: w.name === 'phone', studio: STUDIO.has(p.path) });

      const found = await measure();
      const guides = w.name === 'desktop' ? [...await sectionsWithoutGuides(page), ...await wrongSeparators(page)] : [];
      // open every tab, switch and row that opens, and measure again each time
      const n = await page.evaluate(() => {
        const all = [...document.querySelectorAll<HTMLElement>('section :is([role="tab"], button[aria-pressed], [role="radio"], summary, button[aria-expanded="false"])')]
          .filter((e) => e.checkVisibility() && !e.closest('form, .ct-card, [aria-hidden="true"], [aria-haspopup]') && e.getAttribute('aria-selected') !== 'true');
        all.forEach((e, i) => e.setAttribute('data-std', String(i)));
        return all.length;
      });
      for (let i = 0; i < n; i++) {
        const clicked = await page.evaluate((k) => {
          const e = document.querySelector<HTMLElement>(`[data-std="${k}"]`);
          e?.click();
          return !!e;
        }, i);
        if (!clicked) continue;
        if (i % 4 === 3 || i === n - 1) {
          await page.waitForTimeout(450);
          found.push(...await measure());
        }
      }

      // walk the How we work steps
      const steps = await page.locator('.rkh-v > li').count();
      const next = page.locator('.rkh-nx');
      if (steps && (await next.isVisible())) {
        for (let i = 1; i < steps; i++) {
          await next.click();
          found.push(...await measure());
        }
        await expect(page.locator('.rkh-n b').last(), 'Next reaches the last step').toHaveText(`Step ${steps} of ${steps}`);
        await expect(page.locator('.rkh-v > li').last()).toBeVisible();
      }

      const broken = found.filter((f) => !EXCEPTIONS[`${p.path} | ${f.check} | ${f.at}`]).map((f) => `${f.check}: ${f.at} (${f.saw})`);
      expect([...new Set([...broken, ...guides])], 'see the rules at the top of tests/standards.spec.ts').toEqual([]);
    });
  }
}

/* the list of chapters looks the same on every page, whichever script opens it (25 Dec 2026) */
for (const [path, bar] of [['/', '#abDc'], ['/industries/healthcare', '#abDc'], ['/ai-transformation/ai-strategy', '.pk-dc'], ['/tech-startups/ai-engineering', '#dkc'], ['/digital-twins/operations', '#dkc']] as const) {
  test(`${path}: the list of chapters has the one look`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 }); await page.goto(path);
    await page.evaluate(() => scrollTo({ top: 2500, behavior: 'instant' })); await page.waitForTimeout(900);
    await page.locator(bar).click();
    const list = page.locator('[role=dialog]:visible').filter({ hasText: 'On this page' });
    await expect(list).toBeVisible();
    await expect(list.locator('em:visible')).toHaveText([/^You.re here$/]);
    const end = await list.locator('em:visible').evaluate((e) => [e.getBoundingClientRect().right, e.closest('li')!.getBoundingClientRect().right].map(Math.round));
    expect(Math.abs(end[0] - end[1])).toBeLessThanOrEqual(1);
  });
}
