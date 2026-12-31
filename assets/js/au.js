/* /au/ : story line follows the film and lights the button at the end; city clocks; the contract check. */
(function () {
  var d = document, cl = d.querySelectorAll('.oz [data-tz]');
  var tell = function () { cl.forEach(function (el) { el.textContent = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: el.dataset.tz }).format(new Date()).replace(/\s?AM/, ' am').replace(/\s?PM/, ' pm'); }); };
  if (cl.length) { tell(); setInterval(tell, 15000); }
  var v = d.querySelector('.oz-hero video'), say = d.querySelectorAll('.oz-say li'), go = d.querySelector('.oz-go');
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
  var bs = [].slice.call(d.querySelectorAll('.oz-tap button')), t = d.querySelector('.oz-out__t'), p = d.querySelector('.oz-out__p');
  bs.forEach(function (b) {
    b.addEventListener('click', function () {
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      var n = bs.filter(function (x) { return x.getAttribute('aria-pressed') === 'true'; }).length;
      t.textContent = !n ? 'Nothing tapped yet' : n === 1 ? 'One to ask about' : n < 4 ? n + ' warning signs' : n + ' out of 6. Get advice';
      p.textContent = !n ? 'None of these? Good. You have a fair agreement, and we would be happy to hear who wrote it.'
        : n === 1 ? 'One lopsided term may have a good reason. Ask the agency to explain it, or change it, in writing before the next renewal.'
        : n < 4 ? 'The agreement leans their way. Ask for these terms to be removed, note your renewal date, and copy your website and data somewhere safe.'
        : 'Most of the risk sits with you. Do not sign a renewal yet. Your state small business commissioner or a lawyer can look at it first.';
    });
  });
})();
