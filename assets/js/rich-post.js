// rich-post: contents highlight, share buttons and the floating search (this page + the blog list).
(function () {
  var root = document.querySelector('.rwx');
  if (!root) return;

  // ---- contents: mark the section being read ----
  var tocLinks = [].slice.call(document.querySelectorAll('.rwx-toc a, .rwx-toc-m a'));
  var heads = [].slice.call(root.querySelectorAll('.rwx-body h2[id]'));
  function setActive(id) {
    tocLinks.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + id); });
  }
  if ('IntersectionObserver' in window && heads.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-170px 0px -62% 0px' });
    heads.forEach(function (h) { io.observe(h); });
  }
  var mobileToc = document.querySelector('.rwx-toc-m');
  if (mobileToc) mobileToc.addEventListener('click', function (e) { if (e.target.tagName === 'A') mobileToc.removeAttribute('open'); });

  // ---- share: copy link ----
  var copyBtn = document.querySelector('[data-share="copy"]');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(location.origin + location.pathname).then(function () {
      copyBtn.classList.add('done');
      copyBtn.setAttribute('aria-label', 'Link copied');
      setTimeout(function () { copyBtn.classList.remove('done'); copyBtn.setAttribute('aria-label', 'Copy link'); }, 1800);
    }).catch(function () {});
  });

  // ---- floating search ----
  var box = document.querySelector('.rwx-search');
  if (!box) return;
  var input = box.querySelector('input'), out = box.querySelector('.rwx-results');
  var prompts = [];
  try { prompts = JSON.parse(box.getAttribute('data-prompts') || '[]'); } catch (e) {}
  var pi = 0;
  if (prompts.length > 1) setInterval(function () {
    if (document.activeElement === input || input.value) return;
    pi = (pi + 1) % prompts.length;
    input.placeholder = prompts[pi];
  }, 3200);

  // what can be searched on this page: every section and every question
  var local = [];
  heads.forEach(function (h) {
    var text = '', n = h.nextElementSibling;
    while (n && n.tagName !== 'H2') { text += ' ' + n.textContent; n = n.nextElementSibling; }
    local.push({ t: h.textContent.trim(), u: '#' + h.id, x: text.replace(/\s+/g, ' ').trim() });
  });
  [].slice.call(root.querySelectorAll('.rwx-faq details')).forEach(function (d, i) {
    if (!d.id) d.id = 'q' + (i + 1);
    var s = d.querySelector('summary');
    local.push({ t: s.textContent.trim(), u: '#' + d.id, x: d.textContent.replace(/\s+/g, ' ').trim(), q: 1 });
  });

  var posts = null, loading = false;
  function loadPosts() {
    if (posts || loading) return;
    loading = true;
    fetch(box.getAttribute('data-index')).then(function (r) { return r.json(); })
      .then(function (j) { posts = j.filter(function (p) { return p.u !== location.pathname; }); render(); })
      .catch(function () { posts = []; });
  }
  var STOP = ' a an the is are do does did can should would will how what why when where which who to for of in on at it my your our we you i and or with be from much long need ';
  function words(q) {
    var all = q.toLowerCase().replace(/[^a-z0-9؀-ۿ ]+/g, ' ').split(/\s+/).filter(Boolean);
    var keep = all.filter(function (w) { return STOP.indexOf(' ' + w + ' ') < 0; });
    return keep.length ? keep : all;
  }
  function score(item, ws) {
    var T = item.t.toLowerCase(), X = ((item.x || '') + ' ' + (item.d || '')).toLowerCase(), s = 0, hit = 0;
    ws.forEach(function (w) {
      if (T.indexOf(w) > -1) { s += 3; hit++; } else if (X.indexOf(w) > -1) { s += 1; hit++; }
    });
    return hit >= Math.ceil(ws.length * 0.6) ? s : 0;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function row(i) { return '<a href="' + esc(i.u) + '">' + esc(i.t) + (i.d ? '<small>' + esc(i.d) + '</small>' : '') + '</a>'; }
  function top(list, ws, n) {
    return list.map(function (i) { return [score(i, ws), i]; }).filter(function (p) { return p[0] > 0; })
      .sort(function (a, b) { return b[0] - a[0]; }).slice(0, n).map(function (p) { return p[1]; });
  }
  function render() {
    var ws = words(input.value.trim()), html = '';
    if (!ws.length) {
      html = '<h4>On this page</h4>' + local.filter(function (i) { return !i.q; }).map(row).join('');
    } else {
      var a = top(local, ws, 6), b = top(posts || [], ws, 6);
      if (a.length) html += '<h4>On this page</h4>' + a.map(row).join('');
      if (b.length) html += '<h4>From our blog</h4>' + b.map(row).join('');
      if (!a.length && !b.length) html = '<p class="none">No match on this page or in our blog. <a href="' + esc(box.getAttribute('data-ask')) + '" target="_blank" rel="noopener">Ask us on WhatsApp</a>.</p>';
    }
    out.innerHTML = html;
  }
  function close() { box.classList.remove('open'); }
  input.addEventListener('focus', function () { box.classList.add('open'); loadPosts(); render(); });
  input.addEventListener('input', function () { box.classList.add('open'); render(); });
  document.addEventListener('click', function (e) { if (!box.contains(e.target)) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); input.blur(); } });
  out.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) === '#') {
      close();
      var target = document.getElementById(href.slice(1));
      if (target && target.tagName === 'DETAILS') target.open = true;
    }
  });
  box.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var first = out.querySelector('a');
    if (first) first.click();
  });
})();
