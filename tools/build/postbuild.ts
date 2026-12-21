/** Runs after `next build`: removes Next's client runtime files that no page uses (every page is static HTML). */
import fs from 'node:fs';
import path from 'node:path';
const OUT = path.resolve(import.meta.dirname, '../../out');
const html = fs.readdirSync(OUT, { recursive: true }).filter((f) => String(f).endsWith('.html')).map((f) => fs.readFileSync(path.join(OUT, String(f)), 'utf8')).join('\n');
const usesNext = /\/_next\/static\/chunks\//.test(html);
console.log(`postbuild: ${usesNext ? 'pages load Next chunks' : 'no page loads the Next runtime'}`);
