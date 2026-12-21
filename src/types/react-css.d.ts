import 'react';

declare module 'react' {
  interface CSSProperties {
    /** CSS custom properties used by the approved page styles (e.g. --i for stagger order). */
    [key: `--${string}`]: string | number | undefined;
  }
}
