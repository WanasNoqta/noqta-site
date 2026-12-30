// نقطة: موسيقى الخلفية.
// متشتغلش لوحدها: بتبدأ مع أول تفاعل حقيقي من المستخدم (pointerdown / touchstart /
// keydown) على أي حاجة في الصفحة، ومرة واحدة بس. لوب، وصوت واطي بيتدرّج في أول
// ثانية ونص. بعد ما تبدأ يظهر زرار صغير في الكورنر يوقف ويشغّل، وحالة الإيقاف
// بتتحفظ في localStorage عشان تفضل واقفة في الصفحة التانية كمان.
// ogg الأول وmp3 كـfallback، وpreload="none" عشان مفيش داتا تتحمّل قبل الحاجة.
(function () {
  'use strict';

  var STORE_KEY = 'nq-audio-off';       // '1' معناها إن المستخدم وقّفها بنفسه
  var VOLUME = 0.35;
  var FADE_MS = 1500;
  var RESUME_MS = 600;
  var OGG_SRC = '/assets/audio/noqta-theme.ogg';
  var MP3_SRC = '/assets/audio/noqta-theme.mp3';
  // pointerdown و touchstart و keydown أول ما المستخدم يلمس أي حاجة. touchend و
  // click زيادة احتياطية: بعض المتصفحات (سفاري على iOS مثلًا) مش بتعتبر touchstart
  // تفاعل كفاية لبدء الصوت، فبندي نفسها فرصة تانية على نهاية اللمسة.
  var FIRST_EVENTS = ['pointerdown', 'touchstart', 'touchend', 'keydown', 'click'];

  var isAr = (document.documentElement.getAttribute('lang') || 'ar')
    .toLowerCase().indexOf('ar') === 0;
  var LABEL_ON = isAr ? 'إيقاف موسيقى الخلفية' : 'Pause background music';
  var LABEL_OFF = isAr ? 'تشغيل موسيقى الخلفية' : 'Play background music';

  var ICONS =
    '<svg class="nq-audio-ico-on" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">' +
      '<path d="M4 9.4h3.3L12.5 5v14L7.3 14.6H4z" fill="currentColor"/>' +
      '<path d="M15.8 8.6a4.8 4.8 0 0 1 0 6.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' +
      '<path d="M18.3 6.2a8.2 8.2 0 0 1 0 11.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' +
    '</svg>' +
    '<svg class="nq-audio-ico-off" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">' +
      '<path d="M4 9.4h3.3L12.5 5v14L7.3 14.6H4z" fill="currentColor"/>' +
      '<path d="M16.2 9.6l4.6 4.8M20.8 9.6l-4.6 4.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' +
    '</svg>';

  if (typeof document === 'undefined' || !document.createElement) { return; }
  var probe = document.createElement('audio');
  if (!probe || typeof probe.play !== 'function') { return; }

  // ── حالة الحفظ ────────────────────────────────────────────────────────────
  function isStoredOff() {
    try { return window.localStorage.getItem(STORE_KEY) === '1'; } catch (e) { return false; }
  }
  function remember(off) {
    try {
      if (off) { window.localStorage.setItem(STORE_KEY, '1'); }
      else { window.localStorage.removeItem(STORE_KEY); }
    } catch (e) { /* التخزين مقفول: بنكمل من غيره */ }
  }

  // ── الصوت ─────────────────────────────────────────────────────────────────
  var audio = document.createElement('audio');
  audio.className = 'nq-audio';
  audio.setAttribute('preload', 'none');
  audio.setAttribute('playsinline', '');
  audio.setAttribute('aria-hidden', 'true');
  audio.tabIndex = -1;
  audio.loop = true;
  audio.volume = 0;

  var srcSet = false;
  var usingOgg = false;
  var fellBack = false;
  var started = false;    // بدأت في الصفحة دي
  var wanted = false;     // المفروض تكون شغالة دلوقتي
  var pending = false;    // في طلب تشغيل لسه ما ردّش
  var rafId = 0;
  var holdTimer = 0;
  var btn = null;

  function setSource(ogg) {
    usingOgg = ogg;
    audio.src = ogg ? OGG_SRC : MP3_SRC;
    srcSet = true;
  }

  function prefersOgg() {
    try { return !!audio.canPlayType && audio.canPlayType('audio/ogg; codecs="vorbis"') !== ''; }
    catch (e) { return false; }
  }

  // تدرّج الصوت من مستواه الحالي لحد target على ms (بدون أي صوت مفاجئ).
  function rampTo(target, ms) {
    if (rafId) { window.cancelAnimationFrame(rafId); rafId = 0; }
    if (holdTimer) { window.clearTimeout(holdTimer); holdTimer = 0; }
    var from = audio.volume;
    if (!ms || ms <= 0 || typeof window.requestAnimationFrame !== 'function') {
      audio.volume = target;
      return;
    }
    var t0 = 0;
    function step(ts) {
      if (!t0) { t0 = ts; }
      var k = Math.min(1, (ts - t0) / ms);
      audio.volume = Math.max(0, Math.min(1, from + (target - from) * k));
      if (k < 1) { rafId = window.requestAnimationFrame(step); }
      else { rafId = 0; audio.volume = target; }
    }
    rafId = window.requestAnimationFrame(step);
    // لو التاب اتخفي والتدرّج وقف، منسيبش الصوت واقف على مستوى واطي
    holdTimer = window.setTimeout(function () {
      holdTimer = 0;
      if (!audio.paused) { audio.volume = target; }
    }, ms + 250);
  }

  function setPressed(on) {
    if (!btn) { return; }
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', on ? LABEL_ON : LABEL_OFF);
    btn.title = on ? LABEL_ON : LABEL_OFF;
  }

  function showButton() {
    if (!btn) { return; }
    btn.hidden = false;
    setPressed(!audio.paused);
  }

  function hideButton() {
    if (!btn) { return; }
    btn.hidden = true;
  }

  // ── التشغيل ───────────────────────────────────────────────────────────────
  function begin(fadeMs) {
    if (started || pending) { return; }
    wanted = true;
    if (!srcSet) { setSource(prefersOgg()); audio.volume = 0; }
    var p;
    try { p = audio.play(); } catch (e) { p = null; }
    if (p && typeof p.then === 'function') {
      pending = true;
      p.then(function () {
        pending = false;
        started = true;
        unbindFirst();
        showButton();
        setPressed(true);
        rampTo(VOLUME, fadeMs);
      }, function () {
        // المتصفح رفض التشغيل (مش تفاعل حقيقي): بنسيب المستمعين، والتفاعل
        // الجاي هيحاول تاني. مفيش أي رسالة في الكونسول.
        pending = false;
      });
    } else {
      started = true;
      unbindFirst();
      showButton();
      setPressed(true);
      rampTo(VOLUME, fadeMs);
    }
  }

  function toggle() {
    if (audio.paused) {
      remember(false);
      if (!srcSet) { setSource(prefersOgg()); audio.volume = 0; }
      var p;
      try { p = audio.play(); } catch (e) { p = null; }
      if (p && typeof p.then === 'function') {
        p.then(function () {
          started = true;
          unbindFirst();
          setPressed(true);
          rampTo(VOLUME, RESUME_MS);
        }, function () {
          wanted = false;
          setPressed(false);
          remember(true);
        });
      } else {
        started = true;
        unbindFirst();
        setPressed(true);
        rampTo(VOLUME, RESUME_MS);
      }
    } else {
      wanted = false;
      audio.pause();
      setPressed(false);
      remember(true);
    }
  }

  // ── أول تفاعل ─────────────────────────────────────────────────────────────
  function onFirst() { begin(FADE_MS); }

  function bindFirst() {
    for (var i = 0; i < FIRST_EVENTS.length; i++) {
      window.addEventListener(FIRST_EVENTS[i], onFirst, { passive: true, capture: true });
    }
  }
  function unbindFirst() {
    for (var i = 0; i < FIRST_EVENTS.length; i++) {
      window.removeEventListener(FIRST_EVENTS[i], onFirst, { capture: true });
    }
  }

  // ── لو الملف مش موجود أو المتصفح مش قادر يشغّله ───────────────────────────
  audio.addEventListener('error', function () {
    if (usingOgg && !fellBack) {
      fellBack = true;
      setSource(false);
      pending = false;
      if (wanted) { begin(FADE_MS); }
      return;
    }
    started = false;
    wanted = false;
    pending = false;
    unbindFirst();
    hideButton();
  });

  // ── الزرار ────────────────────────────────────────────────────────────────
  function buildButton() {
    if (btn) { return btn; }
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nq-audio-btn';
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-label', LABEL_ON);
    btn.title = LABEL_ON;
    btn.innerHTML = ICONS;
    btn.hidden = true;
    btn.addEventListener('click', toggle);
    return btn;
  }

  function init() {
    if (!document.body) { return; }
    document.body.appendChild(audio);
    document.body.appendChild(buildButton());
    if (isStoredOff()) {
      // وقّفها المستخدم قبل كده: مفيش تشغيل تلقائي، والزرار ظاهر في حالة
      // «متوقفة» عشان يقدر يشغّلها من هنا.
      showButton();
      setPressed(false);
    } else {
      bindFirst();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
