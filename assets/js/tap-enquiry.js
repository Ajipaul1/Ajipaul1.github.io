/* TechAuditPros enquiry form (21 Dec 2026): ONE premium pop-up on every page, plus the sender used by the
   SEO trial, ERP trial and newsletter forms. Sends through Web3Forms (public key). Every send gets a number. */
(function () {
  if (window.TAPForms) return;
  var KEY = '93de5e8f-0951-41ac-a19f-079fd88aa3c5', SEND = 'https://api.web3forms.com/submit';
  var TRACKER = ''; // address of the enquiry tracker (a sheet that keeps every enquiry); empty until it exists
  var MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var two = function (n) { return ('0' + n).slice(-2); };

  function ref(kind) {
    var d = new Date();
    return 'TAP-' + kind + '-' + String(d.getFullYear()).slice(2) + two(d.getMonth() + 1) + two(d.getDate()) + '-' + (1000 + Math.floor(Math.random() * 9000));
  }

  // o = { kind:'E', form:'Website enquiry', subject:'...', name:'', email:'', fields:[['Label','value'], ...] }  ->  promise of the number
  function post(o) {
    var no = ref(o.kind || 'E'), now = new Date(), body = { access_key: KEY, subject: '[' + no + '] ' + o.subject, from_name: 'TechAuditPros website', replyto: o.email };
    body['Enquiry number'] = no; body['Form'] = o.form;
    if (o.name) body.name = o.name;
    body.email = o.email;
    (o.fields || []).forEach(function (f) { if (f[1]) body[f[0]] = f[1]; });
    body['Page'] = location.pathname; body['Sent'] = now.toDateString() + ', ' + two(now.getHours()) + ':' + two(now.getMinutes()) + ' (visitor time)';
    return fetch(SEND, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error('not sent'); }); })
      .then(function () {
        try { if (TRACKER) fetch(TRACKER, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ number: no, form: o.form, name: o.name || '', email: o.email, page: location.pathname, fields: o.fields || [] }) }); } catch (e) {}
        try { if (window.gtag) window.gtag('event', 'generate_lead', { form_name: o.form, enquiry_number: no }); } catch (e) {}
        try { if (window.clarity) { window.clarity('event', 'enquiry_sent'); window.clarity('set', 'enquiry_form', o.form); } } catch (e) {}
        return no;
      });
  }
  var SORRY = 'Sorry, that did not send. Please try again, or write to info@techauditpros.com.';

  // last step of a trial form. box holds [data-tf-name] [data-tf-email] [data-tf-hp] [data-tf-send] [data-tf-err]; get() gives the data for post() plus .thanks
  function last(box, get) {
    box._get = get; if (box._on) return; box._on = 1;
    var q = function (s) { return box.querySelector(s); }, btn = q('[data-tf-send]'), err = q('[data-tf-err]');
    function go() {
      var n = q('[data-tf-name]'), m = q('[data-tf-email]'), hp = q('[data-tf-hp]');
      if (!n.value.trim()) { err.textContent = 'Please enter your name.'; n.focus(); return; }
      if (!MAIL.test(m.value.trim())) { err.textContent = 'Please enter a valid email address.'; m.focus(); return; }
      if (hp && hp.checked) return;
      var o = box._get(); o.name = n.value.trim(); o.email = m.value.trim(); err.textContent = '';
      var label = btn.textContent; btn.disabled = true; btn.textContent = 'Sending…';
      post(o).then(function (no) {
        var h = document.createElement('h3'), p = document.createElement('p'), b = document.createElement('b'), p2 = document.createElement('p');
        h.textContent = 'Thank you, ' + o.name.split(' ')[0] + '. It is with our team.'; p.textContent = 'Your number: '; b.className = 'tfl__ref'; b.textContent = no; p2.textContent = o.thanks || '';
        box.textContent = ''; box.appendChild(h); box.appendChild(p); box.appendChild(b); box.appendChild(p2); box.focus();
      }).catch(function () { err.textContent = SORRY; btn.disabled = false; btn.textContent = label; });
    }
    btn.addEventListener('click', go);
    box.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); go(); } });
  }

  // newsletter boxes: <form data-tf-news="what the mail says"> with an email field and a tick box named ok
  function news() {
    [].forEach.call(document.querySelectorAll('form[data-tf-news]'), function (f) {
      if (f._on) return; f._on = 1;
      var err = f.parentNode.querySelector('.af__err') || document.createElement('p');
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var m = f.querySelector('[type=email]'), ok = f.querySelector('[name=ok]'), btn = f.querySelector('[type=submit]');
        if (!MAIL.test(m.value.trim())) { err.textContent = 'Please enter a valid email address.'; m.focus(); return; }
        if (ok && !ok.checked) { err.textContent = 'Please tick the box to join.'; return; }
        err.textContent = ''; btn.disabled = true;
        post({ kind: 'NL', form: 'Newsletter', subject: 'Newsletter: new subscriber', email: m.value.trim(), fields: [['Request', f.getAttribute('data-tf-news')], ['Consent', 'ticked on the website']] })
          .then(function () { var p = document.createElement('p'); p.className = 'nl__ok'; p.textContent = 'Thank you. You are on the list.'; f.parentNode.replaceChild(p, f); })
          .catch(function () { err.textContent = SORRY; btn.disabled = false; });
      });
    });
  }
  window.TAPForms = { post: post, last: last, ref: ref };

  /* ---------- the pop-up ---------- */
  var ARR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var GIFT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1.5 0-4-.6-4-2.6C8 3 9.2 2.6 10 3c1.3.6 2 2.6 2 4zm0 0c1.5 0 4-.6 4-2.6C16 3 14.800 2.6 14 3c-1.300.6-2 2.6-2 4z"/></svg>';
  var chip = function (v) { return '<label class="tq__chip"><input type="checkbox" name="service" value="' + v + '"><span>' + v + '</span></label>'; };
  var seg = function (v, on) { return '<label><input type="radio" name="contact" value="' + v + '"' + (on ? ' checked' : '') + '><span>' + v + '</span></label>'; };
  var logo = function (f, n) { return '<img src="/assets/images/home8/client-' + f + '.png" alt="' + n + '" loading="lazy" height="26">'; };
  var HTML = '<dialog class="tq" id="enquiry" aria-labelledby="tq-h">' +
    '<aside class="tq__side" aria-label="Free trials">' +
      '<div class="tq__film"><video muted playsinline preload="none" poster="/assets/images/home10/seo-trial.webp" data-films="/assets/videos/home10/seo-trial.mp4,/assets/videos/home10/erp-trial.mp4"></video><span>AI-made film</span></div>' +
      '<div class="tq__pitch"><p class="tq__pill">' + GIFT + 'Free for 2 weeks</p><p class="tq__big">Try our work first. <em>Then decide.</em></p>' +
        '<a class="tq__offer" href="/seo-free-trial/"><b>SEO free trial</b><span>2 weeks of real SEO work on your site</span>' + ARR + '</a>' +
        '<a class="tq__offer" href="/erp-free-trial/"><b>ERP free trial</b><span>A demo built for your team</span>' + ARR + '</a><a class="tq__wa" href="https://wa.me/916282520339" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.100L2 22l5.100-1.300A10 10 0 1 0 12 2zm5.300 13.600c-.2.600-1.300 1.200-1.800 1.200-.5.100-1.100.100-1.700-.1-.4-.1-.9-.3-1.600-.6-2.700-1.200-4.500-3.900-4.600-4.100-.1-.2-1.100-1.500-1.100-2.800s.7-2 .9-2.300c.2-.2.5-.3.700-.3h.5c.2 0 .4 0 .6.5.2.6.8 2 .9 2.100.1.100.1.300 0 .5-.1.200-.1.300-.3.5l-.4.5c-.1.100-.3.300-.1.600.2.300.7 1.200 1.600 1.900 1.100 1 2 1.300 2.300 1.400.3.100.5.100.6-.1.2-.2.7-.8.9-1.100.2-.3.4-.2.6-.1.3.100 1.700.800 2 .900.3.200.5.200.5.400.1.100.1.700-.1 1.300z"/></svg>Prefer WhatsApp? Message us</a></div>' +
      '<div class="tq__clients"><span>Clients we work with</span><div>' + logo('oneiro', 'Oneiro Interiors') + logo('telgo', 'Telgo Power Projects') + logo('powerzone', 'PowerZone') + logo('viraat', 'Viraat Marine') + '</div></div>' +
    '</aside>' +
    '<div class="tq__main">' +
      '<button class="tq__x" type="button" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<form class="tq__form" novalidate>' +
        '<p class="tq__eye" data-eye>Start a project</p><h2 id="tq-h" data-h2>Tell us what you <em>need.</em></h2>' +
        '<fieldset><legend data-leg>What are you looking for?<small>Choose one or more</small></legend><div class="tq__chips" data-mode="project">' +
          ['Software development', 'Web design', 'Web development', 'Ecommerce website', 'Digital marketing &amp; SEO', 'Custom ERP', 'Not sure yet'].map(chip).join('') +
        '</div><div class="tq__chips" data-mode="trial" hidden>' + chip('SEO free trial: 2 weeks of real SEO work') + chip('ERP free trial: a demo built for your team') + '</div>' +
        '<p class="tq__more" data-mode="trial" hidden>How the trials work: <a href="/seo-free-trial/">SEO trial</a><a href="/erp-free-trial/">ERP trial</a></p>' +
        '<p class="tq__err" data-err="service" role="alert"></p></fieldset>' +
        '<div class="tq__row"><label class="tq__fld"><span>Your name</span><input type="text" name="name" autocomplete="name" required></label>' +
          '<label class="tq__fld"><span>Email</span><input type="email" name="email" autocomplete="email" inputmode="email" required></label></div>' +
        '<div class="tq__row"><label class="tq__fld"><span>Country</span><select name="country" autocomplete="country-name" required><option value="">Choose your country</option><option>Australia</option><option>Canada</option><option>India</option><option>United Arab Emirates</option><option>United Kingdom</option><option>United States</option><option>Other</option></select></label>' +
          '<fieldset><legend>How should we contact you?</legend><div class="tq__seg">' + seg('WhatsApp') + seg('Email', 1) + seg('Google Meet') + '</div></fieldset></div>' +
        '<div class="tq__extra" data-for="WhatsApp" hidden><label class="tq__fld"><span>WhatsApp number, with country code</span><input type="tel" name="whatsapp" autocomplete="tel" inputmode="tel" placeholder="+"></label></div>' +
        '<div class="tq__extra tq__row" data-for="Google Meet" hidden><label class="tq__fld"><span>Day that suits you</span><input type="date" name="day"></label>' +
          '<label class="tq__fld"><span>Time that suits you</span><select name="slot"><option>Morning, 9 to 12</option><option>Afternoon, 12 to 4</option><option>Evening, 4 to 8</option></select></label></div>' +
        '<p class="tq__note" data-tz hidden></p>' +
        '<div class="tq__one"><label class="tq__fld"><span data-about>About the project<small>optional</small></span><textarea name="message" rows="2"></textarea></label></div>' +
        '<label class="tq__hp" aria-hidden="true">Leave this empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label>' +
        '<button class="tq__send" type="submit"><span>Send enquiry</span>' + ARR + '</button>' +
        '<p class="tq__err" data-err="form" role="alert"></p><p class="tq__fine" data-fine>You get an enquiry number as soon as it is sent.</p>' +
      '</form>' +
      '<div class="tq__done" tabindex="-1" hidden><span class="tq__tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>' +
        '<h3 data-done-h>Thank you.</h3><p data-done-p></p>' +
        '<div class="tq__ticket"><span>Your enquiry number</span><b data-done-ref></b><button type="button" data-copy>Copy number</button></div>' +
        '<p class="tq__fine">Keep this number and quote it when you write to us.</p>' +
        '<div class="tq__after"><button class="tq__ghost" type="button" data-again>Send another enquiry</button><button class="tq__ghost" type="button" data-close>Close</button></div></div>' +
    '</div></dialog>';

  function start() {
    news();
    var links = 'a[href="#enquiry"],a[href="/contact/#enquiry"],a[href="https://techauditpros.com/contact/#enquiry"]';
    // these open the same pop-up in "free trial" mode: the Christmas pill, the trial chips and tickets, and the cards beside the form
    var TRIAL = 'a[href="#trials"],a.x-try,a.x-tk,.x-fin__free a,a.tq__offer,a[data-trial]';
    var old = document.getElementById('enquiry'), wanted = location.hash === '#enquiry';
    if (!old && !wanted && !document.querySelector(links + ',' + TRIAL)) return;
    if (old) old.parentNode.removeChild(old);
    var head = document.head, add = function (href) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; head.appendChild(l); return l; };
    var fonts = [].map.call(document.querySelectorAll('link[href*="fonts.googleapis.com"]'), function (l) { return l.href; }).join(' ');
    if (!/Outfit/.test(fonts) || !/Instrument\+Serif/.test(fonts)) add('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600;700&display=swap');
    var css = add('/assets/css/tap-enquiry.css?v=3');
    document.body.insertAdjacentHTML('beforeend', HTML);
    var pop = document.getElementById('enquiry'), form = pop.querySelector('.tq__form'), doneBox = pop.querySelector('.tq__done');
    var $ = function (q) { return form.querySelector(q); }, all = function (q) { return [].slice.call(form.querySelectorAll(q)); };

    try {
      var sel = $('[name=country]'), dn = new Intl.DisplayNames(['en'], { type: 'region' });
      var names = 'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG KP MK NO OM PK PW PS PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW'
        .split(' ').map(function (c) { return dn.of(c); }).filter(function (n) { return n && n.length > 2; }).sort(function (a, b) { return a.localeCompare(b); });
      if (names.length > 150) { sel.length = 1; names.forEach(function (n) { sel.add(new Option(n, n)); }); }
    } catch (e) {}

    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var now = new Date();
    $('[name=day]').min = now.getFullYear() + '-' + two(now.getMonth() + 1) + '-' + two(now.getDate());
    function way() { var r = $('[name=contact]:checked'); return r ? r.value : ''; }
    function sync() {
      var w = way();
      all('.tq__extra').forEach(function (x) { x.hidden = x.getAttribute('data-for') !== w; });
      var note = $('[data-tz]'); note.hidden = w !== 'Google Meet' || !tz;
      note.textContent = 'Times are in your own time zone (' + tz.replace(/_/g, ' ') + '). We confirm the meeting by email.';
    }
    form.addEventListener('change', function (e) { sync(); if (e.target.name === 'service') $('[data-err=service]').textContent = ''; });
    sync();
    var mode = 'project', sendLab = $('.tq__send span');
    var T = { project: { eye: 'Start a project', h2: 'Tell us what you <em>need.</em>', leg: 'What are you looking for?<small>Choose one or more</small>', about: 'About the project<small>optional</small>', send: 'Send enquiry', fine: 'You get an enquiry number as soon as it is sent.', pick: 'Please choose at least one service.' },
      trial: { eye: 'Free for 2 weeks', h2: 'Request your free <em>2 weeks.</em>', leg: 'Which free trial?<small>Choose one or both</small>', about: 'Your website, and what you want to achieve<small>optional</small>', send: 'Request My Free Trial', fine: 'Places are limited. We confirm by email if your business is a fit.', pick: 'Please choose a free trial.' } };
    function setMode(m, pick) {
      mode = m; var t = T[m];
      $('[data-eye]').textContent = t.eye; $('[data-h2]').innerHTML = t.h2; $('[data-leg]').innerHTML = t.leg; $('[data-about]').innerHTML = t.about; sendLab.textContent = t.send; $('[data-fine]').textContent = t.fine;
      all('[data-mode]').forEach(function (x) { x.hidden = x.getAttribute('data-mode') !== m; });
      all('[name=service]').forEach(function (c) {
        var mine = c.closest('[data-mode]').getAttribute('data-mode') === m;
        if (!mine) c.checked = false; else if (m === 'trial' && pick) c.checked = c.value.indexOf(pick) === 0;
      });
      $('[data-err=service]').textContent = ''; $('[data-err=form]').textContent = '';
    }
    function val(n) { var el = $('[name=' + n + ']'); return el ? el.value.trim() : ''; }
    function niceDay(v) { var p = v.split('-'); if (p.length !== 3) return v; var d = new Date(+p[0], +p[1] - 1, +p[2]); return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d.getDay()] + ', ' + d.getDate() + ' ' + ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getMonth()] + ' ' + d.getFullYear(); }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var services = all('[name=service]:checked').map(function (c) { return c.value; }), w = way(), bad = null, msg = '';
      var fail = function (el, m) { if (!bad) { bad = el; msg = m; } };
      $('[data-err=service]').textContent = services.length ? '' : T[mode].pick;
      if (!services.length) fail($('[data-mode=' + mode + '] [name=service]'), T[mode].pick);
      if (!val('name')) fail($('[name=name]'), 'Please enter your name.');
      if (!MAIL.test(val('email'))) fail($('[name=email]'), 'Please enter a valid email address.');
      if (!val('country')) fail($('[name=country]'), 'Please choose your country.');
      if (w === 'WhatsApp' && val('whatsapp').replace(/\D/g, '').length < 7) fail($('[name=whatsapp]'), 'Please enter your WhatsApp number with the country code.');
      if (w === 'Google Meet' && !val('day')) fail($('[name=day]'), 'Please choose a day for the Google Meet call.');
      $('[data-err=form]').textContent = msg;
      if (bad) { bad.focus(); return; }
      if (val('website')) return;
      var trial = mode === 'trial';
      var fields = [[trial ? 'Free trial' : 'Service', services.join(', ')], ['Country', val('country')], ['Contact by', w]];
      if (w === 'WhatsApp') fields.push(['WhatsApp', val('whatsapp')]);
      if (w === 'Google Meet') fields.push(['Meet time', niceDay(val('day')) + ', ' + val('slot') + (tz ? ' (their time zone: ' + tz + ')' : '')]);
      fields.push([trial ? 'Website and goal' : 'About the project', val('message') || 'nothing written']);
      var first = val('name').split(' ')[0], how = w === 'WhatsApp' ? 'on WhatsApp' : w === 'Google Meet' ? 'by email to confirm the Google Meet call' : 'by email';
      var btn = $('[type=submit]'), lab = btn.querySelector('span'); btn.disabled = true; lab.textContent = 'Sending…';
      post({ kind: trial ? 'FT' : 'E', form: trial ? 'Free trial request (pop-up)' : 'Website enquiry', subject: (trial ? 'Free trial request: ' : 'New enquiry: ') + services.join(', ').replace(/: [^,]+/g, '') + ' (' + val('country') + ')', name: val('name'), email: val('email'), fields: fields })
        .then(function (no) {
          doneBox.querySelector('[data-done-h]').innerHTML = 'Thank you, <em></em>'; doneBox.querySelector('[data-done-h] em').textContent = first + '.';
          doneBox.querySelector('[data-done-p]').textContent = (trial ? 'Your free trial request' : 'Your enquiry') + ' is with the TechAuditPros team. We will reply ' + how + '.';
          doneBox.querySelector('[data-done-ref]').textContent = no;
          form.hidden = true; doneBox.hidden = false; doneBox.focus();
        })
        .catch(function () { $('[data-err=form]').textContent = SORRY; })
        .then(function () { btn.disabled = false; lab.textContent = T[mode].send; });
    });
    doneBox.querySelector('[data-again]').addEventListener('click', function () { form.reset(); sync(); setMode(mode); doneBox.hidden = true; form.hidden = false; $('[data-mode=' + mode + '] [name=service]').focus(); });
    doneBox.querySelector('[data-copy]').addEventListener('click', function (e) {
      var b = e.currentTarget, t = doneBox.querySelector('[data-done-ref]').textContent;
      try { navigator.clipboard.writeText(t).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy number'; }, 1600); }); } catch (x) {}
    });

    // the two free-trial films play in turn beside the form: desktop only, loaded when the pop-up opens
    var v = pop.querySelector('.tq__film video'), list = v.getAttribute('data-films').split(','), fi = 0;
    var wide = window.matchMedia('(min-width:981px)'), calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function film() {
      if (!wide.matches || !pop.open) return;
      if (!v.getAttribute('src')) v.src = list[fi];
      if (calm) { v.controls = true; return; }
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    }
    v.addEventListener('ended', function () { fi = (fi + 1) % list.length; v.src = list[fi]; film(); });

    var root = document.documentElement, keep = '';
    function open(m, pick) {
      if (!doneBox.hidden) { form.reset(); sync(); doneBox.hidden = true; form.hidden = false; }
      setMode(m || 'project', pick);
      if (pop.open) { pop.querySelector('.tq__main').scrollTop = 0; return; }
      if (pop.showModal) pop.showModal(); else pop.setAttribute('open', '');
      keep = root.style.overflow; root.style.overflow = 'hidden'; film();
    }
    pop.addEventListener('close', function () { root.style.overflow = keep; v.pause(); });
    pop.addEventListener('click', function (e) { if (e.target === pop || (e.target.closest && e.target.closest('[data-close]'))) { if (pop.close) pop.close(); else pop.removeAttribute('open'); } });
    document.addEventListener('click', function (e) {
      if (!e.target.closest || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      var t = e.target.closest(TRIAL), a = t ? null : e.target.closest(links), h;
      if (t) { e.preventDefault(); h = t.getAttribute('href') || ''; open('trial', /erp/.test(h) ? 'ERP' : /seo/.test(h) ? 'SEO' : ''); }
      else if (a) { e.preventDefault(); open('project'); }
    });
    var menu = document.querySelector('.mnav');
    if (menu) menu.addEventListener('click', function (e) { if (e.target.closest('a')) menu.open = false; });
    var first = function () { if (!pop.open) open('project'); };
    if (wanted) { if (css.sheet) first(); else { css.addEventListener('load', first); setTimeout(first, 1500); } }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
