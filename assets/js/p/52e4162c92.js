(function () {
  var box = document.getElementById('fch'), out = document.getElementById('fch-r'), C = {"S":"Search: SEO and AI answers","P":"Paid ads","M":"Social media","E":"Email","W":"WhatsApp"}, N = {"S":"search","P":"paid ads","M":"social media","E":"email","W":"WhatsApp"}, a = {};
  var pick = function pick(a) {
  var s = { S: 0, P: 0, M: 0, E: 0, W: 0 };
  var why = {
    S: 'Almost everybody looks at a website before they call, so yours has to answer them.',
    P: 'An advert puts you in front of chosen people while you pay for it.',
    M: 'Regular pictures and short films keep you in mind between visits.',
    E: 'A short, useful note now and then brings past customers back.',
    W: 'A quick answer by message turns a question into a booking.'
  };
  var wait = {
    S: 'Keep the website correct and easy to read. Deeper search work can follow.',
    P: 'Add adverts when the page they lead to already turns visitors into enquiries.',
    M: 'Keep the page tidy and current. Grow it when the first two channels run well.',
    E: 'Collect addresses with a clear yes now, and write when you have something to say.',
    W: 'Answer the messages that come in. Sending to a list can wait.'
  };
  var noMoney = 'No money is set aside for adverts yet, and an advert stops the day the budget does.';
  var noTime = 'Posting well takes a person\u2019s time every week. Wait until somebody has it.';
  if (a.h === 's') { s.S += 4; s.P += 2; why.S = 'Your customers search when they need you, so the pages that answer them come first.'; why.P = 'Your customers search, so an advert beside those searches reaches people who are already looking.'; }
  if (a.h === 'v') { s.M += 4; s.P += 2; why.M = 'People want what you sell once they see it, so show it where they already look.'; why.P = 'What you sell is bought by eye, so an advert with a good picture reaches new people.'; }
  if (a.h === 'r') { s.W += 3; s.E += 2; s.S += 2; s.M += 1; why.S = 'A recommended name gets looked up, so the pages people land on have to be right.'; why.W = 'You grow by recommendation, and a message is the easiest thing to pass on.'; }
  if (a.u === 'n') { s.P += 3; why.P = 'You need enquiries now. An advert shows while you pay for it, and stops when you stop.'; }
  if (a.u === 'b') { s.S += 2; s.M += 1; s.E += 1; if (a.h === 'v') { why.S = 'You can build steadily, and pages on your own website stay yours.'; } }
  if (a.l === 'y') {
    s.W += 3; s.E += 3;
    why.W = a.h === 'r' ? 'You grow by recommendation and your customers said yes to messages. Make booking, and passing your name on, easy.' : 'You hold numbers with a clear yes. Reminders and quick answers bring people back.';
    why.E = 'The people on your list agreed to hear from you. A short, useful note keeps them close.';
    wait.W = 'Your list is ready. Add reminders by message when the first two channels run well.';
    wait.E = 'Your list is ready. Add a short monthly note when the first two channels run well.';
  }
  if (a.l === 'u') {
    s.E -= 1;
    why.W = 'You hold numbers, but nobody was asked. Ask each person for a clear yes, then message only those who give it.';
    why.E = 'You hold addresses, but nobody was asked. Ask each person for a clear yes, then write only to those who give it.';
    wait.W = 'Nobody on your list was asked. Get a clear yes before the first message.';
    wait.E = 'Nobody on your list was asked. Get a clear yes before the first email.';
  }
  if (a.l === 'z') {
    s.W -= 1; s.E -= 2;
    why.W = 'There is no list yet, so begin one: ask each customer for a clear yes before you save a number.';
    why.E = 'There is no list yet, so begin one: ask for an address and a clear yes at every sale.';
    wait.W = 'No list yet. Reply to people who write to you, and start asking for a clear yes.';
    wait.E = 'No list yet. Start collecting addresses with a clear yes.';
  }
  if (a.m === 'm') { s.P += 3; s.M -= 1; wait.M = noTime; if (a.u !== 'n') { why.P = 'You have money set aside for adverts. Start small, in an account that is in your name.'; } }
  if (a.m === 't') { s.M += 2; s.S += 1; s.W += 1; s.P -= 9; wait.P = noMoney; if (a.h !== 'v') { why.M = 'You have a person with time each week, and social media lives on regular posts.'; } }
  if (a.m === 'b') { s.P += 2; s.M += 1; s.S += 1; }
  if (a.m === 'l') { s.P -= 9; s.M -= 2; s.S += 2; wait.P = noMoney; wait.M = noTime; why.M = 'Start small: one honest post a week, by the same person, on the same day.'; if (a.h === 'v') { why.S = 'It asks the least of you each week, and the pages stay yours.'; } }
  var tie = ['S', 'W', 'M', 'E', 'P'];
  var order = tie.slice().sort(function (x, y) { return s[y] - s[x] || tie.indexOf(x) - tie.indexOf(y); });
  var lead = 'One channel to run properly, and a second to add when the first runs well.';
  if (a.u === 'n' && s.P < 0) { lead = 'You need enquiries now, but no money is set aside for adverts. So put the effort where it stays.'; }
  if (a.u === 'n' && order[0] === 'P') { lead = 'Adverts first, because you need enquiries now. The second channel is the one you keep.'; }
  return { order: order, why: why, wait: wait, lead: lead };
};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-g]'); if (!b) return; a[b.dataset.g] = b.dataset.k;
    [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    var left = 4 - Object.keys(a).length;
    if (left) { out.innerHTML = '<b class="t">' + (left === 1 ? 'One more answer.' : left + ' more answers.') + '</b><p>Choose one in every row.</p>'; return; }
    var r = pick(a), o = r.order, L = ['First', 'Second', 'Later', 'Later', 'Later'];
    out.innerHTML = '<b class="t">Start with ' + N[o[0]] + '. Add ' + N[o[1]] + ' second.</b><p>' + r.lead + '</p><ol>' + o.map(function (c, i) { return '<li' + (i > 1 ? ' class="fch-w"' : '') + '><span>' + L[i] + '</span><strong>' + C[c] + '.</strong> ' + (i > 1 ? r.wait[c] : r.why[c]) + '</li>'; }).join('') + '</ol><p class="fch-f"><strong>Before you sign:</strong> ask whose name each account will be in. The right answer is yours.</p>';
  });
})();
