/**
 * Stylelint. Hand-written site CSS (assets/css/site) uses the full standard rules.
 * Approved and imported CSS (assets/ds, assets/css/pages) is kept as approved, so it only gets the
 * "recommended" rules that catch real mistakes (invalid syntax, unknown properties, duplicate selectors stay allowed).
 * Colours, fonts and spacing are checked by the rules engine (npm run check:rules) instead.
 */
const config = {
  extends: ['stylelint-config-recommended'],
  rules: {
    'no-descending-specificity': null,
    'no-duplicate-selectors': null,
    'declaration-block-no-duplicate-properties': [true, { ignore: ['consecutive-duplicates-with-different-values', 'consecutive-duplicates-with-different-syntaxes'] }],
    'font-family-no-missing-generic-family-keyword': null,
    'selector-pseudo-element-no-unknown': true,
    'no-invalid-position-at-import-rule': null,
  },
  overrides: [
    {
      files: ['assets/css/site/**/*.css'],
      extends: ['stylelint-config-standard'],
      rules: { 'selector-class-pattern': null, 'custom-property-pattern': null },
    },
  ],
};
export default config;
