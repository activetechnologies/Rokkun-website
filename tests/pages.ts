import { routes } from '../src/config/routes';
/** Every exported page, and the two widths every page is checked at (desktop layout from 981px, phone below). */
export const pages = routes.filter((r) => r.status !== 'system');
export const widths = [{ name: 'desktop', width: 1440, height: 900 }, { name: 'phone', width: 390, height: 844 }];
/** Still in the older design, so without the dark theme too. Each leaves this list with its move to the studio theme. */
export const OLDER = /^\/(tech-startups|industries|insights\/white-papers)(\/|$)/;
/** Every page that has the dark theme: its plan names a `dark` stylesheet (docs/STYLE.md, "Dark theme"). */
export const DARK = pages.map((p) => p.path).filter((path) => !OLDER.test(path));
