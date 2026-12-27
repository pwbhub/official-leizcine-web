/* Page behaviour: nav menu, active section, reveal on scroll, card spotlight, mode switcher, showcase tabs, back to top. */
'use strict';
(function () {
  document.documentElement.classList.remove('no-js');
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const SITE = window.PWB_SITE || {};

  // ---- app facts from data/site.js ----
  const app = SITE.app || {};
  $$('[data-app="version"]').forEach((el) => (el.textContent = app.version || ''));
  $$('[data-app="build"]').forEach((el) => (el.textContent = app.build || ''));
  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

  // ---- mobile nav ----
  const menuBtn = $('.nav__menu'), links = $('.nav__links');
  function setMenu(open) {
    if (!menuBtn || !links) return;
    links.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    const ic = menuBtn.querySelector('[data-icon]');
    ic.dataset.icon = open ? 'close' : 'menu'; ic.innerHTML = '';
    window.PwbIcons.render(menuBtn);
  }
  menuBtn && menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  links && links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // ---- active section in the nav ----
  const navLinks = $$('.nav__links a[href^="#"]');
  const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + en.target.id)));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => io.observe(s));
  }

  // ---- reveal on scroll ----
  const reveal = (root) => {
    const els = $$('.reveal:not(.is-in)', root);
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el, i) => { el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms'; io.observe(el); });
  };
  window.PwbReveal = reveal;
  reveal();

  // ---- card spotlight follows the pointer ----
  document.addEventListener('pointermove', (e) => {
    const c = e.target.closest && e.target.closest('.card');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  // ---- mode switcher (PHOTO · LOG · RAW) ----
  const A = 'assets/img/2026-12/';
  const MODES = {
    photo: { shot: A+'qa-pic.webp', title: 'PIC', text: 'A still image, composed with the same care as a moving frame.',
      rows: [['Capture', 'Stills'], ['Controls', 'ISO, shutter, focus'], ['White balance', 'Auto or manual'], ['Output', 'Device-supported formats']] },
    sdr: { shot: A+'qa-view.webp', title: 'SDR', text: 'A direct video workflow for everyday production and playback.',
      rows: [['Workflow', 'Standard dynamic range'], ['Resolution', '1080p / 4K targets'], ['Frame rate', '15 / 24 / 30 targets'], ['Availability', 'Hardware and build dependent']] },
    hdr: { shot: A+'qa-view.webp', title: 'HDR', text: 'Explore an HLG video workflow when your camera and encoder support it.',
      rows: [['Workflow', 'HLG'], ['Monitoring', 'Device-dependent preview'], ['Recording', 'Supported combinations only'], ['Availability', 'QA validation required']] },
    log: { shot: A+'qa-view.webp', title: 'LOG', text: 'Record for a deliberate grade. Profile-specific monitoring and color-science tools are being refined in QA.',
      rows: [['Codec', 'HEVC Main10, where supported'], ['Color', 'Log profile and gamut'], ['Monitoring', 'Log / Rec.709'], ['Post', 'Match input curve and gamut']] },
    raw: { shot: A+'qa-raw.webp', title: 'RAW', text: 'Capture sensor-based data and take it into a dedicated RAW workflow.',
      rows: [['Sensor', 'RAW-capable camera'], ['Capture', 'Indexed RAW container'], ['Post', 'RAW Studio'], ['Export', 'CinemaDNG frame workflow']] }
  };
  const modeTabs = $$('[data-mode]');
  function setMode(key) {
    const m = MODES[key]; if (!m) return;
    modeTabs.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.mode === key)));
    const img = $('[data-mode-shot]');
    if (img) { img.src = m.shot; img.alt = 'LeizCine QA interface preview for ' + m.title; }
    $('[data-mode-title]').textContent = m.title;
    $('[data-mode-text]').textContent = m.text;
    $('[data-mode-rows]').innerHTML = m.rows.map((r) => '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>').join('');
  }
  modeTabs.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
  // arrow keys inside the segmented control
  $$('.seg').forEach((seg) => seg.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const bs = $$('button', seg); const i = bs.indexOf(document.activeElement);
    const n = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length];
    n.focus(); n.click();
  }));
  if (modeTabs.length) setMode('log');

  // ---- showcase tabs (landscape / portrait) ----
  const showTabs = $$('[data-show]');
  showTabs.forEach((b) => b.addEventListener('click', () => {
    showTabs.forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    $$('[data-panel]').forEach((p) => (p.hidden = p.dataset.panel !== b.dataset.show));
    reveal();
  }));
  const landShots = $$('[data-land]');
  landShots.forEach((b) => b.addEventListener('click', () => {
    landShots.forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    const img = $('[data-land-img]'), cap = $('[data-land-cap]');
    img.src = b.dataset.land; img.alt = b.dataset.cap; cap.textContent = b.dataset.cap;
  }));

  // ---- live timecode on the hero card ----
  const tc = $('[data-tc]');
  if (tc) {
    const fps = 24; let f = 0; const t0 = performance.now();
    const tick = () => {
      f = Math.floor((performance.now() - t0) / (1000 / fps));
      const s = Math.floor(f / fps), ff = f % fps;
      const p = (n) => String(n).padStart(2, '0');
      tc.textContent = p(Math.floor(s / 3600)) + ':' + p(Math.floor(s / 60) % 60) + ':' + p(s % 60) + ':' + p(ff);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(tick);
    };
    tick();
  }

  // ---- back to top ----
  const top = $('.totop');
  if (top) {
    addEventListener('scroll', () => top.classList.toggle('is-on', scrollY > 900), { passive: true });
    top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  }
})();
