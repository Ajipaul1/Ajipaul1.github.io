/* ae_hub.js : the title sequence (one shot, ~15s, skippable) and the act reveals. html.ae-on is added only here. */
(function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    var root = document.documentElement, aet = document.querySelector('.aet'); if (!aet) return;
    var ls = aet.querySelectorAll('.aet-word i');
    for (var i = 0; i < ls.length; i++) { var a = (i * 137.5) % 360; var r = 120 + (i * 53) % 160; ls[i].style.setProperty('--x', Math.round(Math.cos(a) * r) + 'px'); ls[i].style.setProperty('--y', Math.round(Math.sin(a) * r * .6) + 'px'); ls[i].style.setProperty('--r', ((i % 2 ? -1 : 1) * (8 + (i * 7) % 20)) + 'deg'); }
    root.classList.add('ae-on'); root.classList.add('ae-titles-running');
    var cards = aet.querySelectorAll('.aet-card'), plates = aet.querySelectorAll('.aet-plate'), dots = aet.querySelectorAll('.aet-progress i');
    var DUR = [2600, 2600, 3000, 3400, 3800, 0], cur = 0, timer = null, done = false;
    function show(n) {
        for (var c = 0; c < cards.length; c++) { cards[c].classList.toggle('on', c === n); cards[c].classList.toggle('off', c < n); }
        for (var p = 0; p < plates.length; p++) plates[p].classList.toggle('on', p <= n);
        for (var d = 0; d < dots.length; d++) dots[d].classList.toggle('on', d <= n);
        cur = n;
        if (n === cards.length - 1) { done = true; aet.classList.add('open'); root.classList.remove('ae-titles-running'); }
    }
    function finish() { if (done) return; clearTimeout(timer); show(cards.length - 1); }
    function step() { if (done) return; show(cur); if (DUR[cur] > 0) timer = setTimeout(step2, DUR[cur]); }
    function step2() { if (done) return; if (cur < cards.length - 1) { cur++; step(); } }
    show(0); timer = setTimeout(step2, DUR[0]);
    var skip = aet.querySelector('.aet-skip'); if (skip) skip.addEventListener('click', function () { finish(); });
    window.addEventListener('scroll', function onS() { if (window.scrollY > 40) { finish(); window.removeEventListener('scroll', onS); } });
    window.addEventListener('keydown', function onK(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { finish(); window.removeEventListener('keydown', onK); } });
    aet.addEventListener('click', function (e) { if (!e.target.closest('a')) finish(); });
    /* the clocks: real local time, else the static 10:10 / 11:40 the CSS shows */
    var clks = document.querySelectorAll('.clk[data-tz]');
    for (var k = 0; k < clks.length; k++) {
        try { var parts = new Intl.DateTimeFormat('en-GB', { timeZone: clks[k].getAttribute('data-tz'), hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date()); var hh = +parts.find(function (x) { return x.type === 'hour'; }).value % 12, mm = +parts.find(function (x) { return x.type === 'minute'; }).value; clks[k].style.setProperty('--h', (hh * 30 + mm * .5) + 'deg'); clks[k].style.setProperty('--m', (mm * 6) + 'deg'); }
        catch (e) { clks[k].style.setProperty('--h', (+clks[k].getAttribute('data-h') * 30 + +clks[k].getAttribute('data-m') * .5) + 'deg'); clks[k].style.setProperty('--m', (+clks[k].getAttribute('data-m') * 6) + 'deg'); }
    }
    var frames = document.querySelectorAll('.aea-head, .aea-pair, .aea-two, .aea-em, .aea-crew, .aea-wide, .aea-thanks, .aea-drivers, .aea-side, .aea-qs');
    var io = new IntersectionObserver(function (es) { for (var i = 0; i < es.length; i++) { if (!es[i].isIntersecting) continue; es[i].target.classList.add('lit'); io.unobserve(es[i].target); } }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    for (var f = 0; f < frames.length; f++) io.observe(frames[f]);
})();
