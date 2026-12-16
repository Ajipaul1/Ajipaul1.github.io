/* film pages: key moments jump inside the film, and ?t=12 opens the film at that second */
(function () {
  var v = document.getElementById('film');
  if (!v) return;
  var links = document.querySelectorAll('.wv-marks a[data-t]');
  function seek(s, play) {
    var go = function () { try { v.currentTime = s; } catch (e) {} if (play) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } };
    if (v.readyState >= 1) go(); else { v.addEventListener('loadedmetadata', go, { once: true }); v.load(); }
  }
  Array.prototype.forEach.call(links, function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      seek(Number(a.getAttribute('data-t')), true);
      v.scrollIntoView({ block: 'center', behavior: window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });
  v.addEventListener('timeupdate', function () {
    var now = null;
    Array.prototype.forEach.call(links, function (a) { if (Number(a.getAttribute('data-t')) <= v.currentTime + 0.05) now = a; });
    Array.prototype.forEach.call(links, function (a) { a.classList.toggle('on', a === now && v.currentTime > 0); });
  });
  var m = /[?&]t=(\d+)/.exec(location.search);
  if (m) seek(Number(m[1]), false);
})();
