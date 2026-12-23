(function () {
  var box = document.getElementById('gd'), out = document.getElementById('gd-r'), a = {};
  var OFF = { a: 0, b: 1, c: 2, m: 0, n: 0 }, BASE = {"s":4,"u":7,"a":10};
  var NOTE = {"4":"Good Friday is 26 March and Easter Monday is 29 March in England and Wales: four quiet days for the rehearsal in the week before. The new tax year begins on Tuesday 6 April.","5":"It is a Saturday, and Monday 3 May is a bank holiday in England and Wales. That gives three days to load and check before the first working day, Tuesday 4 May.","6":"Monday 31 May is a bank holiday in England and Wales, so a three-day weekend ends on the evening before.","7":"No bank holiday is near. Use the weekend of 26 and 27 June for the rehearsal, and check who is away in July.","8":"It is a Sunday. Load on Saturday 31 July and open on Monday 2 August, which is a bank holiday in Scotland. Check who is away before you commit.","9":"Monday 30 August is a bank holiday in England and Wales: a three-day weekend, two days before.","10":"It is a Friday: one working day in the new system, then a weekend to fix what it showed.","11":"It is a Monday, with a whole weekend before it for the load. If Christmas is your busy season, finish testing in September.","12":"It is a Wednesday in the busiest month for many firms, and 27 and 28 December are bank holidays. If December is your peak, take the period start before it or after it."}, PAY = {"m":["Finish a pay month in the old payroll and send its FPS on or before payday. Load every year-to-date figure before the first pay run in the new system. If the old payroll IDs cannot be kept, put Yes in the payroll ID changed indicator on the first FPS.","Let the old payroll finish the tax year, which ends on 5 April, and send its final FPS on or before the last payday. Run the first payday of the new tax year in the new system, where the year-to-date figures begin again. P60s are due by 31 May, and the payroll ID rule still applies if the IDs change."],"w":["Weekly or fortnightly pay leaves only days between runs. Move payroll straight after a pay run, load the year-to-date figures the same day and send the next FPS on or before payday. If the payroll IDs change, put Yes in the payroll ID changed indicator.","Send the last FPS of the tax year from the old payroll, on or before the last payday up to 5 April. Start the new system with the first pay run after that date, when the year-to-date figures begin again. P60s are due by 31 May, and the payroll ID rule still applies if the IDs change."],"o":["Payroll stays in its own software, so nothing changes with HMRC on the day. Agree how the wage totals of each pay run will reach the new accounts.","Payroll stays in its own software, so nothing changes with HMRC on the day. Agree how the wage totals of each pay run will reach the new accounts, starting with the first run of the new tax year after 5 April."]};
  var MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function d(m, day) { return new Date(Date.UTC(2027, m - 1, day)); }
  function f(x, wd) { return (wd ? DN[x.getUTCDay()] + ' ' : '') + x.getUTCDate() + ' ' + MN[x.getUTCMonth()] + ' ' + x.getUTCFullYear(); }
  function li(h, t) { return '<li><span>' + h + '</span>' + t + '</li>'; }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    var left = 3 - Object.keys(a).length;
    if (left > 0) { out.innerHTML = '<b class="t">' + (left === 1 ? 'One more answer.' : 'Two more answers.') + '</b><p>Choose one in each row.</p>'; return; }
    var m = BASE[a.w] + OFF[a.v], q = a.v === 'm' ? 1 : 3, three = f(d(m, 1), 1) + ', ' + f(d(m + 1, 1), 1) + ' and ' + f(d(m + 2, 1), 1);
    var why, one, last, check;
    if (a.v === 'n') {
      why = 'With no VAT periods to respect, the 1st of any month keeps the opening balances simple. In these months that means ' + three + '. The first is shown.';
      one = li('VAT', 'There is no VAT return to plan around. If you register later, VAT records begin on that day, so ask to see where the VAT rate of each line is set.');
      last = li('Opening balances', 'Ask your accountant to agree what customers owe, what you owe suppliers and the value of stock as at ' + f(d(m, 0)) + '.');
      check = 'the day with your accountant, and your own busy weeks.';
    } else {
      why = a.v === 'm' ? 'With monthly returns, every 1st starts a VAT period. In these months that means ' + three + '. The first is shown.' : 'It is the first day of one of your VAT periods, so no VAT return is split between two systems.';
      one = li('Last VAT return from the old system', 'It covers the period to ' + f(d(m, 0)) + ' and is usually due by ' + f(d(m + 1, 7)) + ', one calendar month and 7 days after the period ends.');
      last = li('First VAT return from the new system', 'It covers the period to ' + f(d(m + q, 0)) + ' and is usually due by ' + f(d(m + q + 1, 7)) + '. Grant the new software its authority with HMRC before then. The authority lasts 18 months.');
      check = 'the period dates in your VAT online account, and the day itself with your accountant.';
    }
    out.innerHTML = '<b class="t"><em>Your go-live day</em>' + f(d(m, 1), 1) + '</b><p>' + why + ' ' + NOTE[m] + '</p><ol>' + one +
      li('Payroll', PAY[a.p][m === 4 ? 1 : 0]) + last + '</ol><p class="pf"><strong>Check first:</strong> ' + check + '</p>';
  });
})();
