/* ================== AUSTRALIAN BESPOKE INTERACTIVE SCRIPTS ================== */
document.addEventListener('DOMContentLoaded', function() {
    // 1. Telstra/Optus Speedometer Simulator
    var speedBtns = document.querySelectorAll('.au-speed-btn');
    var gaugeBar = document.getElementById('gaugeBar');
    var gaugeScore = document.getElementById('gaugeScore');
    var gaugeStatus = document.getElementById('gaugeStatus');
    var speedArchTag = document.getElementById('speedArchTag');
    var valLcp = document.getElementById('valLcp'), gradeLcp = document.getElementById('gradeLcp'), descLcp = document.getElementById('descLcp');
    var valInp = document.getElementById('valInp'), gradeInp = document.getElementById('gradeInp'), descInp = document.getElementById('descInp');
    var valCls = document.getElementById('valCls'), gradeCls = document.getElementById('gradeCls'), descCls = document.getElementById('descCls');
    var valTtfb = document.getElementById('valTtfb'), gradeTtfb = document.getElementById('gradeTtfb'), descTtfb = document.getElementById('descTtfb');
    var valPayload = document.getElementById('valPayload'), gradePayload = document.getElementById('gradePayload'), descPayload = document.getElementById('descPayload');
    var valRequests = document.getElementById('valRequests'), gradeRequests = document.getElementById('gradeRequests'), descRequests = document.getElementById('descRequests');
    var pingBtn = document.getElementById('runPingBtn'), pingResult = document.getElementById('pingResult');

    var speedData = {
        tap: {
            score: 99,
            dashoffset: 5,
            color: 'var(--orange)',
            statusHtml: '<span class="au-badge green">&#x2713; Passes Google Core Web Vitals</span>',
            tag: 'Architecture: Next.js 15 &bull; the cloud',
            lcp: '0.7s', lcpGrade: 'Good (<2.5s)', lcpPass: true, lcpDesc: 'Sub-second hero text & media rendered via the cloud edge nodes.',
            inp: '22ms', inpGrade: 'Good (<200ms)', inpPass: true, inpDesc: 'Near-instant touch responsiveness; zero main-thread JavaScript blocking.',
            cls: '0.00', clsGrade: 'Good (<0.1)', clsPass: true, clsDesc: 'Zero visual jumping; strictly dimensioned images and font fallback matching.',
            ttfb: '36ms', ttfbGrade: 'Instant', ttfbPass: true, ttfbDesc: 'Sub-50ms response across Telstra, Optus, and TPG Australian 4G networks.',
            payload: '114 KB', payloadGrade: 'Lightweight', payloadPass: true, payloadDesc: 'Optimised modern SVGs and next-gen AVIF images without plugin bloat.',
            requests: '7 Requests', requestsGrade: 'Zero Plugins', requestsPass: true, requestsDesc: 'Zero vulnerable third-party plugins; 100% owned TypeScript repository.'
        },
        wp: {
            score: 34,
            dashoffset: 165,
            color: '#DC2626',
            statusHtml: '<span class="au-badge red">&#x2717; Fails Google Core Web Vitals</span>',
            tag: 'Architecture: WordPress 6.x &bull; 28 Plugins &bull; Sydney Host',
            lcp: '4.6s', lcpGrade: 'Poor (>4.0s)', lcpPass: false, lcpDesc: 'Server delays, unoptimized PHP rendering, and chained render-blocking CSS/JS.',
            inp: '380ms', inpGrade: 'Poor (>200ms)', inpPass: false, inpDesc: 'Noticeable touch lag caused by heavy tracking scripts and slider bundles.',
            cls: '0.34', clsGrade: 'Poor (>0.25)', clsPass: false, clsDesc: 'Late-loading banners, web font swapping, and unconstrained image tags shift the page.',
            ttfb: '890ms', ttfbGrade: 'Slow', ttfbPass: false, ttfbDesc: 'Heavy Apache/MySQL database queries on shared Australian hosting.',
            payload: '6.2 MB', payloadGrade: 'Heavy', payloadPass: false, payloadDesc: 'Bloated page builders, uncompressed PNGs, and unused theme CSS.',
            requests: '84 Requests', requestsGrade: '28 Plugins', requestsPass: false, requestsDesc: 'Multiple external plugins each injecting their own stylesheet and scripts.'
        }
    };

    speedBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            speedBtns.forEach(function(b) { b.classList.remove('active'); });
            this.classList.add('active');
            var mode = this.getAttribute('data-mode');
            var d = speedData[mode];
            if (!d) return;

            if (gaugeBar) {
                gaugeBar.style.strokeDashoffset = d.dashoffset;
                gaugeBar.style.stroke = d.color;
            }
            if (gaugeScore) gaugeScore.textContent = d.score;
            if (gaugeStatus) gaugeStatus.innerHTML = d.statusHtml;
            if (speedArchTag) speedArchTag.innerHTML = d.tag;

            if (valLcp) valLcp.textContent = d.lcp;
            if (gradeLcp) { gradeLcp.textContent = d.lcpGrade; gradeLcp.className = 'metric-grade ' + (d.lcpPass ? 'pass' : 'fail'); }
            if (descLcp) descLcp.textContent = d.lcpDesc;

            if (valInp) valInp.textContent = d.inp;
            if (gradeInp) { gradeInp.textContent = d.inpGrade; gradeInp.className = 'metric-grade ' + (d.inpPass ? 'pass' : 'fail'); }
            if (descInp) descInp.textContent = d.inpDesc;

            if (valCls) valCls.textContent = d.cls;
            if (gradeCls) { gradeCls.textContent = d.clsGrade; gradeCls.className = 'metric-grade ' + (d.clsPass ? 'pass' : 'fail'); }
            if (descCls) descCls.textContent = d.clsDesc;

            if (valTtfb) valTtfb.textContent = d.ttfb;
            if (gradeTtfb) { gradeTtfb.textContent = d.ttfbGrade; gradeTtfb.className = 'metric-grade ' + (d.ttfbPass ? 'pass' : 'fail'); }
            if (descTtfb) descTtfb.textContent = d.ttfbDesc;

            if (valPayload) valPayload.textContent = d.payload;
            if (gradePayload) { gradePayload.textContent = d.payloadGrade; gradePayload.className = 'metric-grade ' + (d.payloadPass ? 'pass' : 'fail'); }
            if (descPayload) descPayload.textContent = d.payloadDesc;

            if (valRequests) valRequests.textContent = d.requests;
            if (gradeRequests) { gradeRequests.textContent = d.requestsGrade; gradeRequests.className = 'metric-grade ' + (d.requestsPass ? 'pass' : 'fail'); }
            if (descRequests) descRequests.textContent = d.requestsDesc;
        });
    });

    if (pingBtn) {
        pingBtn.addEventListener('click', function() {
            var activeBtn = document.querySelector('.au-speed-btn.active');
            var mode = activeBtn ? activeBtn.getAttribute('data-mode') : 'tap';
            pingResult.style.display = 'block';
            pingResult.innerHTML = 'Pinging the cloud...';
            setTimeout(function() {
                if (mode === 'tap') {
                    pingResult.innerHTML = '<strong>Target:</strong> Edge<br/>' +
                        '<strong>Telstra 4G Mobile Ping:</strong> 28ms &bull; <strong>Optus 5G:</strong> 18ms &bull; <strong>Status:</strong> HTTP/3 200 OK (Clean Edge Hit)';
                } else {
                    pingResult.innerHTML = '<strong>Target:</strong> Shared WordPress Server (Sydney)<br/>' +
                        '<strong>Telstra 4G Mobile Ping:</strong> 790ms &bull; <strong>Database Query Time:</strong> 420ms &bull; <strong>Status:</strong> 3 Redirects &bull; Cache Miss';
                }
            }, 350);
        });
    }

    // 2. Blueprint-to-Sydney-Edge Transformer Tabs
    var tabBtns = document.querySelectorAll('.au-tab-btn');
    var stagePanels = document.querySelectorAll('.au-stage-panel');
    tabBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            tabBtns.forEach(function(b) { b.classList.remove('active'); });
            stagePanels.forEach(function(p) { p.classList.remove('active'); });
            this.classList.add('active');
            var stage = this.getAttribute('data-stage');
            var panel = document.getElementById('stagePanel' + stage);
            if (panel) panel.classList.add('active');
        });
    });

    var demoBtn = document.getElementById('demoActionBtn');
    var demoFeedback = document.getElementById('demoFeedback');
    if (demoBtn && demoFeedback) {
        demoBtn.addEventListener('click', function() {
            demoFeedback.style.display = 'block';
            demoFeedback.innerHTML = '&#x26A1; Interaction dispatched! React 19 State Update took <strong>1.4ms</strong>. INP: <strong>18ms</strong> (Excellent).';
        });
    }

    // 3. Investment & TCO Calculator
    var tcoBtns = document.querySelectorAll('.au-tco-btn');
    var tcoAgencyUpfront = document.getElementById('tcoAgencyUpfront');
    var tcoAgencyMonthly = document.getElementById('tcoAgencyMonthly');
    var tcoAgencyTotal = document.getElementById('tcoAgencyTotal');
    var tcoSavings = document.getElementById('tcoSavings');

    var tcoData = {
        b2b: { upfront: 'AU$28,000', monthly: 'AU$1,800 / mo', total: 'AU$92,800', savings: 'AU$42,000+ Saved' },
        ecom: { upfront: 'AU$45,000', monthly: 'AU$2,600 / mo', total: 'AU$138,600', savings: 'AU$68,000+ Saved' },
        portal: { upfront: 'AU$58,000', monthly: 'AU$3,200 / mo', total: 'AU$173,200', savings: 'AU$85,000+ Saved' }
    };

    tcoBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            tcoBtns.forEach(function(b) { b.classList.remove('active'); });
            this.classList.add('active');
            var scale = this.getAttribute('data-scale');
            var d = tcoData[scale];
            if (!d) return;
            if (tcoAgencyUpfront) tcoAgencyUpfront.textContent = d.upfront;
            if (tcoAgencyMonthly) tcoAgencyMonthly.textContent = d.monthly;
            if (tcoAgencyTotal) tcoAgencyTotal.textContent = d.total;
            if (tcoSavings) tcoSavings.textContent = d.savings;
        });
    });
});
