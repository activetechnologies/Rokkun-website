import { routeById } from '@/config/routes';

/** Internal link from a route id (and optional section hash). Throws at build time if the route does not exist. */
export function href(route?: string, hash?: string): string {
  if (!route) return hash ? `#${hash}` : '#';
  const p = routeById(route).path;
  return hash ? (p === '/' ? `/#${hash}` : `${p}#${hash}`) : p;
}
