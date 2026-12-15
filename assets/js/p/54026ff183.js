(function () {
  var d = document;
  var calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var save = !!(navigator.connection && navigator.connection.saveData);
  var quiet = calm || save;
  var hasIO = 'IntersectionObserver' in window;
  var all = function (s) { return [].slice.call(d.querySelectorAll(s)); };
  var wide = function () { return !window.matchMedia || matchMedia('(min-width:861px)').matches; };

  var rv = all('.rv');
  if (hasIO && !calm) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  var hero = d.querySelector('.bg__film'), fbtn = d.querySelector('.film__btn'), stopped = false;
  if (hero && wide() && !quiet) {
    hero.muted = true;
    hero.src = (innerWidth > 1150 || (window.devicePixelRatio || 1) > 1.3) ? '/assets/videos/home8/hero-film.mp4' : '/assets/videos/home8/hero-film-1024.mp4';
    hero.addEventListener('playing', function () { hero.classList.add('is-on'); if (fbtn) fbtn.hidden = false; });
    var go = function () { var p = hero.play(); if (p && p.catch) p.catch(function () {}); };
    go();
    if (fbtn) fbtn.addEventListener('click', function () {
      stopped = !hero.paused;
      if (stopped) hero.pause(); else go();
      fbtn.classList.toggle('is-paused', stopped);
      fbtn.setAttribute('aria-label', stopped ? 'Play the film' : 'Pause the film');
    });
    if (hasIO) new IntersectionObserver(function (en) {
      if (stopped) return;
      if (en[0].isIntersecting) go(); else hero.pause();
    }).observe(d.querySelector('.hero'));
  }

  function film(holder) {
    var v = holder.querySelector('video'); if (!v) return null;
    v.muted = true;
    v.addEventListener('playing', function () { holder.classList.add('is-play'); });
    return {
      play: function () { if (quiet) return; if (!v.src) v.src = v.getAttribute('data-src'); var p = v.play(); if (p && p.catch) p.catch(function () {}); },
      stop: function (hide) { v.pause(); if (hide) holder.classList.remove('is-play'); }
    };
  }

  if (hasIO) {
    var seen = new IntersectionObserver(function (en) {
      en.forEach(function (e) { var f = e.target._film; if (!f) return; if (e.isIntersecting) f.play(); else f.stop(); });
    }, { threshold: 0.5 });
    all('.case, .work').forEach(function (el) { el._film = film(el); if (el._film) seen.observe(el); });
  }

  var track = d.querySelector('.track'), prev = d.querySelector('.arrows .prev'), next = d.querySelector('.arrows .next');
  if (track && prev && next) {
    var step = function () { var c = track.querySelector('.case'); return c ? c.getBoundingClientRect().width + 24 : 600; };
    var sync = function () { prev.disabled = track.scrollLeft < 8; next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 8; };
    prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: calm ? 'auto' : 'smooth' }); });
    next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: calm ? 'auto' : 'smooth' }); });
    track.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
  }

  var cnt = d.querySelector('[data-count]');
  if (cnt && hasIO && !calm) {
    var total = +cnt.getAttribute('data-count'); cnt.textContent = '0';
    new IntersectionObserver(function (en, o) {
      if (!en[0].isIntersecting) return;
      o.disconnect();
      var t0 = performance.now();
      (function tick() { var k = Math.max(0, Math.min(1, (performance.now() - t0) / 1400)); cnt.textContent = Math.round(total * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); })();
    }, { threshold: 0.6 }).observe(cnt);
  }

  var pans = all('.pan'), acc = d.querySelector('.acc'), accIn = false;
  pans.forEach(function (p) { p._film = film(p); });
  var playOpen = function () {
    pans.forEach(function (x) { if (!x._film) return; if (accIn && x.classList.contains('is-on')) x._film.play(); else x._film.stop(true); });
  };
  var open = function (p) { if (!wide()) return; pans.forEach(function (x) { x.classList.toggle('is-on', x === p); }); playOpen(); };
  pans.forEach(function (p) {
    p.addEventListener('mouseenter', function () { open(p); });
    p.addEventListener('focus', function () { open(p); });
    p.addEventListener('click', function () { open(p); });
  });
  if (hasIO && acc) {
    if (wide()) new IntersectionObserver(function (en) { accIn = en[0].isIntersecting; playOpen(); }, { threshold: 0.3 }).observe(acc);
    else {
      var one = new IntersectionObserver(function (en) {
        en.forEach(function (e) { var f = e.target._film; if (!f) return; if (e.isIntersecting) f.play(); else f.stop(true); });
      }, { threshold: 0.6 });
      pans.forEach(function (p) { one.observe(p); });
    }
  }

  var clocks = all('[data-tz]');
  if (clocks.length && window.Intl && Intl.DateTimeFormat) {
    var tick = function () { var now = new Date(); clocks.forEach(function (b) { try { b.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: b.getAttribute('data-tz') }).format(now); } catch (e) {} }); };
    tick(); setInterval(tick, 20000);
  }
})();
