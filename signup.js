// نقطة: تسجيل «كن من أول من يستخدم نقطة» من الصفحة نفسها.
// يبعت الاسم والبريد ونوع الجهاز إلى نقطة نهاية تسجّل الصف في شيت الفورم.
(function () {
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbx70FqjUQgp6TI3p-HAbNrk6JEeUWVWS42O1EbJHBdyFNiPCFb6ecCOQLhjeQbpuL-Ymg/exec';
  // حماية السبام: حقل مخفي + حد أدنى للوقت من فتح الصفحة.
  // مفعّلة. أي إرسال مشبوه بيتسجل في تاب «مشبوه» بدل ما يختفي.
  var GUARD = true;
  var MIN_MS = 2000;
  var t0 = Date.now();
  var form = document.getElementById('signup-form');
  if (!form) { return; }
  var note = document.getElementById('signup-note');
  var done = document.getElementById('signup-done');
  var btn = form.querySelector('button[type="submit"]');
  var chk = document.getElementById('signup-android');
  var hint = document.getElementById('signup-hint');
  function syncGate() {
    var ok = !!(chk && chk.checked);
    if (btn) { btn.disabled = !ok; }
    if (hint) { hint.hidden = ok; }
  }
  if (chk) { chk.addEventListener('change', syncGate); }
  syncGate();

  var device = (function () {
    var ua = (navigator.userAgent || '').toLowerCase();
    if (ua.indexOf('android') !== -1) { return 'android'; }
    if (/iphone|ipad|ipod/.test(ua)) { return 'ios'; }
    return 'other';
  })();

  function say(text, isError) {
    if (!note) { return; }
    note.textContent = text || '';
    note.className = 'signup-note' + (isError ? ' is-error' : '');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = (form.elements.name.value || '').trim();
    var email = (form.elements.email.value || '').trim();
    if (name.length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) { return; }
    if (!chk || !chk.checked) { return; }
    var payload = { name: name, email: email, device: device, android: !!(chk && chk.checked) };
    var hpField = form.elements.company;
    if (GUARD) {
      var hp = hpField ? hpField.value : '';
      var elapsed = Date.now() - t0;
      // بوت واضح: نعرض نفس رسالة النجاح من غير ما نبعت حاجة.
      if (hp || elapsed < MIN_MS) { form.hidden = true; say('', false); if (done) { done.hidden = false; } return; }
      payload.guard = 1; payload.hp = hp; payload.t = elapsed;
    }
    btn.disabled = true;
    say('جارٍ التسجيل…', false);
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.ok) {
        form.hidden = true;
        say('', false);
        if (done) { done.hidden = false; }
      } else {
        btn.disabled = false;
        say('تعذّر إتمام التسجيل الآن. يُرجى المحاولة مرة أخرى.', true);
      }
    }).catch(function () {
      btn.disabled = false;
      say('تعذّر الاتصال. يُرجى المحاولة مرة أخرى.', true);
    });
  });
})();
