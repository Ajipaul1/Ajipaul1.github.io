/* /us/ : the story line follows the film and lights the button at the end; clocks; the 8 point ownership check. */
(function () {
  var d = document, cl = d.querySelectorAll('.am [data-tz]');
  if (cl.length) {
    var tell = function () { cl.forEach(function (el) { el.textContent = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: el.dataset.tz }).format(new Date()).replace(/\s?AM/, ' a.m.').replace(/\s?PM/, ' p.m.'); }); };
    tell(); setInterval(tell, 15000);
  }
  var v = d.querySelector('.am-hero video'), say = d.querySelectorAll('.am-say li'), go = d.querySelector('.am-go');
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
  var box = [].slice.call(d.querySelectorAll('.am-list input')), num = d.querySelector('.am-score b'), txt = d.querySelector('.am-verdict');
  box.forEach(function (b) {
    b.addEventListener('change', function () {
      var n = box.filter(function (x) { return x.checked; }).length; num.textContent = n;
      txt.textContent = n === 8 ? 'You own all of it. Whoever set this up for you did it right.' : n > 4 ? 'Good. Ask for the ' + (8 - n === 1 ? 'last one' : 'last ' + (8 - n)) + ' in writing this week, while everybody is still friendly.' : n ? 'Somebody else holds ' + (8 - n) + ' of these. Start with the domain name. Without it, nothing else moves.' : 'Tick the boxes. Anything you cannot tick is worth one email to your agency this week.';
    });
  });
})();
