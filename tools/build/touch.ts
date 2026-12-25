/**
 * A phone has no hover: the browser keeps the last tapped thing "hovered" until the next tap, so a card lights up, a button grows a
 * panel halfway and nothing says why (Akshay, 25 Dec 2026). So every :hover and :active rule of the site applies only where there is
 * a real pointer. What answers a finger, and how, is written once, in assets/ds/st-tap.css.
 *
 *   a:hover, a:focus-visible {…}   becomes   a:focus-visible {…}  @media (hover:hover) { a:hover {…} }
 *   :is(:hover, :focus-visible)    keeps the keyboard's half for a finger
 *   :not(:hover)                   is always true for a finger
 */
import postcss, { type AtRule, type Rule } from 'postcss';
import { valid } from './dark';

const TOUCHY = /:(?:hover|active)(?![\w-])/;
/** A class no element has: as strong as the state it stands for, and never true. */
const NEVER = '._never';

/** Is the state asked for on its own, outside of any brackets? Then the selector can never match a finger. */
function direct(selector: string): boolean {
  let depth = 0;
  for (let i = 0; i < selector.length; i += 1) {
    if (selector[i] === '(') depth += 1;
    else if (selector[i] === ')') depth -= 1;
    else if (!depth && selector[i] === ':' && TOUCHY.test(selector.slice(i, i + 8)) && selector.slice(i).search(TOUCHY) === 0) return true;
  }
  return false;
}
/** `:is(:hover)` alone is as good as `:hover`. */
const dead = (s: string) => direct(s) || /:is\((?:[^(),]*:(?:hover|active)[^(),]*,?)+\)/.test(s);

export function touch(css: string, file: string): string {
  if (!TOUCHY.test(css) || file.endsWith('st-tap.css')) return css;
  const root = postcss.parse(valid(css), { from: file });
  const rules: Rule[] = [];
  root.walkRules((r) => {
    if (!TOUCHY.test(r.selector)) return;
    for (let p = r.parent; p && p.type !== 'root'; p = p.parent as Rule['parent']) if (p.type === 'atrule' && /hover|print/.test((p as unknown as AtRule).params)) return;
    rules.push(r);
  });
  for (const rule of rules) {
    const own = rule.selectors.filter((s) => TOUCHY.test(s)), plain = rule.selectors.filter((s) => !TOUCHY.test(s));
    const only = (params: string, selectors: string[]) => { const at = postcss.atRule({ name: 'media', params }); at.append(rule.clone({ selectors })); rule.after(at); };
    const left = own.filter((s) => !dead(s)).map((s) => s.replace(new RegExp(TOUCHY, 'g'), NEVER));
    if (left.length) only('(hover:none)', left);
    only('(hover:hover)', own);
    if (plain.length) rule.selectors = plain; else rule.remove();
  }
  return root.toString();
}
