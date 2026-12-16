/* Shared parts of the TechAuditPros live demos: menu, side sheets, countries and tax, tables, printing.
   No backend. Nothing typed in a demo leaves the browser. */
(function () {
  'use strict';
  var K = window.K = {};
  var $ = K.$ = function (s, r) { return (r || document).querySelector(s); };
  K.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = K.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  K.sum = function (a, f) { return a.reduce(function (t, x) { return t + f(x); }, 0); };
  var r2 = K.r2 = function (n) { return Math.round((n + Number.EPSILON) * 100) / 100; };
  K.plural = function (n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); };
  K.rng = function (a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

  /* dates are whole days from today: 0 = today */
  var n0 = new Date(), T0 = new Date(n0.getFullYear(), n0.getMonth(), n0.getDate());
  K.day = function (n) { return new Date(T0.getFullYear(), T0.getMonth(), T0.getDate() + n); };
  K.fmt = function (n, o) { return K.day(n).toLocaleDateString('en-GB', o || { day: 'numeric', month: 'short', year: 'numeric' }); };
  K.ds = function (n) { return K.fmt(n, { day: 'numeric', month: 'short' }); };
  K.iso = function (n) { var d = K.day(n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  K.off = function (iso) { var p = iso.split('-'); return Math.round((new Date(+p[0], p[1] - 1, +p[2]) - T0) / 864e5); };

  var P = {
    home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', cal: 'M4 6h16v14H4zM4 10h16M8 3.5v4M16 3.5v4', bed: 'M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-8v6M6.5 11.5h.01', users: 'M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7zM2.5 20c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .7 3.5 2.4 3.5 5.2',
    bill: 'M6 3.5h12v17l-3-1.8-3 1.8-3-1.8-3 1.8zM9 8h6M9 12h6', box: 'M3.5 8L12 3.5 20.5 8v8L12 20.5 3.5 16zM3.5 8L12 12.5 20.5 8M12 12.5v8', chart: 'M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3', globe: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
    x: 'M6 6l12 12M18 6L6 18', plus: 'M12 5v14M5 12h14', check: 'M5 12.5l4.5 4.5L19 7.5', print: 'M7 9V4h10v5M7 17H5a1 1 0 0 1-1-1v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1h-2M7 14h10v6H7z', brush: 'M12 3a9 9 0 1 0 0 18c1.2 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.2A3.8 3.8 0 0 0 21 10.6C21 6.4 17 3 12 3zM7.5 11.5h.01M9.5 7.5h.01M14.5 7h.01',
    phone: 'M6 3.5h3l1.5 5-2 1.5a12 12 0 0 0 5.500 5.500l1.500-2 5 1.500v3a2 2 0 0 1-2.200 2A17 17 0 0 1 4 5.700 2 2 0 0 1 6 3.500z', link: 'M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1', send: 'M4 12l16-8-6 16-3-7z', down: 'M12 4v11M7.5 10.500L12 15l4.500-4.500M5 19h14', tag: 'M4 4h8l8 8-8 8-8-8zM8 8h.01', id: 'M3 5h18v14H3zM8 12a2 2 0 1 0 0-4a2 2 0 0 0 0 4zM5.500 16c.3-1.700 1.300-2.500 2.500-2.500s2.200.8 2.500 2.500M14 9.500h4M14 13h4'
  };
  var ic = K.ic = function (n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + P[n] + '"/></svg>'; };

  /* Countries: money, and SAMPLE tax settings. mul turns the demo's base prices into local prices.
     room(localPricePerNight) gives the tax percent for a hotel room; other = everything else. incl = prices shown already include the tax. */
  K.C = {
    IN: { name: 'India', cur: 'INR', loc: 'en-IN', mul: 60, tax: 'GST', split: ['CGST', 'SGST'], room: function (p) { return p > 7500 ? 18 : 5; }, other: 18, no: 'GSTIN', eg: '08AAAAA0000A1Z5', ids: ['Aadhaar', 'Passport', 'Driving licence'], dial: '+91 ' },
    AE: { name: 'UAE', cur: 'AED', loc: 'en-AE', mul: 3.6, tax: 'VAT', room: function () { return 5; }, other: 5, no: 'TRN', eg: '100000000000003', ids: ['Emirates ID', 'Passport', 'Driving licence'], dial: '+971 ' },
    GB: { name: 'United Kingdom', cur: 'GBP', loc: 'en-GB', mul: .8, tax: 'VAT', incl: true, room: function () { return 20; }, other: 20, no: 'VAT number', eg: 'GB000000000', ids: ['Passport', 'Driving licence'], dial: '+44 ' },
    US: { name: 'United States', cur: 'USD', loc: 'en-US', mul: 1, tax: 'Tax', room: function () { return 12; }, other: 8, no: 'Tax ID', eg: '00-0000000', ids: ['Driving licence', 'Passport'], dial: '+1 ' },
    AU: { name: 'Australia', cur: 'AUD', loc: 'en-AU', mul: 1.5, tax: 'GST', incl: true, room: function () { return 10; }, other: 10, no: 'ABN', eg: '00 000 000 000', ids: ['Passport', 'Driving licence'], dial: '+61 ' },
    CA: { name: 'Canada', cur: 'CAD', loc: 'en-CA', mul: 1.4, tax: 'HST', room: function () { return 13; }, other: 13, no: 'GST/HST number', eg: '000000000 RT0000', ids: ['Passport', 'Driving licence'], dial: '+1 ' }
  };
  var S = K.S = {}, cfg = null;
  K.co = function () { return K.C[S.country]; };
  K.lv = function (base) { return r2(base * K.co().mul); };                       // base price -> local value
  K.fm = function (v, dp) { var c = K.co(); return new Intl.NumberFormat(c.loc, { style: 'currency', currency: c.cur, minimumFractionDigits: dp == null ? (v % 1 ? 2 : 0) : dp, maximumFractionDigits: dp == null ? 2 : dp }).format(v); };
  K.m = function (base) { return K.fm(K.lv(base)); };
  K.m0 = function (base) { return K.fm(Math.round(K.lv(base)), 0); };
  /* lines: [{amt: local amount, pct}] -> subtotal, tax rows, total (works for prices with and without tax) */
  K.tax = function (lines) {
    var c = K.co(), by = {}, sub = 0, total = 0;
    lines.forEach(function (l) { var t = c.incl ? l.amt * l.pct / (100 + l.pct) : l.amt * l.pct / 100; by[l.pct] = (by[l.pct] || 0) + t; sub += c.incl ? l.amt - t : l.amt; });
    var rows = [], all = 0;
    Object.keys(by).sort(function (a, b) { return a - b; }).forEach(function (p) {
      if (c.split) { var h = r2(by[p] / 2); c.split.forEach(function (n) { rows.push([n + ' ' + p / 2 + '%', h]); all += h; }); } else { var t = r2(by[p]); rows.push([c.tax + ' ' + p + '%', t]); all += t; }
    });
    sub = r2(sub); total = c.incl ? r2(K.sum(lines, function (l) { return l.amt; })) : r2(sub + all);
    return { sub: sub, rows: rows, total: total };
  };

  /* colour */
  function hex(c) { return [1, 3, 5].map(function (i) { return parseInt(c.slice(i, i + 2), 16); }); }
  function mix(c, to, k) { var a = hex(c), b = hex(to); return '#' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0'); }).join(''); }
  function paint() { var s = document.documentElement.style; s.setProperty('--a', S.color); s.setProperty('--a-d', mix(S.color, '#000000', .24)); s.setProperty('--a-w', mix(S.color, '#ffffff', .9)); }
  var SW = ['#1F5C4D', '#2747C7', '#7A2E3A', '#8A5A12', '#0F5E7D', '#5B3A8C', '#B4420F', '#2B2F36'];
  function save() { try { localStorage.setItem('tapdemo.' + cfg.key, JSON.stringify(S)); } catch (e) { } }

  /* events */
  var acts = {}, subs = {}, chg = {};
  K.on = function (n, f) { acts[n] = f; }; K.submit = function (n, f) { subs[n] = f; }; K.change = function (n, f) { chg[n] = f; };
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-act]'); if (b && acts[b.dataset.act]) { acts[b.dataset.act](b.dataset, b, e); } else if (e.target.classList && e.target.classList.contains('sc')) K.close(); });
  document.addEventListener('submit', function (e) { var f = e.target.closest('form[data-submit]'); if (!f) return; e.preventDefault(); var o = {}; new FormData(f).forEach(function (v, k) { o[k] = typeof v === 'string' ? v.trim() : v; }); subs[f.dataset.submit](o, f); });
  function ch(e) { var b = e.target.closest('[data-change]'); if (b && chg[b.dataset.change] && (e.type === 'change') !== (b.dataset.live === '1')) chg[b.dataset.change](b.value, b); }
  document.addEventListener('change', ch); document.addEventListener('input', ch);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') K.close(); });

  /* side sheet */
  var last = null;
  K.sheet = function (title, body, foot, wide) {
    if (!$('#sheet').innerHTML) last = document.activeElement;
    $('#sheet').innerHTML = '<div class="sc"><section class="sh' + (wide ? ' wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><header><h2>' + esc(title) + '</h2><button type="button" data-act="close" aria-label="Close">' + ic('x') + '</button></header><div class="bd">' + body + '</div>' + (foot ? '<footer>' + foot + '</footer>' : '') + '</section></div>';
    document.body.classList.add('lock'); var c = $('#sheet header button'); if (c) c.focus({ preventScroll: true });
  };
  K.close = function () { if (!$('#sheet') || !$('#sheet').innerHTML) return; $('#sheet').innerHTML = ''; document.body.classList.remove('lock'); if (last && last.focus && document.contains(last)) last.focus({ preventScroll: true }); if (K.onclose) K.onclose(); };
  acts.close = K.close;
  K.toast = function (t) { $('#toasts').innerHTML = ''; var d = document.createElement('div'); d.className = 'toast'; d.textContent = t; $('#toasts').appendChild(d); setTimeout(function () { d.remove(); }, 4200); };
  acts.print = function () { window.print(); };
  K.csv = function (name, rows) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + rows.map(function (r) { return r.map(function (c) { c = String(c); if (/^[=+\-@]/.test(c) && isNaN(c)) c = "'" + c; return '"' + c.replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n')], { type: 'text/csv' })); a.download = name; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000); };
  K.table = function (heads, rows, none) { return rows.length ? '<div class="tw"><table><thead><tr>' + heads.map(function (h) { var n = h[0] === '>'; return '<th' + (n ? ' class="n"' : '') + '>' + esc(n ? h.slice(1) : h) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.join('') + '</tbody></table></div>' : '<p class="empty">' + esc(none || 'Nothing here yet.') + '</p>'; };
  K.kpi = function (a) { return '<div class="kpi">' + a.map(function (x) { return '<div><span>' + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b><small>' + esc(x[2] || '') + '</small></div>'; }).join('') + '</div>'; };
  K.head = function (t, p, btns) { return '<div class="vh"><div><h1>' + esc(t) + '</h1><p>' + esc(p) + '</p></div><div class="row">' + (btns || '') + '</div></div>'; };
  K.tip = function (id, t) { return K.tips[id] ? '' : '<div class="tip"><p>' + t + '</p><button type="button" data-act="tip" data-id="' + id + '" aria-label="Hide this tip">' + ic('x') + '</button></div>'; };
  K.tips = {}; acts.tip = function (d) { K.tips[d.id] = 1; K.draw(); };

  /* the frame around every demo */
  var route = '';
  K.role = function () { return cfg.roles.find(function (r) { return r.id === S.role; }); };
  K.go = function (id) { if (K.role().pages.indexOf(id) < 0) id = K.role().pages[0]; route = id; try { history.replaceState(null, '', '#' + id); } catch (e) { } K.draw(); window.scrollTo(0, 0); };
  acts.go = function (d) { K.close(); K.go(d.id); };
  function nav(short) { return K.role().pages.map(function (id) { var p = cfg.pages.find(function (x) { return x.id === id; }), n = !short && p.count ? p.count() : 0; return '<button type="button" data-act="go" data-id="' + id + '"' + (id === route ? ' class="on" aria-current="page"' : '') + '>' + ic(p.icon) + '<span>' + esc(short ? p.short || p.label : p.label) + '</span>' + (n ? '<b>' + n + '</b>' : '') + '</button>'; }).join(''); }
  function mark() { return '<div class="mark"><i>' + ic(cfg.icon) + '</i><span>' + esc(S.name) + '<small>' + esc(cfg.sub) + '</small></span></div>'; }
  K.draw = function () {
    var p = cfg.pages.find(function (x) { return x.id === route; });
    $('#side').innerHTML = mark() + '<nav aria-label="Main menu">' + nav(false) + '</nav><p>Sample data, made-up people. Nothing you type here leaves your browser.</p>';
    $('#top').innerHTML = mark() + '<label class="pick">' + ic('users') + '<span>View as</span><select data-change="role">' + cfg.roles.map(function (r) { return '<option value="' + r.id + '"' + (r.id === S.role ? ' selected' : '') + '>' + esc(r.role) + '</option>'; }).join('') + '</select></label>'
      + '<label class="pick">' + ic('globe') + '<span>Country</span><select data-change="country">' + Object.keys(K.C).map(function (c) { return '<option value="' + c + '"' + (c === S.country ? ' selected' : '') + '>' + esc(K.C[c].name) + '</option>'; }).join('') + '</select></label><span class="sp"></span>'
      + '<button type="button" class="btn g s" data-act="look">' + ic('brush') + 'Make it yours</button><a class="btn s" target="_top" href="' + cfg.cta + '">Get one like this</a>';
    $('#tabbar').innerHTML = nav(true);
    $('#view').innerHTML = p.view(); if (p.after) p.after();
  };
  chg.role = function (v) { S.role = v; save(); K.go(route); K.toast('You now see what the ' + K.role().role.toLowerCase() + ' sees.'); };
  chg.country = function (v) { S.country = v; save(); K.draw(); K.toast('Money and tax now follow ' + K.co().name + '. Tax rates here are samples.'); };
  acts.look = function () {
    K.sheet('Make it yours', '<form class="f" data-submit="look" id="lookf"><label class="fl full">Name of your business<input name="name" maxlength="40" value="' + esc(S.name) + '" required></label><div class="full"><p class="hint" style="margin-bottom:10px">Your colour</p><div class="sw">' + SW.map(function (c, i) { return '<button type="button" data-act="col" data-c="' + c + '" aria-label="Colour ' + (i + 1) + '" style="background:' + c + '"' + (c === S.color ? ' class="on"' : '') + '></button>'; }).join('') + '</div></div></form><p class="hint">The name and colour change on every screen and on the printed documents, in this browser only.</p>',
      '<button class="btn g" type="button" data-act="reset">Start again</button><button class="btn" type="submit" form="lookf">Use this look</button>');
  };
  acts.col = function (d, b) { S.color = d.c; paint(); save(); K.$$('.sw button').forEach(function (x) { x.classList.toggle('on', x === b); }); };
  subs.look = function (o) { S.name = o.name.slice(0, 40) || cfg.name; save(); K.close(); K.draw(); K.toast('Now it says ' + S.name + '.'); };
  acts.reset = function () { try { localStorage.removeItem('tapdemo.' + cfg.key); } catch (e) { } if (cfg.reset) cfg.reset(); location.reload(); };

  K.setup = function (c) {
    cfg = c; var st = {}; try { st = JSON.parse(localStorage.getItem('tapdemo.' + c.key) || '{}') || {}; } catch (e) { }
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { }
    var guess = /Kolkata|Calcutta/.test(tz) ? 'IN' : /Dubai|Riyadh|Qatar|Muscat/.test(tz) ? 'AE' : /London|Dublin|Belfast/.test(tz) ? 'GB' : /Australia|Auckland/.test(tz) ? 'AU' : /Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina/.test(tz) ? 'CA' : 'US';
    S.name = String(st.name || c.name).slice(0, 40); S.color = /^#[0-9a-f]{6}$/i.test(st.color) ? st.color : c.color; S.country = K.C[st.country] ? st.country : guess; S.role = c.roles.some(function (r) { return r.id === st.role; }) ? st.role : c.roles[0].id;
    paint(); if (c.layout) document.body.classList.add(c.layout);
  };
  K.start = function (c) {
    K.setup(c); if (c.init) c.init();
    document.body.insertAdjacentHTML('afterbegin', '<div class="k"><aside class="side" id="side"></aside><div><header class="top" id="top"></header><main class="view" id="view"></main></div></div><nav class="tabbar" id="tabbar" aria-label="Quick menu"></nav><div id="sheet"></div><div class="toasts" id="toasts" role="status"></div>');
    K.go((location.hash || '').slice(1) || K.role().pages[0]);
  };
})();
