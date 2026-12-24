(function () {
  var box = document.getElementById('bws-afternoon'), out = document.getElementById('aft-r'), T = {"lcp":["The main content arrived inside Google's 2.5 second target.","Between 2.5 and 4 seconds. Google says this needs improvement. Ask what slowed it.","More than 4 seconds. Google rates this poor. Ask why a finished site loads like this."],"inp":["The page answered a tap within 200 milliseconds.","Between 200 and 500 milliseconds. Taps feel sticky. Ask which script causes it.","More than 500 milliseconds. Google rates this poor."],"cls":["The page stayed still while it loaded: 0.1 or less.","Between 0.1 and 0.25. Things jump a little as the page loads.","More than 0.25. Buttons move under the thumb. Google rates this poor."],"acc":["All five basics passed. Ask for the same on your site, in writing.","Some basics are missing. Ask which ones they will fix on your build.","Most basics failed on a finished site. Expect the same on yours."],"own":["The domain and accounts will be yours, and it is written down.","A promise by voice is a start. Ask for one line in the agreement.","If they hold the domain, they hold your address. Settle this first."],"sco":["You know what you get, what it costs and when.","A price without a page list is a guess. Ask for the list and the dates.","Nothing to sign yet. Ask for a one-page scope before any payment."]}, a = {};
  var W = ['Pass', 'Borderline', 'Fail', 'Not entered'], K = { a: 0, b: 1, c: 2 };
  var N = { lcp: 'Main content', inp: 'Answer to a tap', cls: 'Layout shift', acc: 'Accessibility basics', own: 'Ownership', sco: 'Scope in writing' };
  function num(id, good, mid) { var v = document.getElementById(id).value; if (v === '' || isNaN(v) || +v < 0) return 3; return +v <= good ? 0 : +v <= mid ? 1 : 2; }
  function pick(g) { return a[g] ? K[a[g]] : 3; }
  function draw() {
    var r = { lcp: num('aft-lcp', 2.5, 4), inp: num('aft-inp', 200, 500), cls: num('aft-cls', 0.1, 0.25), acc: pick('acc'), own: pick('own'), sco: pick('sco') };
    var c = [0, 0, 0, 0], h = '';
    Object.keys(r).forEach(function (k) { var v = r[k]; c[v]++; h += '<li><span>' + N[k] + '</span><em class="v' + v + '">' + W[v] + '</em><small>' + (v < 3 ? T[k][v] : 'Waiting for your answer.') + '</small></li>'; });
    var done = 6 - c[3], head = done === 0 ? 'Six points, one company.' : c[0] + ' pass, ' + c[1] + ' borderline, ' + c[2] + ' fail' + (c[3] ? ', ' + c[3] + ' to go.' : '.');
    var tail = c[3] ? 'Fill in the rest to finish the afternoon.' : c[2] ? 'Put every fail to the company as a question before you sign. A good one will have an answer.' : c[1] ? 'No fails. Ask about each borderline point and get the answers in writing.' : 'Six passes. This company has earned a longer conversation.';
    out.innerHTML = '<b class="t">' + head + '</b><p>' + tail + '</p><ul>' + h + '</ul>';
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); draw();
  });
  box.addEventListener('input', draw);
})();
