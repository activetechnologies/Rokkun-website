# Rokkun site navigation v2: one component (approved 21 Dec 2026)

- `rk-nav.js` and `rk-nav-css.css` are the whole navigation for every page. They are generated: never edit them by hand.
- Design source: `../index.html` (the approved prototype). Links and section-label pages: `build.py` (`U`, `HEAD`, `CONTACT`).
- Rebuild: `python3 build.py`. Then copy both files to `design-system/site/ds/` and to every page's `ds/` folder, and publish the same two files (paths `ds/rk-nav.js`, `ds/rk-nav-css.css`) to every page artifact in one round. The homepage artifact holds only `ds/rk-nav.js`.
- A page needs only: the css link in the head, `<header class="rk-hd" id="rk-hd"></header>` (plus `rk-fixed` when it floats over the hero) and the script before `</body>`. Older pages that still carry the earlier menu markup work unchanged: the component removes it.
- The menu renders in a shadow root on `#rk-hd`, so page CSS and menu CSS cannot clash. The header host must never get a transform, filter or backdrop-filter (the menu's fixed layers sit inside it).
- Test: `/tmp/nvt/c.py` style check: open each menu at 1440, 1024, 768 and 390 on real pages; no errors and no sideways scroll.
- Earlier files are kept as `design-system/site/ds/rk-nav.js.bak-20261221-v1` and `rk-nav-css.css.bak-20261221-v1`.
