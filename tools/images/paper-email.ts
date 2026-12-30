/**
 * The picture at the top of the email that brings a white paper: the paper's cover on the pale blue band with arrows of the case studies.
 * One picture, because email programs don't draw backgrounds and shadows alike. Deskmate shows it (apps/deskmate/src/paper-email.js there).
 *   pdftoppm -f 1 -l 1 -r 110 -png -singlefile <paper>.pdf cover
 *   npx tsx tools/images/paper-email.ts cover.png <paper id>
 */
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const [cover, id] = process.argv.slice(2);
if (!cover || !id) throw new Error('Give the cover picture and the id of the paper.');
const src = `data:image/png;base64,${readFileSync(cover).toString('base64')}`;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 600, height: 456 }, deviceScaleFactor: 2 });
await page.setContent(`<body style="margin:0;width:600px;height:456px;background:#E4EDFF;position:relative;overflow:hidden">
<svg width="600" height="456" style="position:absolute;inset:0"><defs>
<pattern id="a" width="96" height="144" patternUnits="userSpaceOnUse" x="-60" y="12"><path d="M0 0h28l48 72-48 72H0l48-72z" fill="#8FB0FF"/></pattern>
<linearGradient id="g"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient>
<mask id="m"><rect width="600" height="456" fill="url(#g)"/></mask></defs><rect width="600" height="456" fill="url(#a)" mask="url(#m)"/></svg>
<img src="${src}" style="position:absolute;left:173px;top:48px;width:254px;height:360px;box-shadow:0 2px 4px rgba(23,44,80,.1),0 28px 48px -8px rgba(23,44,80,.32)">`);
await page.locator('img').evaluate((i: HTMLImageElement) => i.decode());
await page.screenshot({ path: `public/images/pages/white-papers/${id}.jpg`, type: 'jpeg', quality: 86 });
await browser.close();
