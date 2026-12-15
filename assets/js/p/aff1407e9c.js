(function(){
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // stagger indexes for grid children (used by reveal + process timeline)
    document.querySelectorAll('.erp-benefit-row, .erp-advantages-grid, .erp-process-row, .security-badges-grid, .us-modules-grid, .us-industries-grid, .us-cost-grid, .us-stat-row, .pillars-grid, .regions-grid, .cases-grid, .compare-grid, .numbers-grid, .faq-accordion').forEach(function(g){
        Array.prototype.forEach.call(g.children, function(c, i){ c.style.setProperty('--i', Math.min(i, 8)); });
    });
    if (reduce) return;
    // scroll progress
    var bar = document.createElement('div'); bar.className = 'scroll-progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
    var ticking = false;
    function onScroll(){ if (ticking) return; ticking = true; requestAnimationFrame(function(){ var h = document.documentElement; var max = h.scrollHeight - h.clientHeight; bar.style.transform = 'scaleX(' + (max > 0 ? h.scrollTop / max : 0) + ')'; ticking = false; }); }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    // count-up numbers (skips ranges like 6-10 wks)
    function countUp(el){
        var t = el.getAttribute('data-target'); var m = t.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/); if (!m) return;
        var pre = m[1], numStr = m[2], suf = m[3], hasComma = numStr.indexOf(',') > -1, dec = (numStr.split('.')[1] || '').length, target = parseFloat(numStr.replace(/,/g, ''));
        var start = performance.now(), dur = 1400;
        function fmt(v){ var s = v.toFixed(dec); if (hasComma) { var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = p.join('.'); } return s; }
        function step(now){ var p = Math.min(1, (now - start) / dur); var e = 1 - Math.pow(1 - p, 3); el.textContent = pre + fmt(target * e) + suf; if (p < 1) requestAnimationFrame(step); else el.textContent = t; }
        requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (!e.isIntersecting) return; e.target.classList.add('in'); if (e.target.classList.contains('count-up')) countUp(e.target); io.unobserve(e.target); }); }, { rootMargin: '0px 0px -10% 0px' });
        document.querySelectorAll('.erp-process-row').forEach(function(r){ io.observe(r); });
        document.querySelectorAll('.us-stat-card .num, .trust-item .num, .number-stat-item .num, .us-cost-card .us-cost-num').forEach(function(n){
            var t = n.textContent.trim(); if (/[\u2013\u2014-]/.test(t) || !/\d/.test(t)) return;
            n.classList.add('count-up'); n.setAttribute('data-target', t); io.observe(n);
        });
    }
    // cursor spotlight on cards (hover-capable devices only)
    if (window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
        document.querySelectorAll('.us-module-card, .us-cost-card, .us-industry-card, .erp-advantage-card, .erp-benefit-item, .pillar-card, .region-card, .case-card, .us-stat-card, .security-badge-item, .compare-card').forEach(function(c){
            c.classList.add('card-spot'); var s = document.createElement('i'); s.className = 'spot'; s.setAttribute('aria-hidden', 'true'); c.appendChild(s);
            c.addEventListener('mousemove', function(ev){ var r = c.getBoundingClientRect(); c.style.setProperty('--mx', ((ev.clientX - r.left) / r.width * 100) + '%'); c.style.setProperty('--my', ((ev.clientY - r.top) / r.height * 100) + '%'); });
        });
    }
})();
