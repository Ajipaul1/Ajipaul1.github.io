(function() {
    var canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var ctx = canvas.getContext('2d');
    var hero = canvas.closest('.tap-new-hero');
    var width, height, dpr;
    var running = false;
    var rafId = null;
    var t = 0;

    // Each wave: vertical anchor (as % of hero height), amplitude, wavelength, drift speed, fill color, alpha
    var WAVES = [
        { anchor: 0.62, amp: 26, wavelength: 620, speed: 0.35, color: '255,255,255', alpha: 0.06 },
        { anchor: 0.72, amp: 34, wavelength: 480, speed: -0.5,  color: '242,115,78', alpha: 0.10 },
        { anchor: 0.84, amp: 22, wavelength: 380, speed: 0.65, color: '255,255,255', alpha: 0.05 },
        { anchor: 0.95, amp: 30, wavelength: 700, speed: -0.28, color: '242,115,78', alpha: 0.07 }
    ];

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = hero.offsetWidth;
        height = hero.offsetHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawWave(w, phase) {
        var baseY = height * w.anchor;
        ctx.beginPath();
        ctx.moveTo(0, height);
        ctx.lineTo(0, baseY);
        var step = 12;
        for (var x = 0; x <= width; x += step) {
            var y = baseY + Math.sin((x / w.wavelength) * Math.PI * 2 + phase) * w.amp;
            ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        var grad = ctx.createLinearGradient(0, baseY - w.amp, 0, height);
        grad.addColorStop(0, 'rgba(' + w.color + ',' + w.alpha + ')');
        grad.addColorStop(1, 'rgba(' + w.color + ',0)');
        ctx.fillStyle = grad;
        ctx.fill();
    }

    function step() {
        ctx.clearRect(0, 0, width, height);
        for (var i = 0; i < WAVES.length; i++) {
            var w = WAVES[i];
            drawWave(w, t * w.speed);
        }
        t += 0.016;
        if (running) rafId = requestAnimationFrame(step);
    }

    function start() {
        if (running) return;
        running = true;
        rafId = requestAnimationFrame(step);
    }
    function stop() {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
    }

    resize();

    if (reduceMotion) {
        step(); // draw one static frame, no animation
    } else {
        var io = new IntersectionObserver(function(entries) {
            entries.forEach(function(e) { e.isIntersecting ? start() : stop(); });
        }, { threshold: 0.05 });
        io.observe(hero);

        var resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(resize, 200);
        });
    }
})();
