/* home10: films start only when they are on screen, words ink in, numbers count, the menu bar steps aside. */
(function () {
  var d = document, h = d.documentElement;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lean = (navigator.connection || {}).saveData;
  var paused = false;

  // sections rise in
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -7% 0px' });
  d.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });

  // films: load when near the screen, play when on it, stop when off it
  var vids = [].slice.call(d.querySelectorAll('video[data-src]'));
  var btn = d.querySelector('.x-pause');
  var give = function (v) { if (!v.src) v.src = (innerWidth < 700 && v.dataset.srcM) || v.dataset.src; };
  if (calm || lean) { if (btn) btn.hidden = true; }
  else {
    var vo = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target; v._on = e.isIntersecting;
        if (v._on) {
          if (v._idle) return;
          if (!v.src) {
            v.addEventListener('playing', function () { v.classList.add('on'); }, { once: true });
            give(v);
          }
          if (!paused) v.play().catch(function () {});
        } else v.pause();
      });
    }, { rootMargin: '150px 0px', threshold: 0.01 });
    var start = function () { vids.forEach(function (v) { vo.observe(v); }); };
    if (d.readyState === 'complete') start(); else addEventListener('load', start);
    if (btn) btn.addEventListener('click', function () {
      paused = !paused; btn.setAttribute('aria-pressed', paused); btn.firstChild.textContent = paused ? 'Play films' : 'Pause films';
      vids.forEach(function (v) { if (paused) v.pause(); else if (v._on && !v._idle) v.play().catch(function () {}); });
    });

    // first screen: the films play one after another, then start again
    var reel = [].slice.call(d.querySelectorAll('.x-film--hero video')), cur = 0;
    var dots = [].slice.call(d.querySelectorAll('.x-turns button'));
    var show = function (to) {
      if (to === cur) return;
      var a = reel[cur], b = reel[to];
      cur = to; a._idle = true; b._idle = false; b._on = a._on;
      b.parentNode.setAttribute('data-cur', to);
      give(b);
      try { b.currentTime = 0; } catch (e) {}
      var swap = function () {
        b.classList.add('on', 'top'); a.classList.remove('top');
        setTimeout(function () { if (cur === to) { a.classList.remove('on'); a.pause(); } }, 700);
      };
      if (paused) swap(); else { b.addEventListener('playing', swap, { once: true }); b.play().catch(function () {}); }
      dots.forEach(function (x, i) { x.setAttribute('aria-current', i === to); });
    };
    if (reel.length > 1) {
      reel.forEach(function (v, i) {
        v.loop = false; v._idle = i > 0;
        v.addEventListener('ended', function () { if (i === cur) show((i + 1) % reel.length); });
        v.addEventListener('timeupdate', function () {
          var nx = reel[(i + 1) % reel.length];
          if (i === cur && !nx.src && v.duration && v.currentTime > v.duration * 0.4) { nx.preload = 'auto'; give(nx); }
        });
      });
      dots.forEach(function (x, i) { x.addEventListener('click', function () { show(i); }); });
    }
  }

  // menu bar
  var last = 0;
  var bar = function () {
    var y = scrollY;
    h.classList.toggle('x-solid', y > 40);
    h.classList.toggle('x-hide', y > last && y > innerHeight * 0.7);
    last = y;
  };
  addEventListener('scroll', bar, { passive: true }); bar();

  // the company sentence inks in word by word
  var ink = d.querySelector('.x-ink');
  if (ink && !calm) {
    var ws = [];
    (function split(n) {
      [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var f = d.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { f.appendChild(d.createTextNode(' ')); return; }
            var s = d.createElement('span'); s.className = 'w'; s.textContent = t; f.appendChild(s); ws.push(s);
          });
          n.replaceChild(f, c);
        } else if (c.nodeType === 1) split(c);
      });
    })(ink);
    ink.classList.add('is-split');
    var tick = function () {
      var r = ink.getBoundingClientRect(), vh = innerHeight;
      var p = (vh * 0.9 - r.top) / (vh * 0.45 + r.height * 0.7);
      var n = Math.round(Math.max(0, Math.min(1, p)) * ws.length);
      for (var i = 0; i < ws.length; i++) ws[i].classList.toggle('on', i < n);
    };
    addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick();
  }

  // numbers count up once
  if (!calm) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; co.unobserve(e.target);
        var el = e.target, to = +el.dataset.n, dec = +(el.dataset.dec || 0), t0 = performance.now();
        (function f(t) {
          var k = Math.min(1, (t - t0) / 1700); k = 1 - Math.pow(1 - k, 3);
          el.textContent = (to * k).toFixed(dec);
          if (k < 1) requestAnimationFrame(f);
        })(t0);
      });
    }, { threshold: 0.5 });
    d.querySelectorAll('[data-n]').forEach(function (el) { co.observe(el); });
  }
})();

/* pop-up film (21-12): the two free-trial films play in turn beside the enquiry form; desktop only, loaded when the pop-up opens */
(function () {
  var d = document.getElementById('enquiry'), v = d && d.querySelector('.enq__film video');
  if (!v) return;
  var list = (v.getAttribute('data-films') || '').split(','), i = 0, wide = window.matchMedia('(min-width:1080px)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function go() {
    if (!wide.matches || !d.open) return;
    if (!v.getAttribute('src')) v.src = list[i];
    if (calm) { v.controls = true; return; }
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  v.addEventListener('ended', function () { i = (i + 1) % list.length; v.src = list[i]; go(); });
  new MutationObserver(function () { if (d.open) go(); else v.pause(); }).observe(d, { attributes: true, attributeFilter: ['open'] });
})();

/* words on the realistic hero films, in time with each shot */
(function () {
  var box = document.querySelector('.x-cue'); if (!box) return;
  var k = box.querySelector('.x-cue__k'), t = box.querySelector('.x-cue__t'), last = '';
  var C = {
    world: [[0, 'Canada', 'Roofing company', 'Get found.'], [1.96, 'United Kingdom', 'Joinery workshop', 'Sell more.'], [3.96, 'UAE', 'Marine engineering', 'Run smarter.'],
      [6.12, 'India', 'Garment factory', 'Custom ERP.'], [8.29, 'United States', 'Trailer manufacturer', 'SEO, AEO, GEO.'], [10.46, 'Australia', 'Solar company', 'Websites.']],
    team: [[0, 'Kochi, India', 'Every project starts with a call', 'We listen.'], [2, 'Website development', 'Planned on paper first', 'We design.'], [3.92, 'SEO, AEO and GEO', 'Google and AI answers', 'We grow.'],
      [5.96, 'Custom ERP', 'Stock, orders and people in one place', 'We build.'], [8, 'Australia', 'One phone call away', 'We answer.'], [9.96, 'Canada', 'By call, WhatsApp and email', 'We stay close.'], [11.92, 'TechAuditPros', 'A small team in Kochi', 'One team.']]
  };
  var step = function () {
    var v = document.querySelector('.x-film--hero video.is-real.top') || document.querySelector('.x-film--hero video.is-real.on');
    var top = document.querySelector('.x-film--hero video.top'), hit = null;
    if (v && (!top || top === v)) C[v.dataset.cues].forEach(function (c) { if (v.currentTime >= c[0] - .03) hit = c; });
    var id = hit ? v.dataset.cues + hit[0] : '';
    if (id !== last) {
      last = id; box.classList.toggle('on', !!hit);
      if (hit) { k.innerHTML = '<b>' + hit[1] + '</b> &nbsp;' + hit[2]; t.textContent = hit[3]; box.classList.remove('go'); void box.offsetWidth; box.classList.add('go'); }
    }
    requestAnimationFrame(step);
  };
  step();
})();
