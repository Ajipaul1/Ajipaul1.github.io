/* TechAuditPros conversion layer (24 Dec 2026). Hand-written, pairs with assets/css/tap-convert.css.
   Put on the pages by scripts/convert/convert_layer.py.
   1. Quick-start boxes (form.cvq): what the visitor types goes with them into the enquiry pop-up,
      or into the page's own application form.
   2. The offer card (.cv-dock) that appears once the reader is past the first screen. Closed = stays closed for the visit.
   3. Offer words people tapped that were not links now open the free-trial form.
   4. A WhatsApp line under each price card, with the chosen price in the message.
   5. Events for Clarity and GA4, so clicks on the main buttons can be counted.
   Nothing is stored except "card closed" for this visit. */
(function () {
  if (window.TAPConvert) return; window.TAPConvert = 1;
  var d = document, w = window, root = d.documentElement;
  var path = location.pathname.replace(/index\.html$/, '');
  var WA = 'https://wa.me/916282520339';
  var ARR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var GIFT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1.500 0-4-.6-4-2.6C8 3 9.200 2.600 10 3c1.300.6 2 2.600 2 4zm0 0c1.500 0 4-.6 4-2.600C16 3 14.800 2.600 14 3c-1.300.6-2 2.600-2 4z"/></svg>';
  var WAI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5.100-1.300A10 10 0 1 0 12 2zm5.300 13.600c-.2.6-1.300 1.200-1.800 1.200-.5.1-1.100.1-1.700-.1-.4-.1-.9-.3-1.600-.6-2.700-1.200-4.500-3.900-4.600-4.100-.1-.2-1.100-1.500-1.100-2.800s.7-2 .9-2.300c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.6.8 2 .9 2.100.1.1.1.3 0 .5-.1.2-.1.3-.3.5l-.4.5c-.1.1-.3.3-.1.6.2.3.7 1.200 1.600 1.900 1.100 1 2 1.300 2.300 1.400.3.1.5.1.6-.1.2-.2.7-.8.9-1.100.2-.3.4-.2.6-.1.3.1 1.700.8 2 .9.3.2.5.2.5.4.1.1.1.7-.1 1.300z"/></svg>';

  function ev(name, label) {
    try { if (w.clarity) { w.clarity('event', name); if (label) w.clarity('set', 'cv_where', String(label).slice(0, 40)); } } catch (e) {}
    try { if (w.gtag) w.gtag('event', name, { cv_where: label || '', page_path: path }); } catch (e) {}
  }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; }
  function where(t) {
    if (t.closest('.cv-dock')) return 'offer card';
    if (t.closest('#enquiry')) return 'form';
    if (t.closest('header,.nav,.site-header,.mnav,.mobile-drawer')) return 'menu';
    if (t.closest('.x-hero,.svc__hero,.tap-new-hero,.cv-fold')) return 'first screen';
    if (t.closest('footer')) return 'footer';
    return 'page';
  }

  /* ---- open the enquiry pop-up (tap-enquiry.js listens for clicks on these links) ---- */
  function openForm(kind, note) {
    var a = d.createElement('a');
    if (kind === 'project') a.setAttribute('href', '/contact/#enquiry');
    else { a.setAttribute('data-trial', ''); a.setAttribute('href', kind === 'ERP' ? '/erp-free-trial/' : kind === 'SEO' ? '/seo-free-trial/' : '#trials'); }
    a.hidden = true; d.body.appendChild(a); a.click(); d.body.removeChild(a);
    var pop = d.getElementById('enquiry');
    if (!pop || !pop.open) { if (!/free-trial/.test(a.getAttribute('href'))) location.href = '/contact/#enquiry'; return; }
    var m = pop.querySelector('textarea[name=message]'), n = pop.querySelector('input[name=name]');
    if (m && note && m.value.indexOf(note) < 0) m.value = note + (m.value ? '\n' + m.value : '');
    if (n) setTimeout(function () { try { n.focus(); } catch (e) {} }, 80);
  }

  /* ---- 1. quick-start boxes ---- */
  [].forEach.call(d.querySelectorAll('form.cvq'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = f.querySelector('input'), v = ((inp && inp.value) || '').replace(/\s+/g, ' ').trim().slice(0, 120), kind = f.getAttribute('data-cvq') || 'trial';
      ev('quick_start', kind);
      if (kind === 'apply') {
        var site = d.querySelector('#af [name=site]'), tgt = d.getElementById('apply') || d.getElementById('af');
        if (site && v && /^[^\s]+\.[^\s]+$/.test(v)) {
          site.value = /^https?:\/\//i.test(v) ? v : 'https://' + v.replace(/^\/+/, '');
          site.dispatchEvent(new Event('input', { bubbles: true })); site.dispatchEvent(new Event('change', { bubbles: true }));
        }
        if (tgt) {
          tgt.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setTimeout(function () { var nx = d.querySelector('#af [name=' + (site && site.value ? 'country' : 'site') + ']'); if (nx) try { nx.focus({ preventScroll: true }); } catch (x) {} }, 900);
        }
        return;
      }
      openForm(kind, v ? 'Website or business: ' + v : '');
    });
  });

  /* ---- 3. offer words that were tapped but were not links ---- */
  [].forEach.call(d.querySelectorAll('#trials .eyebrow, #trials .x-h2'), function (n) {
    if (n.closest('a,button') || n.querySelector('a,button')) return;
    n.classList.add('cv-tap'); n.setAttribute('role', 'button'); n.tabIndex = 0;
    var go = function () { ev('offer_tap', 'gift heading'); openForm('trial'); };
    n.addEventListener('click', go);
    n.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });

  /* ---- 4. WhatsApp line under each price card ---- */
  [].forEach.call(d.querySelectorAll('.pc'), function (c) {
    var btn = c.querySelector('a.btn--pri'), k = c.querySelector('.pc__k'), p = c.querySelector('.pc__p');
    if (!btn || !k || !p || c.querySelector('.cv-wa')) return;
    var what = k.textContent.replace(/\s+/g, ' ').replace(/\s*·\s*/, ' for ').trim(), price = p.textContent.replace(/\s+/g, ' ').trim();
    var a = d.createElement('a'); a.className = 'cv-wa'; a.target = '_blank'; a.rel = 'noopener';
    a.href = WA + '?text=' + encodeURIComponent('Hello TechAuditPros, I would like a ' + what + ' (' + price + ').');
    a.innerHTML = WAI + '<span>Or start on WhatsApp with this price</span>';
    btn.insertAdjacentElement('afterend', a);
  });

  /* ---- 5. count the clicks that matter ---- */
  d.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('a,button'); if (!t) return;
    var h = t.getAttribute('href') || '';
    if (/wa\.me|api\.whatsapp/.test(h)) ev('whatsapp_click', where(t));
    else if (/#enquiry$/.test(h)) ev('cta_enquiry', where(t));
    else if (t.matches('a[href="#trials"],a.x-try,a.x-tk,.x-fin__free a,a.tq__offer,a[data-trial]')) ev('cta_trial', where(t));
    else if (/^mailto:/.test(h)) ev('email_click', where(t));
    else if (/^tel:/.test(h)) ev('phone_click', where(t));
    else if (/(website-design-pricing|website-design-cost|seo-pricing)\/?$/.test(h)) ev('price_click', where(t));
  }, true);

  /* ---- 2. the offer card ---- */
  function dock() {
    if (ss('cv_dock_x') === '1') return;
    if (/^\/(contact|privacy|terms|quote|newsletter|editorial-policy|how-we-collect-reviews|facts)\//.test(path) || /^\/demo\/[^/]+\//.test(path)) return;
    var rb = d.querySelector('meta[name="robots"]'); if (rb && /noindex/i.test(rb.content) && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
    var xmas = d.body.classList.contains('x-xmas'), v;
    var trialBtn = /^\/(seo|erp)-free-trial\//.test(path) && d.querySelector('.svc__hero .cta a.btn--pri[href^="#"]');
    if (trialBtn) v = { id: 'trial page', tag: 'Free for 2 weeks', text: 'Ready to try us? The form is on this page.', label: trialBtn.textContent.replace(/\s+/g, ' ').trim(), short: 'Apply', href: trialBtn.getAttribute('href') };
    else if (/^\/in\//.test(path)) v = { id: 'india', tag: 'Starter websites', text: 'Business websites from \u20B97,999. Or your own ERP demo, free for 2 weeks.', label: 'Grow My Business', short: 'Enquire', kind: 'project', wa: 'Hello TechAuditPros, I would like to know more about your services.' };
    else if (/erp|software|\/demo\//.test(path) && !/seo/.test(path)) v = { id: 'erp', tag: 'Free for 2 weeks', text: 'An ERP demo built for your team, before any quote.', label: 'Request My ERP Demo', short: 'Free Demo', kind: 'ERP', wa: 'Hello TechAuditPros, I would like to know more about the free ERP demo.' };
    else v = { id: 'trial', tag: xmas ? (d.querySelector('.ny') ? 'New Year gift' : 'Christmas gift') : 'Free for 2 weeks', text: xmas ? 'Free for 2 weeks: real SEO work on your site, or your own ERP demo.' : 'Real SEO work on your site, or your own ERP demo. Try us before you pay.', label: 'Get My Free 2 Weeks', short: 'Get It Free', kind: 'trial', wa: 'Hello TechAuditPros, I would like to know more about the free 2 weeks.' };

    var el = d.createElement('aside'); el.className = 'cv-dock' + (xmas && v.id === 'trial' ? ' cv-dock--xmas' : ''); el.setAttribute('aria-label', 'Offer');
    var go = v.href ? '<a class="cv-dock__go" href="' + v.href + '">' : v.kind === 'project' ? '<a class="cv-dock__go" href="/contact/#enquiry">' : '<a class="cv-dock__go" data-trial href="' + (v.kind === 'ERP' ? '/erp-free-trial/' : v.kind === 'SEO' ? '/seo-free-trial/' : '#trials') + '">';
    el.innerHTML = '<span class="cv-dock__tag">' + GIFT + v.tag + '</span>' +
      '<p class="cv-dock__t">' + v.text + '</p>' +
      '<div class="cv-dock__row">' + go + '<span class="cv-l">' + v.label + '</span><span class="cv-s">' + v.short + '</span>' + ARR + '</a>' +
      (v.wa ? '<a class="cv-dock__wa" target="_blank" rel="noopener" href="' + WA + '?text=' + encodeURIComponent(v.wa) + '">' + WAI + '<span>WhatsApp us</span></a>' : '') + '</div>' +
      '<button class="cv-dock__x" type="button" aria-label="Close this offer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
    d.body.appendChild(el);

    var shown = false, rest = false, closed = false;
    function paint() {
      var on = shown && !rest && !closed;
      el.classList.toggle('is-on', on); root.classList.toggle('cv-dock-on', on);
      root.style.setProperty('--cv-dock-h', (on ? el.offsetHeight : 0) + 'px'); // v2: the phone chat button sits just above the card
      el.inert = !on;
    }
    function show() { if (shown || closed) return; var pop = d.getElementById('enquiry'); if (pop && pop.open) return; shown = true; paint(); ev('dock_shown', v.id); }
    el.querySelector('.cv-dock__x').addEventListener('click', function () { closed = true; ss('cv_dock_x', '1'); paint(); ev('dock_closed', v.id); });
    el.addEventListener('click', function (e) { if (e.target.closest('.cv-dock__go') && v.href) { rest = true; paint(); } });
    paint();
    var tick = false;
    function onScroll() { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; if ((w.scrollY || root.scrollTop) > w.innerHeight * 0.6) show(); }); }
    w.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    /* step aside while the page's own closing call to action, or its application form, is on screen */
    if ('IntersectionObserver' in w) {
      var seen = {}, io = new IntersectionObserver(function (es) {
        es.forEach(function (x) { seen[x.target.id || x.target.className] = x.isIntersecting; });
        rest = Object.keys(seen).some(function (k) { return seen[k]; }); paint();
      }, { threshold: 0.12 });
      [].forEach.call(d.querySelectorAll('#contact,.final-cta-section,section.fin,#apply,#af,.x-fin,#trials'), function (n) { io.observe(n); });
    }
  }
  if (d.readyState === 'complete') dock(); else w.addEventListener('load', dock);
})();

/* the "found on Google" line: name the visitor's real source when it is Bing or an AI assistant (28 Dec 2026) */
(function () {
  try {
    var h = (document.referrer.match(/^https?:\/\/([^\/]+)/i) || [])[1] || '', n = '';
    if (/(^|\.)bing\.com$/i.test(h)) n = 'Bing';
    else if (/chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai/i.test(h)) n = 'an AI assistant';
    if (!n) return;
    var set = function () { var e = document.querySelectorAll('[data-cv-src]'); for (var i = 0; i < e.length; i++) e[i].textContent = n; };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', set); else set();
  } catch (e) {}
})();
