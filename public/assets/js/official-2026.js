'use strict';
(() => {
  const art = Array.from(document.querySelectorAll('[data-lightbox]'));
  const dialog = document.querySelector('.art-viewer');
  if (!dialog || !art.length) return;
  const image = dialog.querySelector('[data-art-image]');
  const title = dialog.querySelector('[data-art-title]');
  const count = dialog.querySelector('[data-art-count]');
  let current = 0, opener = null;
  const show = (i) => {
    current = (i + art.length) % art.length;
    const item = art[current];
    image.src = item.dataset.lightbox;
    image.alt = item.dataset.title;
    title.textContent = item.dataset.title;
    count.textContent = `${current + 1} / ${art.length}`;
  };
  art.forEach((item,i) => item.addEventListener('click', () => {
    opener = item;
    show(i);
    dialog.showModal();
  }));
  dialog.querySelector('.art-viewer__close').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-prev-art]').addEventListener('click', () => show(current - 1));
  dialog.querySelector('[data-next-art]').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('click', (event) => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  dialog.addEventListener('close', () => { image.removeAttribute('src'); opener?.focus(); });
  const videos = Array.from(document.querySelectorAll('.clip-card video'));
  videos.forEach(video => video.addEventListener('play', () => videos.forEach(other => { if (other !== video) other.pause(); })));
})();
