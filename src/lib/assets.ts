import manifest from '@/generated/asset-manifest.json';

/** Public URL of a file in assets/ (css, js, ds), with a content hash for long caching. Written by tools/build/prepare.ts. */
export function asset(rel: string): string {
  const url = (manifest as Record<string, string>)[rel];
  if (!url) throw new Error(`Asset not found: ${rel}. Run npm run prebuild.`);
  return url;
}
