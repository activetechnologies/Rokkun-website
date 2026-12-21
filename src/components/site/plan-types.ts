/** An ordered list of what a page loads. Order matters: it keeps the CSS cascade and the script order of the approved page. */
export type HeadItem =
  | { kind: 'css'; src: string; media?: string; id?: string }
  | { kind: 'ext-css'; href: string; media?: string }
  | { kind: 'preconnect'; href: string; crossOrigin?: boolean }
  | { kind: 'js'; src: string; gate?: 'd' | 'm'; id?: string }
  | { kind: 'ext-js'; src: string };

export type BodyItem =
  | HeadItem
  /** The shared site header (navigation component). */
  | { kind: 'header'; fixed: boolean }
  /** The shared site footer. */
  | { kind: 'footer' }
  /** A layout held in a template until the loader picks it: desktop from 981px, mobile (phone and tablet) below. */
  | { kind: 'layout'; variant: 'desktop' | 'mobile' }
  /** Picks the layout for the screen width; must follow the layout templates. */
  | { kind: 'loader' }
  /** Runs the gated script just before it, only in its own layout. */
  | { kind: 'run' }
  /** Page content of a single-layout page (one responsive layout). */
  | { kind: 'content'; part: number };

export interface PagePlan {
  head: HeadItem[];
  body: BodyItem[];
}
