(function () {
  var box = document.getElementById('bb'), out = document.getElementById('bb-r'), L = {"m":"Licence: ask your emirate's economic department to confirm that your commercial licence includes e-commerce activity.","f":"Licence: it comes from your free zone authority. Selling directly on the mainland may need a local distributor or further approvals.","n":"Licence first: selling online needs the appropriate licence. Some emirates issue a separate e-commerce licence."}, N = [["pub","Arabic: product details, terms, payment and warranty are ready in Arabic as well as English.","Every order produces a dated invoice in Arabic with our trade name, our address, the goods, the quantity and the price.","Products and orders as files that open in a spreadsheet."],["trade","E-invoicing: ask your accountant which date is yours. Revenue under 50 million dirhams means an Accredited Service Provider by 31 March 2027 and e-invoices by 1 July 2027.","Each trade customer has a login, a price list of their own and a button that repeats an order. Invoice data leaves the system as structured data, not only as a PDF.","A written description of the invoice link, clear enough for another developer."],["pay","Payment account: opened by you, in the name of the company.","Card details are typed on the page of the payment provider. Our site never stores them.","The owner login of the payment account, with the developer's access removed or reduced."],["login","Personal data: name the person who answers when a customer asks to correct their details or to stop their use.","Each customer sees only their own orders and invoices. Test it by trying to open the order of another customer.","A list of everybody with office access, and what each of them may do."],["sub","Terms: the subscription terms are written down in Arabic and English before the first charge.","Customers can pause, skip or cancel by themselves, and they see the date and the amount of the next charge.","The list of active subscriptions with their next dates, as a file."],["link","Systems: ask the maker of your stock or accounts program which connections it offers.","Name the one system that is right about stock and prices, and say what the site shows when the link is down.","Every connection described on one page: what it sends, how often, and where its keys are kept."]], first = out.innerHTML, lic = '', on = {}, txt = '';
  function part(h, x) {
    txt += '\n' + h.toUpperCase() + '\n' + x.map(function (y) { return '- ' + y; }).join('\n') + '\n';
    return '<h4>' + h + '</h4><ul>' + x.map(function (y) { return '<li>' + y + '</li>'; }).join('') + '</ul>';
  }
  function draw() {
    var p = N.filter(function (x) { return on[x[0]]; });
    if (!lic && !p.length) { out.innerHTML = first; return; }
    if (!lic) { out.innerHTML = '<b class="t">One more answer.</b><p>Tell us where the company is licensed, in the first row.</p>'; return; }
    var sell = on.pub || on.trade || on.pay || on.sub, pre = [L[lic]], br = [], take = ['The complete code in a store that you own, with the steps to run it.', 'Hosting in your name, and a backup you have watched being restored.'];
    if (sell) pre.push('TDRA: ask for the no-objection certificate for online activity.');
    pre.push('Domain: registered to your company, with your own email address on the record.');
    if (sell) pre.push('VAT: registration is required once taxable supplies and imports pass 375,000 dirhams in twelve months. Ask for a checkout where VAT can be switched on.');
    p.forEach(function (x) { pre.push(x[1]); br.push(x[2]); take.push(x[3]); });
    br.push(p.length ? 'Names, prices and delivery terms are in the page the server sends, and every link is a real link.' : 'Pages in English and Arabic, and an enquiry form that says what happens to the details people send.');
    txt = 'BRIEF FOR OUR WEBSITE\n';
    var h = part('Have in place first', pre) + part('Write in the brief', br) + part('Take home at the end', take), n = pre.length + br.length + take.length;
    out.innerHTML = '<b class="t">Your brief: ' + n + ' lines.</b><p>' + (sell ? 'You plan to sell online, so the licence and the invoice come before the design.' : p.length ? 'No selling yet. The working parts still need an owner for the data and for the keys.' : 'No working parts yet. A well-designed website with a clear enquiry form may be all you need.') + '</p>' + h + '<button type="button" id="bb-c">Copy my brief</button>';
  }
  function copy(b) {
    var done = function () { b.textContent = 'Copied. Paste it into an email or a message.'; };
    var old = function () { var t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (err) { b.textContent = 'Select the lines above and copy them.'; } document.body.removeChild(t); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, old); else old();
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id === 'bb-c') { copy(b); return; }
    if (b.dataset.l) { lic = b.dataset.l; [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); }
    else if (b.dataset.n) { var k = b.dataset.n; if (on[k]) delete on[k]; else on[k] = 1; b.setAttribute('aria-pressed', !!on[k]); }
    draw();
  });
})();
