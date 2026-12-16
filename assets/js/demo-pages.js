/* Live demo pages: on a wide screen the demo opens inside the page, on a phone it opens as its own page. */
(function () {
  var box = document.getElementById('demo'); if (!box) return;
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-demo]'); if (!a || window.innerWidth < 1000 || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    var f = box.querySelector('iframe'), src = box.dataset.app + '#' + a.dataset.demo;
    if (!f) {
      f = document.createElement('iframe'); f.title = 'Live demo'; f.src = src; box.innerHTML = ''; box.appendChild(f);
      box.insertAdjacentHTML('beforeend', '<p><a target="_blank" rel="noopener" href="' + box.dataset.app + '">Open in a full window</a></p>');
    } else if (f.contentWindow && f.contentWindow.K && f.contentWindow.K.go) { f.contentWindow.K.close(); f.contentWindow.K.go(a.dataset.demo); } else f.src = src;
    box.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
})();
