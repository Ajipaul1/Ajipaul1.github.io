/* New Year 2027 hero: the New Year scene first, with fireworks over it, then the page's own film, then again.
   The Pause button stops everything. No motion for visitors who asked for less, or on data saver. */
(function () {
  var d = document, hero = d.querySelector('.cv-hero'), ny = hero && hero.querySelector('.ny');
  if (!ny) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection || {}).saveData) return;
  var film = ny.parentNode, vids = [].slice.call(film.querySelectorAll('video')), first = vids[0], last = vids[vids.length - 1];
  var btn = hero.querySelector('.x-pause'), dots = [].slice.call(hero.querySelectorAll('.x-turns button'));
  var c = ny.querySelector('canvas'), g = c.getContext('2d'), W, H, k;
  var on = true, seen = true, t = 0, prev = 0, next = .5, shells = [], bits = [], raf = 0, HOLD = 9;
  var paused = function () { return btn && btn.getAttribute('aria-pressed') === 'true'; };
  first._idle = true; if (vids.length === 1) first.loop = false;
  hero.classList.add('ny-go');
  var size = function () { var q = Math.min(devicePixelRatio || 1, 1.5); W = ny.clientWidth; H = ny.clientHeight; c.width = W * q; c.height = H * q; g.setTransform(q, 0, 0, q, 0, 0); k = Math.max(.42, Math.min(1.25, W / 1500)); };
  size(); addEventListener('resize', size);
  var R = function (a, b) { return a + Math.random() * (b - a); }, hues = [[38, 95], [28, 100], [45, 60], [18, 95], [345, 80], [200, 70]];
  var launch = function () { var x = R(.06, .54) * W; shells.push({ x: x, y: H * .8, tx: x + R(-40, 40) * k, ty: R(.12, .4) * H, a: 0, d: R(.9, 1.2), h: hues[Math.random() * hues.length | 0] }); };
  var burst = function (s) {
    var n = W < 700 ? 60 : 120, v = R(190, 330) * k, willow = Math.random() < .4;
    for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, z = Math.sqrt(1 - Math.pow(Math.random() * 2 - 1, 2)), q = v * z * R(.86, 1.04); bits.push({ x: s.tx, y: s.ty, vx: Math.cos(a) * q, vy: Math.sin(a) * q, a: 0, d: willow ? R(2, 3) : R(1.2, 2.1), h: s.h, w: willow }); }
    bits.push({ flash: 1, x: s.tx, y: s.ty, a: 0, d: .45, h: s.h, r: v * .9 });
  };
  var draw = function (dt) {
    g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    shells = shells.filter(function (s) {
      s.a += dt; var p = Math.min(1, s.a / s.d), e = 1 - Math.pow(1 - p, 2), b = 1 - Math.pow(1 - Math.max(0, p - .07), 2), y0 = s.y;
      g.strokeStyle = 'hsla(40,100%,82%,' + (.75 * (1 - p * .6)) + ')'; g.lineWidth = 1.7 * k; g.beginPath(); g.moveTo(s.x + (s.tx - s.x) * b, y0 + (s.ty - y0) * b); g.lineTo(s.x + (s.tx - s.x) * e, y0 + (s.ty - y0) * e); g.stroke();
      if (p >= 1) { burst(s); return false; } return true;
    });
    bits = bits.filter(function (o) {
      o.a += dt; var p = o.a / o.d; if (p >= 1) return false;
      if (o.flash) { var f = g.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r); f.addColorStop(0, 'hsla(' + o.h[0] + ',90%,75%,' + (.34 * (1 - p)) + ')'); f.addColorStop(1, 'hsla(' + o.h[0] + ',90%,60%,0)'); g.fillStyle = f; g.fillRect(o.x - o.r, o.y - o.r, o.r * 2, o.r * 2); return true; }
      var drag = Math.exp(-(o.w ? 1.25 : 1.7) * dt); o.vx *= drag; o.vy = o.vy * drag + (o.w ? 62 : 48) * k * dt; o.x += o.vx * dt; o.y += o.vy * dt;
      var A = (1 - p) * (p > .55 ? R(.35, 1) : 1), L = o.w ? .16 : .085;
      g.strokeStyle = 'hsla(' + o.h[0] + ',' + o.h[1] + '%,' + (70 - p * 16) + '%,' + A * .3 + ')'; g.lineWidth = (5.4 - p * 2) * k; g.beginPath(); g.moveTo(o.x - o.vx * L, o.y - o.vy * L); g.lineTo(o.x, o.y); g.stroke();
      g.strokeStyle = 'hsla(' + o.h[0] + ',' + o.h[1] + '%,' + (80 - p * 22) + '%,' + A + ')'; g.lineWidth = (2.1 - p) * k; g.stroke(); return true;
    });
  };
  var tick = function (now) {
    raf = 0; var dt = Math.min(.05, (now - prev) / 1000 || 0); prev = now;
    if (!on && !bits.length) return;
    if (seen && !paused() && !d.hidden) {
      t += dt; next -= dt;
      if (on && next <= 0 && t < HOLD - 1.2) { launch(); if (Math.random() < .35) launch(); next = R(.55, 1.15); }
      draw(dt);
      if (on && t > HOLD * .5 && !first.src) { first.preload = 'auto'; first.src = (innerWidth < 700 && first.dataset.srcM) || first.dataset.src; }
      if (on && t >= HOLD) toFilm();
    }
    raf = requestAnimationFrame(tick);
  };
  var go = function () { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(tick); } };
  var toFilm = function (skip) {
    on = false; hero.classList.remove('ny-on');
    if (skip) return void (first._idle = dots.length > 0 && skip !== 1);
    first._idle = false; try { first.currentTime = 0; } catch (e) {}
    if (!first.src) first.src = (innerWidth < 700 && first.dataset.srcM) || first.dataset.src;
    first.classList.add('on'); if (seen && !paused()) first.play().catch(function () {});
  };
  var toYear = function () { on = true; t = 0; next = .3; hero.classList.add('ny-on'); go(); };
  // one film: the New Year scene comes back when it ends. Several films: when the last one ends.
  last.addEventListener('ended', function (e) {
    if (last._idle) return;
    e.stopImmediatePropagation();
    toYear();
    if (vids.length > 1) { setTimeout(function () { swapBack(); }, 900); } else { last._idle = true; }
  }, true);
  var quiet = false;
  var swapBack = function () { quiet = true; dots[0].click(); quiet = false; setTimeout(function () { first._idle = true; first.pause(); }, 400); };
  dots.forEach(function (b, i) { b.addEventListener('click', function () { if (quiet || !on) return; if (i) toFilm(2); else toFilm(); }, true); });
  new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }, { threshold: .02 }).observe(hero);
  if (d.readyState === 'complete') go(); else addEventListener('load', go);
})();
