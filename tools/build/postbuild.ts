/** Runs after `next build`: removes Next's client runtime files that no page uses (every page is static HTML), leaves one <h1> in every page file, joins the homepage's stylesheets. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import postcss from 'postcss';
const OUT = path.resolve(import.meta.dirname, '../../out');
const html = fs.readdirSync(OUT, { recursive: true }).filter((f) => String(f).endsWith('.html')).map((f) => fs.readFileSync(path.join(OUT, String(f)), 'utf8')).join('\n');
const usesNext = /\/_next\/static\/chunks\//.test(html);
// left in, they would be public: they hold the site's source texts with the notes beside them
if (!/\/_next\//.test(html)) fs.rmSync(path.join(OUT, '_next'), { recursive: true, force: true });
console.log(`postbuild: ${usesNext ? 'pages load Next chunks' : 'no page loads the Next runtime, its files are removed'}`);

/** The desktop layout waits in a <template> beside the phone layout, and both have the page's main heading. Search tools read the file and count two, so the waiting one is a <div data-h1> until the loader (PageShell.tsx) puts it in the page. */
let headings = 0;
for (const f of fs.readdirSync(OUT, { recursive: true }).map(String).filter((f) => f.endsWith('.html'))) {
  const file = path.join(OUT, f), page = fs.readFileSync(file, 'utf8');
  const one = page.replace(/<template id="rk-vd">[\s\S]*?<\/template>/, (t) => t.replace(/<h1(?=[\s>])/g, '<div data-h1').replace(/<\/h1>/g, '</div>'));
  if (one !== page) { fs.writeFileSync(file, one); headings += 1; }
}
console.log(`postbuild: one main heading left in ${headings} pages with two layouts`);

/**
 * Homepage: joins stylesheets that sit next to each other in the page into one file, in the same order, so the browser
 * waits for about ten files instead of a hundred. The source files stay separate. Links with a media attribute are left alone.
 */
const HOME = path.join(OUT, 'index.html');
const RUN = /(?:<link rel="stylesheet"(?![^>]* media=)[^>]*>\s*){2,}/g;
let before = 0;
let after = 0;
const home = fs.readFileSync(HOME, 'utf8').replace(RUN, (run) => {
  const links = run.match(/<link[^>]*>/g)!;
  if (links.some((l) => !/href="\/_assets\/[^"]+\.css"/.test(l))) return run;
  const css = links.map((l) => {
    const file = /href="([^"]+)"/.exec(l)![1];
    const text = fs.readFileSync(path.join(OUT, file), 'utf8');
    postcss.parse(text, { from: file }); // an unclosed block would swallow the next file: stop the build instead
    if (/@import|@charset|url\((?!["']?(?:data:|#|\/))/.test(text)) throw new Error(`${file}: cannot be joined (@import, @charset or a relative url)`);
    return text;
  }).join('\n');
  const name = `/_assets/css/joined/home.${crypto.createHash('sha256').update(css).digest('hex').slice(0, 10)}.css`;
  fs.mkdirSync(path.join(OUT, '_assets/css/joined'), { recursive: true });
  fs.writeFileSync(path.join(OUT, name), css);
  before += links.length;
  after += 1;
  return `<link rel="stylesheet" href="${name}"/>`;
});
fs.writeFileSync(HOME, home);
console.log(`postbuild: homepage stylesheets joined, ${before} files into ${after}`);
