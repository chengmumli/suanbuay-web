// สลับภาษาไทย/อังกฤษ: ทุกองค์ประกอบที่มี data-th / data-en จะถูกเปลี่ยนข้อความ
(function () {
  var btn = document.getElementById('langBtn');
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var lang = saved === 'en' ? 'en' : 'th';

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-th]').forEach(function (el) {
      if (el.tagName === 'IMG') el.alt = el.getAttribute('data-' + lang);
      else el.textContent = el.getAttribute('data-' + lang);
    });
    btn.textContent = lang === 'th' ? 'EN' : 'ไทย';
    document.title = lang === 'th'
      ? 'สวนบ๊วยคุณพ่ออุหลง | แม่สรวย เชียงราย'
      : 'U-Long Plum Orchard | Mae Suai, Chiang Rai';
    // ปุ่มโทรมีข้อความผสมกับเบอร์ ให้อัปเดตเฉพาะคำว่า โทร/Call (span ข้างใน) ก็พอ
  }

  btn.addEventListener('click', function () {
    lang = lang === 'th' ? 'en' : 'th';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    apply();
  });
  apply();
})();
