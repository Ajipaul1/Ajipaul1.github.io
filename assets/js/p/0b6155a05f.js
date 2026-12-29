(function () {
  var t = document.getElementById('esi-t'), k = document.getElementById('esi-k'), c = document.getElementById('esi-c'), r = document.getElementById('esi-r');
  function amt(n) { return n >= 100 ? (Math.round(n) / 100).toLocaleString('en-IN') + ' crore rupees' : n.toLocaleString('en-IN') + ' lakh rupees'; }
  function li(cls, head, text) { return '<li><strong class="' + cls + '">' + head + '</strong> ' + text + '</li>'; }
  function run() {
    var v = parseFloat(t.value);
    if (!(v > 0)) { r.innerHTML = '<p>Enter your yearly turnover in lakh rupees. For example, type 180 for 1.8 crore rupees.</p>'; return; }
    var goods = k.value === 'g', low = c.value === 'lo', o = [];
    var reg = goods ? 40 : 20, comp = goods ? 150 : 50, pres = low ? 300 : 200, aud = low ? 1000 : 100;
    o.push(v > reg
      ? li('esi-y', 'GST registration: crossed.', 'The limit is ' + amt(reg) + (goods ? ' for a business that sells only goods' : ' for services, or goods and services') + '. The software must issue tax invoices and keep the accounts that section 35 lists.')
      : li('esi-n', 'GST registration: not yet.', 'The limit is ' + amt(reg) + '. A taxable sale to another State can bring registration at any turnover.'));
    o.push(v <= comp
      ? li('esi-n', 'Composition levy: still open.', 'The turnover of the last financial year must be within ' + amt(comp) + ', with no sales to other States. You then collect no tax from customers and take no input tax credit.')
      : li('esi-y', 'Composition levy: closed.', 'You are above ' + amt(comp) + '. The software must handle regular tax invoices and input tax credit.'));
    o.push(v > 25
      ? li('esi-y', 'Books of account: turnover line crossed.', 'Section 62 of the Income-tax Act, 2025 sets 10 lakh rupees, or 25 lakh rupees for an individual or a Hindu undivided family. Ask your accountant how this works with the presumptive scheme.')
      : (v > 10
        ? li('esi-y', 'Books of account: turnover line crossed for most.', 'Section 62 sets 10 lakh rupees, or 25 lakh rupees for an individual or a Hindu undivided family.')
        : li('esi-n', 'Books of account: below the turnover limit.', 'The limit is 10 lakh rupees. There is an income test as well.')));
    o.push(v <= pres
      ? li('esi-n', 'Presumptive scheme: still open.', 'The limit is ' + amt(pres) + ', for an individual, a Hindu undivided family or a firm that is not a limited liability partnership. The software must split receipts into bank or online, and cash.')
      : li('esi-y', 'Presumptive scheme: closed.', 'You are above ' + amt(pres) + '. Profit is worked out from full books of account.'));
    o.push(v > aud
      ? li('esi-y', 'Tax audit: crossed.', 'The limit is ' + amt(aud) + (v <= pres ? ', unless profit is declared under the presumptive scheme' : '') + '. An accountant audits the accounts, so every entry needs its bill behind it.')
      : li('esi-n', 'Tax audit: not yet.', 'The limit is ' + amt(aud) + (low ? ', because your cash share is 5% or less.' : '. It becomes 10 crore rupees if cash is 5% or less of receipts and of payments.')));
    o.push(v > 500
      ? li('esi-y', 'E-invoices: crossed.', 'Above 5 crore rupees, invoices to other businesses go to the Invoice Registration Portal, and invoices carry 6-digit HSN codes.')
      : li('esi-n', 'E-invoices: not yet.', 'They start above 5 crore rupees. Until then invoices carry 4-digit HSN codes.'));
    var cls = v <= 1000 ? 'micro (turnover up to 10 crore rupees)' : (v <= 10000 ? 'small (turnover up to 100 crore rupees)' : (v <= 50000 ? 'medium (turnover up to 500 crore rupees)' : ''));
    o.push(li('esi-n', 'Enterprise class by turnover:', cls ? cls + '. The class also depends on investment.' : 'above the medium limit of 500 crore rupees.'));
    if (!goods && v > 50) o.push(li('esi-y', 'If your work is a profession:', 'the tax audit limit is 50 lakh rupees of gross receipts.'));
    r.innerHTML = '<p>At a turnover of ' + amt(v) + ' a year:</p><ul>' + o.join('') + '</ul>';
  }
  t.addEventListener('input', run); k.addEventListener('change', run); c.addEventListener('change', run); run();
})();
