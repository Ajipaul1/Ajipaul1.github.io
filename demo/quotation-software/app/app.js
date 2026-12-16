/* Quote desk demo by TechAuditPros: call list, quote maker, board, approvals, customer link and manager report.
   The quotes live in this browser only (localStorage), so the customer page in a second tab can answer the sales team. */
(function () {
  'use strict';
  var esc = K.esc, ic = K.ic, sum = K.sum, r2 = K.r2, $ = K.$, IMG = '/assets/images/demo/q-';
  var PR = [['k1', 'Walnut and stone kitchen', 'set', 6800, 'kitchen'], ['k2', 'Walk-in wardrobe', 'set', 3200, 'wardrobe'], ['k3', 'Marble kitchen island', 'piece', 2400, 'island'], ['k4', 'Built-in oven and hob', 'pack', 1450, 'oven'], ['k5', 'Bathroom vanity', 'piece', 980, 'vanity'], ['k6', 'Walnut study wall', 'set', 2100, 'study'], ['k7', 'Lighting plan and fitting', 'job', 620, 'lighting'], ['k8', 'Delivery and installation', 'job', 540, 'install']];
  var TEAM = [['nr', 'Nisha Rao', '#2747C7'], ['dc', 'Daniel Cole', '#A14A12'], ['fa', 'Farah Aziz', '#17704A']];
  var COL = [['draft', 'To write'], ['wait', 'Needs approval'], ['sent', 'Sent'], ['open', 'Opened by customer'], ['won', 'Accepted'], ['lost', 'Not now']];
  var LIMIT = 10, KEY = 'tapdemo.quote.db', db, me = 'nr', pick = null, mk = null;
  var pr = function (id) { return db.pr.find(function (p) { return p[0] === id; }); };
  var cu = function (id) { return db.cu.find(function (c) { return c.id === +id; }); };
  var qu = function (no) { return db.q.find(function (q) { return q.no === no; }); };
  var ag = function (id) { return TEAM.find(function (t) { return t[0] === id; }); };
  var ini = function (n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2); };
  var av = function (id) { var a = ag(id); return '<i class="av" style="background:' + a[2] + '" title="' + a[1] + '">' + ini(a[1]) + '</i>'; };

  function seed() {
    db = { day: K.iso(0), next: 148, pr: PR.map(function (p) { return p.slice(); }), q: [], cu: [], calls: { nr: 31, dc: 27, fa: 34 } };
    [['Anita Rao', 'New villa, kitchen and two wardrobes', 'Website form', 0, 'nr'], ['Marcus Hale', 'Show flat for a 42-unit tower', 'Phone', 0, 'nr'], ['Sunita Bajaj', 'Kitchen for a penthouse', 'Friend of a customer', 0, 'nr'], ['Yasmin Darwish', 'Six hotel suites, wardrobes and vanities', 'Trade fair', 0, 'fa'], ['Peter Lang', 'Study wall and lighting', 'Website form', 0, 'dc'], ['Rhea Kapoor', 'Whole house, moving in April', 'Instagram', 1, 'nr'],
      ['Joel Martins', 'Kitchen island', 'Website form', 0, 'dc'], ['Aisha Rahman', 'Two bathrooms and a wardrobe', 'Phone', 2, 'fa'], ['Vivek Anand', 'Office pantry, 60 people', 'Phone', 0, 'fa'], ['Helen Moore', 'Kitchen and oven', 'Friend of a customer', 3, 'dc']]
      .forEach(function (c, i) { db.cu.push({ id: i + 1, name: c[0], want: c[1], src: c[2], call: c[3], by: c[4], phone: '00000 0' + (4100 + i * 37), done: false, note: '' }); });
    var q = function (c, items, disc, st, made, valid) { db.q.push({ no: 'Q-' + new Date().getFullYear() + '-0' + (db.next - 9 + db.q.length), c: c, items: items, disc: disc, st: st, by: cu(c).by, made: made, valid: valid, log: [[made, 'Quote written']] }); };
    q(10, [['k1', 1], ['k4', 1], ['k8', 1]], 5, 'won', -12, 2); q(8, [['k5', 2], ['k2', 1], ['k8', 1]], 4, 'sent', -6, 8); q(7, [['k3', 1], ['k8', 1]], 0, 'lost', -9, 5); q(5, [['k6', 1], ['k7', 1]], 5, 'open', -2, 12);
    q(4, [['k2', 6], ['k5', 6], ['k7', 1], ['k8', 6]], 14, 'wait', 0, 14); q(6, [['k1', 1], ['k2', 3], ['k7', 1], ['k8', 2]], 8, 'open', -3, 11); q(2, [['k1', 1], ['k2', 2], ['k5', 2]], 6, 'sent', -1, 13); q(9, [['k1', 1], ['k4', 2]], 0, 'draft', 0, 14); q(3, [['k1', 1], ['k3', 1]], 3, 'won', -8, 6);
  }
  function load() { try { db = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { db = null; } if (!db || db.day !== K.iso(0) || !db.q) { seed(); save(); } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { } }
  function calc(q) { var rows = q.items.map(function (i) { var p = pr(i[0]), one = K.lv(p[3]); return { p: p, n: i[1], one: one, amt: r2(one * i[1]) }; }), all = sum(rows, function (r) { return r.amt; }), off = r2(all * q.disc / 100), t = K.tax([{ amt: r2(all - off), pct: K.co().other }]); return { rows: rows, all: all, off: off, t: t }; }
  function say(q, t) { q.log.push([0, t]); }
  var mine = function () { return K.S.role === 'manager' ? db.cu : db.cu.filter(function (c) { return c.by === me; }); };
  var due = function () { return mine().filter(function (c) { return c.call <= 0 && !c.done; }); };

  /* ---------- board ---------- */
  function vBoard() {
    var live = db.q.filter(function (q) { return q.st === 'sent' || q.st === 'open'; }), won = db.q.filter(function (q) { return q.st === 'won'; }), tot = function (a) { return K.fm(Math.round(sum(a, function (q) { return calc(q).t.total; })), 0); };
    return K.head('Quote board', 'Every quote is a card. Drag it, or press it to open it.', '<button class="btn" type="button" data-act="make">' + ic('plus') + 'New quote</button>')
      + K.tip('b', '<strong>Try this first:</strong> open a card in “Sent”, press “See it as the customer”, and accept it there. Then come back: the card has moved by itself.')
      + K.kpi([['Waiting for an answer', tot(live), K.plural(live.length, 'quote')], ['Accepted', tot(won), K.plural(won.length, 'quote')], ['Needs your manager', String(db.q.filter(function (q) { return q.st === 'wait'; }).length), 'discount above ' + LIMIT + '%'], ['Calls to make today', String(due().length), K.S.role === 'manager' ? 'whole team' : 'on your list']])
      + '<div class="kb">' + COL.map(function (c) { var l = db.q.filter(function (q) { return q.st === c[0]; }).sort(function (a, b) { return b.made - a.made; }); return '<section class="kc" data-st="' + c[0] + '"><header><h2>' + c[1] + '</h2><span>' + l.length + '</span></header>' + l.map(card).join('') + '</section>'; }).join('') + '</div>';
  }
  function card(q) {
    var c = cu(q.c), left = q.valid, p = pr(q.items[0][0]);
    return '<button type="button" class="kd" draggable="true" data-act="quote" data-no="' + q.no + '"><img src="' + IMG + p[4] + '.webp" alt="" width="320" height="200" loading="lazy"><span class="kn">' + q.no + '</span><strong>' + esc(c.name) + '</strong><span class="kp">' + K.fm(Math.round(calc(q).t.total), 0) + '</span><span class="kf">' + av(q.by) + (q.st === 'sent' || q.st === 'open' ? '<em class="tag ' + (left < 4 ? 'warn' : '') + '">' + (left < 0 ? 'Expired' : K.plural(left, 'day') + ' left') + '</em>' : '<em class="tag">' + K.ds(q.made) + '</em>') + '</span></button>';
  }
  var drag = null;
  document.addEventListener('dragstart', function (e) { var c = e.target.closest && e.target.closest('.kd'); if (c) { drag = c.dataset.no; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', drag); } });
  document.addEventListener('dragover', function (e) { var k = e.target.closest && e.target.closest('.kc'); if (drag && k) { e.preventDefault(); K.$$('.kc').forEach(function (x) { x.classList.toggle('over', x === k); }); } });
  document.addEventListener('drop', function (e) { var k = e.target.closest && e.target.closest('.kc'); if (drag && k) { e.preventDefault(); move(drag, k.dataset.st); } drag = null; });
  document.addEventListener('dragend', function () { drag = null; K.$$('.kc.over').forEach(function (x) { x.classList.remove('over'); }); });
  function move(no, st) {
    var q = qu(no); if (q.st === st) return;
    if (q.disc > LIMIT && K.S.role !== 'manager' && st !== 'draft' && st !== 'lost' && st !== 'wait') { K.draw(); K.toast('A ' + q.disc + '% discount needs the manager first.'); return; }
    q.st = st; say(q, 'Moved to “' + COL.find(function (c) { return c[0] === st; })[1] + '”'); save(); K.draw(); K.toast(no + ': ' + COL.find(function (c) { return c[0] === st; })[1].toLowerCase() + '.');
  }

  /* ---------- one quote ---------- */
  function paper(q, view) {
    var x = calc(q), c = K.co();
    return '<div class="paper"><div class="ph"><div><b>' + esc(K.S.name) + '</b><small>Kitchens, wardrobes and interiors</small></div><div><b>Quote ' + q.no + '</b><small>Date: ' + K.fmt(q.made) + '</small><small>Good until ' + K.fmt(q.valid) + '</small></div></div><div class="to"><div><small>For</small><strong>' + esc(view || cu(q.c).name) + '</strong></div><div><small>Your contact</small>' + esc(ag(q.by)[1]) + '</div></div>'
      + '<div class="tw"><table><thead><tr><th colspan="2">What you get</th><th class="n">Quantity</th><th class="n">Price</th><th class="n">Amount</th></tr></thead><tbody>' + x.rows.map(function (r) { return '<tr><td style="width:74px"><img class="pi" src="' + IMG + r.p[4] + '.webp" alt="" width="320" height="200"></td><td><strong>' + esc(r.p[1]) + '</strong></td><td class="n">' + K.plural(r.n, r.p[2]) + '</td><td class="n">' + K.fm(r.one) + '</td><td class="n">' + K.fm(r.amt) + '</td></tr>'; }).join('') + '</tbody></table></div>'
      + '<div class="sumup"><div><span>Sum</span><span>' + K.fm(x.all, 2) + '</span></div>' + (x.off ? '<div><span>Discount ' + q.disc + '%</span><span>-' + K.fm(x.off, 2) + '</span></div>' : '') + x.t.rows.map(function (r) { return '<div><span>' + (c.incl ? 'Includes ' : '') + r[0] + '</span><span>' + K.fm(r[1], 2) + '</span></div>'; }).join('') + '<div class="t"><span>Total</span><span>' + K.fm(x.t.total, 2) + '</span></div></div><p class="smp">SAMPLE QUOTE. Made with the TechAuditPros quote demo. Not an offer, and nothing here can be bought. Tax rates are examples.</p></div>';
  }
  function link(q) { var o = JSON.stringify({ n: q.no, c: cu(q.c).name, i: q.items, d: q.disc, m: K.iso(q.made), v: K.iso(q.valid), b: q.by, k: K.S.country }); return location.origin + location.pathname + '?q=' + btoa(unescape(encodeURIComponent(o))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function openQ(no) {
    var q = qu(no), st = COL.find(function (c) { return c[0] === q.st; })[1], mg = K.S.role === 'manager', can = q.st !== 'wait' && q.st !== 'draft';
    K.sheet(no, '<div class="row"><span class="tag ' + ({ won: 'ok', lost: 'bad', wait: 'warn', open: 'info' }[q.st] || '') + '">' + st + '</span>' + av(q.by) + '<span>' + ag(q.by)[1] + '</span><label class="pick" style="margin-left:auto"><span>Move to</span><select data-change="mv" data-no="' + no + '">' + COL.map(function (c) { return '<option value="' + c[0] + '"' + (c[0] === q.st ? ' selected' : '') + '>' + c[1] + '</option>'; }).join('') + '</select></label></div>'
      + (q.st === 'wait' ? '<p class="err" style="background:var(--warn-w);color:var(--warn)">The discount is ' + q.disc + '%. Above ' + LIMIT + '% the manager decides.' + (mg ? '' : ' Switch “View as” to Manager to see that side.') + '</p>' : '')
      + (can ? '<section class="lkb"><h2>Send it</h2><p class="hint">This link really works. Open it on any phone.</p><div class="row"><button class="btn s" type="button" data-act="cust" data-no="' + no + '">See it as the customer</button><button class="btn g s" type="button" data-act="copy" data-no="' + no + '">' + ic('link') + 'Copy link</button><a class="btn g s" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent('Your sample quote ' + no + ': ' + link(q)) + '">' + ic('send') + 'WhatsApp</a></div></section>' : '')
      + paper(q) + '<section><h2>What happened</h2><ol class="hist">' + q.log.slice().reverse().map(function (l) { return '<li><span>' + K.ds(l[0]) + '</span>' + esc(l[1]) + '</li>'; }).join('') + '</ol></section>',
      (q.st === 'wait' && mg ? '<button class="btn g" type="button" data-act="appr" data-no="' + no + '" data-ok="0">Send back</button><button class="btn" type="button" data-act="appr" data-no="' + no + '" data-ok="1">Approve and send</button>' : '<button class="btn g" type="button" data-act="print">' + ic('print') + 'Print or PDF</button>' + (q.st === 'won' || q.st === 'lost' ? '' : '<button class="btn g" type="button" data-act="edit" data-no="' + no + '">Change it</button>') + (q.st === 'draft' ? '<button class="btn" type="button" data-act="sendq" data-no="' + no + '">Send the quote</button>' : '')), true);
  }
  K.on('quote', function (d) { openQ(d.no); });
  K.change('mv', function (v, b) { move(b.dataset.no, v); openQ(b.dataset.no); });
  K.on('appr', function (d) { var q = qu(d.no); q.st = +d.ok ? 'sent' : 'draft'; say(q, +d.ok ? 'Manager approved ' + q.disc + '%' : 'Manager sent it back: discount too high'); save(); K.draw(); openQ(q.no); K.toast(+d.ok ? 'Approved. The agent sees it at once.' : 'Back with the agent.'); });
  K.on('sendq', function (d) { var q = qu(d.no); q.st = q.disc > LIMIT ? 'wait' : 'sent'; say(q, q.st === 'wait' ? 'Waiting for the manager' : 'Sent to the customer'); save(); K.draw(); openQ(q.no); });
  K.on('copy', function (d) { var l = link(qu(d.no)), done = function () { K.toast('Link copied. Paste it in a message to yourself and open it.'); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(l).then(done, function () { window.prompt('Copy this link', l); }); else window.prompt('Copy this link', l); });
  K.on('cust', function (d) { window.open(link(qu(d.no)), '_blank'); });

  /* ---------- quote maker ---------- */
  K.on('make', function (d) { mk = { no: '', c: +(d.c || mine()[0].id), items: [], disc: 0, valid: 14, by: cu(d.c || mine()[0].id).by }; K.close(); K.go('make'); });
  K.on('edit', function (d) { var q = qu(d.no); mk = JSON.parse(JSON.stringify(q)); K.close(); K.go('make'); });
  function vMake() {
    if (!mk) { var f = mine()[0]; mk = { no: '', c: f.id, items: [], disc: 0, valid: 14, by: f.by }; }
    return K.head(mk.no ? 'Change ' + mk.no : 'New quote', 'Press the pictures while the customer is still on the phone.')
      + '<div class="two w"><div style="display:grid;gap:18px"><label class="fl">Customer<select data-change="mkc">' + db.cu.map(function (c) { return '<option value="' + c.id + '"' + (c.id === mk.c ? ' selected' : '') + '>' + esc(c.name) + ', ' + esc(c.want) + '</option>'; }).join('') + '</select></label><div class="pg">' + db.pr.map(function (p) { var i = mk.items.find(function (x) { return x[0] === p[0]; }); return '<article class="pc' + (i ? ' on' : '') + '"><button type="button" data-act="qty" data-p="' + p[0] + '" data-n="1" aria-label="Add ' + esc(p[1]) + '"><img src="' + IMG + p[4] + '.webp" alt="" width="320" height="200"><strong>' + esc(p[1]) + '</strong><span>' + K.m(p[3]) + ' a ' + p[2] + '</span></button>' + (i ? '<div class="st"><button type="button" data-act="qty" data-p="' + p[0] + '" data-n="-1" aria-label="One less">-</button><b>' + i[1] + '</b><button type="button" data-act="qty" data-p="' + p[0] + '" data-n="1" aria-label="One more">+</button></div>' : '') + '</article>'; }).join('') + '</div></div><aside class="box" id="mks">' + side() + '</aside></div>';
  }
  function side() {
    var x = calc(mk), over = mk.disc > LIMIT;
    return '<header><h2>' + esc(cu(mk.c).name) + '</h2></header><div class="pad" style="display:grid;gap:14px">' + (x.rows.length ? x.rows.map(function (r) { return '<div class="row" style="justify-content:space-between;flex-wrap:nowrap"><span>' + r.n + ' x ' + esc(r.p[1]) + '</span><span class="n">' + K.fm(r.amt) + '</span></div>'; }).join('') : '<p class="hint">Nothing chosen yet. Press a picture.</p>')
      + '<label class="fl">Discount: <strong id="dv">' + mk.disc + '%</strong><input type="range" min="0" max="25" value="' + mk.disc + '" data-change="disc" data-live="1" style="padding:0;border:0;accent-color:var(--a)"></label><p id="dn" class="' + (over ? 'err' : 'hint') + '">' + dn() + '</p><label class="fl">Good for<select data-change="val">' + [7, 14, 30].map(function (d) { return '<option value="' + d + '"' + (d === mk.valid ? ' selected' : '') + '>' + d + ' days</option>'; }).join('') + '</select></label><div class="sumup" id="dt" style="width:100%">' + dt(x) + '</div><button class="btn" type="button" data-act="savq"' + (x.rows.length ? '' : ' disabled') + ' id="svb">' + (over ? 'Ask the manager' : 'Save and send') + '</button></div>';
  }
  function dn() { return mk.disc > LIMIT ? 'Above ' + LIMIT + '% the manager must say yes.' : 'You may give up to ' + LIMIT + '% yourself.'; }
  function dt(x) { return (x.off ? '<div><span>Discount</span><span>-' + K.fm(x.off) + '</span></div>' : '') + x.t.rows.map(function (r) { return '<div><span>' + (K.co().incl ? 'Includes ' : '') + r[0] + '</span><span>' + K.fm(r[1]) + '</span></div>'; }).join('') + '<div class="t"><span>Total</span><span>' + K.fm(x.t.total) + '</span></div>'; }
  K.on('qty', function (d) { var i = mk.items.find(function (x) { return x[0] === d.p; }); if (!i) mk.items.push([d.p, 1]); else { i[1] = Math.min(99, i[1] + +d.n); if (i[1] < 1) mk.items.splice(mk.items.indexOf(i), 1); } K.draw(); });
  K.change('mkc', function (v) { mk.c = +v; if (!mk.no) mk.by = cu(v).by; $('#mks').innerHTML = side(); });
  K.change('val', function (v) { mk.valid = +v; });
  K.change('disc', function (v) { mk.disc = +v; $('#dv').textContent = v + '%'; $('#dn').textContent = dn(); $('#dn').className = mk.disc > LIMIT ? 'err' : 'hint'; $('#dt').innerHTML = dt(calc(mk)); $('#svb').textContent = mk.disc > LIMIT ? 'Ask the manager' : 'Save and send'; });
  K.on('savq', function () {
    var q = mk.no ? qu(mk.no) : null, ok = mk.disc <= LIMIT || K.S.role === 'manager';
    if (q) { q.items = mk.items; q.disc = mk.disc; q.valid = mk.valid; q.c = mk.c; say(q, 'Changed'); } else { q = { no: 'Q-' + new Date().getFullYear() + '-0' + db.next++, c: mk.c, items: mk.items, disc: mk.disc, valid: mk.valid, by: mk.by, made: 0, log: [[0, 'Quote written']] }; db.q.push(q); }
    q.st = ok ? 'sent' : 'wait'; say(q, ok ? 'Sent to the customer' : 'Waiting for the manager: ' + q.disc + '%'); var c = cu(q.c); c.done = true; save(); mk = null; K.go('board'); openQ(q.no); K.toast(ok ? q.no + ' is ready. Send the link.' : q.no + ' waits for the manager.');
  });

  /* ---------- calls ---------- */
  function vCalls() {
    var l = mine().slice().sort(function (a, b) { return a.done - b.done || a.call - b.call; }), c = cu(pick) || l[0]; pick = c.id;
    var h = db.q.filter(function (q) { return q.c === c.id; });
    return K.head(K.S.role === 'manager' ? 'Calls of the whole team' : 'My calls', 'Who to call, what they want, and what to ask.')
      + '<div class="two cl2"><section class="box"><header><h2>Today and next</h2><span class="tag">' + due().length + ' to call</span></header>' + l.map(function (x) { return '<button type="button" class="li cli' + (x.id === c.id ? ' on' : '') + '" data-act="pickc" data-id="' + x.id + '"><i class="av" style="background:#E4E9F5;color:#1B2B55">' + ini(x.name) + '</i><div><strong>' + esc(x.name) + '</strong><span class="m">' + esc(x.want) + '</span></div><span class="tag ' + (x.done ? 'ok' : x.call <= 0 ? 'warn' : '') + '">' + (x.done ? 'Called' : x.call <= 0 ? 'Today' : K.ds(x.call)) + '</span></button>'; }).join('') + '</section>'
      + '<section class="box"><header><h2>' + esc(c.name) + '</h2><button class="btn s" type="button" data-act="ring">' + ic('phone') + 'Call ' + esc(K.co().dial + c.phone) + '</button></header><div class="pad" style="display:grid;gap:16px"><p><strong>Wants:</strong> ' + esc(c.want) + '<br><strong>Came from:</strong> ' + esc(c.src) + '</p><div><h2>Four things to ask</h2><ol class="ask"><li>When do you want to move in?</li><li>Can you send a photo or a floor plan?</li><li>Who else decides with you?</li><li>May I send the quote to this number now?</li></ol></div><label class="fl">Your note<textarea rows="2" maxlength="200" data-change="note">' + esc(c.note) + '</textarea></label>' + (h.length ? '<div><h2>Quotes so far</h2>' + h.map(function (q) { return '<p><button class="lk" type="button" data-act="quote" data-no="' + q.no + '">' + q.no + '</button> ' + K.fm(Math.round(calc(q).t.total), 0) + ', ' + COL.find(function (z) { return z[0] === q.st; })[1].toLowerCase() + '</p>'; }).join('') + '</div>' : '') + '<h2>How did it go?</h2><div class="row"><button class="btn" type="button" data-act="make" data-c="' + c.id + '">Wants a quote</button><button class="btn g" type="button" data-act="later" data-n="1">Call tomorrow</button><button class="btn g" type="button" data-act="later" data-n="7">Call next week</button><button class="btn g" type="button" data-act="nope">Not interested</button></div></div></section></div>';
  }
  K.on('pickc', function (d) { pick = +d.id; K.draw(); });
  K.on('ring', function () { K.toast('In the real system this rings the number and starts the call record.'); });
  K.change('note', function (v) { cu(pick).note = v; save(); K.toast('Note saved.'); });
  function next() { var d = due()[0]; pick = d ? d.id : null; }
  K.on('later', function (d) { var c = cu(pick); c.call = +d.n; db.calls[c.by]++; save(); next(); K.draw(); K.toast(c.name + ': call again on ' + K.ds(c.call) + '.'); });
  K.on('nope', function () { var c = cu(pick); c.done = true; db.calls[c.by]++; save(); next(); K.draw(); K.toast(c.name + ' is off today’s list. The record stays.'); });

  /* ---------- prices and report ---------- */
  function vPrices() { var mg = K.S.role === 'manager'; return K.head('Price list', mg ? 'One list for everybody. Change a price here and the next quote uses it.' : 'One list for everybody. Only the manager can change it.') + '<div class="pg wide">' + db.pr.map(function (p) { return '<article class="pc"><img src="' + IMG + p[4] + '.webp" alt="' + esc(p[1]) + '" width="320" height="200"><strong>' + esc(p[1]) + '</strong>' + (mg ? '<label class="fl" style="padding:0 14px 14px">Price a ' + p[2] + ', ' + K.co().cur + '<input type="number" min="1" max="9999999" step="any" value="' + K.lv(p[3]) + '" data-change="price" data-p="' + p[0] + '"></label>' : '<span>' + K.m(p[3]) + ' a ' + p[2] + '</span>') + '</article>'; }).join('') + '</div>'; }
  K.change('price', function (v, b) { if (!(+v > 0)) { K.draw(); return; } pr(b.dataset.p)[3] = +v / K.co().mul; save(); K.toast('New price saved for everybody.'); });
  function vReport() {
    var t = TEAM.map(function (a) { var q = db.q.filter(function (x) { return x.by === a[0]; }), w = q.filter(function (x) { return x.st === 'won'; }); return { a: a, calls: db.calls[a[0]], q: q.length, w: w.length, v: sum(w, function (x) { return calc(x).t.total; }) }; }), f = [['Calls made', sum(t, function (x) { return x.calls; })], ['Quotes written', db.q.length], ['Opened by the customer', db.q.filter(function (q) { return q.st === 'open' || q.st === 'won'; }).length], ['Accepted', sum(t, function (x) { return x.w; })]];
    return K.head('Team report', 'Where calls turn into orders, and where they stop.', '<button class="btn g" type="button" data-act="qcsv">' + ic('down') + 'Download for Excel</button>')
      + '<section class="box"><header><h2>From call to order</h2></header><div class="pad fun">' + f.map(function (x) { return '<div><span>' + x[0] + '</span><i style="width:' + Math.max(4, x[1] / f[0][1] * 100) + '%"></i><b>' + x[1] + '</b></div>'; }).join('') + '</div></section><section class="box"><header><h2>Each person</h2></header>' + K.table(['Person', '>Calls', '>Quotes', '>Accepted', '>Value accepted'], t.map(function (x) { return '<tr><td><span class="row">' + av(x.a[0]) + '<strong>' + x.a[1] + '</strong></span></td><td class="n">' + x.calls + '</td><td class="n">' + x.q + '</td><td class="n">' + x.w + '</td><td class="n">' + K.fm(Math.round(x.v), 0) + '</td></tr>'; })) + '</section>';
  }
  K.on('qcsv', function () { K.csv('quotes-sample.csv', [['Quote', 'Customer', 'Person', 'Status', 'Date', 'Total ' + K.co().cur]].concat(db.q.map(function (q) { return [q.no, cu(q.c).name, ag(q.by)[1], COL.find(function (c) { return c[0] === q.st; })[1], K.iso(q.made), calc(q).t.total]; }))); });

  var cfg = {
    key: 'quote', name: 'Demo Crestline Kitchens', sub: 'Quote desk', icon: 'tag', color: '#2747C7', layout: 'lt', cta: '/demo/quotation-software/#talk', init: load, reset: function () { try { localStorage.removeItem(KEY); } catch (e) { } },
    pages: [{ id: 'board', label: 'Quote board', short: 'Board', icon: 'chart', view: vBoard }, { id: 'calls', label: 'Calls', short: 'Calls', icon: 'phone', view: vCalls, count: function () { return due().length; } }, { id: 'make', label: 'New quote', short: 'New', icon: 'plus', view: vMake }, { id: 'prices', label: 'Price list', short: 'Prices', icon: 'tag', view: vPrices }, { id: 'report', label: 'Team report', short: 'Report', icon: 'users', view: vReport }],
    roles: [{ id: 'agent', role: 'Sales agent', pages: ['board', 'calls', 'make', 'prices'] }, { id: 'manager', role: 'Manager', pages: ['board', 'calls', 'make', 'prices', 'report'] }]
  };

  /* ---------- the page the customer opens ---------- */
  var m = /[?&]q=([A-Za-z0-9_-]{20,1500})/.exec(location.search);
  if (m) {
    var o = null; try { o = JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g, '+').replace(/_/g, '/'))))); } catch (e) { }
    K.setup(cfg); load();
    var clean = o && /^Q-\d{4}-\d{4,6}$/.test(o.n) && Array.isArray(o.i) && /^\d{4}-\d\d-\d\d$/.test(o.m) && /^\d{4}-\d\d-\d\d$/.test(o.v) && ag(o.b);
    document.body.classList.add('cv');
    if (!clean) { document.body.insertAdjacentHTML('afterbegin', '<main class="cvm"><h1>This sample quote link is not complete</h1><p>Ask for a new one, or <a href="' + location.pathname + '">open the quote demo</a>.</p></main>'); return; }
    if (K.C[o.k]) K.S.country = o.k;
    var v = { no: o.n, items: o.i.filter(function (i) { return Array.isArray(i) && pr(i[0]); }).slice(0, 8).map(function (i) { return [i[0], Math.max(1, Math.min(99, Math.round(+i[1]) || 1))]; }), disc: Math.max(0, Math.min(25, +o.d || 0)), made: K.off(o.m), valid: K.off(o.v), by: o.b }, nm = String(o.c).replace(/[^\p{L} .'-]/gu, '').slice(0, 40) || 'Customer', here = qu(v.no);
    if (here && here.st === 'sent') { here.st = 'open'; say(here, 'Customer opened the link'); save(); }
    document.body.insertAdjacentHTML('afterbegin', '<main class="cvm"><h1>' + esc(nm) + ', here is your quote</h1><p>Look at it, then answer with one press. No account needed.</p>' + paper(v, nm) + '<div class="row cva" id="cva"><button class="btn" type="button" data-act="yes">Yes, go ahead</button><button class="btn g" type="button" data-act="askq" data-t="wants to talk about the price">Talk about the price</button><button class="btn g" type="button" data-act="askq" data-t="asks for a call">Please call me</button><button class="btn g" type="button" data-act="print">' + ic('print') + 'Print or PDF</button></div></main><div id="sheet"></div><div class="toasts" id="toasts" role="status"></div>');
    var answer = function (st, t, msg) { load(); var h = qu(v.no); if (h) { if (st) h.st = st; say(h, 'Customer ' + t); save(); } $('#cva').innerHTML = '<p class="tip" style="flex:1" role="status">' + msg + (h ? ' Go back to the quote board: the card has changed by itself.' : ' In the real system the sales team sees your answer at once.') + '</p>'; };
    K.on('yes', function () { answer('won', 'accepted the quote', '<strong>Thank you. Accepted.</strong>'); }); K.on('askq', function (d) { answer('', d.t, '<strong>Thank you. Your contact has your answer.</strong>'); });
    return;
  }
  window.addEventListener('storage', function (e) { if (e.key !== KEY || !e.newValue) return; var old = db; load(); var ch = db.q.find(function (q) { var p = old.q.find(function (x) { return x.no === q.no; }); return p && p.log.length !== q.log.length; }); if (!$('#sheet').innerHTML || $('#sheet .paper')) { K.close(); K.draw(); } if (ch) K.toast(ch.no + ': ' + ch.log[ch.log.length - 1][1].toLowerCase() + '.'); });
  K.start(cfg);
})();
