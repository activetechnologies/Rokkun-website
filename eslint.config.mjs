// ESLint for the site's own TypeScript and React. Approved page scripts in assets/ are checked by the
// rules engine and the browser tests instead: they are kept byte-for-byte as approved.
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const config = [
  { ignores: ['.claude/**', 'source/**', 'out/**', '.next/**', 'public/**', 'assets/**', 'src/generated/**', 'next-env.d.ts', 'test-results/**', 'playwright-report/**'] },
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Pages are static HTML with their own scripts (no React in the browser), so plain <a> and <img> are correct.
      '@next/next/no-html-link-for-pages': 'off',
      '@next/next/no-img-element': 'off',
      '@next/next/no-sync-scripts': 'off',
      '@next/next/no-css-tags': 'off',
      '@next/next/no-page-custom-font': 'off',
      '@next/next/no-head-element': 'off',
      '@next/next/next-script-for-ga': 'off',
      '@next/next/inline-script-id': 'off',
      // Imported section components keep the approved markup exactly.
      'react/no-unescaped-entities': 'off',
      'jsx-a11y/alt-text': 'error',
    },
  },
];
export default config;
