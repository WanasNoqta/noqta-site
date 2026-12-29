/* ==========================================================================
   Noqta — the "كيف يعمل" metro line.
   Marks the station nearest the middle of the viewport, fills the line to it,
   and swaps the sticky phone to that step's real screen.
   Without JS the section still reads: every station shows, the phone keeps
   its first screen. Swapping a screen is one data-shot value on its station.
   ========================================================================== */
(() => {
  const sec = document.querySelector('#how .hl-line');
  if (!sec) return;

  const sts = Array.from(sec.querySelectorAll('.hl-st'));
  if (!sts.length) return;

  const stage = document.querySelector('#how .hl-stage');
  const shot = stage && stage.querySelector('.hl-shot');
  const shots = sts.map((s) => s.dataset.shot).filter(Boolean);

  // fetch every screen once, quietly, so a swap never shows a blank phone
  shots.forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  let current = -1;

  const activate = (i) => {
    if (i === current) return;
    current = i;
    sts.forEach((st, k) => {
      st.classList.toggle('is-active', k === i);
      st.classList.toggle('is-done', k < i);
    });
    sec.style.setProperty('--hl-fill', (i / (sts.length - 1)) * 100 + '%');
    if (shot && sts[i].dataset.shot) {
      shot.src = sts[i].dataset.shot;
      if (sts[i].dataset.alt) shot.alt = sts[i].dataset.alt;
    }
  };

  const pick = () => {
    const mid = window.innerHeight * 0.5;
    let best = 0;
    let bestGap = Infinity;
    sts.forEach((st, i) => {
      const r = st.getBoundingClientRect();
      const gap = Math.abs((r.top + r.bottom) / 2 - mid);
      if (gap < bestGap) { bestGap = gap; best = i; }
    });
    activate(best);
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; pick(); });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', pick);
  pick();
})();
