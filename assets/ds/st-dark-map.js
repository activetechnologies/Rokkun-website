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
    },
    line: { '#143db2': '#7FA5FF', '#2456de': '#5B86FF', '#ffffff': '#ffffff' },
    art: { '#ffffff': SURFACE, '#172c50': '#F1F4FA' },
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
    const hit = EXACT[job] && EXACT[job][key];
    if (hit) return say(hit, a);
    if (job === 'text') return l >= .7 ? token : say(rgb(h, Math.min(s, .7), Math.max(.68, 1 - l * .7)), a);
    if (job === 'line') return l > .75 && !(s > .9 && l < .8) ? say('#CDDBF7', a * .16) : l < .55 && h > 200 && h < 240 ? say('#8FB0FF', a) : token;
    /* surfaces and pictures: the lighter a tint, the closer it comes to the page's own dark blue. Strong colours stay */
    if (l <= (job === 'art' ? .87 : .8)) return token;
    return say(rgb(h, h > 25 && h < 70 ? .42 : Math.min(s, .5), .11 + (.98 - l) * .95), a);
  };

  const TOKEN = /#[0-9a-f]{3,8}\b|rgba?\([^()]*\)|\bwhite\b|\bblack\b/gi;
  const swap = (value, job) => value.replace(TOKEN, (t) => colour(t, job));
  const FAMILY = /^(-webkit-)?(color|fill|stroke|background|border|outline|box-shadow|text-decoration|caret-color|accent-color|filter|stop-color|column-rule|text-fill-color)/;
  const parts = (v) => v.split(/,(?![^(]*\))/);

  /** The dark value of one declaration; null when the declaration has nothing to do with colour. `clip`: the background shows through letters. */
  const declaration = (prop, value, clip) => {
    if (prop.startsWith('--')) {
      /* a value that points to another one is repeated too, or an earlier dark value would win over it */
      if (!/#[0-9a-f]{3,8}\b|rgba?\(|var\(--/i.test(value)) return null;
      return value.replace(TOKEN, (t) => { const c = parse(t), l = hsl(c)[2]; return colour(t, /gradient/.test(value) || l > .7 ? 'bg' : c[3] < .95 ? 'line' : 'text'); });
    }
    if (!FAMILY.test(prop) || /radius|collapse|spacing|-image-(slice|width|outset|repeat)/.test(prop)) return null;
    if (/^(color|caret-color|text-decoration|-webkit-text-fill-color)/.test(prop)) return swap(value, 'text');
    if (/^(fill|stroke|stop-color)/.test(prop)) return swap(value, 'art');
    if (/^(border|outline|column-rule)/.test(prop)) return swap(value, 'line');
    /* a shadow of no blur is a line */
    if (prop.endsWith('box-shadow')) return parts(value).map((p) => swap(p, /inset|\b0(px)? 0(px)? 0(px)? \d/.test(p) ? 'line' : 'shadow')).join(',');
    if (prop === 'filter') return swap(value, 'shadow');
    return swap(value, clip ? 'text' : 'bg');
  };
  globalThis.rkDarkMap = { colour, declaration };
})();
