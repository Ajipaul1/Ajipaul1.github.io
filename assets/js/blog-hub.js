// blog-hub: topic tabs, search and "Show more" for the blog list page (/blog/).
// Every card is in the page as plain HTML; this script only decides which ones are on show.
(function () {
  var grid = document.getElementById('postGrid');
  if (!grid) return;
  var PAGE = 12;
  var cards = [].slice.call(grid.querySelectorAll('.post-card'));
  var featured = document.querySelector('.hubx-featured');
  var startRow = document.querySelector('.hubx-start');
  var bar = document.querySelector('.hubx-bar');
  var heading = bar && bar.querySelector('h2');
  var tabs = [].slice.call(document.querySelectorAll('.hubx-tabs button'));
  var moreBtn = document.querySelector('.hubx-more button');
  var countEl = document.querySelector('.hubx-count');
  var emptyEl = document.querySelector('.hubx-empty');
  var box = document.querySelector('.hubx-search');
  var input = box && box.querySelector('input');
  var clearBtn = box && box.querySelector('[data-clear]');

  // the newest three are shown large at the top; in the plain view they are left out of the grid
  var feat = cards.filter(function (c) { return c.getAttribute('data-first') === 'feat'; });
  var text = cards.map(function (c) { return (c.textContent || '').toLowerCase().replace(/\s+/g, ' '); });
  cards.forEach(function (c) { c.removeAttribute('data-first'); });

  var names = {};
  tabs.forEach(function (b) { names[b.getAttribute('data-topic')] = b.getAttribute('data-name'); });
  var topic = 'all', query = '', shown = PAGE;

  function render(popFrom) {
    var words = query.split(' ').filter(Boolean);
    var plain = topic === 'all' && !words.length;
    if (featured) featured.hidden = !plain;
    if (startRow) startRow.hidden = words.length > 0;
    var match = [];
    cards.forEach(function (c, i) {
      var ok = (topic === 'all' || c.getAttribute('data-cat') === topic) &&
        words.every(function (w) { return text[i].indexOf(w) > -1; });
      if (ok && plain && feat.indexOf(c) > -1) ok = false;
      if (ok) match.push(c); else { c.hidden = true; c.classList.remove('pop'); }
    });
    match.forEach(function (c, i) {
      c.hidden = i >= shown;
      c.classList.toggle('pop', popFrom != null && i >= popFrom && i < shown);
    });
    var extra = plain ? feat.length : 0;
    var total = match.length + extra, vis = Math.min(shown, match.length) + extra;
    if (countEl) countEl.textContent = match.length ? 'Showing ' + vis + ' of ' + total + (total === 1 ? ' guide' : ' guides') : '';
    if (moreBtn) moreBtn.hidden = match.length <= shown;
    if (emptyEl) emptyEl.hidden = match.length > 0;
    if (heading) heading.textContent = words.length ? 'Results for “' + query + '”' : (names[topic] || 'All guides');
  }

  function setTopic(t, quiet) {
    if (!names[t]) t = 'all';
    topic = t; shown = PAGE;
    tabs.forEach(function (b) {
      var on = b.getAttribute('data-topic') === t;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (!quiet && window.history && history.replaceState) {
      try { history.replaceState(null, '', t === 'all' ? location.pathname + location.search : '#' + t); } catch (e) {}
    }
    render(0);
  }
  tabs.forEach(function (b) { b.addEventListener('click', function () { setTopic(b.getAttribute('data-topic')); }); });
  if (moreBtn) moreBtn.addEventListener('click', function () { var from = shown; shown += PAGE; render(from); });

  // ---- floating search: filters the grid as you type ----
  if (input) {
    var prompts = [];
    try { prompts = JSON.parse(box.getAttribute('data-prompts') || '[]'); } catch (e) {}
    var pi = 0;
    if (prompts.length > 1) setInterval(function () {
      if (document.activeElement === input || input.value) return;
      pi = (pi + 1) % prompts.length;
      input.setAttribute('placeholder', prompts[pi]);
    }, 3800);

    var timer = null;
    var toResults = function () {
      if (!bar) return;
      var top = bar.getBoundingClientRect().top;
      if (top < 120 || top > window.innerHeight * 0.55) {
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: top + window.pageYOffset - 150, behavior: reduce ? 'auto' : 'smooth' });
      }
    };
    var apply = function () {
      var was = query;
      query = input.value.trim().toLowerCase().replace(/\s+/g, ' ');
      if (query === was) return;
      shown = PAGE;
      box.classList.toggle('on', !!query);
      if (clearBtn) clearBtn.hidden = !query;
      render(0);
      if (query && !was) toResults();
    };
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(apply, 140); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { input.value = ''; apply(); input.blur(); } });
    box.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(timer); apply(); toResults(); input.blur(); });
    if (clearBtn) clearBtn.addEventListener('click', function () { input.value = ''; apply(); input.focus(); });
  }

  // ---- open on a topic or a search when the address asks for one: /blog/#erp or /blog/?q=cloud ----
  var hash = (location.hash || '').replace('#', '');
  var q = '';
  try { q = new URLSearchParams(location.search).get('q') || ''; } catch (e) {}
  if (input && q) { input.value = q; query = ''; }
  setTopic(names[hash] ? hash : 'all', true);
  if (input && q) {
    query = q.trim().toLowerCase().replace(/\s+/g, ' ');
    box.classList.add('on'); if (clearBtn) clearBtn.hidden = false;
    render(0);
  }
})();
