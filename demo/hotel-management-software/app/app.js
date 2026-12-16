/* Hotel demo by TechAuditPros: front desk, room calendar, check-in with ID autofill, bills with tax, stock, owner report, guest booking page. */
(function () {
  'use strict';
  var esc = K.esc, ic = K.ic, sum = K.sum, r2 = K.r2, $ = K.$;
  var TYPES = {
    D: { name: 'Deluxe Lake', rate: 110, beds: 'King bed, 34 sq m', img: 'deluxe' },
    P: { name: 'Premier Terrace', rate: 150, beds: 'King bed and terrace, 42 sq m', img: 'terrace' },
    S: { name: 'Lake Suite', rate: 240, beds: 'Bedroom and living room, 68 sq m', img: 'suite' },
    R: { name: 'Palace Suite', rate: 520, beds: 'Two bedrooms, butler, 140 sq m', img: 'palace-suite' }
  };
  var ROOMS = [];
  [[1, 'DDDDDD'], [2, 'DDDPPP'], [3, 'PPPPPP'], [4, 'SSSS'], [5, 'RR']].forEach(function (f) { f[1].split('').forEach(function (t, i) { ROOMS.push({ no: f[0] * 100 + i + 1, floor: f[0], type: t, hk: 'clean' }); }); });
  var G = [['Ananya Mehra', 'India', 'Mumbai'], ['Rohan Kapadia', 'India', 'Ahmedabad'], ['Claire Whitmore', 'United Kingdom', 'London'], ['Omar Al Suwaidi', 'UAE', 'Dubai'], ['Priya Raghavan', 'India', 'Bengaluru'], ['Lukas Brandt', 'Germany', 'Munich'], ['Meera Singhania', 'India', 'Delhi'], ['Daniel Osei', 'United States', 'Boston'],
    ['Sofia Marchetti', 'Italy', 'Milan'], ['Arjun Malhotra', 'India', 'Gurugram'], ['Hannah Lindqvist', 'Sweden', 'Stockholm'], ['Vikram Shetty', 'India', 'Mangaluru'], ['Grace Tan', 'Singapore', 'Singapore'], ['Kabir Bhatia', 'India', 'Chandigarh'], ['Emily Carter', 'Australia', 'Sydney'], ['Nisha Iyer', 'India', 'Chennai'],
    ['Thomas Leclerc', 'France', 'Lyon'], ['Farah Qureshi', 'UAE', 'Abu Dhabi'], ['Aditya Nair', 'India', 'Kochi'], ['Olivia Grant', 'Canada', 'Toronto'], ['Karan Oberai', 'India', 'Pune'], ['Yuki Tanaka', 'Japan', 'Osaka'], ['Ishita Dutta', 'India', 'Kolkata'], ['James Holloway', 'United Kingdom', 'Bristol'],
    ['Tara Deshmukh', 'India', 'Nagpur'], ['Noah Fischer', 'Switzerland', 'Zurich'], ['Leela Varma', 'India', 'Hyderabad'], ['Amelia Stone', 'United States', 'Seattle'], ['Dev Khanna', 'India', 'Jaipur'], ['Ingrid Olsen', 'Norway', 'Oslo'], ['Zoya Merchant', 'India', 'Surat'], ['Marco Silva', 'Portugal', 'Lisbon'], ['Reema Al Hadi', 'Qatar', 'Doha'], ['Samuel Wright', 'New Zealand', 'Auckland'], ['Pooja Sethi', 'India', 'Lucknow'], ['Elena Petrova', 'Bulgaria', 'Sofia']];
  var SRC = ['Own website', 'Travel site', 'Own website', 'Phone', 'Travel site', 'Company'];
  var CAT = { food: 'Restaurant', spa: 'Spa', laundry: 'Laundry', car: 'Airport car', other: 'Other' };
  var db;
  function seed() {
    var R = K.rng(4117), ri = function (a, b) { return a + Math.floor(R() * (b - a + 1)); }, pick = function (a) { return a[Math.floor(R() * a.length)]; };
    db = { stays: [], id: 500, inv: 1180, stock: [], log: [] };
    var g = 0;
    ROOMS.forEach(function (r, k) {
      r.hk = 'clean'; var d = -34 + ri(0, 2);
      while (d < 15) {
        var n = ri(1, 4), who, z = 0, src = pick(SRC);
        do { who = G[g++ % G.length]; } while (++z < G.length && db.stays.some(function (o) { return o.guest === who[0] && o.from <= d + n && d <= o.from + o.n; }));
        var s = { id: ++db.id, room: r.no, from: d, n: n, guest: who[0], nat: who[1], city: who[2], src: src, rate: TYPES[r.type].rate, adults: ri(1, 2), st: d + n <= 0 && d + n < 0 ? 'out' : d < 0 ? 'in' : 'due', x: [], pays: [], co: '', tax: '', phone: '', dob: '', idt: '', idn: '', addr: '', email: '', disc: 0 };
        if (s.st !== 'due') { s.idt = who[1] === 'India' ? 'Aadhaar' : 'Passport'; s.idn = String(ri(1000, 9999)); for (var q = d; q < Math.min(d + n, 0); q++) { if (R() < .55) s.x.push({ d: q, c: 'food', t: pick(['Dinner at the lake terrace', 'Breakfast in the room', 'Lunch by the pool']), a: pick([18, 26, 34, 42]) }); if (R() < .16) s.x.push({ d: q, c: pick(['spa', 'laundry', 'car']), t: pick(['One hour massage', 'Laundry, 6 pieces', 'Car from the airport']), a: pick([12, 30, 45]) }); } }
        if (s.st === 'out') { s.no = 'HT-' + (++db.inv); }
        if (s.st === 'in') s.pays.push({ d: d, how: 'Card', a: r2(s.rate) });
        db.stays.push(s); d += n + (R() < .45 ? 0 : ri(1, 2)) ;
      }
    });
    /* the story of this morning */
    db.stays.filter(function (s) { return s.from === 0; }).slice(0, 2).forEach(function (s) { room(s.room).hk = 'dirty'; });
    [[103, 'dirty'], [206, 'dirty'], [302, 'cleaning']].forEach(function (x) { room(x[0]).hk = x[1]; });
    db.stock = [['Bath towels', 'Linen', 'pcs', 96, 80, 5, 'Demo Linen House'], ['Bed sheets, king', 'Linen', 'sets', 38, 48, 14, 'Demo Linen House'], ['Guest soap and shampoo', 'Rooms', 'sets', 64, 120, 1.5, 'Demo Care Supplies'], ['Slippers', 'Rooms', 'pairs', 142, 100, 1, 'Demo Care Supplies'], ['Mineral water, 750 ml', 'Minibar', 'bottles', 210, 180, .5, 'Demo Beverages'], ['Dark chocolate, small', 'Minibar', 'bars', 46, 60, 1.2, 'Demo Beverages'], ['Coffee beans', 'Kitchen', 'kg', 14, 12, 11, 'Demo Kitchen Trade'], ['Basmati rice', 'Kitchen', 'kg', 85, 60, 2, 'Demo Kitchen Trade'], ['Olive oil', 'Kitchen', 'litres', 9, 15, 8, 'Demo Kitchen Trade'], ['Floor cleaner', 'Cleaning', 'litres', 22, 20, 2.5, 'Demo Care Supplies']]
      .map(function (a, i) { return { id: i, name: a[0], grp: a[1], u: a[2], q: a[3], par: a[4], cost: a[5], sup: a[6], ord: 0 }; });
  }
  function room(no) { return ROOMS.find(function (r) { return r.no === +no; }); }
  function stay(id) { return db.stays.find(function (s) { return s.id === +id; }); }
  function clash(no, from, n, ex) { return db.stays.find(function (s) { return s.room === +no && s.id !== ex && s.st !== 'out' && s.from < from + n && from < s.from + s.n; }); }
  function freeRooms(from, n, ex, t) { return ROOMS.filter(function (r) { return r.hk !== 'closed' && (!t || r.type === t) && !clash(r.no, from, n, ex); }); }
  function tonight(d) { return db.stays.filter(function (s) { return s.from <= d && d < s.from + s.n; }); }
  function arr() { return db.stays.filter(function (s) { return s.st === 'due' && s.from === 0; }); }
  function dep() { return db.stays.filter(function (s) { return s.st === 'in' && s.from + s.n <= 0; }); }
  function inh() { return db.stays.filter(function (s) { return s.st === 'in'; }); }
  var HK = { clean: ['Clean', 'ok'], dirty: ['Needs cleaning', 'warn'], cleaning: ['Being cleaned', 'info'], closed: ['Closed for repair', 'bad'] };
  var low = function () { return db.stock.filter(function (i) { return i.q < i.par; }); };
  var typ = function (s) { return TYPES[room(s.room).type].name; };

  function bill(s) {
    var c = K.co(), rate = r2(K.lv(s.rate) * (1 - s.disc / 100)), rows = [{ t: 'Room ' + s.room + ', ' + typ(s), q: K.plural(s.n, 'night') + ' x ' + K.fm(rate), amt: r2(rate * s.n), pct: c.room(rate) }];
    s.x.forEach(function (x) { rows.push({ t: x.t, q: K.ds(x.d), amt: K.lv(x.a), pct: c.other }); });
    var t = K.tax(rows), paid = s.st === 'out' ? t.total : r2(sum(s.pays, function (p) { return K.lv(p.a); }));
    return { rows: rows, t: t, paid: paid, due: Math.max(0, r2(t.total - paid)) };
  }

  /* ---------- screens ---------- */
  function vDesk() {
    var a = arr(), d = dep(), on = tonight(0).length, ready = ROOMS.filter(function (r) { return r.hk === 'clean' && !inh().some(function (s) { return s.room === r.no; }); }).length;
    var dirty = a.filter(function (s) { return room(s.room).hk !== 'clean'; });
    var todo = dirty.map(function (s) { return ['Room ' + s.room + ' is not ready', s.guest + ' arrives today', 'rooms', 'Open rooms']; }).concat(low().slice(0, 2).map(function (i) { return [i.name + ' running low', i.q + ' left, you want ' + i.par, 'stock', 'Open stock']; }));
    return K.head('Good ' + (new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'), K.fmt(0, { weekday: 'long', day: 'numeric', month: 'long' }) + '. Here is the day at the front desk.', '<button class="btn" type="button" data-act="new">' + ic('plus') + 'New booking</button>')
      + K.tip('desk', '<strong>Try this first:</strong> press Check in beside a guest, then let the form fill itself from a sample ID.')
      + K.kpi([['Rooms taken tonight', on + ' of ' + ROOMS.length, Math.round(on / ROOMS.length * 100) + '% full'], ['Still to arrive', a.length, 'today'], ['Still to leave', d.length, 'today'], ['Ready to give out', ready, 'clean and empty']])
      + '<div class="two"><section class="box"><header><h2>Arriving today</h2><span class="tag">' + a.length + '</span></header>' + (a.map(function (s) { var r = room(s.room); return '<div class="li"><span class="no">' + s.room + '</span><div><strong>' + esc(s.guest) + '</strong><span class="m">' + K.plural(s.n, 'night') + ', ' + esc(s.src) + '</span>' + (r.hk !== 'clean' ? ' <span class="tag ' + HK[r.hk][1] + '">' + HK[r.hk][0] + '</span>' : '') + '</div><button class="btn s" type="button" data-act="checkin" data-id="' + s.id + '">Check in</button></div>'; }).join('') || '<p class="empty">Everyone has arrived.</p>') + '</section>'
      + '<div style="display:grid;gap:20px"><section class="box"><header><h2>Leaving today</h2><span class="tag">' + d.length + '</span></header>' + (d.map(function (s) { var b = bill(s); return '<div class="li"><span class="no">' + s.room + '</span><div><strong>' + esc(s.guest) + '</strong><span class="m">' + (b.due ? K.fm(b.due) + ' to pay' : 'Paid') + '</span></div><button class="btn g s" type="button" data-act="bill" data-id="' + s.id + '">Open bill</button></div>'; }).join('') || '<p class="empty">Nobody else leaves today.</p>') + '</section>'
      + '<section class="box"><header><h2>Needs attention</h2></header>' + (todo.map(function (t) { return '<div class="li"><div><strong>' + esc(t[0]) + '</strong><span class="m">' + esc(t[1]) + '</span></div><button class="lk" type="button" data-act="go" data-id="' + t[2] + '">' + t[3] + '</button></div>'; }).join('') || '<p class="empty">Nothing. A calm day.</p>') + '</section></div></div>';
  }

  var cal0 = -2, DAYS = 14;
  function vCal() {
    var hd = '', i; for (i = 0; i < DAYS; i++) { var d = cal0 + i, w = K.day(d).getDay(); hd += '<div class="cd' + (d === 0 ? ' now' : '') + (w === 0 || w === 6 ? ' we' : '') + '"><small>' + K.fmt(d, { weekday: 'short' }) + '</small><b>' + K.day(d).getDate() + '</b></div>'; }
    var body = '', lt = '';
    ROOMS.forEach(function (r) {
      if (r.type !== lt) { lt = r.type; body += '<div class="ct"><img src="/assets/images/demo/hotel-' + TYPES[r.type].img + '.webp" alt="" width="1280" height="720" loading="lazy">' + TYPES[r.type].name + '</div>'; }
      var cells = ''; for (i = 0; i < DAYS; i++) cells += '<button type="button" tabindex="-1" class="cc' + (cal0 + i === 0 ? ' now' : '') + '" data-act="new" data-room="' + r.no + '" data-from="' + (cal0 + i) + '" aria-label="Book room ' + r.no + ' from ' + K.ds(cal0 + i) + '"' + (cal0 + i < 0 ? ' disabled' : '') + '></button>';
      var bars = db.stays.filter(function (s) { return s.room === r.no && s.from + s.n >= cal0 && s.from < cal0 + DAYS; }).map(function (s) {
        var a = Math.max(0, s.from - cal0 + .5), b = Math.min(DAYS, s.from + s.n - cal0 + .5); if (b <= 0 || a >= DAYS) return '';
        return '<button type="button" class="cb ' + s.st + '" style="left:' + a / DAYS * 100 + '%;width:calc(' + (b - a) / DAYS * 100 + '% - 3px)" data-act="stay" data-id="' + s.id + '" title="' + esc(s.guest) + ', ' + K.ds(s.from) + ' to ' + K.ds(s.from + s.n) + '">' + esc(b - a > 1.2 ? s.guest : s.guest.split(' ')[0]) + '</button>';
      }).join('');
      body += '<div class="cr"><div class="cn"><b>' + r.no + '</b><i class="dot ' + r.hk + '" title="' + HK[r.hk][0] + '"></i></div><div class="cl">' + cells + bars + '</div></div>';
    });
    return K.head('Room calendar', 'Every room and every night on one screen. Press an empty square to book it.', '<button class="btn g s" type="button" data-act="cal" data-n="-7">Week before</button><button class="btn g s" type="button" data-act="cal" data-n="0">Today</button><button class="btn g s" type="button" data-act="cal" data-n="7">Week after</button>')
      + '<div class="row"><span class="tag"><i class="lg due"></i>Booked</span><span class="tag"><i class="lg in"></i>In the hotel</span><span class="tag"><i class="lg out"></i>Left</span><span class="hint">The same room cannot be sold twice. Try it.</span></div>'
      + '<section class="box"><div class="cal" tabindex="0" aria-label="Room calendar, scrolls sideways"><div class="cr ch"><div class="cn"></div><div class="cl">' + hd + '</div></div>' + body + '</div></section>';
  }
  K.on('cal', function (d) { cal0 = +d.n ? cal0 + +d.n : -2; K.draw(); });

  function vRooms() {
    var who = {}; inh().forEach(function (s) { who[s.room] = s; });
    var fl = {}; ROOMS.forEach(function (r) { (fl[r.floor] = fl[r.floor] || []).push(r); });
    var c = { clean: 0, dirty: 0, cleaning: 0, closed: 0 }; ROOMS.forEach(function (r) { c[r.hk]++; });
    return K.head('Rooms right now', 'Who is in which room, and what still needs cleaning. Press a room to change it.')
      + K.kpi([['Clean', c.clean], ['Needs cleaning', c.dirty], ['Being cleaned', c.cleaning], ['Closed', c.closed]])
      + Object.keys(fl).reverse().map(function (f) { return '<section><h2 style="margin-bottom:10px">Floor ' + f + '</h2><div class="rg">' + fl[f].map(function (r) { var s = who[r.no]; return '<button type="button" class="rm ' + r.hk + '" data-act="hk" data-no="' + r.no + '"><b>' + r.no + '</b><span>' + (s ? esc(S2(s.guest)) : 'Empty') + '</span><small>' + HK[r.hk][0] + '</small></button>'; }).join('') + '</div></section>'; }).join('');
  }
  function S2(n) { return K.S.role === 'hk' ? 'Guest in room' : n; }
  K.on('hk', function (d) {
    var r = room(d.no), s = inh().find(function (x) { return x.room === r.no; });
    K.sheet('Room ' + r.no, '<img class="shp" src="/assets/images/demo/hotel-' + TYPES[r.type].img + '.webp" alt="' + TYPES[r.type].name + '" width="1280" height="720"><p>' + TYPES[r.type].name + '. ' + TYPES[r.type].beds + '.</p><p>' + (s ? '<strong>' + esc(S2(s.guest)) + '</strong>, until ' + K.fmt(s.from + s.n) : 'Nobody is in this room.') + '</p><div class="row">' + Object.keys(HK).map(function (h) { return '<button type="button" class="btn ' + (r.hk === h ? '' : 'g') + '" data-act="hkset" data-no="' + r.no + '" data-h="' + h + '">' + HK[h][0] + '</button>'; }).join('') + '</div><p class="hint">The housekeeper does this on a phone. The front desk sees it at once.</p>');
  });
  K.on('hkset', function (d) { room(d.no).hk = d.h; K.close(); K.draw(); K.toast('Room ' + d.no + ': ' + HK[d.h][0].toLowerCase() + '.'); });

  var gq = '';
  function vGuests() {
    return K.head('Guest register', 'One card per guest, with only the last four characters of the ID.', '<button class="btn g" type="button" data-act="gcsv">' + ic('down') + 'Download list</button>')
      + '<label class="fl" style="max-width:420px">Find a guest<input type="search" data-change="gq" data-live="1" value="' + esc(gq) + '" placeholder="Name, country or room"></label><section class="box" id="gl">' + gRows() + '</section>';
  }
  function gList() { var q = gq.toLowerCase(); return db.stays.filter(function (s) { return s.idt && (!q || (s.guest + ' ' + s.nat + ' ' + s.room).toLowerCase().indexOf(q) >= 0); }).sort(function (a, b) { return b.from - a.from; }); }
  function gRows() { var l = gList(); return K.table(['Guest', 'From', 'ID', 'Room', 'Stay', ''], l.slice(0, 30).map(function (s) { return '<tr class="go" data-act="stay" data-id="' + s.id + '"><td><strong>' + esc(s.guest) + '</strong></td><td>' + esc(s.city + ', ' + s.nat) + '</td><td>' + esc(s.idt) + ' •••• ' + esc(s.idn) + '</td><td>' + s.room + '</td><td>' + K.ds(s.from) + ' to ' + K.ds(s.from + s.n) + '</td><td>' + (s.st === 'in' ? '<span class="tag ok">In the hotel</span>' : '<span class="tag">Left</span>') + '</td></tr>'; }), 'No guest matches that.') + (l.length > 30 ? '<p class="empty">Showing 30 of ' + l.length + '. Search to find the others.</p>' : ''); }
  K.change('gq', function (v) { gq = v; $('#gl').innerHTML = gRows(); });
  K.on('gcsv', function () { K.csv('guest-register-sample.csv', [['Guest', 'City', 'Country', 'ID type', 'ID last four', 'Room', 'From', 'To']].concat(gList().map(function (s) { return [s.guest, s.city, s.nat, s.idt, s.idn, s.room, K.iso(s.from), K.iso(s.from + s.n)]; }))); });

  function vBills() {
    var open = inh().map(function (s) { return { s: s, b: bill(s) }; }), done = db.stays.filter(function (s) { return s.st === 'out'; }).sort(function (a, b) { return (b.from + b.n) - (a.from + a.n); }).slice(0, 15);
    return K.head('Bills', 'The bill builds itself while the guest stays: room, dinner, spa, tax.')
      + K.kpi([['Open bills', open.length, 'guests in the hotel'], ['Still to collect', K.fm(Math.round(sum(open, function (o) { return o.b.due; })), 0), 'from open bills'], ['Tax', K.co().tax, K.co().name + ', sample rates']])
      + '<section class="box"><header><h2>Open</h2></header>' + K.table(['Room', 'Guest', 'Leaves', '>Total', '>To pay', ''], open.map(function (o) { return '<tr><td><span class="no">' + o.s.room + '</span></td><td><strong>' + esc(o.s.guest) + '</strong></td><td>' + K.ds(o.s.from + o.s.n) + '</td><td class="n">' + K.fm(o.b.t.total) + '</td><td class="n">' + K.fm(o.b.due) + '</td><td class="n"><button class="lk" type="button" data-act="bill" data-id="' + o.s.id + '">Open</button></td></tr>'; })) + '</section>'
      + '<section class="box"><header><h2>Finished invoices</h2></header>' + K.table(['Invoice', 'Guest', 'Date', '>Total', ''], done.map(function (s) { return '<tr><td>' + s.no + '</td><td><strong>' + esc(s.co || s.guest) + '</strong></td><td>' + K.ds(s.from + s.n) + '</td><td class="n">' + K.fm(bill(s).t.total) + '</td><td class="n"><button class="lk" type="button" data-act="bill" data-id="' + s.id + '">Open</button></td></tr>'; })) + '</section>';
  }

  function vStock() {
    var l = low();
    return K.head('Stock', 'Linen, minibar, kitchen and cleaning. Checking a guest out takes the room supplies off the count.', l.length ? '<button class="btn" type="button" data-act="order">' + ic('plus') + 'Order the ' + l.length + ' low items</button>' : '')
      + '<section class="box">' + K.table(['Item', 'Where', '>In stock', 'Level', 'Supplier', ''], db.stock.map(function (i) { return '<tr><td><div class="itm"><img class="th" src="/assets/images/demo/s-' + i.id + '.webp" alt="" width="176" height="176" loading="lazy"><div><strong>' + esc(i.name) + '</strong>' + (i.ord ? '<br><span class="tag info">' + i.ord + ' ' + i.u + ' ordered</span>' : '') + '</div></div></td><td>' + i.grp + '</td><td class="n">' + i.q + ' ' + i.u + '</td><td><div class="bar' + (i.q < i.par ? ' low' : '') + '" title="' + i.q + ' of ' + i.par + ' wanted"><i style="width:' + Math.min(100, i.q / i.par * 100) + '%"></i></div><span class="hint">want ' + i.par + '</span></td><td>' + esc(i.sup) + '</td><td class="n"><button class="lk" type="button" data-act="item" data-id="' + i.id + '">Change</button></td></tr>'; })) + '</section>';
  }
  K.on('order', function () { var l = low(); l.forEach(function (i) { i.ord = Math.ceil((i.par * 1.5 - i.q) / 5) * 5; }); K.draw(); K.toast(K.plural(l.length, 'order') + ' written, one per supplier in the real system.'); });
  K.on('item', function (d) { var i = db.stock[d.id]; K.sheet(i.name, '<p><strong>' + i.q + ' ' + i.u + '</strong> in stock, you want ' + i.par + '.</p><form class="f" data-submit="item" id="itf"><input type="hidden" name="id" value="' + i.id + '"><label class="fl">What happened<select name="w"><option value="in">Delivery arrived</option><option value="out">Given to a department</option><option value="set">Counted again</option></select></label><label class="fl">How many<input name="q" type="number" min="0" max="5000" required value="' + (i.ord || 10) + '"></label></form>', '<button class="btn" type="submit" form="itf">Save</button>'); });
  K.submit('item', function (o) { var i = db.stock[o.id], q = +o.q; if (o.w === 'out' && q > i.q) { K.toast('There are only ' + i.q + ' ' + i.u + '.'); return; } i.q = o.w === 'in' ? i.q + q : o.w === 'out' ? i.q - q : q; if (o.w === 'in') i.ord = 0; K.close(); K.draw(); K.toast(i.name + ': now ' + i.q + ' ' + i.u + '.'); });

  function vReport() {
    var d = [], i; for (i = -30; i < 0; i++) { var t = tonight(i); d.push({ i: i, n: t.length, rev: sum(t, function (s) { return s.rate; }) }); }
    var nights = sum(d, function (x) { return x.n; }), rev = sum(d, function (x) { return x.rev; }), mx = ROOMS.length, by = {}, ex = 0;
    db.stays.forEach(function (s) { for (var q = Math.max(-30, s.from); q < Math.min(0, s.from + s.n); q++) by[s.src] = (by[s.src] || 0) + s.rate; s.x.forEach(function (x) { if (x.d >= -30) ex += x.a; }); });
    var ota = by['Travel site'] || 0;
    return K.head('Owner report', 'The last 30 nights. No spreadsheet, nobody had to prepare it.', '<button class="btn g" type="button" data-act="rcsv">' + ic('down') + 'Download for Excel</button>')
      + K.kpi([['Rooms sold', Math.round(nights / (30 * mx) * 100) + '%', nights + ' room nights'], ['Average room price', K.m0(rev / nights), 'per night sold'], ['Income per room', K.m0(rev / (30 * mx)), 'per night, sold or not'], ['Room income', K.m0(rev), 'in 30 nights'], ['Food, spa and more', K.m0(ex), 'on guest bills']])
      + '<section class="box"><header><h2>Rooms taken each night</h2><span class="hint">out of ' + mx + '</span></header><div class="pad"><div class="chart" role="img" aria-label="Bar chart of rooms taken in the last 30 nights">' + d.map(function (x) { return '<i style="height:' + x.n / mx * 100 + '%" title="' + K.ds(x.i) + ': ' + x.n + ' rooms"></i>'; }).join('') + '</div><div class="axis"><span>' + K.ds(-30) + '</span><span>' + K.ds(-15) + '</span><span>last night</span></div></div></section>'
      + '<div class="two"><section class="box"><header><h2>Where bookings come from</h2></header><div class="pad" style="display:grid;gap:14px">' + Object.keys(by).sort(function (a, b) { return by[b] - by[a]; }).map(function (k) { return '<div><div class="row" style="justify-content:space-between"><strong>' + k + '</strong><span>' + K.m0(by[k]) + '</span></div><div class="bar" style="margin-top:6px"><i style="width:' + by[k] / rev * 100 + '%"></i></div></div>'; }).join('') + '</div></section>'
      + '<section class="box"><header><h2>What travel sites cost</h2></header><div class="pad"><label class="fl">Their commission, in percent<input type="number" min="0" max="40" value="' + comm + '" data-change="comm" data-live="1"></label><p style="margin-top:16px;font-size:1.5rem;font-weight:600" id="cm">' + K.m0(ota * comm / 100) + '</p><p class="hint">in 30 nights, on ' + K.m0(ota) + ' of bookings. Each guest who books on your own page keeps that share in the hotel.</p></div></section></div>';
  }
  var comm = 18;
  K.change('comm', function (v) { comm = Math.max(0, Math.min(40, +v || 0)); var ota = 0; db.stays.forEach(function (s) { if (s.src === 'Travel site') for (var q = Math.max(-30, s.from); q < Math.min(0, s.from + s.n); q++) ota += s.rate; }); $('#cm').textContent = K.m0(ota * comm / 100); });
  K.on('rcsv', function () { var r = [['Night', 'Rooms taken', 'Rooms', 'Room income (' + K.co().cur + ')']]; for (var i = -30; i < 0; i++) { var t = tonight(i); r.push([K.iso(i), t.length, ROOMS.length, K.lv(sum(t, function (s) { return s.rate; }))]); } K.csv('hotel-report-sample.csv', r); });

  /* ---------- the page a guest sees ---------- */
  var bk = { from: 3, n: 2 };
  function vBook() {
    return '<section class="hero"><img src="/assets/images/demo/hotel-palace.webp" alt="Sample palace hotel beside a lake at sunset" width="1280" height="720"><div><h1>' + esc(K.S.name) + '</h1><p>This is what your guest sees on your own website.</p></div></section>'
      + '<form class="box pad bkf" data-submit="find"><label class="fl">Arrive<input type="date" name="from" min="' + K.iso(0) + '" max="' + K.iso(60) + '" value="' + K.iso(bk.from) + '" required></label><label class="fl">Nights<input type="number" name="n" min="1" max="14" value="' + bk.n + '" required></label><button class="btn" type="submit">Show rooms</button></form>'
      + '<div class="rms">' + Object.keys(TYPES).map(function (t) { var f = freeRooms(bk.from, bk.n, 0, t).length, T = TYPES[t]; return '<article class="box"><img src="/assets/images/demo/hotel-' + T.img + '.webp" alt="Sample picture: ' + T.name + '" width="1280" height="720" loading="lazy"><div class="pad"><h2>' + T.name + '</h2><p class="hint">' + T.beds + '</p><p style="margin:10px 0"><strong style="font-size:1.25rem">' + K.m(T.rate) + '</strong> a night' + (K.co().incl ? ', tax included' : ' plus tax') + '</p><div class="row" style="justify-content:space-between"><span class="tag ' + (f > 2 ? 'ok' : f ? 'warn' : 'bad') + '">' + (f ? f + ' free' : 'Full on these nights') + '</span><button class="btn s" type="button" data-act="gbook" data-t="' + t + '"' + (f ? '' : ' disabled') + '>Book</button></div></div></article>'; }).join('') + '</div>';
  }
  K.submit('find', function (o) { bk.from = Math.max(0, K.off(o.from)); bk.n = Math.max(1, Math.min(14, +o.n || 1)); K.draw(); K.toast('Rooms for ' + K.ds(bk.from) + ', ' + K.plural(bk.n, 'night') + '.'); });
  K.on('gbook', function (d) { var T = TYPES[d.t], t = K.tax([{ amt: r2(K.lv(T.rate) * bk.n), pct: K.co().room(K.lv(T.rate)) }]); K.sheet('Book the ' + T.name, '<p>' + K.fmt(bk.from) + ', ' + K.plural(bk.n, 'night') + '. <strong>' + K.fm(t.total) + '</strong> with tax.</p><form class="f" data-submit="gbook" id="gbf"><input type="hidden" name="t" value="' + d.t + '"><label class="fl full">Your name (invent one)<input name="guest" maxlength="40" required></label><label class="fl full">Guests<select name="adults"><option>1</option><option selected>2</option></select></label></form><p class="hint">No payment is taken. This is a demo.</p>', '<button class="btn" type="submit" form="gbf">Book now</button>'); });
  K.submit('gbook', function (o) { var r = freeRooms(bk.from, bk.n, 0, o.t)[0]; if (!r) { K.toast('That room was just taken.'); return; } var s = add(r.no, bk.from, bk.n, o.guest, 'Own website', +o.adults); K.sheet('Booked', '<p><strong>' + esc(s.guest) + '</strong>, thank you. Your room is ready for you on ' + K.fmt(s.from) + '.</p><p>Now look at the hotel side: the front desk already has room ' + r.no + ' blocked. No phone call, no typing it twice.</p>', '<button class="btn" type="button" data-act="seeit" data-from="' + s.from + '">See it in the calendar</button>'); });
  K.on('seeit', function (d) { cal0 = +d.from - 3; K.close(); if (K.role().pages.indexOf('calendar') < 0) K.S.role = 'owner'; K.go('calendar'); });

  /* ---------- booking, stay, check-in, bill ---------- */
  function add(no, from, n, guest, src, ad) { var s = { id: ++db.id, room: +no, from: from, n: n, guest: guest.slice(0, 40), nat: '', city: '', src: src, rate: TYPES[room(no).type].rate, adults: ad || 2, st: 'due', x: [], pays: [], co: '', tax: '', phone: '', dob: '', idt: '', idn: '', addr: '', email: '', disc: 0 }; db.stays.push(s); return s; }
  K.on('new', function (d) {
    var from = d.from != null ? +d.from : 0;
    K.sheet('New booking', '<div id="nberr"></div><form class="f" data-submit="new" id="nbf"><label class="fl full">Guest name<input name="guest" maxlength="40" required placeholder="Invent a name"></label><label class="fl">Arrives<input type="date" name="from" min="' + K.iso(0) + '" value="' + K.iso(from) + '" required></label><label class="fl">Nights<input type="number" name="n" min="1" max="30" value="2" required></label><label class="fl">Room<select name="room">' + ROOMS.map(function (r) { return '<option value="' + r.no + '"' + (r.no === +d.room ? ' selected' : '') + '>' + r.no + ', ' + TYPES[r.type].name + '</option>'; }).join('') + '</select></label><label class="fl">Came through<select name="src"><option>Phone</option><option>Own website</option><option>Travel site</option><option>Company</option><option>Walk-in</option></select></label></form>', '<button class="btn" type="submit" form="nbf">Save booking</button>');
  });
  K.submit('new', function (o) {
    var from = K.off(o.from), n = +o.n, c = clash(o.room, from, n);
    if (c || room(o.room).hk === 'closed') { var f = freeRooms(from, n, 0, room(o.room).type).slice(0, 4); $('#nberr').innerHTML = '<p class="err" role="alert">' + (c ? 'Room ' + o.room + ' is taken: ' + esc(c.guest) + ', ' + K.ds(c.from) + ' to ' + K.ds(c.from + c.n) + '.' : 'Room ' + o.room + ' is closed for repair.') + ' ' + (f.length ? 'Free in the same class: ' + f.map(function (r) { return r.no; }).join(', ') + '.' : 'No room of this class is free on these nights.') + '</p>'; return; }
    var s = add(o.room, from, n, o.guest, o.src); K.close(); if (from === 0) K.draw(); else { cal0 = from - 3; K.go('calendar'); } K.toast('Booked: ' + s.guest + ', room ' + s.room + ', ' + K.ds(from) + '.');
  });
  K.on('stay', function (d) {
    var s = stay(d.id), b = bill(s), mv = s.st === 'out' ? [] : freeRooms(Math.max(0, s.from), s.n + Math.min(0, s.from) || 1, s.id);
    K.sheet(s.guest, '<img class="shp" src="/assets/images/demo/hotel-' + TYPES[room(s.room).type].img + '.webp" alt="' + TYPES[room(s.room).type].name + '" width="1280" height="720"><div class="row"><span class="no">' + s.room + '</span><span class="tag ' + (s.st === 'in' ? 'ok' : s.st === 'due' ? 'info' : '') + '">' + { 'in': 'In the hotel', due: 'Booked', out: 'Left' }[s.st] + '</span></div><p>' + typ(s) + ', ' + K.fmt(s.from) + ' to ' + K.fmt(s.from + s.n) + ', ' + K.plural(s.n, 'night') + '. Booked by: ' + esc(s.src.toLowerCase()) + '.</p>' + (s.idt ? '<p>' + esc(s.idt) + ' •••• ' + esc(s.idn) + (s.city ? ', ' + esc(s.city) : '') + '</p>' : '') + (K.S.role === 'hk' ? '' : '<p>Bill so far: <strong>' + K.fm(b.t.total) + '</strong>' + (b.due ? ', ' + K.fm(b.due) + ' to pay' : '') + '</p>')
      + (s.st !== 'out' && s.from + s.n > 0 ? '<form data-submit="move" class="row"><input type="hidden" name="id" value="' + s.id + '"><label class="fl" style="flex:1">Move to a free room<select name="room">' + mv.map(function (r) { return '<option value="' + r.no + '">' + r.no + ', ' + TYPES[r.type].name + '</option>'; }).join('') + '</select></label><button class="btn g" type="submit" style="align-self:end">Move</button></form>' : ''),
      (s.st === 'due' && s.from === 0 ? '<button class="btn" type="button" data-act="checkin" data-id="' + s.id + '">Check in</button>' : '') + (s.st === 'due' ? '<button class="btn g" type="button" data-act="cancel" data-id="' + s.id + '">Cancel booking</button>' : '<button class="btn" type="button" data-act="bill" data-id="' + s.id + '">Open bill</button>'));
  });
  K.submit('move', function (o) { var s = stay(o.id), a = s.room; if (clash(o.room, Math.max(0, s.from), s.n + Math.min(0, s.from) || 1, s.id)) return; s.room = +o.room; if (s.st === 'in') room(a).hk = 'dirty'; K.close(); K.draw(); K.toast(s.guest + ' moved from ' + a + ' to ' + s.room + '. The agreed price stays.'); });
  K.on('cancel', function (d) { var s = stay(d.id); db.stays.splice(db.stays.indexOf(s), 1); K.close(); K.draw(); K.toast('Cancelled. Room ' + s.room + ' is free again.'); });

  /* check-in: the form fills itself from a sample ID. Only the last four characters are kept. */
  var sig = false;
  function idCard(kind, g) {
    return '<div class="idc" aria-label="Sample ID card"><div class="idh">SAMPLE ' + esc(kind.toUpperCase()) + '<span>not a real document</span></div><div class="idb"><svg viewBox="0 0 60 70" aria-hidden="true"><rect width="60" height="70" rx="5" fill="#DCE5E1"/><circle cx="30" cy="26" r="11" fill="#9DB1AA"/><path d="M9 70c1-17 10-25 21-25s20 8 21 25z" fill="#9DB1AA"/></svg><div><b>' + esc(g.guest) + '</b><span>Born ' + g.dob.split('-').reverse().join('.') + '</span><span>' + esc(g.addr) + '</span><span>•••• •••• ' + g.idn + '</span></div></div><i class="scan"></i></div>';
  }
  K.on('checkin', function (d) {
    var s = stay(d.id), r = room(s.room), c = K.co(); sig = false;
    K.sheet('Check in: room ' + s.room, (r.hk !== 'clean' ? '<p class="err">Room ' + s.room + ' is marked "' + HK[r.hk][0].toLowerCase() + '". You can still fill in the form.</p>' : '')
      + '<section><h2>1. Fill the form from an ID</h2><p class="hint" style="margin:4px 0 10px">Press one. In the real system the guest shows the ID or a QR code. Here it is a made-up card.</p><div class="row">' + c.ids.map(function (k) { return '<button class="btn g s" type="button" data-act="scan" data-k="' + k + '" data-id="' + s.id + '">' + ic('id') + k + '</button>'; }).join('') + '</div><div id="idslot" aria-live="polite"></div></section>'
      + '<form class="f" data-submit="checkin" id="cif"><h2 class="full">2. Check the details</h2><input type="hidden" name="id" value="' + s.id + '"><label class="fl full">Full name<input name="guest" maxlength="40" required value="' + esc(s.guest) + '"></label><label class="fl">Date of birth<input name="dob" type="date"></label><label class="fl">Phone<input name="phone" maxlength="20" inputmode="tel"></label><label class="fl full">Address<input name="addr" maxlength="90"></label><label class="fl">ID type<select name="idt">' + c.ids.map(function (k) { return '<option>' + k + '</option>'; }).join('') + '</select></label><label class="fl">ID, last four only<input name="idn" maxlength="4" pattern="[A-Za-z0-9]{4}" required title="Four letters or digits"></label>'
      + '<label class="chk full"><input type="checkbox" name="bz" data-change="bz"><span>The bill goes to a company</span></label><label class="fl bz" hidden>Company name<input name="co" maxlength="50"></label><label class="fl bz" hidden>' + c.no + '<input name="tax" maxlength="24" placeholder="' + c.eg + '"></label>'
      + '<h2 class="full" style="margin-top:6px">3. Privacy and signature</h2><details class="full"><summary style="min-height:40px;padding:8px 0;font-weight:500">Read the privacy notice</summary><p class="hint">' + esc(K.S.name) + ' uses your name, address and ID to register your stay and to write your bill. We keep only the last four characters of the ID number, never a photocopy. Your details are deleted after the period the law asks for. You can ask to see or correct them at the front desk. (Sample text. Each hotel uses its own, checked by its adviser.)</p></details><label class="chk full"><input type="checkbox" name="ok" required><span>The guest has read the privacy notice and agrees to the registration.</span></label><label class="chk full"><input type="checkbox" name="news"><span>The guest would like offers by email. This one is a choice.</span></label><div class="full"><p class="hint">Sign with a finger or the mouse</p><canvas id="sig" width="560" height="130" aria-label="Signature box"></canvas></div></form>',
      '<button class="btn" type="submit" form="cif">Give the key to room ' + s.room + '</button>', true);
    var cv = $('#sig'), g = cv.getContext('2d'), on = false; g.lineWidth = 2.4; g.lineCap = 'round'; g.strokeStyle = '#14211D';
    var at = function (e) { var b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * cv.width / b.width, (e.clientY - b.top) * cv.height / b.height]; };
    cv.onpointerdown = function (e) { on = true; sig = true; try { cv.setPointerCapture(e.pointerId); } catch (x) { } var p = at(e); g.beginPath(); g.moveTo(p[0], p[1]); }; cv.onpointermove = function (e) { if (!on) return; var p = at(e); g.lineTo(p[0], p[1]); g.stroke(); }; cv.onpointerup = function () { on = false; };
  });
  K.change('bz', function (v, b) { K.$$('.bz').forEach(function (x) { x.hidden = !b.checked; }); });
  K.on('scan', function (d) {
    var s = stay(d.id), R = K.rng(s.id), n = function (a, b) { return a + Math.floor(R() * (b - a + 1)); }, f = $('#cif');
    var g = { guest: f.guest.value || s.guest, dob: n(1962, 1994) + '-0' + n(1, 9) + '-' + n(10, 28), addr: n(4, 90) + ' Garden Road, ' + (s.city || 'Sample City'), idn: String(n(1000, 9999)), phone: K.co().dial + '00000 0' + n(1000, 9999), idt: d.k };
    $('#idslot').innerHTML = idCard(d.k, g);
    setTimeout(function () { if (!document.contains(f)) return; ['guest', 'dob', 'addr', 'idt', 'idn', 'phone'].forEach(function (k, i) { setTimeout(function () { f[k].value = g[k]; f[k].classList.remove('filled'); void f[k].offsetWidth; f[k].classList.add('filled'); }, i * 140); }); K.toast('Six fields filled. Nobody typed anything.'); }, 1100);
  });
  K.submit('checkin', function (o) { var s = stay(o.id); s.guest = o.guest; s.dob = o.dob; s.phone = o.phone; s.addr = o.addr; s.idt = o.idt; s.idn = o.idn; s.co = o.bz ? o.co : ''; s.tax = o.bz ? o.tax : ''; s.st = 'in'; s.signed = sig; K.close(); K.draw(); K.toast(s.guest + ' is in room ' + s.room + '. The bill has started.'); });

  function paper(s) {
    var b = bill(s), c = K.co();
    return '<div class="paper"><div class="ph"><div><b>' + esc(K.S.name) + '</b><small>1 Lake Road, Sample City</small><small>' + c.no + ': ' + c.eg + ' (sample)</small></div><div><b>' + (s.st === 'out' ? 'Invoice' : 'Bill so far') + '</b><small>' + (s.no || 'Gets its number at check-out') + '</small><small>' + K.fmt(s.st === 'out' ? s.from + s.n : 0) + '</small></div></div>'
      + '<div class="to"><div><small>To</small><strong>' + esc(s.co || s.guest) + '</strong>' + (s.co ? '<small>Guest: ' + esc(s.guest) + '</small>' : '') + (s.tax ? '<small>' + c.no + ': ' + esc(s.tax) + '</small>' : '') + (s.addr ? '<small>' + esc(s.addr) + '</small>' : '') + '</div><div><small>Stay</small>' + K.ds(s.from) + ' to ' + K.fmt(s.from + s.n) + '<small>Room ' + s.room + '</small></div></div>'
      + '<div class="tw"><table><thead><tr><th>What</th><th>Details</th><th class="n">' + c.tax + '</th><th class="n">Amount</th></tr></thead><tbody>' + b.rows.map(function (r) { return '<tr><td>' + esc(r.t) + '</td><td>' + esc(r.q) + '</td><td class="n">' + r.pct + '%</td><td class="n">' + K.fm(r.amt, 2) + '</td></tr>'; }).join('') + '</tbody></table></div>'
      + '<div class="sumup"><div><span>' + (c.incl ? 'Before tax' : 'Subtotal') + '</span><span>' + K.fm(b.t.sub, 2) + '</span></div>' + b.t.rows.map(function (r) { return '<div><span>' + r[0] + '</span><span>' + K.fm(r[1], 2) + '</span></div>'; }).join('') + '<div class="t"><span>Total</span><span>' + K.fm(b.t.total, 2) + '</span></div><div><span>Paid</span><span>' + K.fm(b.paid, 2) + '</span></div><div><strong>To pay</strong><strong>' + K.fm(b.due, 2) + '</strong></div></div>'
      + '<p class="smp">SAMPLE. Made with the TechAuditPros hotel demo. Not a tax document. Tax rates are examples and can change.</p></div>';
  }
  K.on('bill', function (d) {
    var s = stay(d.id), b = bill(s), open = s.st === 'in';
    K.sheet('Bill, room ' + s.room, (open ? '<form class="f" data-submit="chg"><input type="hidden" name="id" value="' + s.id + '"><label class="fl">Add to the bill<select name="c">' + Object.keys(CAT).map(function (k) { return '<option value="' + k + '">' + CAT[k] + '</option>'; }).join('') + '</select></label><label class="fl">Amount in ' + K.co().cur + '<input name="a" type="number" min="0.01" step="0.01" max="999999" required></label><button class="btn g full" type="submit">Add</button></form>' : '') + paper(s),
      '<button class="btn g" type="button" data-act="print">' + ic('print') + 'Print or save as PDF</button>' + (open ? (b.due ? '<button class="btn g" type="button" data-act="pay" data-id="' + s.id + '">Take payment</button>' : '') + '<button class="btn" type="button" data-act="out" data-id="' + s.id + '"' + (b.due ? ' disabled title="Take the payment first"' : '') + '>Check out</button>' : ''), true);
  });
  K.submit('chg', function (o) { var s = stay(o.id); s.x.push({ d: 0, c: o.c, t: CAT[o.c], a: +o.a / K.co().mul }); K.draw(); re(s.id); K.toast(CAT[o.c] + ' added to room ' + s.room + '.'); });
  function re(id) { var b = document.createElement('button'); b.dataset.act = 'bill'; b.dataset.id = id; document.body.appendChild(b); b.click(); b.remove(); }
  K.on('pay', function (d) { var s = stay(d.id), b = bill(s); K.sheet('Take payment', '<p>To pay: <strong>' + K.fm(b.due) + '</strong></p><form class="f" data-submit="pay" id="pf"><input type="hidden" name="id" value="' + s.id + '"><label class="fl">Amount in ' + K.co().cur + '<input name="a" type="number" step="0.01" min="0.01" max="' + b.due + '" value="' + b.due + '" required></label><label class="fl">How<select name="how"><option>Card</option>' + (K.S.country === 'IN' ? '<option>UPI</option>' : '') + '<option>Cash</option><option>Bank transfer</option></select></label></form><p class="hint">Two people can share a bill: take one part, then the other.</p>', '<button class="btn" type="submit" form="pf">Payment received</button>'); });
  K.submit('pay', function (o) { var s = stay(o.id), b = bill(s); s.pays.push({ d: 0, how: o.how, a: Math.min(+o.a, b.due) / K.co().mul }); K.draw(); re(s.id); K.toast('Payment saved: ' + o.how + '.'); });
  K.on('out', function (d) {
    var s = stay(d.id); s.st = 'out'; if (s.from + s.n > 0) s.n = Math.max(1, -s.from || 1); s.no = 'HT-' + (++db.inv); room(s.room).hk = 'dirty';
    [[0, 2], [1, 1], [2, 2], [3, 2]].forEach(function (x) { db.stock[x[0]].q = Math.max(0, db.stock[x[0]].q - x[1]); });
    K.draw(); re(s.id); K.toast('Invoice ' + s.no + ' is written. Housekeeping sees room ' + s.room + '. Towels, sheets and soap are off the stock.');
  });

  K.start({
    key: 'hotel', name: 'Demo Lake Palace', sub: 'Hotel system', icon: 'bed', color: '#1F5C4D', cta: '/demo/hotel-management-software/#talk', init: seed,
    pages: [
      { id: 'desk', label: 'Front desk', short: 'Today', icon: 'home', view: vDesk, count: function () { return arr().length; } },
      { id: 'calendar', label: 'Room calendar', short: 'Calendar', icon: 'cal', view: vCal },
      { id: 'rooms', label: 'Rooms right now', short: 'Rooms', icon: 'bed', view: vRooms },
      { id: 'guests', label: 'Guest register', short: 'Guests', icon: 'users', view: vGuests },
      { id: 'bills', label: 'Bills and invoices', short: 'Bills', icon: 'bill', view: vBills },
      { id: 'stock', label: 'Stock', short: 'Stock', icon: 'box', view: vStock, count: function () { return low().length; } },
      { id: 'report', label: 'Owner report', short: 'Report', icon: 'chart', view: vReport },
      { id: 'book', label: 'Guest booking page', short: 'Book', icon: 'globe', view: vBook }
    ],
    roles: [{ id: 'owner', role: 'Owner', pages: ['desk', 'calendar', 'rooms', 'guests', 'bills', 'stock', 'report', 'book'] }, { id: 'desk', role: 'Front desk', pages: ['desk', 'calendar', 'rooms', 'guests', 'bills', 'book'] }, { id: 'hk', role: 'Housekeeper', pages: ['rooms', 'stock'] }, { id: 'guest', role: 'Guest', pages: ['book'] }]
  });
})();
