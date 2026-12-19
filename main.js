// نقطة: سكربت الموقع. لا تحليلات ولا تتبّع.
(function () {
  var y = document.getElementById('year');
  if (y) { y.textContent = String(new Date().getFullYear()); }


  // زر القائمة أعلى الصفحة: يفتح كل التبويبات في لستة، ويقفل بعد الاختيار.
  var nav = document.querySelector('.site-nav');
  var bar = document.querySelector('.header-bar');
  if (nav && bar && !bar.querySelector('.nav-toggle')) {
    var isAr = (document.documentElement.getAttribute('lang') || 'ar').indexOf('ar') === 0;
    var label = isAr ? '\u0627\u0644\u0642\u0627\u0626\u0645\u0629' : 'Menu';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-toggle';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'site-nav');
    btn.setAttribute('aria-label', label);
    btn.title = label;
    btn.innerHTML = '<span class="nav-toggle-bars" aria-hidden="true"></span>';
    bar.appendChild(btn);
    if (!nav.id) { nav.id = 'site-nav'; }
    document.documentElement.classList.add('has-nav-toggle');

    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!nav.classList.contains('is-open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setOpen(false); }
    });
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('is-open')) { return; }
      if (nav.contains(e.target) || btn.contains(e.target)) { return; }
      setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { setOpen(false); }
    });
  }

  // روابط اللغة تقفز إلى القسم المقابل مع مراعاة الشريط الثابت.
  document.querySelectorAll('[data-jump]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) { return; }
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - 64;
      window.scrollTo({ top: top, behavior: 'smooth' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  // الموبايل: الهدهد والموك-أب بيتثبتوا على 6px من آخر الهيرو (النسخة المعتمدة).
  var heroEl = document.querySelector('.np-hero');
  var mascotEl = heroEl ? heroEl.querySelector('.np-mascot') : null;
  var phoneEl = heroEl ? heroEl.querySelector('.np-phone') : null;
  if (heroEl && mascotEl) {
    var placeHero = function () {
      if (window.innerWidth >= 820) {
        mascotEl.style.transform = '';
        if (phoneEl) { phoneEl.style.transform = ''; }
        return;
      }
      var hb = heroEl.getBoundingClientRect().bottom;
      mascotEl.style.transform = 'none';
      var mb = mascotEl.getBoundingClientRect().bottom;
      var mdy = Math.max(0, Math.min(140, Math.round(hb - 6 - mb)));
      mascotEl.style.transform = 'translateY(' + mdy + 'px) scale(.72)';
      if (phoneEl) {
        phoneEl.style.transform = 'none';
        var pb = phoneEl.getBoundingClientRect().bottom;
        var pdy = Math.max(0, Math.min(200, Math.round(hb - 6 - pb)));
        phoneEl.style.transform = 'translateY(' + pdy + 'px)';
      }
    };
    if (phoneEl) { phoneEl.style.transition = 'none'; }
    placeHero();
    window.addEventListener('load', placeHero);
    window.addEventListener('resize', placeHero);
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(placeHero); }
    var stageEl = heroEl.querySelector('.np-stage');
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(placeHero);
      ro.observe(heroEl);
      if (stageEl) { ro.observe(stageEl); }
    }
    // الخطوط بتغيّر ارتفاع النص بعد التحميل، فنعيد الضبط أول ثانية ونص
    var t0 = Date.now();
    (function tick() {
      placeHero();
      if (Date.now() - t0 < 1500) { window.requestAnimationFrame(tick); }
    })();
  }
})();
