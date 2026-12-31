/* /in/ : story line follows the film and lights the button at the end; the turnover slider. */
(function () {
  var d = document, v = d.querySelector('.bh-hero video'), say = d.querySelectorAll('.bh-say li'), go = d.querySelector('.bh-go');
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
  var r = d.getElementById('bh-r'); if (!r) return;
  var L = [10, 25, 45, 60, 100, 160, 250, 400, 600, 1000, 2500, 5000]; // lakh rupees
  var out = d.querySelector('.bh-amt'), say2 = d.querySelector('.bh-do'), ru = [].slice.call(d.querySelectorAll('.bh-ru li'));
  var msg = ['Keep it simple. A clear website and a neat bill book will do more for you than any software today.',
    'Every bill now needs a GST number and the right rate. Simple billing software is enough at this size.',
    'You file as a regular taxpayer, so match purchase bills every month and claim the credit you are owed.',
    'You need proper books now. Stock, purchase and sales in one system saves weeks at year end.',
    'Your billing software should create the e-invoice itself. Typing it again on the portal is where mistakes start.',
    'You need a daily alert for every bill that is not on the portal yet. This is where custom ERP earns its place.'];
  function draw() {
    var x = L[+r.value], k = d.querySelector('input[name=bh-k]:checked').value, n = 0;
    ru.forEach(function (li) { var t = +li.dataset[k], on = li.dataset.at ? x >= t : x > t; li.classList.toggle('on', on); if (on) n++; });
    var w = x < 100 ? x + ' lakh' : x / 100 + ' crore';
    out.textContent = '\u20b9' + w; r.setAttribute('aria-valuetext', w + ' rupees, ' + n + ' of 5 lines crossed'); say2.textContent = msg[n];
    r.style.setProperty('--p', r.value / 11 * 100 + '%');
  }
  r.addEventListener('input', draw); d.querySelectorAll('input[name=bh-k]').forEach(function (i) { i.addEventListener('change', draw); }); draw();
})();
