/* Dark theme: the one place that says which dark colour stands for which light one (docs/STYLE.md, "Dark theme").
   Two users: tools/build/dark.ts, which writes the dark stylesheet of every page at build time, and st-dark.js, which does the same for
   the menu in the browser, because the menu keeps its styles apart from the page.
   A colour is translated by the job it does: text, bg (a surface), line, shadow or art (a picture). */
(() => {
  const SURFACE = '#131C30'; /* what is a white card in the light theme */
  const EXACT = {
    text: {
      '#172c50': '#F1F4FA', '#4a5872': '#B9C4D8', '#3d4c68': '#C5CFE0', '#33446b': '#C5CFE0', '#3e4b66': '#C5CFE0', '#56627a': '#A3AFC6', '#6b7790': '#A3AFC6',
      '#143db2': '#8FB0FF', '#1d4cd0': '#8FB0FF', '#2456de': '#8FB0FF', '#386af8': '#7FA5FF', '#8a96ab': '#93A0B8', '#8590a4': '#93A0B8',
    },
    bg: {
      '#ffffff': SURFACE, '#f7f8fb': '#18223A', '#f2f4f7': '#1A2540', '#f5f5f5': '#1A2540', '#f4f6f9': '#1A2540', '#eceff5': '#1E2A48', '#eef1f6': '#1E2A48', '#fafbfd': '#0B1120',
      '#172c50': '#2A3B60', '#143db2': '#5B86FF', '#c9d3e6': '#2C3A5A', '#dfe6f3': '#2C3A5A',
      /* the blue tints, light to strong */
      '#f1f6ff': '#0F182C', '#eaf0ff': '#162448', '#e6efff': '#162448', '#dae5ff': '#172750', '#c9d9ff': '#1C3166', '#b7ccff': '#233E80',
    },
    /* drawn lines. White ones stand on strong colours and stay white */
    mark: { '#ffffff': '#ffffff', '#172c50': '#F1F4FA', '#143db2': '#8FB0FF', '#1d4cd0': '#8FB0FF', '#2456de': '#8FB0FF', '#386af8': '#7FA5FF', '#4a5872': '#B9C4D8', '#3d4c68': '#C5CFE0', '#56627a': '#A3AFC6', '#6b7790': '#A3AFC6', '#eaf0ff': '#1C3166', '#dae5ff': '#233E80', '#c9d9ff': '#2C4A94', '#b7ccff': '#3A5DB0' },
    /* a section that is as wide as the window stands on the page's own dark blue */
    page: { '#ffffff': '#0B1120', '#fafbfd': '#0B1120' },
    line: { '#143db2': '#7FA5FF', '#2456de': '#5B86FF', '#ffffff': '#ffffff' },
    art: { '#ffffff': SURFACE, '#4a5872': '#B9C4D8', '#3d4c68': '#C5CFE0', '#56627a': '#A3AFC6', '#6b7790': '#A3AFC6', '#172c50': '#F1F4FA', '#eaf0ff': '#1C3166', '#dae5ff': '#233E80', '#c9d9ff': '#2C4A94', '#b7ccff': '#3A5DB0' },
  };
  const hex2 = (n) => Math.round(n).toString(16).padStart(2, '0');
  const parse = (t) => {
    if (/^white$/i.test(t)) t = '#fff';
    if (/^black$/i.test(t)) t = '#000';
    if (t[0] === '#') {
      const h = t.length < 6 ? [...t.slice(1)].map((c) => c + c).join('') : t.slice(1);
      return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(h.length > 6 ? parseInt(h.slice(6), 16) / 255 : 1);
    }
    const n = t.slice(t.indexOf('(') + 1, -1).split(/[\s,/]+/).filter(Boolean).map((x) => (x.endsWith('%') ? parseFloat(x) / 100 : +x));
    return n.length === 3 ? [...n, 1] : n;
  };
  const hsl = ([r, g, b]) => {
    [r, g, b] = [r / 255, g / 255, b / 255];
    const x = Math.max(r, g, b), m = Math.min(r, g, b), l = (x + m) / 2, d = x - m;
    const h = d && (x === r ? ((g - b) / d + 6) % 6 : x === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
    return [h || 0, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l];
  };
  const rgb = (h, s, l) => { const f = (n) => { const k = (n + h / 30) % 12; return 255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }; return [f(0), f(8), f(4)]; };
  const say = (c, a) => {
    const v = typeof c === 'string' ? parse(c) : c;
    return a >= 1 ? '#' + v.slice(0, 3).map(hex2).join('') : `rgba(${v.slice(0, 3).map(Math.round).join(',')},${+a.toFixed(3)})`;
  };

  const colour = (token, job) => {
    const c = parse(token), a = c[3], key = '#' + c.slice(0, 3).map(hex2).join(''), [h, s, l] = hsl(c);
    const navy = l < .3 && h > 200 && h < 240 && s < .75, white = key === '#ffffff';
    if (job === 'shadow') return l < .4 ? say('#000000', Math.min(.6, a * 3.2)) : token;
    /* see-through navy is a hairline or a faint tint, whatever property it stands in; see-through white on blue stays */
    if (navy && a < .95) return say('#CDDBF7', Math.min(.9, a * 1.25));
    if (white && a < .5) return token;
    const hit = (EXACT[job] && EXACT[job][key]) || (job === 'page' && EXACT.bg[key]);
    if (hit) return say(hit, a);
    if (job === 'text') return l >= .7 ? token : say(rgb(h, Math.min(s, .7), Math.max(.68, 1 - l * .7)), a);
    if (job === 'line') return l > .75 && !(s > .9 && l < .8) ? say('#CDDBF7', a * .16) : l < .55 && h > 200 && h < 240 ? say('#8FB0FF', a) : token;
    /* surfaces and pictures: the lighter a tint, the closer it comes to the page's own dark blue. Strong colours stay */
    if (job === 'mark' && l < .5) return say(rgb(h, Math.min(s, .7), Math.max(.68, 1 - l * .7)), a);
    if (l <= (job === 'art' ? .87 : .8)) return token;
    /* a pale green would turn into a loud one: it becomes a quiet sea green */
    if (h >= 75 && h < 165) return say(rgb(168, Math.min(s, .36), .13 + (.98 - l) * .8), a);
    /* a pale yellow would turn brown: it becomes the same blue as its neighbours. A near-white has no colour of its own: the same blue too */
    const plain = Math.max(...c.slice(0, 3)) - Math.min(...c.slice(0, 3)) < 6;
    return say(rgb(plain || (h > 15 && h < 75) ? 222 : h, Math.min(s, .5), .11 + (.98 - l) * .95), a);
  };

  const TOKEN = /#[0-9a-f]{3,8}\b|rgba?\([^()]*\)|\bwhite\b|\bblack\b/gi;
  /* a small picture inside url(): its marks are read like text, and a white mark stays white */
  const swap = (value, job) => value.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)|#[0-9a-f]{3,8}\b|rgba?\([^()]*\)|\bwhite\b|\bblack\b/gi, (t) => (/^url/i.test(t)
    ? (/data:image\/svg/.test(t) ? t.replace(/(%23|#)([0-9a-f]{6}|[0-9a-f]{3})\b/gi, (_, mark, h) => mark + colour('#' + h, 'text').slice(1)) : t)
    : colour(t, job)));
  const FAMILY = /^(-webkit-)?(color|fill|stroke|background|border|outline|box-shadow|text-decoration|caret-color|accent-color|filter|stop-color|column-rule|text-fill-color)/;
  const parts = (v) => v.split(/,(?![^(]*\))/);

  /** Each part by what it draws: a line around a box, the side of a raised plate (moved, not blurred), or a real shadow. */
  const shadows = (value) => parts(value).map((p) => {
    const plate = /(?:^|\s)[1-9]\d*px [1-9]\d*px 0(?:px)?(?=\s|$)/.test(p.trim());
    /* a white ring sets a mark apart from the card it stands on, so it takes the card's colour */
    if (/^0(px)? 0(px)? 0(px)? \d+(\.\d+)?px (#fff|#ffffff|white)$/i.test(p.trim())) return swap(p, 'bg');
    return swap(p, plate ? 'art' : /inset|\b0(px)? 0(px)? 0(px)? \d/.test(p) ? 'line' : 'shadow');
  }).join(',');

  /** The dark value of one declaration; null when the declaration has nothing to do with colour. `clip`: the background shows through letters.
      `wide`: the rule is about a whole section. */
  const declaration = (prop, value, clip, wide) => {
    if (prop.startsWith('--')) {
      /* a value that points to another one is repeated too, or an earlier dark value would win over it */
      if (!/#[0-9a-f]{3,8}\b|rgba?\(|var\(--/i.test(value)) return null;
      if (/^(inset )?-?\d[\w.]*( -?\d[\w.]*){2,3} (#|rgb)/.test(value.trim())) return shadows(value);
      return value.replace(TOKEN, (t) => { const c = parse(t), l = hsl(c)[2]; return colour(t, /gradient/.test(value) || l > .7 ? 'bg' : c[3] < .95 ? 'line' : 'text'); });
    }
    if (!FAMILY.test(prop) || /radius|collapse|spacing|-image-(slice|width|outset|repeat)/.test(prop)) return null;
    if (/^(color|caret-color|text-decoration|-webkit-text-fill-color)/.test(prop)) return swap(value, 'text');
    if (prop === 'stroke') return swap(value, 'mark');
    if (/^(fill|stop-color)/.test(prop)) return swap(value, 'art');
    if (/^(border|outline|column-rule)/.test(prop)) return swap(value, 'line');
    /* a shadow of no blur is a line */
    if (prop.endsWith('box-shadow')) return shadows(value);
    if (prop === 'filter') return swap(value, 'shadow');
    /* a strong blue that fills a box carries white words: it stays as deep as the light theme's lighter blue */
    if (!clip && /^#143db2\b/i.test(value)) return value.replace(/#143db2/i, '#2456DE');
    return swap(value, clip ? 'text' : wide ? 'page' : 'bg');
  };
  globalThis.rkDarkMap = { colour, declaration };
})();
