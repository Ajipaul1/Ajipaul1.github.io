(function () {
  if (!('IntersectionObserver' in window) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var els = [].slice.call(document.querySelectorAll('.stat b[data-n]')), box = document.querySelector('.stats');
  if (!box || !els.length) return;
  els.forEach(function (b) { b.textContent = '0' + b.getAttribute('data-s'); });
  var io = new IntersectionObserver(function (en) {
    if (!en[0].isIntersecting) return;
    io.disconnect();
    var t0 = performance.now();
    (function f(now) {
      var t = Math.min(1, (now - t0) / 1600), e = 1 - Math.pow(1 - t, 4);
      els.forEach(function (b) { b.textContent = Math.round(+b.getAttribute('data-n') * e) + b.getAttribute('data-s'); });
      if (t < 1) requestAnimationFrame(f);
    })(t0);
  }, { threshold: 0.3 });
  io.observe(box);
})();

(function () {
  var form = document.querySelector('.enq__form'); if (!form) return;
  var KEY = '93de5e8f-0951-41ac-a19f-079fd88aa3c5'; // Web3Forms public key (his, 21-12-2026)
  // own form is live: the old Zoho block goes away wherever a page still carries it
  (function () { var d = document.getElementById('enquiry'), z = document.querySelector('.enq__zoho');
    if (z) z.parentNode.removeChild(z); if (d) d.classList.remove('pop--zoho'); form.hidden = false; })();
  var ENDPOINT = KEY ? 'https://api.web3forms.com/submit' : '';
  var $ = function (q) { return form.querySelector(q); }, all = function (q, el) { return [].slice.call((el || form).querySelectorAll(q)); };

  try {
    var sel = $('[name=country]'), dn = new Intl.DisplayNames(['en'], { type: 'region' });
    var names = 'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG KP MK NO OM PK PW PS PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW'
      .split(' ').map(function (c) { return dn.of(c); }).filter(function (n) { return n && n.length > 2; }).sort(function (a, b) { return a.localeCompare(b); });
    if (names.length > 150) { sel.length = 1; names.forEach(function (n) { sel.add(new Option(n, n)); }); }
  } catch (e) {}

  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var two = function (n) { return ('0' + n).slice(-2); }, now = new Date();
  $('[name=day]').min = now.getFullYear() + '-' + two(now.getMonth() + 1) + '-' + two(now.getDate());
  function way() { var r = $('[name=contact]:checked'); return r ? r.value : ''; }

  function sync() {
    var w = way();
    all('.extra').forEach(function (x) { x.hidden = x.getAttribute('data-for') !== w; });
    var note = $('[data-tz]'); note.hidden = w !== 'Google Meet' || !tz;
    note.textContent = 'Times are in your own time zone (' + tz.replace(/_/g, ' ') + '). We confirm the meeting by email.';
  }
  form.addEventListener('change', function (e) { sync(); if (e.target.name === 'service') $('[data-err=service]').textContent = ''; });
  sync();

  function val(n) { var el = $('[name=' + n + ']'); return el ? el.value.trim() : ''; }
  function niceDay(v) { var p = v.split('-'); if (p.length !== 3) return v; var d = new Date(+p[0], +p[1] - 1, +p[2]); return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d.getDay()] + ', ' + d.getDate() + ' ' + ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getMonth()] + ' ' + d.getFullYear(); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var services = all('[name=service]:checked').map(function (c) { return c.value; }), w = way(), bad = null, msg = '';
    var fail = function (el, m) { if (!bad) { bad = el; msg = m; } };
    $('[data-err=service]').textContent = services.length ? '' : 'Please choose at least one service.';
    if (!services.length) fail($('[name=service]'), 'Please choose at least one service.');
    if (!val('name')) fail($('[name=name]'), 'Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email'))) fail($('[name=email]'), 'Please enter a valid email address.');
    if (!val('country')) fail($('[name=country]'), 'Please choose your country.');
    if (w === 'WhatsApp' && val('whatsapp').replace(/\D/g, '').length < 7) fail($('[name=whatsapp]'), 'Please enter your WhatsApp number with the country code.');
    if (w === 'Google Meet' && !val('day')) fail($('[name=day]'), 'Please choose a day for the Google Meet call.');
    $('[data-err=form]').textContent = msg;
    if (bad) { bad.focus(); return; }
    if (val('website')) return;

    var lines = ['Service:      ' + services.join(', '), 'Name:         ' + val('name'), 'Email:        ' + val('email'), 'Country:      ' + val('country'), 'Contact by:   ' + w];
    if (w === 'WhatsApp') lines.push('WhatsApp:     ' + val('whatsapp'));
    if (w === 'Google Meet') lines.push('Meet time:    ' + niceDay(val('day')) + ', ' + val('slot') + (tz ? ' (their time zone: ' + tz + ')' : ''));
    lines.push('About:        ' + (val('message') || 'nothing written'));
    var mail = { subject: 'New enquiry: ' + services.join(', ') + ' (' + val('country') + ')', body: 'New enquiry from the TechAuditPros website\n\n' + lines.join('\n') + '\n\nSent from ' + location.pathname + ' on ' + now.toDateString() };
    var first = val('name').split(' ')[0], how = w === 'WhatsApp' ? 'on WhatsApp' : w === 'Google Meet' ? 'by email to confirm the Google Meet call' : 'by email';

    function done(preview) {
      $('[data-done-h]').textContent = 'Thank you, ' + first + '.';
      $('[data-done-p]').textContent = 'Your enquiry is with the TechAuditPros team. We will reply ' + how + '.';
      var box = $('[data-mail]'); box.hidden = !preview; box.querySelector('pre').textContent = 'Subject: ' + mail.subject + '\n\n' + mail.body;
      form.classList.add('is-done'); $('.enq__done').focus();
    }
    if (!ENDPOINT) { done(true); return; }
    var btn = $('[type=submit]'); btn.disabled = true;
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ access_key: KEY, subject: mail.subject, from_name: 'TechAuditPros website', replyto: val('email'), message: mail.body, name: val('name'), email: val('email'), services: services.join(', '), country: val('country'), contact: w }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error('not sent'); done(false); }); })
      .catch(function () { $('[data-err=form]').textContent = 'Sorry, that did not send. Please try again, or write to info@techauditpros.com.'; })
      .then(function () { btn.disabled = false; });
  });
  $('[data-again]').addEventListener('click', function () { form.reset(); sync(); form.classList.remove('is-done'); $('[name=service]').focus(); });

  var pop = document.getElementById('enquiry');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#enquiry"]');
    if (!a || !pop.showModal) return;
    e.preventDefault(); if (!pop.open) pop.showModal();
  });
  pop.addEventListener('click', function (e) { if (e.target === pop || e.target.closest('[data-close]')) pop.close(); });
  if (location.hash === '#enquiry' && pop.showModal && !pop.open) pop.showModal();

  var menu = document.querySelector('.mnav');
  if (menu) menu.addEventListener('click', function (e) { if (e.target.closest('a')) menu.open = false; });
})();
