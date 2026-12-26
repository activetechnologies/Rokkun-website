/**
 * Finds two level lines close together with nothing between them, for example the line under the last entry of a list
 * and the line of the row that holds the list. Runs in the browser: pass it to page.evaluate.
 */
export function doubleLines(root = 'body'): string[] {
  const NEAR = 48, WIDE = 120;
  type Line = { x1: number; x2: number; y: number; h: number; from: string; card: boolean };
  type Box = { l: number; r: number; t: number; b: number };
  const alpha = (c: string) => { const m = c.match(/[\d.]+/g) ?? []; return c === 'transparent' ? 0 : m.length > 3 ? Number(m[3]) : 1; };
  const name = (e: Element) => {
    const one = (n: Element) => n.tagName.toLowerCase() + (n.id ? `#${n.id}` : '') + [...n.classList].slice(0, 2).map((k) => `.${k}`).join('');
    const up = e.parentElement, section = e.closest('section[id],footer,header,[role=dialog]');
    return `${section && section !== e ? `${one(section)} ` : ''}${up && up !== section ? `${one(up)}>` : ''}${one(e)}`;
  };
  const clips = new Map<Element, Box>();
  const all: Box = { l: -1e6, r: 1e6, t: -1e6, b: 1e6 };
  const clip = (e: Element | null): Box => {
    if (!e || e === document.body || e === document.documentElement) return all;
    const known = clips.get(e); if (known) return known;
    const up = clip(e.parentElement), s = getComputedStyle(e);
    let box = up;
    if (s.overflowY !== 'visible' || s.overflowX !== 'visible') {
      const r = e.getBoundingClientRect();
      const scrolls = /auto|scroll/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 1;
      box = { l: Math.max(up.l, r.left), r: Math.min(up.r, r.right), t: scrolls ? up.t : Math.max(up.t, r.top), b: scrolls ? up.b : Math.min(up.b, r.bottom) };
    }
    clips.set(e, box);
    return box;
  };
  const lines: Line[] = [], filled: Box[] = [];
  const add = (x1: number, x2: number, y: number, h: number, from: string, c: Box, card = false) => {
    x1 = Math.max(x1, c.l); x2 = Math.min(x2, c.r);
    if (x2 - x1 > 8 && y >= c.t - 1 && y + h <= c.b + 1) lines.push({ x1, x2, y, h, from, card });
  };
  const top = document.querySelector(root); if (!top) return [];
  const walk = document.createTreeWalker(top, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, (n) => {
    // a bar or a drawer that floats over the page has its lines elsewhere
    if (n === top || n.nodeType === 3) return NodeFilter.FILTER_ACCEPT;
    const e = n as Element;
    if (scrollY > 0 && e.matches('.pnav')) return NodeFilter.FILTER_REJECT; // the section bar floats as soon as the page has moved
    return e.matches('.rk-pop,script,style,template,noscript') || getComputedStyle(e).position === 'fixed' ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
  });
  for (let n: Node | null = top; n; n = walk.nextNode()) {
    if (n.nodeType === 3) {
      const e = n.parentElement;
      if (!n.nodeValue?.trim() || !e || !e.checkVisibility({ visibilityProperty: true })) continue;
      const range = document.createRange(); range.selectNodeContents(n);
      const c = clip(e);
      for (const r of range.getClientRects()) if (r.width > 1 && r.bottom > c.t && r.top < c.b) filled.push({ l: r.left, r: r.right, t: r.top, b: r.bottom });
      continue;
    }
    const e = n as HTMLElement;
    if (e.closest('svg') && e.tagName !== 'svg') continue;
    if (!e.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
    const r = e.getBoundingClientRect(), s = getComputedStyle(e), c = clip(e.parentElement);
    if (/^(svg|IMG|CANVAS|VIDEO|INPUT|TEXTAREA|SELECT|I)$/.test(e.tagName) && r.height > 3) filled.push({ l: r.left, r: r.right, t: r.top, b: r.bottom });
    if (r.width > 8) {
      const bt = parseFloat(s.borderTopWidth), bb = parseFloat(s.borderBottomWidth);
      const card = parseFloat(s.borderLeftWidth) > 0 && parseFloat(s.borderRightWidth) > 0 && bt > 0 && bb > 0;
      if (bt && s.borderTopStyle !== 'none' && alpha(s.borderTopColor) > .04) add(r.left, r.right, r.top, bt, `${name(e)} (top)`, c, card);
      if (bb && s.borderBottomStyle !== 'none' && alpha(s.borderBottomColor) > .04) add(r.left, r.right, r.bottom - bb, bb, `${name(e)} (bottom)`, c, card);
      if (r.height > 0 && r.height <= 3 && !bt && !bb && (alpha(s.backgroundColor) > .04 || s.backgroundImage !== 'none')) add(r.left, r.right, r.top, r.height, name(e), c);
    }
    for (const p of ['::before', '::after']) {
      const q = getComputedStyle(e, p);
      if (q.content === 'none' || q.content === 'normal' || q.position !== 'absolute' || q.visibility === 'hidden' || Number(q.opacity) < .05 || q.display === 'none') continue;
      if (/inset\(.*100%/.test(q.clipPath) || /^matrix\(0,/.test(q.transform)) continue;
      const w = parseFloat(q.width), h = parseFloat(q.height), bt = parseFloat(q.borderTopWidth), bb = parseFloat(q.borderBottomWidth);
      const thin = h > 0 && h <= 3 && (alpha(q.backgroundColor) > .04 || q.backgroundImage !== 'none');
      if (!(thin || (bt && alpha(q.borderTopColor) > .04) || (bb && alpha(q.borderBottomColor) > .04)) || !(w > 8)) continue;
      let base: Element | null = e; while (base && base !== document.body && getComputedStyle(base).position === 'static') base = base.parentElement;
      if (!base) continue;
      const o = base.getBoundingClientRect(), bs = getComputedStyle(base);
      const x = o.left + parseFloat(bs.borderLeftWidth) + parseFloat(q.left), y = o.top + parseFloat(bs.borderTopWidth) + parseFloat(q.top), cc = clip(e);
      if (thin) add(x, x + w, y, h, name(e) + p, cc);
      else if (bt && alpha(q.borderTopColor) > .04) add(x, x + w, y, bt, `${name(e)}${p} (top)`, cc);
      if (!thin && bb && alpha(q.borderBottomColor) > .04) add(x, x + w, y + bt + h, bb, `${name(e)}${p} (bottom)`, cc);
    }
  }
  // cells side by side draw one line together
  lines.sort((a, b) => a.y - b.y || a.x1 - b.x1);
  const rows: Line[] = [];
  for (const l of lines) {
    const same = rows.find((k) => { const over = Math.min(k.x2, l.x2) - Math.max(k.x1, l.x1), off = Math.abs(k.y - l.y); return over >= -2 && (off < .5 || (off < 1.5 && over < 8)); });
    if (same) { same.x1 = Math.min(same.x1, l.x1); same.x2 = Math.max(same.x2, l.x2); same.card = same.card && l.card; } else rows.push({ ...l });
  }
  const found: string[] = [];
  rows.forEach((a, i) => {
    if (a.x2 - a.x1 < WIDE) return;
    for (const b of rows.slice(i + 1)) {
      const gap = b.y - (a.y + a.h); if (gap > NEAR) break;
      const both = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1);
      if (gap < 0 || both < .8 * Math.max(a.x2 - a.x1, b.x2 - b.x1)) continue;
      if (a.card && b.card) continue; // two cards, one under the other
      const l = Math.max(a.x1, b.x1), r = Math.min(a.x2, b.x2);
      if (filled.some((f) => f.r > l && f.l < r && (f.t + f.b) / 2 > a.y && (f.t + f.b) / 2 < b.y + b.h)) continue;
      found.push(`${a.from} + ${b.from}, ${Math.round(gap)}px apart, at ${Math.round(a.y + scrollY)}`);
      break;
    }
  });
  return found;
}
