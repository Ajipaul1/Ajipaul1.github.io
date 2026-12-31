/* /ae/ : the line of places follows the film; clocks on both sides of the water; the e-invoicing date picker. */
(function () {
  var d = document;
  var cl = d.querySelectorAll('.ae [data-tz]');
  if (cl.length) {
    var tell = function () { cl.forEach(function (el) { el.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: el.dataset.tz }).format(new Date()); }); };
    tell(); setInterval(tell, 15000);
  }
  var v = d.querySelector('.ae-hero video'), line = d.querySelectorAll('.ae-line li');
  if (line.length) {
    var at = ((v && v.dataset.cuts) || '0').split(',').map(Number), now = -1;
    var show = function (n) { if (n === now) return; now = n; line.forEach(function (li, i) { li.classList.toggle('on', i === n); }); };
    show(0);
    if (v) {
      var sync = function (x) { var n = 0; at.forEach(function (s, i) { if (x + 0.03 >= s) n = i; }); show(n); };
      if (v.requestVideoFrameCallback) { var frame = function (_, m) { sync(m.mediaTime); v.requestVideoFrameCallback(frame); }; v.requestVideoFrameCallback(frame); }
      else v.addEventListener('timeupdate', function () { sync(v.currentTime); });
    }
  }
  var box = d.querySelector('.ae-dates'), bt = [].slice.call(d.querySelectorAll('.ae-pick button'));
  bt.forEach(function (b) {
    b.addEventListener('click', function () {
      var on = b.getAttribute('aria-pressed') !== 'true';
      bt.forEach(function (x) { x.setAttribute('aria-pressed', String(on && x === b)); });
      box.classList.toggle('pick', on);
      [].forEach.call(box.children, function (c, i) { c.classList.toggle('on', on && i === +b.dataset.w); });
    });
  });
})();
