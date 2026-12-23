(function () {
  var box = document.getElementById('lf'), out = document.getElementById('lf-r'), W = {"ew":"England and Wales","sc":"Scotland","ni":"Northern Ireland","no":"Not a limited company"}, k = '', tm;
  function val(id) { return document.getElementById(id).value.trim(); }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function draw() {
    var n = val('lf-n'), w = val('lf-w').replace(/[.]+$/, ''), t = val('lf-t').replace(/[.]+$/, ''), y = val('lf-y'), miss = [];
    if (!n) miss.push('the name'); if (!w) miss.push('what you do'); if (!t) miss.push('the town'); if (!y) miss.push('the year'); if (!k) miss.push('one button');
    if (miss.length) { out.innerHTML = '<b class="t">Still needed: ' + miss.join(', ') + '.</b><p>Your fact sheet appears here as soon as the last one is in.</p>'; return; }
    if (!/^[0-9]{4}$/.test(y) || +y > new Date().getFullYear()) { out.innerHTML = '<b class="t">Check the year.</b><p>Write it as four digits, for example 1994.</p>'; return; }
    w = w.charAt(0).toLowerCase() + w.slice(1);
    var N = esc(n), T = esc(t), co = k !== 'no', L = [];
    L.push(['Your website', 'Put the paragraph on the home page and the About page, word for word.']);
    if (co) L.push(['Companies House', 'Search for your company. Are the registered office, the status and the nature of business still true?']);
    L.push(['Google Business Profile', 'The name as it is on your sign, the same town, the same phone number and hours.']);
    L.push(['Organization data', 'name' + (co ? ', legalName' : '') + ', foundingDate, address, telephone and sameAs should say what the paragraph says.']);
    L.push(['Reviews and listings', 'Every profile you own: the same name, written the same way, in ' + T + '.']);
    L.push(['Press', 'An old article with an old address? Ask the editor for a short correction.']);
    out.innerHTML = '<b class="t">Your fact sheet</b><p class="lf-p">' + N + ' ' + esc(w) + ' in ' + T + '. It has been trading since ' + y + '.</p>'
      + (co ? '<p class="lf-f"><strong>For the foot of every page:</strong> ' + N + ' is the trading name of [registered name], a company registered in ' + W[k] + '. Company number [number]. Registered office: [address on the register].</p>'
        : '<p class="lf-f"><strong>No company line.</strong> That rule is for limited companies. Say on your About page who runs ' + N + ', so a reader knows who is behind the name.</p>')
      + '<ol>' + L.map(function (x, i) { return '<li><span>' + (i + 1) + '. ' + x[0] + '</span>' + x[1] + '</li>'; }).join('') + '</ol>'
      + '<p class="lf-e"><strong>Then ask an assistant:</strong> "What is ' + N + ' in ' + T + '?" Compare the answer with your paragraph.</p>';
  }
  box.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(draw, 400); });
  box.addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-k]'); if (!b) return; k = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    clearTimeout(tm); draw();
  });
})();
