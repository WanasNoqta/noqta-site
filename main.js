// نقطة: سكربت الموقع. لا تحليلات ولا تتبّع.
(function () {
  var y = document.getElementById('year');
  if (y) { y.textContent = String(new Date().getFullYear()); }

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
})();
