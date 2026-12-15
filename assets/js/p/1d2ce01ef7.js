(function(){
    var KIND = 'scotland';                  // hub | erp | web - substituted per page by the generator
    var doc = document.documentElement;
    var band = document.querySelector('.final-cta-section'), cta = band && band.querySelector('.final-cta');
    var h2 = cta && cta.querySelector('h2'), note = cta && cta.querySelector('.final-cta-note');
    if (h2) h2.classList.add('ukm-vib');
    if (note) note.classList.add('ukm-vib');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    doc.classList.add('ukm');
    function $(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

    var io = new IntersectionObserver(function(es){
        es.forEach(function(e){ if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target); });
    }, { rootMargin: '0px 0px -12% 0px' });
    function arm(els){ els.forEach(function(e){ e.classList.remove('reveal'); io.observe(e); }); }

    /* the tube map draws itself once */
    arm($('.uk-tube'));

    /* the assembly line: the ERP page only */
    var grid = KIND === 'erp' ? document.querySelector('.us-modules-grid') : null;
    if (grid && !grid.querySelector('.uk-belt')){
        var belt = document.createElement('i'); belt.className = 'uk-belt'; belt.setAttribute('aria-hidden', 'true');
        grid.appendChild(belt);
    }
    if (grid){
        arm($('.uk-belt', grid));
        var parts = Array.prototype.slice.call(grid.children).filter(function(c){ return !c.classList.contains('uk-belt'); });
        parts.forEach(function(c, i){ c.classList.add('uk-part'); c.style.setProperty('--i', Math.min(i, 8)); });
        arm(parts);
    }

    /* the wireframe pass: the website page only - cards resolve from dashed outlines into real cards */
    if (KIND === 'web'){
        $('.us-modules-grid').forEach(function(g){
            if (getComputedStyle(g).position === 'static') g.style.position = 'relative';
            var bp = document.createElement('i'); bp.className = 'uk-blueprint'; bp.setAttribute('aria-hidden', 'true');
            g.appendChild(bp); arm([bp]);
            var cards = Array.prototype.slice.call(g.children).filter(function(c){ return !c.classList.contains('uk-blueprint'); });
            cards.forEach(function(c, i){ c.classList.add('uk-wire'); c.style.setProperty('--i', Math.min(i, 8)); });
            arm(cards);
        });
    }

    /* the SERP climb: the client's row rises to the top, then the AI answer types itself */
    if (KIND === 'seo'){
        var serp = document.querySelector('.uk-serp');
        if (serp){
            arm([serp]);
            var you = serp.querySelector('li.you'), list = serp.querySelector('ol');
            var typeEl = serp.querySelector('.ai i'), full = typeEl ? typeEl.textContent : '';
            if (typeEl) typeEl.textContent = '';
            new IntersectionObserver(function(es, ob){
                if (!es[0].isIntersecting) return;
                ob.disconnect();
                setTimeout(function(){ if (you && list) list.insertBefore(you, list.firstChild); }, 1500);
                var i = 0;
                setTimeout(function tick(){ if (!typeEl || i > full.length) return; typeEl.textContent = full.slice(0, i++); setTimeout(tick, 18); }, 2100);
            }, { rootMargin: '0px 0px -20% 0px' }).observe(serp);
        }
    }

    /* the postcode stamp: it lands once, like a rubber stamp */
    if (KIND === 'city') arm($('.uk-stamp'));

    /* the dials sweep once to the 90+ mark */
    if (KIND === 'reading') arm($('.uk-dials'));

    if (KIND === 'london') arm($('.uk-overlap'));
    if (KIND === 'scotland') arm($('.uk-cities'));

    /* everything else gets the quiet fade */
    arm($('.section-head'));

    /* the closing band: converging lines into the heading */
    if (band && cta && document.createElement('canvas').getContext){
        var cv = document.createElement('canvas');
        cv.className = 'ukm-spark'; cv.setAttribute('aria-hidden', 'true');
        band.insertBefore(cv, band.firstChild);
        var x = cv.getContext('2d'), W = 0, H = 0, P = [], run = false, last = 0, glow = 0, fx = 0, fy = 0;
        function seed(){
            var e = Math.random(), px, py;
            if (e < .5){ px = Math.random() * W; py = Math.random() < .5 ? -20 : H + 20; }
            else { px = Math.random() < .5 ? -20 : W + 20; py = Math.random() * H; }
            return { ox: px, oy: py, t: Math.random(), v: .1 + Math.random() * .22, c: Math.random() < .45, r: .9 + Math.random() * 1.6 };
        }
        function layout(){
            W = band.offsetWidth; H = band.offsetHeight;
            var r = Math.min(window.devicePixelRatio || 1, 1.75);
            cv.width = Math.max(1, Math.round(W * r)); cv.height = Math.max(1, Math.round(H * r));
            x.setTransform(r, 0, 0, r, 0, 0);
            var br = band.getBoundingClientRect();
            if (h2){ var hr = h2.getBoundingClientRect(); fx = hr.left - br.left + hr.width * .5; fy = hr.top - br.top + hr.height * .5; }
            else { fx = W * .3; fy = H * .5; }
            var want = W < 760 ? 30 : 64;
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
                var g = x.createRadialGradient(fx, fy, 0, fx, fy, 110 + glow * 80);
                g.addColorStop(0, 'rgba(217,83,30,' + (.2 * glow) + ')'); g.addColorStop(1, 'rgba(217,83,30,0)');
                x.fillStyle = g; x.beginPath(); x.arc(fx, fy, 110 + glow * 80, 0, 6.283); x.fill();
            }
            requestAnimationFrame(frame);
        }
        function setRun(v){ if (v && !run){ run = true; last = 0; requestAnimationFrame(frame); } else if (!v) run = false; }
        layout();
        var rt = 0; window.addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(layout, 180); });
        window.addEventListener('load', layout);
        document.addEventListener('visibilitychange', function(){ if (document.hidden) setRun(false); });
        new IntersectionObserver(function(es){
            var vis = es[0].isIntersecting;
            band.classList.toggle('ukm-live', vis);      // the two loops only exist while the band is on screen
            setRun(vis && !document.hidden);
        }, { rootMargin: '10% 0px' }).observe(band);
    }
})();
