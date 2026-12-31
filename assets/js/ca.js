/* /ca/ : story line follows the film and lights the button at the end; city clocks; the French website helper. */
(function () {
  var d = document, cl = d.querySelectorAll('.cn [data-tz]');
  var tell = function () { cl.forEach(function (el) { el.textContent = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: el.dataset.tz }).format(new Date()).replace(/\s?AM/, ' a.m.').replace(/\s?PM/, ' p.m.'); }); };
  if (cl.length) { tell(); setInterval(tell, 15000); }
  var v = d.querySelector('.cn-hero video'), say = d.querySelectorAll('.cn-say li'), go = d.querySelector('.cn-go');
  if (v && say.length) {
    var at = (v.dataset.cuts || '0').split(',').map(Number), now = 0;
    var sync = function (x) {
      var n = 0; at.forEach(function (s, i) { if (x + 0.03 >= s) n = i; });
      if (n === now) return; now = n;
      say.forEach(function (li, i) { li.classList.toggle('on', i === n); });
      go.classList.toggle('lit', n === say.length - 1);
    };
    if (v.requestVideoFrameCallback) { var frame = function (_, m) { sync(m.mediaTime); v.requestVideoFrameCallback(frame); }; v.requestVideoFrameCallback(frame); }
    else v.addEventListener('timeupdate', function () { sync(v.currentTime); });
  }
  var f = d.querySelector('.cn-q'); if (!f) return;
  var t = d.querySelector('.cn-a__t'), p = d.querySelector('.cn-a__p'), x = d.querySelector('.cn-a__x');
  var get = function (n) { var e = f.querySelector('input[name=' + n + ']:checked'); return e ? +e.value : null; };
  f.addEventListener('change', function () {
    var o = get('o'), s = get('s'), n = get('p'), a;
    if (o === null || s === null) { t.textContent = 'One more'; p.textContent = 'Answer the first two and you will see where you stand.'; }
    else {
      a = o && s ? ['Yes, plan for French', 'With a place of business in Quebec and customers there, the pages that sell need a French version that is as easy to reach as the English one. Start with home, products, quote form and terms.']
        : s ? ['Grey area. French is the safer choice', 'The CFIB says the language office encourages, and does not force, companies with no establishment in Quebec. Some lawyers read the law more strictly. A French home page, product pages and terms also help you sell there.']
        : o ? ['Probably not for the website', 'The website duty is tied to selling into the Quebec market. Signs, staff documents and contracts have their own French rules, so ask a Quebec lawyer about those.']
        : ['English is fine for now', 'With no office and no customers in Quebec, we see no reason to translate. We would still build the site so a French side can be added later without starting over.'];
      t.textContent = a[0]; p.textContent = a[1];
    }
    x.textContent = !o || n === null || n < 5 ? '' : n >= 25 ? 'Also: with 25 or more people, you had to register with the language office and start its French program from June 1, 2025.' : 'Also: with 5 to 49 people in Quebec, you declare how many of them cannot communicate in French when you register your business there.';
  });
})();
