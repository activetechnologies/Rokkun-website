/**
 * Inter and Space Grotesk, served from this site instead of Google's servers.
 * The two main files are preloaded, so the text is drawn in the right font from the start. Fetched from Google, they
 * arrived after the first paint and the homepage banner jumped when they swapped in.
 *
 * Page plans still name the fonts with their approved Google Fonts address; this turns it into our own files with
 * exactly the weights that address asks for. Both fonts are under the SIL Open Font License (Google Fonts files,
 * Inter v21 and Space Grotesk v22). Each file holds every weight.
 */
import { asset } from '@/lib/assets';

const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const LATIN_EXT = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF';

const FILES: Record<string, string> = { Inter: 'fonts/inter', 'Space Grotesk': 'fonts/space-grotesk' };

export const isGoogleFonts = (href: string) => /^https:\/\/fonts\.(googleapis|gstatic)\.com/.test(href);

export function webFonts(href: string, key: number) {
  const families = new URL(href).searchParams.getAll('family').map((f) => {
    const [name, weights = '400'] = f.split(':wght@');
    if (!FILES[name]) throw new Error(`No font file for "${name}": add it to assets/fonts and web-fonts.tsx`);
    return { name, file: FILES[name], weights: weights.split(';').map((w) => w.replace('..', ' ')) };
  });
  const css = families.flatMap(({ name, file, weights }) => weights.flatMap((w) => [['-latin-ext', LATIN_EXT], ['-latin', LATIN]].map(([part, range]) =>
    `@font-face{font-family:'${name}';font-style:normal;font-weight:${w};font-display:swap;src:url(${asset(`${file}${part}.woff2`)}) format('woff2');unicode-range:${range}}`))).join('\n');
  return [
    ...families.map(({ file }) => <link key={`${key}-${file}`} rel="preload" as="font" type="font/woff2" href={asset(`${file}-latin.woff2`)} crossOrigin="" />),
    <style key={`${key}-faces`} dangerouslySetInnerHTML={{ __html: css }} />,
  ];
}
