'use strict';
// Target: "erp software for small business" (Australia, 110 a month, difficulty 17) with "how much does small business erp
// software cost" (90); numbers from the owner's Semrush research (techauditpros-keyword-research-6-countries).
// Ranking pages read first (10 Dec 2026): three price guides written by ERP sellers (about 7,700, 14,600 and 10,700 words
// with menus; price-range tables and budget tiers; each leans toward its own product; no video, no real screens, no way to
// work out your own figure). What this page adds: a neutral list of every cost line, the published ranges with their
// limits stated, a three-year cost calculator, real screens nobody has used before (invoice with stock check, daily
// sales, expenses, dark-mode stock movements, phone), a film, hidden costs, ways to spend less, quote questions, and the
// two official Australian definitions of a small business. No product or competitor names.
const IMG = '/assets/images/blog/small-business-erp-cost-australia/';

const CALC = `
<style>
.sbc{ border:1px solid var(--line); border-radius:18px; padding:22px; background:var(--paper-alt); margin:22px 0 10px; }
.sbc-grid{ display:grid; gap:14px; }
@media (min-width:700px){ .sbc-grid{ grid-template-columns:1fr 1fr 1fr; } }
.sbc label{ display:block; font-size:.88rem; font-weight:600; line-height:1.3; }
.sbc label span{ display:block; font-weight:400; color:var(--ink-faint); font-size:.78rem; margin:3px 0 7px; }
.sbc input{ width:100%; box-sizing:border-box; padding:10px 12px; border:1px solid var(--line); border-radius:10px; font:inherit; font-size:1rem; background:#fff; }
.sbc input:focus{ outline:2px solid #F08A4B; outline-offset:1px; }
.sbc-out{ margin-top:18px; padding:18px 20px; border-radius:14px; background:#0B2036; color:#fff; }
#sbc .sbc-out strong{ display:block; font-size:1.65rem; line-height:1.2; color:#fff; }
#sbc .sbc-out p{ margin:8px 0 0; color:#cfd8e3; font-size:.92rem; line-height:1.5; }
</style>
<div class="sbc" id="sbc">
  <div class="sbc-grid">
    <label for="sbc-users">People who log in<span>Only those who enter or approve data</span><input id="sbc-users" type="number" min="0" value="6" inputmode="decimal" /></label>
    <label for="sbc-fee">Monthly fee per person (AUD)<span>From the quote. Use 0 if there is no per-user fee</span><input id="sbc-fee" type="number" min="0" value="90" inputmode="decimal" /></label>
    <label for="sbc-setup">Setup or build, one-off (AUD)<span>Configuration, or building the system</span><input id="sbc-setup" type="number" min="0" value="15000" inputmode="decimal" /></label>
    <label for="sbc-data">Moving your records, one-off (AUD)<span>Customers, items, stock, open invoices</span><input id="sbc-data" type="number" min="0" value="3000" inputmode="decimal" /></label>
    <label for="sbc-train">Training, one-off (AUD)<span>Sessions, guides, a trainer's time</span><input id="sbc-train" type="number" min="0" value="2000" inputmode="decimal" /></label>
    <label for="sbc-year">Extras each year (AUD)<span>Add-ons, hosting, support plan, changes</span><input id="sbc-year" type="number" min="0" value="1500" inputmode="decimal" /></label>
    <label for="sbc-hours">Your team's hours on the project<span>Testing, checking records, learning</span><input id="sbc-hours" type="number" min="0" value="60" inputmode="decimal" /></label>
    <label for="sbc-rate">Cost of one hour of their time (AUD)<span>Wages plus on-costs</span><input id="sbc-rate" type="number" min="0" value="45" inputmode="decimal" /></label>
    <label for="sbc-years">Years to compare<span>Three years is a fair test</span><input id="sbc-years" type="number" min="1" max="10" value="3" inputmode="numeric" /></label>
  </div>
  <div class="sbc-out" aria-live="polite"><strong id="sbc-total">AUD 46,640 over 3 years</strong><p id="sbc-detail">About AUD 1,296 a month. One-off costs AUD 22,700, user fees AUD 19,440, yearly extras AUD 4,500.</p></div>
</div>
<script>
(function () {
  var ids = ['users', 'fee', 'setup', 'data', 'train', 'year', 'hours', 'rate', 'years'];
  function n(id) { var v = parseFloat(document.getElementById('sbc-' + id).value); return isFinite(v) && v > 0 ? v : 0; }
  function f(x) { return 'AUD ' + Math.round(x).toLocaleString('en-AU'); }
  function run() {
    var y = Math.max(1, Math.round(n('years')));
    var once = n('setup') + n('data') + n('train') + n('hours') * n('rate');
    var fees = n('users') * n('fee') * 12 * y;
    var extras = n('year') * y;
    var t = once + fees + extras;
    document.getElementById('sbc-total').textContent = f(t) + ' over ' + y + (y === 1 ? ' year' : ' years');
    document.getElementById('sbc-detail').textContent = 'About ' + f(t / (y * 12)) + ' a month. One-off costs ' + f(once) + ', user fees ' + f(fees) + ', yearly extras ' + f(extras) + '.';
  }
  ids.forEach(function (i) { document.getElementById('sbc-' + i).addEventListener('input', run); });
  run();
})();
</script>`;

module.exports = {
  url: '/blog/small-business-erp-cost-australia/',
  title: 'Small Business ERP Cost in Australia (2026) | TechAuditPros',
  description: 'What ERP software for a small business costs in Australia: every cost line, published price ranges, hidden costs, a three-year calculator and real screens.',
  h1: 'ERP software for small business in Australia: what it really costs',
  lede: 'The monthly fee is the number everyone quotes, and it is rarely the number you end up paying. This guide breaks the cost of a small business ERP into its real parts, shows what Australian price guides publish, and gives you a calculator to work out your own three-year figure before you speak to any supplier.',
  datePublished: '2026-12-10',
  region: 'Australia',
  hreflang: 'en-au',
  locale: 'en_AU',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'What small business ERP software costs in Australia, with a workshop owner checking his numbers on a laptop' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'How much does a small business ERP cost?', 'What are the hidden costs?', 'Is a custom ERP dearer?', 'Can I try a live demo?'],
  llms: 'what ERP software costs a small business in Australia: the cost lines one by one, published Australian price ranges with their limits, subscription versus custom build versus accounting add-ons, a three-year cost calculator, hidden costs, ways to spend less, questions for any quote, and real screens and a film of a working ERP in Australian dollars.',

  leadPic: { src: IMG + 'au-sb-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'Illustration of the owner of a small tyre workshop in an Australian suburb smiling at charts on a laptop at the front counter, with tyre racks and a car on a hoist behind him',
    caption: 'An AI-made illustration: a small business owner who knows his numbers. The screens further down are a real, working ERP.' },

  answerHtml: `
<p><span class="tag">Short answer</span>A small business ERP costs a monthly fee for each person who logs in, plus one-off work to set it up, bring your records across and train your team. One Australian price guide published by an ERP seller in late 2026 puts cloud ERP at about 50 to 250 Australian dollars or more per full user per month, and a small business's first-year total, setup included, at about 20,000 to 140,000 Australian dollars. Basic small-business apps advertise plans from under 30 Australian dollars a month. Compare every offer on its three-year total, which you can work out with the calculator in this guide.</p>`,

  sections: [
    {
      id: 'who-is-small', toc: 'Is your business "small"?', h2: 'What counts as a small business in Australia, and does it change the price?',
      html: `
<p>Australia has two common definitions, and neither one decides what you pay for software:</p>
<ul>
<li><strong>The tax definition.</strong> For most of its small business concessions, the Australian Taxation Office treats a business as small when its aggregated turnover is under 10 million Australian dollars.</li>
<li><strong>The statistical definition.</strong> The Australian Bureau of Statistics counts a business as small when it has fewer than 20 employees. By that measure, small businesses made up 97% of all actively trading businesses in the year to June 2026, according to the Australian Small Business and Family Enterprise Ombudsman.</li>
</ul>
<p>ERP pricing follows neither number. It follows <strong>how many people log in and how much of the business the system runs.</strong> A 15-person workshop where three people enter sales and stock pays for three logins. A 6-person online shop that wants orders, stock, purchasing, freight and payroll linked may need more setup than a bigger business with simpler needs.</p>
<p>A rough guide to where small businesses sit:</p>
<ul>
<li><strong>One to four people, little or no stock:</strong> good accounting software usually does the job.</li>
<li><strong>Five to nineteen people, stock or jobs to track:</strong> this is where an ERP starts to pay for itself, because work is being typed twice.</li>
<li><strong>Twenty people or more, several sites:</strong> an ERP is usually overdue.</li>
</ul>`,
    },
    {
      id: 'cost-lines', toc: 'Where the money goes', h2: 'Where does the money go when a small business buys an ERP?',
      html: `
<p>Every quote, however it is laid out, is made of the same eight parts. Read each one separately and the totals become easy to compare.</p>
<ul class="rwx-checks">
<li><strong>1. The licence or subscription</strong><span>A monthly or yearly fee, usually per person who logs in. Some products charge per module or per transaction instead. A custom build may have no per-user fee at all, only hosting.</span></li>
<li><strong>2. Setup or the build</strong><span>Configuring a ready-made product to your tax codes, price lists, documents and workflows, or building a system around how you work. For most small businesses this is the largest single amount.</span></li>
<li><strong>3. Moving your records</strong><span>Customers, suppliers, items, stock on hand, open invoices and opening balances. Clean spreadsheets move quickly; years of messy data take longer and cost more.</span></li>
<li><strong>4. Connections</strong><span>Your bank feed, online store, payroll, freight carriers and anything else that should pass data in without retyping. Each connection is quoted on its own.</span></li>
<li><strong>5. Training</strong><span>Sessions for each role, short guides, and time for questions in the first weeks. Skipping it is the most common false saving.</span></li>
<li><strong>6. Support and updates</strong><span>Who fixes problems, in which hours, and whether updates are included. Often a yearly plan on top of the subscription.</span></li>
<li><strong>7. Changes after go-live</strong><span>New reports, a second warehouse, a new price rule. Ask how changes are priced before you need one.</span></li>
<li><strong>8. Your own team's time</strong><span>Hours spent checking records, testing screens and learning the new way of working. It never appears on a quote, yet it is real money.</span></li>
</ul>`,
    },
    {
      id: 'published-prices', toc: 'What price guides say', h2: 'What do Australian price guides say a small business ERP costs?',
      html: `
<p>We read the price guides that rank in Australian search results on 10 December 2026. All of them are written by companies that sell ERP, so they are a starting range, not a quote:</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Cost line</th><th scope="col">What the published guides show</th><th scope="col">What to check in your own quote</th></tr></thead>
<tbody>
<tr><th scope="row">Monthly fee per full user</th><td>About 50 to 250 Australian dollars or more, for cloud ERP</td><td>Whether people who only view reports pay the full fee</td></tr>
<tr><th scope="row">Basic small-business app</th><td>Plans advertised from under 30 Australian dollars a month</td><td>The user limit, and which features cost extra</td></tr>
<tr><th scope="row">Setup for 5 to 50 users</th><td>About 15,000 to 80,000 Australian dollars in one guide</td><td>What is included: records, connections, training</td></tr>
<tr><th scope="row">Setup for up to 75 staff</th><td>About 25,000 to more than 100,000 Australian dollars in another</td><td>Whether the figure is fixed or billed by the hour</td></tr>
<tr><th scope="row">First-year total, 5 to 50 users</th><td>About 20,000 to 140,000 Australian dollars</td><td>The second and third years, not just the first</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The spread is wide because the businesses are different, not because anyone is hiding something. A three-person team that needs sales and stock sits at the bottom of every range. A business with production, several sites and payroll inside the system sits near the top.</p>`,
    },
    {
      id: 'three-ways', toc: 'Three ways to pay', h2: 'Subscription, custom build or add-ons: which way of paying suits a small business?',
      html: `
<p>How you pay shapes the cost more than which brand you pick. These are the three common arrangements.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col"></th><th scope="col">Subscription ERP</th><th scope="col" class="us">Custom-built ERP</th><th scope="col">Accounting software plus add-on apps</th></tr></thead>
<tbody>
<tr><th scope="row">Paid at the start</th><td>Setup by the vendor or a partner</td><td class="us">The build, agreed in writing before work starts</td><td>Little or nothing</td></tr>
<tr><th scope="row">Paid every month</th><td>A fee for each user, often for each module too</td><td class="us">Hosting and support only; no per-user fee unless you choose one</td><td>A fee for the accounting software plus one for each add-on</td></tr>
<tr><th scope="row">When the team grows</th><td>The bill grows with every new login</td><td class="us">Adding people costs nothing extra</td><td>Each app adds its own users</td></tr>
<tr><th scope="row">Who owns it</th><td>The vendor; you rent access</td><td class="us">You, as written into the agreement</td><td>Each vendor owns its own app</td></tr>
<tr><th scope="row">Price changes</th><td>Set by the vendor at renewal</td><td class="us">Only the changes you ask for</td><td>Each app sets its own</td></tr>
<tr><th scope="row">Best for</th><td>Standard processes and a team that will not grow much</td><td class="us">A way of working that sets the business apart</td><td>Few staff, simple stock, tight budget</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>The pattern is simple: a subscription costs less in year one, and a custom build tends to cost less once the years and the logins add up. The calculator below shows where the lines cross for your numbers.</p>`,
    },
    {
      id: 'calculator', toc: 'Your three-year cost', h2: 'Work out your own three-year ERP cost',
      html: `
<p>Type the figures from a quote, or your best guess, into the boxes. The total updates as you type, and nothing you enter leaves this page.</p>
${CALC}
<p class="rwx-hint">The starting numbers are only an example, so the boxes are not empty. Replace them with the figures from your quotes.</p>
<ol class="rwx-steps">
<li><strong>Fill it in once for each quote</strong>Use the same number of logins and years every time, so the totals are fair.</li>
<li><strong>Do not leave your team's hours at zero</strong>Even a well-run project takes days of checking and learning from your own people.</li>
<li><strong>Try five years as well as three</strong>If one option wins at three years and loses at five, you have found the real decision.</li>
</ol>`,
    },
    {
      id: 'see-it', toc: 'What you are paying for', h2: 'What are you paying for? A small business ERP on screen',
      html: `
<p>It helps to see what the money buys. These screens are our own live demo, an ERP for a tyre business with sample data, switched to Australian dollars and a 10% tax rate on 10 December 2026.</p>
<figure class="rwx-pic">
  <img src="${IMG}au-sb-invoice.webp" alt="New invoice in an ERP: two tyres for a walk-in customer, a subtotal of 1,080 dollars with 10 percent tax of 108 dollars added, and a warning that only 3 of one tyre are in stock" width="1600" height="1000" loading="lazy" decoding="async" />
  <figcaption>Making an invoice: the 10% tax is added for you, and the system refuses to sell four tyres when only three are on the shelf. That one check saves refunds and apologies.</figcaption>
</figure>
<figure class="rwx-fig">
  <div class="rwx-devices two">
    <div class="rwx-dev desk"><img src="${IMG}au-sb-daily.webp" alt="Daily sales table for December listing invoices, tyres sold, sales, cost of tyres, expenses and net profit for each day" width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}au-sb-phone.webp" alt="The same ERP on a phone in dark mode, showing money to collect and the list of unpaid invoices" width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Every day's sales and profit on the laptop, worked out from the invoices themselves. On the phone, in dark mode, the money still to collect.</figcaption>
</figure>
<p>Nobody typed those daily figures. Each invoice, bill and expense lands in the right column as it is entered, which is the work a bookkeeper would otherwise do at the end of the month.</p>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}au-sb-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/small-business-erp-australia.mp4" type="video/mp4" />
  </video>
  <figcaption>About 34 seconds. It opens on an AI-made scene, then shows the real demo in Australian dollars: an invoice, daily sales, expenses, stock movements and the phone view.</figcaption>
</figure>
<figure class="rwx-pic">
  <img src="${IMG}au-sb-expenses.webp" alt="Expenses list for December with date, category, note, amount and the person who entered each one, such as rent, electricity and delivery fuel" width="1600" height="1000" loading="lazy" decoding="async" />
  <figcaption>Expenses in one list, each with a category and the name of the person who entered it, so the month's profit is never a guess.</figcaption>
</figure>
<figure class="rwx-pic">
  <img src="${IMG}au-sb-dark-stock.webp" alt="Inventory screen in dark mode showing 503 tyres in stock, stock value at cost, low stock alerts and a list of stock movements with sold and bought quantities" width="1600" height="1000" loading="lazy" decoding="async" />
  <figcaption>Stock in and out, as it happens, here in dark mode with a different colour. The look can follow your brand; the numbers stay the same.</figcaption>
</figure>
<p>Try every screen yourself in the <a href="/demo/tyre-erp/">live demo</a>. It needs no sign-up, and the sample data resets each time you reload the page.</p>`,
    },
    {
      id: 'hidden-costs', toc: 'Hidden costs', h2: 'Which hidden costs catch small businesses out?',
      html: `
<p>These are the costs that turn a sensible budget into an awkward conversation. Most of them can be settled before you sign.</p>
<ul>
<li><strong>The renewal price.</strong> An introductory rate that rises in year two. Ask for the renewal price in writing.</li>
<li><strong>Logins for people who only look.</strong> An owner or an accountant who checks reports should not cost the same as someone entering sales all day.</li>
<li><strong>Modules sold separately.</strong> Stock, purchasing, payroll links or a second warehouse can each be an extra fee.</li>
<li><strong>Hourly consulting.</strong> Setup billed by the hour has no ceiling. A fixed scope does.</li>
<li><strong>Customising a rented product.</strong> Changes made to a subscription system can break at the next update, and you pay again to fix them.</li>
<li><strong>Payroll catching up with the law.</strong> Since 1 July 2026 employers pay super with every payday, says the ATO. A payroll link that cannot do this needs an upgrade.</li>
<li><strong>Getting your data out.</strong> Some contracts charge for a full export, or allow one only in a format nothing else can read.</li>
<li><strong>The switch-over weeks.</strong> Running old and new systems side by side costs staff time. Plan for it rather than pretending it will not happen.</li>
</ul>`,
    },
    {
      id: 'spend-less', toc: 'Ways to spend less', h2: 'How can a small business spend less on an ERP without regretting it?',
      html: `
<p>Spending less is easy. Spending less on the right things takes a plan:</p>
<ol class="rwx-steps">
<li><strong>Start with the core</strong>Sales, stock, and money in and out. Add purchasing, jobs or production once the team trusts the basics.</li>
<li><strong>Clean your records first</strong>Remove old customers, merge duplicate items and count your stock before anything moves. Clean data is cheaper to bring across.</li>
<li><strong>Give logins to the people who enter data</strong>Others can get reports by email or a view-only screen.</li>
<li><strong>Agree a fixed scope in writing</strong>A clear list of what will be built, with one price, protects both sides.</li>
<li><strong>Choose one champion inside the business</strong>One person who learns it deeply and helps the others saves weeks of support calls.</li>
<li><strong>Insist on a plain export</strong>Your data in a format you can open, at any time. It keeps every future option open.</li>
</ol>`,
    },
    {
      id: 'quote-questions', toc: 'Questions for any quote', h2: 'Questions to put to every ERP quote',
      html: `
<p>Send these with your request for a quote. The answers make offers comparable, and the way a supplier answers tells you a lot about them.</p>
<ol class="rwx-checks">
<li><strong>What is the total for three years, line by line?</strong><span>Licences, setup, records, connections, training, support and expected changes.</span></li>
<li><strong>What will the price be at the first renewal?</strong><span>A number, not "in line with the market".</span></li>
<li><strong>Is setup a fixed price or billed by the hour?</strong><span>If hourly, ask for an estimate and a cap.</span></li>
<li><strong>Which users pay the full fee?</strong><span>And what someone who only views reports costs.</span></li>
<li><strong>What is not included?</strong><span>The answer to this one is often the most useful line in the quote.</span></li>
<li><strong>How are changes after go-live priced?</strong><span>An hourly rate, a fixed price per change, or a monthly allowance.</span></li>
<li><strong>Does the payroll link handle super on every payday?</strong><span>Payday Super applies from 1 July 2026, so this is no longer optional.</span></li>
<li><strong>What does it cost to leave?</strong><span>Export format, any fee, and how long you keep access after you stop paying.</span></li>
</ol>`,
    },
    {
      id: 'our-pricing', toc: 'How we price', h2: 'How TechAuditPros prices a custom ERP for a small business',
      html: `
<p>We do not publish a price list, because two small businesses rarely need the same system and a list price would be wrong for both. This is how we reach a number instead:</p>
<ol class="rwx-steps">
<li><strong>See it before you talk</strong>Click through the <a href="/demo/tyre-erp/">live demo</a> first, so you know what a finished system feels like.</li>
<li><strong>A short call about how you work</strong>Your sales, stock, suppliers, staff and the parts that take too long today.</li>
<li><strong>A written plan and price</strong>What will be built, in what order, and what it costs, before any work begins.</li>
<li><strong>Your call</strong>Compare it with other quotes using the calculator above. If accounting software would serve you better, we will say so.</li>
</ol>
<p>TechAuditPros builds custom ERP, called TAP ERP, from Kochi, Kerala, India, and works with Australian businesses online. We built it for a tyre distributor, which is where this demo comes from, and for a shipyard. More on our <a href="/au/erp/">ERP page for Australian businesses</a>, and the bigger buying picture is in our guide to <a href="/blog/erp-software-australia/">ERP software in Australia</a>.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'Know your ERP cost before you commit.', text: 'Tell us how your business runs today. We will reply by email or WhatsApp with the next step and, when you are ready, a written plan and price.' },

  faq: [
    { q: 'How much does ERP software cost for a small business in Australia?', a: 'It is a monthly fee per person who logs in plus one-off setup, record moving and training. One Australian price guide published by an ERP seller puts cloud ERP at about 50 to 250 Australian dollars or more per full user per month, and a small business first-year total at about 20,000 to 140,000 Australian dollars. Compare offers on a three-year total.' },
    { q: 'Is there a low-cost ERP for a very small business?', a: 'Yes. Basic small-business apps advertise plans from under 30 Australian dollars a month. Check the user limit and which features cost extra. For one to four people with little stock, good accounting software is often enough.' },
    { q: 'Is a custom-built ERP more expensive than a subscription?', a: 'It usually costs more at the start and less each month, because there is no fee per login, and you own it. Which is cheaper overall depends on your team size and how many years you compare, so work out both over three and five years.' },
    { q: 'What hidden costs should a small business budget for?', a: 'Renewal price rises, logins for people who only view reports, modules sold separately, setup billed by the hour, fixes after updates to a customised subscription product, payroll upgrades for Payday Super, export fees and staff time during the switch-over.' },
    { q: 'Do I pay for every employee as a user?', a: 'Usually only for people who log in. Ask whether staff who only view reports can have a cheaper view-only login, or receive reports by email instead.' },
    { q: 'What counts as a small business in Australia?', a: 'For most tax concessions the ATO uses aggregated turnover under 10 million Australian dollars. The Australian Bureau of Statistics counts businesses with fewer than 20 employees as small; they make up about 97% of actively trading businesses.' },
    { q: 'Can I see an ERP working before I pay anything?', a: 'Yes. Our tyre business ERP is open as a live demo on this site. You can switch it to Australian dollars and a 10% tax rate and click through invoices, daily sales, expenses and stock with sample data, without signing up.' },
    { q: 'Does TechAuditPros publish ERP prices?', a: 'No. Every business needs a different system, so after a short call about how you work we send a written plan and price before any work begins.' },
  ],

  video: {
    name: 'Sell more: a small business ERP in Australian dollars',
    description: 'A 34-second film. An AI-made opening scene shows a quiet Australian street coming to life around a small tyre workshop, then a working ERP in Australian dollars: making an invoice with 10% tax and a stock check, daily sales, expenses, stock movements and the phone view. The screens come from a live demo with sample data.',
    src: '/assets/videos/blog/small-business-erp-australia.mp4',
    poster: IMG + 'au-sb-video-poster.jpg',
    duration: 'PT34S',
    uploadDate: '2026-12-10T18:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/erp-software-australia/', title: 'ERP software in Australia: a buyer\'s guide' },
    { tag: 'Service', url: '/au/erp/', title: 'ERP for Australian businesses' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try the tyre business ERP demo' },
    { tag: 'Service', url: '/erp-software/', title: 'ERP software by TechAuditPros' },
    { tag: 'Guide', url: '/blog/how-to-choose-erp-software.html' },
    { tag: 'Our work', url: '/results/viraat-marine-erp/', title: 'An ERP for a shipyard' },
  ],

  sources: [
    { label: 'Australian Taxation Office: Small business entity concessions and the aggregated turnover test', url: 'https://www.ato.gov.au/forms-and-instructions/trust-tax-return-2022-instructions/appendixes/appendix-13-small-business-entity-concessions' },
    { label: 'Australian Small Business and Family Enterprise Ombudsman: Contribution to Australian business numbers', url: 'https://www.asbfeo.gov.au/contribution-australian-business-numbers' },
    { label: 'Australian Taxation Office: How Payday Super works', url: 'https://www.ato.gov.au/businesses-and-organisations/super-for-employers/about-payday-super' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top is an AI-made illustration and is labelled as one. The screens and the film show our own live ERP demo with sample data, set to Australian dollars and a 10% tax rate and captured on 10 December 2026. Price ranges come from price guides published by companies that sell ERP in Australia, read on 10 December 2026; they are a rough range, not a quote. This guide is not financial or tax advice.',
};
