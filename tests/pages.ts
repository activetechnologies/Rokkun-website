import { routes } from '../src/config/routes';
/** Every exported page, and the two widths every page is checked at (desktop layout from 981px, phone below). */
export const pages = routes.filter((r) => r.status !== 'system');
export const widths = [{ name: 'desktop', width: 1440, height: 900 }, { name: 'phone', width: 390, height: 844 }];
