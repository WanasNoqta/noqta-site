// نقطة — مستقبل تسجيل «كن أول المستخدمين» من الموقع.
// يستقبل POST من صفحة الموقع ويضيف صفًا في نفس شيت الفورم.
// الحماية مفعّلة: أي إرسال مشبوه مايتلغيش، بيتسجل في تاب «مشبوه» للمراجعة.
var SHEET_ID = '1041ynthJa5Dp-ptA9xFpclb9YvbOSgCRw4Jt6uv--yQ';
var TAB = 'Form Responses 1';
var SUSPECT_TAB = 'مشبوه';
var MIN_MS = 2000;

function doGet() {
  return ContentService.createTextOutput('noqta-signup-ok');
}

function logSuspect(ss, row, reason) {
  var sh = ss.getSheetByName(SUSPECT_TAB);
  if (!sh) {
    sh = ss.insertSheet(SUSPECT_TAB);
    sh.appendRow(['Timestamp', 'Email Address', 'Device', 'الاسم', 'السبب']);
  }
  sh.appendRow(row.concat([reason]));
}

function doPost(e) {
  var out = function (o) {
    return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  };
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var name = String(d.name || '').trim().slice(0, 120);
    var email = String(d.email || '').trim().toLowerCase().slice(0, 200);
    var dev = String(d.device || '').trim();
    var ss = SpreadsheetApp.openById(SHEET_ID);

    // حماية السبام: المشبوه بيتسجل في تاب «مشبوه» بدل ما يختفي.
    if (Number(d.guard) === 1) {
      var reason = '';
      if (String(d.hp || '').trim()) reason = 'حقل مخفي مليان';
      else if (Number(d.t) < MIN_MS) reason = 'أسرع من ' + MIN_MS + ' مللي';
      if (reason) {
        logSuspect(ss, [new Date(), email, dev, name], reason);
        return out({ ok: true });
      }
    }

    if (name.length < 2) return out({ ok: false, error: 'name' });
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) return out({ ok: false, error: 'email' });
    var sh = ss.getSheetByName(TAB) || ss.getSheets()[0];
    if (!sh.getRange(1, 4).getValue()) sh.getRange(1, 4).setValue('الاسم');
    if (!sh.getRange(1, 6).getValue()) sh.getRange(1, 6).setValue('أندرويد (تأكيد المستخدم)');
    var last = sh.getLastRow();
    if (last > 1) {
      var seen = sh.getRange(2, 2, last - 1, 1).getValues();
      for (var i = 0; i < seen.length; i++) {
        if (String(seen[i][0]).trim().toLowerCase() === email) return out({ ok: true, dup: true });
      }
    }
    var label = dev === 'ios' ? 'iPhone' : (dev === 'other' ? 'كمبيوتر' : 'I use an Android phone');
    // C: الجهاز المكتشف تلقائيًا، F: تأكيد المستخدم (نعم).
    sh.appendRow([new Date(), email, label, name, '', (d.android ? 'نعم' : '')]);
    return out({ ok: true, dup: false });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}
