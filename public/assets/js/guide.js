/* Color grading section: before/after slider (drag or keyboard), example switcher, editor workflow tabs. */
'use strict';
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const SITE = window.PWB_SITE || {};

  // ---------- before / after ----------
  const GRADES = SITE.grading || [];
  const cmp = $('[data-compare]');
  if (cmp && GRADES.length) {
    const top = $('.compare__top', cmp), base = $('.compare__base', cmp), range = $('input', cmp);
    const tagL = $('.compare__tag--l', cmp), tagR = $('.compare__tag--r', cmp);
    const setPos = (v) => { cmp.style.setProperty('--pos', v + '%'); range.value = v; };
    range.addEventListener('input', () => setPos(range.value));
    // drag anywhere on the picture
    let drag = false;
    const fromEvent = (e) => { const r = cmp.getBoundingClientRect(); setPos(Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)).toFixed(1)); };
    cmp.addEventListener('pointerdown', (e) => { drag = true; cmp.setPointerCapture(e.pointerId); fromEvent(e); });
    cmp.addEventListener('pointermove', (e) => { if (drag) fromEvent(e); });
    cmp.addEventListener('pointerup', () => (drag = false));
    cmp.addEventListener('pointercancel', () => (drag = false));

    const src = (p, w) => p + '-' + w + '.jpg';
    const set = (i) => {
      const g = GRADES[i];
      // base (left) = flat log, top (right, revealed from the handle) = graded
      base.src = src(g.flat, 1920); base.srcset = src(g.flat, 960) + ' 960w, ' + src(g.flat, 1920) + ' 1920w';
      top.src = src(g.graded, 1920); top.srcset = src(g.graded, 960) + ' 960w, ' + src(g.graded, 1920) + ' 1920w';
      base.alt = g.alt + ' — flat log'; top.alt = g.alt + ' — graded';
      tagL.textContent = g.leftTag; tagR.textContent = g.rightTag;
      $$('[data-g]').forEach((el) => (el.textContent = g[el.dataset.g] || ''));
      $$('.thumbs button').forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
      setPos(50);
    };
    const thumbs = $('.thumbs');
    thumbs.innerHTML = GRADES.map((g, i) => '<button type="button" aria-pressed="false" aria-label="Example ' + (i + 1) + ': ' + g.alt + '"><img src="' + src(g.graded, 960) + '" alt="" loading="lazy"></button>').join('');
    $$('button', thumbs).forEach((b, i) => b.addEventListener('click', () => set(i)));
    set(0);
  }

  // ---------- editor workflow tabs ----------
  $$('[data-tabs]').forEach((box) => {
    const tabs = $$('[role="tab"]', box);
    tabs.forEach((t) => t.addEventListener('click', () => {
      tabs.forEach((x) => x.setAttribute('aria-selected', String(x === t)));
      $$('[role="tabpanel"]', box).forEach((p) => (p.hidden = p.id !== t.getAttribute('aria-controls')));
    }));
  });

})();
