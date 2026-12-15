(function(){
    var sec = document.querySelector('.final-cta-section'), h2 = sec && sec.querySelector('.final-cta h2');
    if (!sec) return;
    var note = sec.querySelector('.final-cta-note');
    if (h2) h2.classList.add('cta-vib');
    if (note){ note.classList.add('cta-vib'); note.style.color = ''; }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cv = document.createElement('canvas');
    if (!cv.getContext) return;
    cv.className = 'cta-spark'; cv.setAttribute('aria-hidden', 'true');
    sec.insertBefore(cv, sec.firstChild);
    var x = cv.getContext('2d'), W = 0, H = 0, P = [], run = false, last = 0, glow = 0, fx = 0, fy = 0;
    function seed(){
        var e = Math.random(), px, py;
        if (e < .5){ px = Math.random() * W; py = Math.random() < .5 ? -20 : H + 20; }
        else { px = Math.random() < .5 ? -20 : W + 20; py = Math.random() * H; }
        return { ox: px, oy: py, t: Math.random(), v: .1 + Math.random() * .22, c: Math.random() < .45, r: .9 + Math.random() * 1.6 };
    }
    function layout(){
        W = sec.offsetWidth; H = sec.offsetHeight;
        var r = Math.min(window.devicePixelRatio || 1, 1.75);
        cv.width = Math.max(1, Math.round(W * r)); cv.height = Math.max(1, Math.round(H * r));
        x.setTransform(r, 0, 0, r, 0, 0);
        var sr = sec.getBoundingClientRect();
        if (h2){ var hr = h2.getBoundingClientRect(); fx = hr.left - sr.left + hr.width * .5; fy = hr.top - sr.top + hr.height * .5; }
        else { fx = W * .3; fy = H * .5; }
        var want = W < 760 ? 34 : 70;
        while (P.length > want) P.pop();
        while (P.length < want) P.push(seed());
    }
    function frame(now){
        if (!run) return;
        var dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
        var arrived = 0, i;
        x.clearRect(0, 0, W, H);
        for (i = 0; i < P.length; i++){
            var p = P[i];
            p.t += dt * p.v; if (p.t >= 1){ P[i] = seed(); continue; }
            var e = 1 - Math.pow(1 - p.t, 3), px = p.ox + (fx - p.ox) * e, py = p.oy + (fy - p.oy) * e, tail = Math.max(0, e - .12);
            if (p.t > .82) arrived++;
            x.beginPath(); x.moveTo(p.ox + (fx - p.ox) * tail, p.oy + (fy - p.oy) * tail); x.lineTo(px, py);
            x.strokeStyle = 'rgba(' + (p.c ? '217,83,30' : '255,255,255') + ',' + (.05 + e * .22) + ')'; x.lineWidth = 1; x.stroke();
            x.beginPath(); x.arc(px, py, p.r, 0, 6.283);
            x.fillStyle = 'rgba(' + (p.c ? '217,83,30' : '255,255,255') + ',' + (.2 + e * .6) + ')'; x.fill();
        }
        glow += (Math.min(1, arrived / 8) - glow) * .08;
        if (glow > .01){
            var g = x.createRadialGradient(fx, fy, 0, fx, fy, 120 + glow * 90);
            g.addColorStop(0, 'rgba(217,83,30,' + (.2 * glow) + ')'); g.addColorStop(1, 'rgba(217,83,30,0)');
            x.fillStyle = g; x.beginPath(); x.arc(fx, fy, 120 + glow * 90, 0, 6.283); x.fill();
        }
        requestAnimationFrame(frame);
    }
    function setRun(v){ if (v && !run){ run = true; last = 0; requestAnimationFrame(frame); } else if (!v) run = false; }
    layout();
    var rt = 0; window.addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(layout, 180); });
    window.addEventListener('load', layout);
    document.addEventListener('visibilitychange', function(){ setRun(!document.hidden && run); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function(es){ setRun(es[0].isIntersecting && !document.hidden); }, { rootMargin: '10% 0px' }).observe(sec);
    else setRun(true);
})();
