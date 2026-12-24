/* What we do tabs (src/components/shared/StudioTabs.tsx): one open at a time. Left and right arrows move between the tabs on desktop;
   up and down always scroll the page. A link to #offer-2 opens the second tab. */
document.querySelectorAll('.stb').forEach((box) => {
  const tabs = [...box.querySelectorAll('.stb-t')], panels = [...box.querySelectorAll('.stb-p')];
  const button = (i) => tabs[i].querySelector('button');
  const open = (k, at = k) => {
    const y = tabs[at].getBoundingClientRect().top;
    tabs.forEach((t, i) => {
      t.classList.toggle('on', i === k);
      panels[i].classList.toggle('on', i === k);
      button(i).setAttribute('aria-expanded', String(i === k));
    });
    window.scrollBy({ top: tabs[at].getBoundingClientRect().top - y, behavior: 'instant' });
  };
  tabs.forEach((t, i) => {
    button(i).addEventListener('click', () => {
      if (innerWidth <= 980 && t.classList.contains('on')) { open(-1, i); return; } // on a phone the tabs are rows: the open one closes again
      open(i);
      history.replaceState(null, '', `#offer-${i + 1}`);
    });
    button(i).addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step || innerWidth <= 980) return;
      const k = (i + step + tabs.length) % tabs.length;
      open(k);
      button(k).focus({ preventScroll: true });
    });
  });
  const go = () => {
    const k = Number((location.hash.match(/^#offer-(\d)$/) || [])[1]) - 1;
    if (!tabs[k]) return;
    open(k);
    box.closest('section').scrollIntoView({ block: 'start' });
  };
  window.addEventListener('resize', () => { if (innerWidth > 980 && !tabs.some((t) => t.classList.contains('on'))) open(0); }); // side by side again: one tab is always open
  window.addEventListener('hashchange', go);
  setTimeout(go, 300);
});
