/* /uk/ : the roll call of places follows the film; the order card is stamped as the reader walks through the order. */
(function () {
  var d = document;

  // clocks: the UK and our desks
  var uk = d.querySelector('[data-tz="Europe/London"]'), ko = d.querySelector('[data-tz="Asia/Kolkata"]');
  if (uk && ko) {
    var tell = function () {
      [uk, ko].forEach(function (el) {
        el.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: el.dataset.tz }).format(new Date());
      });
    };
    tell(); setInterval(tell, 15000);
  }

  // film: the place on screen lights up in the roll call
  var v = d.querySelector('.uk-hero video'), roll = d.querySelectorAll('.uk-roll li');
  if (roll.length) {
    var at = ((v && v.dataset.cuts) || '0').split(',').map(Number), now = -1;
    var show = function (n) { if (n === now) return; now = n; roll.forEach(function (li, i) { li.classList.toggle('on', i === n); }); };
    show(0);
    if (v) {
      var sync = function (x) { var n = 0; at.forEach(function (s, i) { if (x + 0.03 >= s) n = i; }); show(n); };
      if (v.requestVideoFrameCallback) {   // checked on every film frame, so the name changes with the picture
        var frame = function (_, m) { sync(m.mediaTime); v.requestVideoFrameCallback(frame); };
        v.requestVideoFrameCallback(frame);
      } else v.addEventListener('timeupdate', function () { sync(v.currentTime); });
    }
  }

  // walk: the card beside the story follows the step in view
  var stops = [].slice.call(d.querySelectorAll('.uk-stop')), wc = d.querySelectorAll('.uk-way .jc li');
  if (stops.length && wc.length) {
    var walk = function () {
      var y = innerHeight * 0.62;
      stops.forEach(function (s, i) { wc[i].classList.toggle('on', s.getBoundingClientRect().top < y); });
    };
    addEventListener('scroll', walk, { passive: true }); addEventListener('resize', walk); walk();
  }
})();
