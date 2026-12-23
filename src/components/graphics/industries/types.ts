import type { ReactNode } from 'react';

/** The drawings of one industry. Each entry is the inside of an SVG, except `drawings`, which are whole SVGs. */
export interface IndustryGraphics {
  /** Four icons, 44 x 44, for the problem cards. The first also stands for the industry in the overview's closing band. */
  problem: ReactNode[];
  /** Six icons, 32 x 32, in the order of `systems.items`. */
  systems: ReactNode[];
  /** The picture on the overview card: three gradient colours, art drawn on 560 x 300 with one gold accent. */
  cover: { colours: [string, string, string]; art: ReactNode };
  /** Sample drawings, by the name used in the page's words. */
  drawings?: Record<string, ReactNode>;
}
