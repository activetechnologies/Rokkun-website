import type { AppProps } from 'next/app';

/* No global CSS here on purpose: each page links its own approved styles in order (see PageShell and plan.ts). */
export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
