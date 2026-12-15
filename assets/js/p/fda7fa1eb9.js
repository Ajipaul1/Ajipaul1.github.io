(function () {
  var root = document.querySelector('.h9'); if (!root) return;
  var q = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var slides = q('.hf__s'), lines = q('.h9__lines > *'), bars = q('.h9__bars button');
  var card = root.querySelector('.h9__card'), count = root.querySelector('.h9__count b'), stopBtn = root.querySelector('.h9__pause');
  var mm = function (s) { return !!(window.matchMedia && matchMedia(s).matches); };
  var quiet = mm('(prefers-reduced-motion: reduce)') || !!(navigator.connection && navigator.connection.saveData);
  var small = mm('(max-width:860px)');
  var RATE = window.__filmRate || 1;
  var DUR = 8000, k = 0, spent = 0, last = performance.now(), paused = false, seen = true;
  var ready = false, useAv1 = false;

  function films(s) { return [].slice.call(s.querySelectorAll('video')); }
  function fetchFilms(s) {
    if (quiet || !ready) return;
    films(s).forEach(function (v) {
      if (v.getAttribute('src')) return;
      v.muted = true; v.defaultPlaybackRate = RATE; v.playbackRate = RATE;
      if (v.parentNode === s) v.addEventListener('playing', function () { s.classList.add('is-play'); });
      var m = small ? '-m' : '';
      v.src = (useAv1 && v.getAttribute('data-av1' + m)) || v.getAttribute('data-src' + m) || v.getAttribute('data-src');
    });
  }
  function run(s, on) {
    films(s).forEach(function (v) {
      if (on && !quiet && !paused && seen) { v.playbackRate = RATE; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }
  function countUp(s) {
    [].slice.call(s.querySelectorAll('b[data-count]')).forEach(function (b) {
      var to = +b.getAttribute('data-count'), dec = +b.getAttribute('data-dec') || 0, pre = b.getAttribute('data-pre') || '', suf = b.getAttribute('data-suf') || '';
      if (quiet) { b.textContent = pre + to.toFixed(dec) + suf; return; }
      var t0 = performance.now(), len = 1700 / RATE;
      (function step() {
        var p = Math.max(0, Math.min(1, (performance.now() - t0) / len));
        b.textContent = pre + (to * (1 - Math.pow(1 - p, 3))).toFixed(dec) + suf;
        if (p < 1 && s.classList.contains('is-on')) requestAnimationFrame(step); else b.textContent = pre + to.toFixed(dec) + suf;
      })();
    });
  }
  function show(i) {
    k = (i + slides.length) % slides.length; spent = 0;
    slides.forEach(function (s, j) {
      var on = j === k; s.classList.toggle('is-on', on);
      if (on) { fetchFilms(s); films(s).forEach(function (v) { try { v.currentTime = 0; } catch (e) {} }); }
      run(s, on);
    });
    lines.forEach(function (l, j) { l.classList.toggle('is-on', j === k); });
    bars.forEach(function (b, j) { b.firstChild.style.setProperty('--p', j < k ? 1 : 0); b.setAttribute('aria-current', j === k ? 'true' : 'false'); });
    if (count) count.textContent = '0' + (k + 1);
    var nx = slides[(k + 1) % slides.length];
    if (card) { card.querySelector('img').src = nx.getAttribute('data-thumb'); card.querySelector('b').textContent = nx.getAttribute('data-label'); }
    countUp(slides[k]);
    setTimeout(function () { fetchFilms(nx); }, 2500 / RATE);
  }
  function tick() {
    var now = performance.now(), dt = now - last; last = now;
    if (!paused && seen && !quiet && dt < 600) {
      spent += dt * RATE;
      bars[k].firstChild.style.setProperty('--p', Math.min(1, spent / DUR));
      if (spent >= DUR) show(k + 1);
    }
    requestAnimationFrame(tick);
  }
  if (card) card.addEventListener('click', function () { show(k + 1); });
  bars.forEach(function (b, j) { b.addEventListener('click', function () { show(j); }); });
  if (stopBtn) stopBtn.addEventListener('click', function () {
    paused = !paused; stopBtn.classList.toggle('is-paused', paused);
    stopBtn.setAttribute('aria-label', paused ? 'Play the films' : 'Pause the films');
    run(slides[k], true);
  });
  if (quiet && stopBtn) stopBtn.hidden = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { seen = en[0].isIntersecting; run(slides[k], true); }, { threshold: 0.15 }).observe(root);
  show(0);
  requestAnimationFrame(tick);

  var probe = Promise.resolve();
  try {
    if (!quiet && navigator.mediaCapabilities && navigator.mediaCapabilities.decodingInfo) probe = navigator.mediaCapabilities.decodingInfo({ type: 'file', video: { contentType: 'video/mp4; codecs="av01.0.08M.10"', width: small ? 1280 : 1920, height: small ? 720 : 1080, bitrate: 2500000, framerate: 25 } }).then(function (i) { useAv1 = !!(i && i.supported && i.smooth); }).catch(function () {});
  } catch (e) {}
  var begin = function () { if (ready) return; ready = true; fetchFilms(slides[k]); run(slides[k], true); setTimeout(function () { fetchFilms(slides[(k + 1) % slides.length]); }, 2500 / RATE); };
  var go = function () { Promise.race([probe, new Promise(function (r) { setTimeout(r, 1500); })]).then(begin); };
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
})();
