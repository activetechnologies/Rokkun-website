import type { ReactNode } from 'react';

/** The drawings of one industry. Each entry is the inside of an SVG, except `drawings`, which are whole SVGs. */
export interface IndustryGraphics {
  /** Six icons, 32 x 32, in the order of `systems.items`. */
  systems: ReactNode[];
  /** The picture on the overview card: drawn on 560 x 300 in the theme's blues and white, with one yellow accent. */
  cover: ReactNode;
  /** Sample drawings, by the name used in the page's words. */
  drawings?: Record<string, ReactNode>;
}
