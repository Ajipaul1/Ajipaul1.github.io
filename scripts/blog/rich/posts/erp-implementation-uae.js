'use strict';
// Target: "erp implementation" (UAE, 110 a month, difficulty 26), from the owner's keyword research of 8 Dec 2026.
// UAE ERP set, post 3 of 5. The site already has a general guide (/blog/erp-implementation-guide.html) and a UK one; this one is
// the UAE calendar, the go-live planner, data cleaning in numbers and the first-day weekend, none of which those two have.
// Ranking pages read first (15 Dec 2026): cost guides of 1,100 to 2,300 words. Good: one gives cost bands, one sets a slow and
// a fast timeline side by side. Missing in all: a plan with calendar dates, data-cleaning numbers, who does what, a film.
// Facts: u.ae working hours page (8 and 48 hours, 2 hours less in Ramadan); 2027 dates are astronomers' expectations.
const IMG = '/assets/images/blog/erp-implementation-uae/';

const PLAN = `
<style>
.glp{ border:1px solid var(--line); border-radius:18px; padding:22px; background:var(--paper-alt); margin:22px 0 10px; }
.glp-in{ display:grid; gap:14px; }
@media (min-width:700px){ .glp-in{ grid-template-columns:1fr 1fr; } }
.glp label{ display:block; font-size:.92rem; font-weight:600; line-height:1.3; }
.glp input,.glp select{ width:100%; box-sizing:border-box; margin-top:8px; padding:11px 12px; border:1px solid var(--line); border-radius:10px; font:inherit; font-size:1rem; background:#fff; color:inherit; }
.glp input:focus,.glp select:focus{ outline:2px solid #F08A4B; outline-offset:1px; }
#glp ul{ list-style:none; margin:18px 0 0; padding:6px 20px; border-radius:14px; background:#0B2036; color:#cfd8e3; }
#glp ul li{ display:flex; justify-content:space-between; gap:18px; margin:0; padding:11px 0; border-top:1px solid rgba(255,255,255,.13); font-size:.97rem; line-height:1.35; color:#cfd8e3; }
#glp ul li:first-child{ border-top:0; }
#glp ul li::before{ display:none; }
#glp ul b{ color:#fff; white-space:nowrap; font-variant-numeric:tabular-nums; }
#glp .glp-w{ margin:14px 0 0; font-size:.95rem; line-height:1.5; }
</style>
<div class="glp" id="glp">
  <div class="glp-in">
    <label for="glp-d">The day you want to start using it<input id="glp-d" type="date" value="2027-06-01" /></label>
    <label for="glp-s">People who will use it<select id="glp-s"><option value="8">Up to 10: allow 8 weeks</option><option value="14" selected>11 to 50: allow 14 weeks</option><option value="24">More than 50: allow 24 weeks</option></select></label>
  </div>
  <ul aria-live="polite" id="glp-o">
    <li><span>Choose the supplier and start</span><b>23 Feb 2027</b></li>
    <li><span>Agree the written plan</span><b>9 Mar 2027</b></li>
    <li><span>Lists cleaned and loaded once</span><b>27 Apr 2027</b></li>
    <li><span>Testing finished, teaching done</span><b>25 May 2027</b></li>
    <li><span>First day</span><b>1 Jun 2027</b></li>
    <li><span>First month closed in the new system</span><b>about 8 Jul 2027</b></li>
  </ul>
  <p class="glp-w" id="glp-w">Ramadan and Eid Al Fitr, and Eid Al Adha, are expected inside this plan. Add a week, or start earlier.</p>
</div>
<script>
(function () {
  var d = document.getElementById('glp-d'), s = document.getElementById('glp-s'), o = document.getElementById('glp-o').querySelectorAll('b'), w = document.getElementById('glp-w');
  var M = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], DAY = 864e5;
  function f(t) { var x = new Date(t); return x.getUTCDate() + ' ' + M[x.getUTCMonth()] + ' ' + x.getUTCFullYear(); }
  var U = Date.UTC, EV = [['Ramadan and Eid Al Fitr', U(2027, 1, 8), U(2027, 2, 12)], ['Eid Al Adha', U(2027, 4, 15), U(2027, 4, 19)]];
  function run() {
    var g = Date.parse(d.value + 'T00:00:00Z'); if (isNaN(g)) return;
    var k = +s.value, a = g - k * 7 * DAY, p = [a, a + Math.round(k / 7) * 7 * DAY, g - Math.round(k * 5 / 14) * 7 * DAY, g - 7 * DAY, g];
    for (var i = 0; i < 5; i++) o[i].textContent = f(p[i]);
    var x = new Date(g), first = x.getUTCDate() === 1, e = first ? U(x.getUTCFullYear(), x.getUTCMonth() + 1, 8) : g + 37 * DAY; o[5].textContent = 'about ' + f(e);
    var n = [], h = EV.filter(function (v) { return v[1] <= g && v[2] >= a; }).map(function (v) { return v[0]; });
    if (a < Date.now()) n.push('The start date has already passed, so choose a later first day.');
    if (h.length) n.push(h.join(', and ') + (h.length > 1 ? ', are' : h[0].indexOf(' and ') > 0 ? ' are' : ' is') + ' expected inside this plan. Add a week, or start earlier.');
    if (!first) n.push('Think about the 1st of a month instead. Opening balances are simplest then.');
    if (x.getUTCDay() === 5) n.push('This is a Friday. Most teams prefer a first day with a full week after it.');
    w.textContent = n.length ? n.join(' ') : 'None of the holidays listed below falls inside this plan, and the first day is the 1st of a month. A good choice.';
  }
  d.addEventListener('change', run); s.addEventListener('change', run); run();
})();
</script>`;

module.exports = {
  url: '/blog/erp-implementation-uae/',
  title: 'ERP Implementation in the UAE: A Dated Plan | TechAuditPros',
  description: 'ERP implementation in the UAE, week by week: a go-live date planner around Ramadan and Eid, data cleaning in numbers, who does what, and a readiness test.',
  h1: 'ERP implementation in the UAE: a calm plan from first meeting to first day',
  lede: 'Changing the system your business runs on is a brave thing to do. It does not have to be a frightening one. Here is the whole journey with real dates, real amounts of work, and a clear way to know when you are ready.',
  datePublished: '2026-12-15',
  region: 'United Arab Emirates',
  hreflang: 'en-ae',
  locale: 'en_AE',
  cat: 'erp',
  catLabel: 'ERP & Software',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'ERP implementation in the UAE, with a master carpenter and his daughter laughing over a tablet.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'How long does ERP implementation take?', 'When should we go live in 2027?', 'How much data do we have to clean?', 'Are we ready for the first day?'],
  llms: 'ERP implementation for UAE businesses as a dated plan: six stages and the proof that each is finished, a go-live date planner that counts back 8, 14 or 24 weeks and warns about Ramadan, Eid and month starts in 2027, a data-cleaning example (6,365 records down to 4,098, about 106 hours), hours per week for each role, effort in days for the client and the supplier, a six-question readiness test, an hour-by-hour first weekend, and three sample screens for a made-up Sharjah furniture studio',

  hubPic: { src: IMG + 'eiu-hub.webp?v=2', w: 1400, h: 735 },
  leadPic: { src: IMG + 'eiu-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of an older master carpenter laughing as he uses a tablet, with his daughter beside him and an old leather order book on the bench.',
    caption: 'An AI-made picture of the moment every project is really for: the person who feared the change is the one laughing. A plan, sample screens and a short film follow.' },

  answerHtml: `
<p><span class="tag">Short answer</span>ERP implementation is the work of moving a business onto a new system: agreeing how work should flow, setting the system up, cleaning the data, testing, teaching people and switching over. For a UAE business with 11 to 50 users, a sensible plan is about 14 weeks. Make the 1st of a month your first day, keep testing and teaching out of Ramadan and both Eids, and do not switch until ten real orders have passed through the system with the right totals.</p>`,

  sections: [
    {
      id: 'stages', toc: 'The six stages', h2: 'What are the stages of ERP implementation?',
      html: `
<p>There are six. What matters more than their names is the proof that each one is finished, because a project usually slips when a stage is called done and is not.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Stage</th><th scope="col">Your side</th><th scope="col">The supplier's side</th><th scope="col" class="us">Finished when</th></tr></thead>
<tbody>
<tr><th scope="row">1. Follow the work</th><td>Show one real order, warts and all</td><td>Draw it, and ask why at every step</td><td class="us">Your team reads the drawing and says "yes, that is us"</td></tr>
<tr><th scope="row">2. Agree the plan</th><td>Say what the first version will leave out</td><td>Write scope, dates and price</td><td class="us">Both sides have signed a list of what is not included</td></tr>
<tr><th scope="row">3. Set up</th><td>Answer questions within two days</td><td>Build screens, rules, documents, links</td><td class="us">You can enter an order yourself, without help</td></tr>
<tr><th scope="row">4. Clean the data</th><td>Decide what to keep</td><td>Find doubles, load the lists</td><td class="us">Twenty records picked at random are all correct</td></tr>
<tr><th scope="row">5. Test and teach</th><td>Run your own work through it</td><td>Fix, then teach in small groups</td><td class="us">Everyone has done their own job in it once</td></tr>
<tr><th scope="row">6. Switch over</th><td>Count stock, close the old books</td><td>Load balances, sit beside you</td><td class="us">The first month closes and agrees</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>If you want the general theory, our <a href="/blog/erp-implementation-guide.html">ERP implementation guide</a> covers it. The rest of this page is about doing it here, next year, with your own people.</p>`,
    },
    {
      id: 'go-live-date', toc: 'Choose your first day', h2: 'When should a UAE business go live in 2027?',
      html: `
<p>Choose the day first, then count backwards. Pick a date and a size, and the planner gives you the stops on the way.</p>
${PLAN}
<p>The 8, 14 and 24 weeks are our planning assumptions for a first version with one or two branches. Your own plan may be shorter or longer.</p>
<p>The UAE year has a rhythm, and a good plan respects it. Astronomers expect Ramadan to begin around 8 February 2027, Eid Al Fitr around 9 or 10 March, and the Eid Al Adha holiday around 15 to 18 May, <a href="https://gulfnews.com/living-in-uae/ask-us/ramadan-2027-eid-al-fitr-eid-al-adha-uae-public-holidays-1.500712923" rel="noopener">Gulf News reports</a>. The moon decides the final dates. In Ramadan the private-sector working day is two hours shorter, says the <a href="https://u.ae/en/information-and-services/jobs/sector-of-employment/employment-in-the-private-sector/working-hours" rel="noopener">UAE government portal</a>.</p>
<ul class="rwx-checks">
<li><strong>Good months to switch</strong><span>April, June, September and October leave a clear run for most businesses. Yours may have its own busy season.</span></li>
<li><strong>Good work for Ramadan</strong><span>Mapping, decisions and cleaning lists. It is quiet work in short sessions.</span></li>
<li><strong>Avoid</strong><span>Teaching in Ramadan, testing in the week of an Eid, and a first day in your best sales month.</span></li>
<li><strong>Watch July</strong><span>Businesses with revenue under 50 million dirhams must send e-invoices from 1 July 2027. Our <a href="/blog/erp-and-accounting-software-uae/#e-invoicing-dates">e-invoicing checker</a> shows your dates.</span></li>
</ul>`,
    },
    {
      id: 'see-it', toc: 'See a sample plan', h2: 'See it: fourteen weeks in a furniture studio',
      html: `
<p>This is what a plan looks like when everyone can see it. Demo Khor Walnut Studio is a business we made up, with 24 people who will use the system. The dates are real calendar dates, the numbers are invented, and every screen is marked SAMPLE.</p>
<figure class="rwx-fig">
  <div class="rwx-devices">
    <div class="rwx-dev desk"><img src="${IMG}eiu-desk.webp" alt="Sample fourteen-week plan for a made-up Sharjah furniture studio, from 22 February to a first day on 1 June 2027, with rows for mapping, set-up, cleaning lists, testing, teaching and a dress rehearsal, and Ramadan and both Eids marked." width="1600" height="1000" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev tab"><img src="${IMG}eiu-tab.webp" alt="Sample data-cleaning screen: products reduced from 4,180 to 2,640, customers from 1,920 to 1,310 and suppliers from 265 to 148, with three questions waiting for people to answer." width="820" height="1180" loading="lazy" decoding="async" /></div>
    <div class="rwx-dev ph"><img src="${IMG}eiu-phone.webp" alt="Sample readiness list on a phone after the rehearsal on 26 May: five of six points are ready, and one balance still has 340 dirhams to explain." width="585" height="1266" loading="lazy" decoding="async" /></div>
  </div>
  <figcaption>Left: the plan, with the holidays drawn in. Middle: the lists before and after cleaning. Right: six points, one of them not ready, and a decision date.</figcaption>
</figure>
<figure class="rwx-video">
  <video controls playsinline preload="none" data-sound poster="${IMG}eiu-video-poster.jpg" width="1920" height="1080">
    <source src="/assets/videos/blog/erp-implementation-uae.mp4" type="video/mp4" />
  </video>
  <figcaption>A 42-second film in AI-made pictures and music. Hassan has kept his orders in a leather book all his life. His daughter Huda asks him to take one small step. Sample screens close the film. Sound on, if you can.</figcaption>
</figure>
<p>Notice the cleaning row. It starts in the second week and runs beside the set-up, a little every day. Left to the end, it would push the first day by a month.</p>`,
    },
    {
      id: 'data', toc: 'Cleaning the data', h2: 'How much data do you have to clean?',
      html: `
<p>Usually more than you fear, and then it shrinks. Here is the studio's example in full.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">List</th><th scope="col">In the old files</th><th scope="col">Worth moving</th><th scope="col" class="us">What went</th></tr></thead>
<tbody>
<tr><th scope="row">Products and materials</th><td>4,180</td><td>2,640</td><td class="us">Old models, and one board under 38 names</td></tr>
<tr><th scope="row">Customers</th><td>1,920</td><td>1,310</td><td class="us">The same phone number entered twice</td></tr>
<tr><th scope="row">Suppliers</th><td>265</td><td>148</td><td class="us">Nobody has bought from them in years</td></tr>
<tr><th scope="row"><strong>Together</strong></th><td><strong>6,365</strong></td><td><strong>4,098</strong></td><td class="us"><strong>2,267 records, more than a third</strong></td></tr>
</tbody>
</table>
</div>
<p>At 60 records an hour, 6,365 records take about 106 hours. That is thirteen full days for one person, or an hour and a half a day for two people over seven weeks. Put it in the plan with a name beside it. "Everyone will help" means nobody will.</p>
<p>Some things should not be moved at all. Leave closed orders from past years in the old system, keep it open for reading, and bring over only open orders, stock, balances and the lists above. You must still be able to reach old tax records when asked, so check with your accountant before you switch anything off.</p>`,
    },
    {
      id: 'people', toc: 'Who does what', h2: 'Who needs to be involved, and for how many hours?',
      html: `
<p>The supplier knows the system. Only your people know the business, and they already have jobs. These are the hours we would plan for a studio of that size.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Person</th><th scope="col">What they do</th><th scope="col" class="us">Hours a week</th></tr></thead>
<tbody>
<tr><th scope="row">The owner</th><td>Settles arguments and protects the dates</td><td class="us">1 to 2</td></tr>
<tr><th scope="row">Project lead</th><td>Knows every open question and chases it</td><td class="us">12</td></tr>
<tr><th scope="row">Three key people</th><td>Sales, stores and workshop; they test and later teach</td><td class="us">5 each</td></tr>
<tr><th scope="row">Accountant</th><td>Accounts, VAT codes, opening balances</td><td class="us">3</td></tr>
<tr><th scope="row">Everyone else</th><td>Learns their own screens near the end</td><td class="us">3 hours in all</td></tr>
</tbody>
</table>
</div>
<p>Plan with the shorter days in mind. A lead who gives twelve hours in a normal week has about nine in Ramadan.</p>
<p>Choose the project lead with care. The best one is rarely the person who likes computers most. It is the one others go to when something goes wrong. And give the greatest doubter a seat at the first test. A doubter who finds three faults and sees them fixed becomes the best teacher you have.</p>`,
    },
    {
      id: 'ready', toc: 'Are you ready?', h2: 'How do you know you are ready to switch?',
      html: `
<p>Hold a dress rehearsal one week before. Close the doors for a day, or use a quiet one, and run the business in the new system as if it were real. Then answer six questions with yes or no.</p>
<ol class="rwx-checks">
<li><strong>Did ten real orders end with the right totals?</strong><span>Compare them with the old books, to the dirham.</span></li>
<li><strong>Is the stock counted and loaded?</strong><span>Pick twenty items and walk to the shelf.</span></li>
<li><strong>Has every person done their own job in it?</strong><span>Watched it does not count. Done it does.</span></li>
<li><strong>Do the documents look right?</strong><span>Invoice, delivery note and receipt, in Arabic and English.</span></li>
<li><strong>Do the balances agree with the accountant?</strong><span>Customers, suppliers, bank and stock.</span></li>
<li><strong>Do you know how to go back?</strong><span>Who decides, by when, and what happens to that day's orders.</span></li>
</ol>
<p>Six yeses, and you go. <strong>One no, and you fix it or move the date by a week.</strong> A week's delay is forgotten by summer. A bad first day is remembered for years.</p>`,
    },
    {
      id: 'first-weekend', toc: 'The first weekend', h2: 'What happens on the weekend you switch?',
      html: `
<p>Less than people imagine, if the rehearsal went well. This is the order of work when the first day is a Monday and your weekend is Saturday and Sunday.</p>
<ol class="rwx-steps">
<li><strong>Friday, midday.</strong> Last invoices in the old system. From here it is for reading only.</li>
<li><strong>Friday afternoon.</strong> Copy everything, twice, to two different places. Open one copy to prove that it works.</li>
<li><strong>Saturday.</strong> Count the stock in pairs, one counting and one writing. Enter open orders by hand, one at a time.</li>
<li><strong>Sunday morning.</strong> Load the balances. The accountant checks them against the old books and signs the sheet.</li>
<li><strong>Sunday afternoon.</strong> Two people enter three orders each. If all six are right, go home early and sleep.</li>
<li><strong>Monday, 8 o'clock.</strong> Someone from the supplier sits with you, in the room or on a video call, and stays until closing time.</li>
</ol>
<p>Then keep one shared list of questions for the first two weeks. Read it aloud every morning for ten minutes. Most entries will be about one button.</p>`,
    },
    {
      id: 'effort', toc: 'What it costs', h2: 'What does ERP implementation cost, and what moves the price?',
      html: `
<p>Implementation is mostly people's time, so ask for the estimate in days before you look at the total. It also shows the half of the cost that never appears on an invoice: yours. This split is an example for the same made-up studio.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Work</th><th scope="col">Supplier, days</th><th scope="col" class="us">Your team, days</th></tr></thead>
<tbody>
<tr><th scope="row">Following the work and agreeing the plan</th><td>9</td><td class="us">8</td></tr>
<tr><th scope="row">Setting up and linking</th><td>26</td><td class="us">7</td></tr>
<tr><th scope="row">Cleaning and loading data</th><td>8</td><td class="us">18</td></tr>
<tr><th scope="row">Testing and fixing</th><td>9</td><td class="us">14</td></tr>
<tr><th scope="row">Teaching, switching and the first days</th><td>10</td><td class="us">15</td></tr>
<tr><th scope="row"><strong>Total</strong></th><td><strong>62</strong></td><td class="us"><strong>62</strong></td></tr>
</tbody>
</table>
</div>
<p>Three things move the supplier's column most: the number of links to other systems, the documents that must look exactly as they do today, and changes asked for after the plan is agreed. You control all three. A useful habit is a second list called "after the first month". Every good idea that arrives late goes there, and many of them turn out not to be needed.</p>
<p>When you compare offers, set the days side by side. An offer with two days for data and one for teaching is not cheaper. It has moved that work to you without saying so.</p>`,
    },
    {
      id: 'slipping', toc: 'Signs of trouble', h2: 'How do you spot a project that is slipping?',
      html: `
<p>Early, if you know where to look. Dates are the last thing to show it.</p>
<ul class="rwx-checks">
<li><strong>Questions stay open for more than a week</strong><span>The lead needs more time, or more authority.</span></li>
<li><strong>Nobody on your side has used it by the halfway point</strong><span>Ask to enter one order yourself this week, finished or not.</span></li>
<li><strong>The list of wishes is longer than the list of tests</strong><span>Stop adding. Move wishes to after the first month.</span></li>
<li><strong>The word "almost" appears in three meetings running</strong><span>Ask what would prove that it is done.</span></li>
</ul>
<p>Any one of these can be put right in a week. All four together call for a pause, and an honest talk about what the first version must do.</p>`,
    },
    {
      id: 'how-we-work', toc: 'How we work', h2: 'How we take a UAE business through it',
      html: `
<p>TechAuditPros is a software development company, web design company and digital marketing agency in Kochi, Kerala, India. Our UAE projects run online, from our desks to yours, with an hour and a half between our clocks. We have put our own TAP ERP to work in a tyre distribution business and in <a href="/results/viraat-marine-erp/">a shipyard</a>.</p>
<p>The first step with us is small: one order, followed from the first call to the payment. You then get a dated plan and a written price, with the days for both sides shown. You can read more about <a href="/ae/erp/">our ERP work for the UAE</a>, or open our <a href="/demo/tyre-erp/">live ERP demo</a> and try it today.</p>
{{CTA}}`,
    },
  ],

  cta: { title: 'You do not need a leap. You need a first step.', text: 'Tell us about your business and the day you would love to start. We will reply by email or WhatsApp with the first three steps, and tell you if the date is realistic.' },

  faq: [
    { q: 'How long does ERP implementation take in the UAE?', a: 'As a planning rule, allow about 8 weeks for up to 10 users, 14 weeks for 11 to 50 and 24 weeks for more than 50, for a first version in one or two branches. Add time if the plan crosses Ramadan or an Eid, or if your product lists have never been cleaned.' },
    { q: 'What are the main steps of an ERP implementation?', a: 'Follow the work, agree the plan, set up the system, clean the data, test and teach, and switch over. Each step needs a proof that it is finished, such as ten real orders that end with the right totals before you switch.' },
    { q: 'What is the best time of year to go live with an ERP in the UAE?', a: 'The 1st of a month with a clear run of weeks before it. April, June, September and October suit many businesses. Avoid teaching during Ramadan, testing in the week of an Eid, and switching in your own busiest season.' },
    { q: 'Can we implement an ERP during Ramadan?', a: 'Yes, with the right work. The private-sector working day is two hours shorter, so use the month for mapping, decisions and cleaning lists. Keep teaching, testing and the first day for after Eid Al Fitr.' },
    { q: 'How much of our own time will it take?', a: 'In our example with 24 users, the client\'s team spends about 62 days in all, as many as the supplier. The project lead gives about 12 hours a week, three key people about 5 hours each, and the owner one or two.' },
    { q: 'Should we run the old and new systems side by side?', a: 'For testing, yes: put the same ten orders through both and compare. After the first day, no. Entering everything twice tires people, and then neither system is right. Keep the old one open for reading only.' },
    { q: 'Is Demo Khor Walnut Studio a real company?', a: 'No. We invented the studio, its records and its plan for this guide, and built the sample screens ourselves. The calendar dates of 2027 are real, and the holiday dates are the expected ones.' },
  ],

  video: {
    name: 'One small step: a short story about a family business and a big change',
    description: 'In 42 seconds, told in AI-made pictures and music: Huda wants to change how her family\'s furniture studio in Sharjah works, and her father Hassan is afraid to let go of his old order book. Maya and Leo order their first dining table, father and daughter begin with one small step, and the table is full of friends on time. On-screen words: "Big changes can feel frightening. Then someone believes in you. One small step. Then another. Run smarter." Three sample screens follow, and it ends on the TechAuditPros line "Get found. Sell more. Run smarter."',
    src: '/assets/videos/blog/erp-implementation-uae.mp4',
    poster: IMG + 'eiu-video-poster.jpg',
    duration: 'PT42S',
    uploadDate: '2026-12-15T21:00:00+05:30',
  },

  related: [
    { tag: 'Guide', url: '/blog/erp-and-accounting-software-uae/' },
    { tag: 'Guide', url: '/blog/automotive-erp-software-uae/' },
    { tag: 'Guide', url: '/blog/erp-software-uae/' },
    { tag: 'Guide', url: '/blog/erp-software-companies-in-dubai/' },
    { tag: 'UAE', url: '/ae/erp/', title: 'ERP for UAE businesses' },
    { tag: 'Guide', url: '/blog/erp-implementation-guide.html' },
    { tag: 'Live demo', url: '/demo/tyre-erp/', title: 'Try a live ERP demo' },
    { tag: 'Service', url: '/erp-software/', title: 'ERP software by TechAuditPros' },
  ],

  sources: [
    { label: 'UAE government portal: Working hours in the private sector', url: 'https://u.ae/en/information-and-services/jobs/sector-of-employment/employment-in-the-private-sector/working-hours' },
    { label: 'Gulf News: Ramadan, Eid Al Fitr and Eid Al Adha 2027, expected UAE dates', url: 'https://gulfnews.com/living-in-uae/ask-us/ramadan-2027-eid-al-fitr-eid-al-adha-uae-public-holidays-1.500712923' },
    { label: 'UAE Ministry of Finance: Ministerial Decision No. 66 of 2026 on the e-invoicing dates', url: 'https://mof.gov.ae/wp-content/uploads/2026/05/Ministerial-Resolution-No.-66-of-2026-Amending-Certain-Provisions-of-Ministerial-Resolution-No.-244-of-2025-Regarding-the-Implementation-of-the-Electronic-Invoicing-System-En-20260514.pdf' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros with the help of AI tools. The picture at the top and the pictures in the film are AI-made. The music is "Emotional Inspiring" by AtlasAudio, used under licence. Demo Khor Walnut Studio, its records, hours and days are invented to show how a plan works; your own will differ. Holiday dates for 2027 are expected dates and depend on the sighting of the moon. Checked on 15 December 2026.',
};
