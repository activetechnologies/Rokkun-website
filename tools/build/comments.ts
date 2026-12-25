/**
 * The comments in assets/ are notes for whoever works on the site; visitors do not need them. They are taken out of the published
 * CSS and JavaScript only, never out of the source files, and nothing else is touched. Every file is read again afterwards: if the
 * code is not the same as before, the build stops.
 */
import { parse, type Comment } from 'acorn';
import postcss from 'postcss';

const tree = (js: string, onComment?: Comment[]) =>
  JSON.stringify(parse(js, { ecmaVersion: 'latest', sourceType: 'script', onComment }), (key, value: unknown) =>
    (key === 'start' || key === 'end' ? undefined : typeof value === 'bigint' || value instanceof RegExp ? String(value) : value));

export function plainJs(js: string, file: string): string {
  const comments: Comment[] = [];
  const before = tree(js, comments);
  let out = '', at = 0;
  for (const c of comments) {
    // a line break inside a comment counts as one in JavaScript, so it stays
    out += js.slice(at, c.start) + (/[\n\r\u2028\u2029]/.test(js.slice(c.start, c.end)) ? '\n' : ' ');
    at = c.end;
  }
  out = out + js.slice(at);
  if (tree(out) !== before) throw new Error(`${file}: the script changed when its comments were taken out`);
  return out;
}

/** Everything a stylesheet says, without its comments and white space between rules. */
const rules = (css: string) => {
  const root = postcss.parse(css);
  root.walkComments((c) => { c.remove(); });
  root.cleanRaws();
  return root.toString();
};

export function plainCss(css: string, file: string): string {
  let root;
  try { root = postcss.parse(css, { from: file }); } catch { return css; } // a stray brace: published as it is
  root.walkComments((c) => { c.remove(); });
  const out = root.toString().trim();
  if (rules(out) !== rules(css)) throw new Error(`${file}: the stylesheet changed when its comments were taken out`);
  return out;
}
