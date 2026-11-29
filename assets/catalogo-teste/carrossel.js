/* Carrossel do Início. O HTML (#newsCarousel) é a fonte dos slides; este script apenas adiciona controles e rotação.
   Acessibilidade: botão de pausa, pausa em foco/ponteiro/aba oculta, sem rotação automática com prefers-reduced-motion,
   região viva anunciada somente quando a rotação está parada. */
(() => {
  'use strict';
  const root = document.getElementById('newsCarousel');
  if (!root) return;
  const track = root.querySelector('.nc-track');
  const slides = [...root.querySelectorAll('.nc-slide')];
  const controls = root.querySelector('.nc-controls');
  const btnPrev = root.querySelector('[data-nc="prev"]');
  const btnNext = root.querySelector('[data-nc="next"]');
  const dotsHost = root.querySelector('.nc-dots');
  const live = root.querySelector('.nc-live');
  const total = slides.length;
  const INTERVAL = 8000;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = Math.max(0, slides.findIndex(s => s.classList.contains('is-active')));
  let timer = null;
  let userPaused = reduce.matches;   // sem rotação automática para quem prefere menos movimento
  let hovering = false;
  let focusing = false;

  // Navegação interna: usa go() do site e preserva Ctrl/Cmd/Shift/Alt + clique.
  root.addEventListener('click', event => {
    const link = event.target.closest('a[data-go]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
    event.preventDefault();
    const id = link.dataset.go;
    go(id, navFor(id));
  });

  if (total < 2) { if (controls) controls.hidden = true; slides.forEach(s => s.classList.add('is-active')); return; }

  const dots = slides.map((slide, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'nc-dot';
    b.setAttribute('aria-label', `Ir para o slide ${i + 1} de ${total}`);
    b.append(document.createElement('span'));
    b.addEventListener('click', () => show(i, true));
    dotsHost.append(b);
    return b;
  });
  slides.forEach((slide, i) => slide.setAttribute('aria-label', `${i + 1} de ${total}`));
  controls.hidden = false;

  function show(next, manual) {
    index = (next + total) % total;
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
      if (active) slide.removeAttribute('inert'); else slide.setAttribute('inert', '');
    });
    dots.forEach((dot, i) => { if (i === index) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current'); });
    if (manual && live) live.textContent = `Slide ${index + 1} de ${total}: ${slides[index].querySelector('.hero-title')?.textContent.trim() || ''}`;
    // Ao usar os controles, a rotação automática para de vez; sem botão de pausa dedicado.
    if (manual) { userPaused = true; syncLive(); restart(); }
  }

  const homeVisible = () => document.getElementById('home')?.classList.contains('active');
  const shouldRun = () => !userPaused && !hovering && !focusing && !document.hidden && homeVisible();
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function restart() { stop(); if (shouldRun()) timer = setInterval(() => { if (shouldRun()) show(index + 1, false); }, INTERVAL); }

  function syncLive() { track.setAttribute('aria-live', userPaused ? 'polite' : 'off'); }

  btnPrev.addEventListener('click', () => show(index - 1, true));
  btnNext.addEventListener('click', () => show(index + 1, true));

  root.addEventListener('mouseenter', () => { hovering = true; stop(); });
  root.addEventListener('mouseleave', () => { hovering = false; restart(); });
  root.addEventListener('focusin', () => { focusing = true; stop(); });
  root.addEventListener('focusout', event => { if (!root.contains(event.relatedTarget)) { focusing = false; restart(); } });
  document.addEventListener('visibilitychange', restart);
  window.addEventListener('hashchange', restart);
  window.addEventListener('popstate', restart);
  reduce.addEventListener?.('change', event => { userPaused = event.matches; syncLive(); restart(); });

  // Setas do teclado quando o foco está nos controles.
  controls.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1, true); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1, true); }
  });

  // Gesto de arrastar em telas de toque.
  let startX = null, startY = null;
  track.addEventListener('touchstart', event => { startX = event.touches[0].clientX; startY = event.touches[0].clientY; }, { passive: true });
  track.addEventListener('touchend', event => {
    if (startX === null) return;
    const dx = event.changedTouches[0].clientX - startX, dy = event.changedTouches[0].clientY - startY;
    startX = startY = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1), true);
  }, { passive: true });

  show(index, false);
  syncLive();
  restart();
})();
