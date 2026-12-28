/**
 * Two rules of docs/STYLE.md that no page may break, and that have no known exceptions:
 * "Questions": the whole site has one FAQ (Faq.tsx, st-faq.css, st-faq.js). A page gives it words and nothing else.
 * "Lines": no upright blue line stands beside a row, a list or a text.
 */
import postcss from 'postcss';

const FAQ = ['src/components/shared/Faq.tsx', 'assets/ds/st-faq.css', 'assets/ds/st-faq.js', /* a phone held sideways has every style in files of its own (docs/STYLE.md) */ 'assets/ds/st-sideways-move.css', 'assets/ds/st-sideways-startup.css', 'assets/ds/st-sideways-inner.css'];
/** Upright lines that join two things in a timeline or a picture: a time, a stage or a data flow. Not beside a row. */
const JOINS = /\.(gate|fm-ic|dsn-in|dsn-ln|wt-arr|sx-rl|tmx-ms|ig-links|tch-rl|sg-bar|pw-i|lp4|scrub)\b/;
const BLUE = /#(143db2|386af8|2456de|1d4cd0|7fa6fb|8fb4ff)\b|var\(--(?:G|GV|gradv|g|blue|bl|vl|acc|st-line|ab-a)\)/i;
const THIN = /^[1-6](?:\.\d+)?px$/;

/** `inset` that holds on to the top and the bottom. */
const upright = (inset?: string) => { const v = inset?.split(/\s+/) ?? []; return v.length > 0 && v[0] !== 'auto' && (v[2] ?? v[0]) !== 'auto'; };

/** What is wrong in one file, one line each. */
export function faqAndLines(file: string, src: string): string[] {
  const bad: string[] = [];
  const at = (i: number) => src.slice(0, i).split('\n').length;
  const own = (re: RegExp, why: string) => { for (const m of src.matchAll(re)) bad.push(`${file}:${at(m.index)} ${why}: ${m[0].trim()}`); };
  if (!FAQ.includes(file)) {
    const why = 'a page has its own FAQ, use src/components/shared/Faq.tsx';
    if (file.endsWith('.css')) own(/(?<!:not\()#faq\b|\.(?:faq|rk-faq|ab-faq|fq2)\b|\.fq-\w+/g, 'only assets/ds/st-faq.css styles the FAQ');
    if (file.endsWith('.tsx')) own(/id=["{]+["'`]?faq["'`]|className=["{][^"}]*\b(?:faq|rk-faq|fq)(?:-[\w-]+)?(?=[\s"'`])[^"}]*/g, why);
    if (file.endsWith('.js')) own(/#faqList|RK\.faq\b|["'`][^"'`\n]*\.fq-\w+|class(?:Name)?=\\?["'][^"']*\bf(?:a)?q-\w+/g, why);
  }
  if (!file.endsWith('.css')) return bad;
  postcss.parse(src).walkRules((rule) => {
    if (JOINS.test(rule.selector)) return;
    const d: Record<string, string> = {};
    rule.walkDecls((x) => { d[x.prop] = x.value; });
    const paint = `${d.background ?? ''} ${d['background-color'] ?? ''} ${d['background-image'] ?? ''}`, side = d['border-left'] ?? d['border-inline-start'] ?? '';
    const tall = (d.top !== undefined && d.bottom !== undefined) || /%|var\(/.test(d.height ?? '') || upright(d.inset);
    const bar = THIN.test(d.width ?? '') && tall && BLUE.test(paint);
    const edge = /^(?!1px)[1-6](?:\.\d+)?px /.test(side) && BLUE.test(side + (d['border-image'] ?? ''));
    const image = /^linear-gradient\(180deg|^(?!1px)/.test(d['border-image'] ?? '') && /^[2-6]px/.test(side) && BLUE.test(d['border-image'] ?? '');
    const inset = /inset\s+[2-6]px\s+0(?:px)?(?:\s+0(?:px)?){0,2}\s+(#\w+|var\([^)]*\))/.exec(d['box-shadow'] ?? '');
    if (bar || edge || image || (inset && BLUE.test(inset[1]))) bad.push(`${file}:${rule.source?.start?.line} an upright blue line beside a row or a text, make its name #143DB2 instead: ${rule.selector.slice(0, 90)}`);
  });
  return bad;
}
