/* ==========================================================================
   Noqta — the "كيف يعمل" metro line, read across the page.
   The page's own vertical scroll drives one number, p (0 → 1). p fills the
   line, lights the station nearest the read position and swaps the phone to
   that station's real screen. On narrow screens p also slides the row with a
   transform, so the active station stays in the middle — the page never
   scrolls sideways and nothing is hijacked.
   Without JS the section still reads: six stations, the first screen, no run.
   Swapping a screen is one data-shot value on its station.
   ========================================================================== */
(() => {
  const sec = document.querySelector('#how');
  if (!sec) return;

  const body = sec.querySelector('.hl-body');
  const stage = sec.querySelector('.hl-stage');
  const rail = sec.querySelector('.hl-rail');
  const track = sec.querySelector('.hl-track');
  const sts = Array.from(sec.querySelectorAll('.hl-st'));
  const descs = Array.from(sec.querySelectorAll('.hl-desc p'));
  const shot = sec.querySelector('.hl-shot');
  if (!body || !stage || !rail || !track || !sts.length) return;

  const root = document.documentElement;
  root.classList.add('hl-js');

  // the stage pins just under the site header when that header is fixed or
  // sticky, and at the top of the screen when it has scrolled away with the page
  const hdr = document.querySelector('.site-header');
  const hdrTop = () => {
    if (!hdr) return 0;
    const pos = getComputedStyle(hdr).position;
    if (pos !== 'fixed' && pos !== 'sticky') return 0;
    return Math.round(hdr.getBoundingClientRect().height);
  };
  const setTop = () => { stage.style.setProperty('--hl-top', (hdrTop() + 10) + 'px'); };
  setTop();

  const n = sts.length;
  let current = -1;
  let geo = null;

  // fetch every screen once, quietly, so a swap never shows a blank phone
  sts.forEach((s) => {
    if (s.dataset.shot) { const img = new Image(); img.src = s.dataset.shot; }
  });

  const measure = () => {
    setTop();
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    const bodyTop = body.getBoundingClientRect().top + window.scrollY;
    const bodyH = body.offsetHeight;
    const stageH = stage.offsetHeight;
    const start = bodyTop - top;
    let end = bodyTop + bodyH - stageH - top;
    if (!(end > start + 1)) end = start + Math.max(1, window.innerHeight);
    geo = {
      start,
      end,
      sw: sts[0].offsetWidth,
      railW: rail.clientWidth,
      trackW: track.offsetWidth,
      rtl: getComputedStyle(track).direction === 'rtl',
    };
  };

  const activate = (i) => {
    if (i === current) return;
    current = i;
    sts.forEach((st, k) => {
      st.classList.toggle('is-active', k === i);
      st.classList.toggle('is-done', k < i);
    });
    descs.forEach((d, k) => d.classList.toggle('is-on', k === i));
    track.style.setProperty('--hl-p', (i / (n - 1)).toFixed(4));
    const st = sts[i];
    if (shot && st.dataset.shot && shot.getAttribute('src') !== st.dataset.shot) {
      shot.src = st.dataset.shot;
      if (st.dataset.alt) shot.alt = st.dataset.alt;
    }
  };

  const apply = () => {
    if (!geo) measure();
    const span = geo.end - geo.start;
    const p = Math.min(1, Math.max(0, (window.scrollY - geo.start) / span));

    const i = Math.min(n - 1, Math.floor(p * (n - 1) + 0.5 + 1e-6));
    activate(i);

    // slide the row so the station being read sits in the middle of the frame;
    // the row carries half a frame of slack at each end, so this never runs out
    let tx = 0;
    if (geo.trackW > geo.railW + 1) {
      tx = (geo.rtl ? i : -i) * geo.sw;
    } else if (!geo.rtl) {
      tx = (geo.railW - geo.trackW) / 2;
    }
    track.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,0,0)';
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; apply(); });
  };

  const remeasure = () => { measure(); apply(); };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', remeasure);
  window.addEventListener('orientationchange', remeasure);
  window.addEventListener('load', remeasure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(remeasure);
    ro.observe(stage);
    const hdr = document.querySelector('.site-header');
    if (hdr) ro.observe(hdr);
  }

  measure();
  apply();
})();
