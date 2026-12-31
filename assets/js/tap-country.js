/* Only one header menu open at a time; close on an outside tap or Escape. */
(function () {
  var all = document.querySelectorAll('.ccnav, .mnav');
  function close(except) { all.forEach(function (d) { if (d !== except) d.open = false; }); }
  all.forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) close(d); }); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.ccnav, .mnav')) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    all.forEach(function (d) { if (d.open) { d.open = false; d.querySelector('summary').focus(); } });
  });
})();
