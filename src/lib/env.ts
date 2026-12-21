/**
 * Build environment. Staging is the default: every page is noindex and robots.txt blocks all crawling.
 * Only a build with SITE_ENV=production may be indexed (go-live).
 */
export const SITE_ENV = (process.env.SITE_ENV ?? 'staging') as 'staging' | 'production';
export const IS_PRODUCTION = SITE_ENV === 'production';
export const SITE_URL = (process.env.SITE_URL ?? 'https://www.rokkun.io').replace(/\/$/, '');
