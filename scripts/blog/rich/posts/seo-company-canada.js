'use strict';
// Target: "seo company" in Canada (4.4K a month, difficulty 31), numbers from the owner's keyword research of 8 Dec 2026.
// Canada set of 28 Dec 2026. Angle: the five Canadian rules an SEO company has to work within (anti-spam law, the
// Competition Act on fake reviews, French in Quebec, website accessibility in Ontario, privacy when work is done abroad),
// with a rule finder. No list of "best" companies, no prices (prices are on /ca/seo-pricing/).
// Not repeated here: what the services are (/ca/seo-services/ already shows on Google for that), and the UK, UAE,
// Australia and USA agency guides. Every rule was read at its official source on 28 Dec 2026. No competitor names.
// No film yet: the film allowance refills in January 2027.
const IMG = '/assets/images/blog/seo-company-canada/';

// Pictures redone 30 Dec 2026 on the owner's word (rule 8): candid and ordinary, nobody looks at the camera, a business that can afford real search work: a physiotherapy clinic in Ottawa with a reception, staff and treatment rooms. Reference photos of Ottawa physiotherapy clinics looked at first.
const fig = (n, alt, cap) => `<figure class="rwx-pic"><img src="${IMG}scc-p${n}.webp" alt="${alt}" width="1400" height="788" loading="lazy" decoding="async" /><figcaption><span class="rwx-ai">AI-made picture</span> ${cap}</figcaption></figure>`;

const RULES = {
  mail: { on: 'We email or text customers, or want to ask for reviews by message', name: 'Canada\'s anti-spam legislation (CASL)', ask: 'Ask the company how it gets consent before any commercial email or text goes out in your name, and where that consent is recorded.' },
  rev: { on: 'We show reviews or testimonials, or want more of them', name: 'The Competition Act, on misleading representations', ask: 'Ask for a written promise that nobody will write, buy or reward reviews, and that staff who post anything say they work for you.' },
  qc: { on: 'We have an address in Quebec, or sell to people there', name: 'Quebec\'s French language rules', ask: 'Ask who writes the French pages, and whether advertising, the website and invoices will all be available in French.' },
  on: { on: 'We are in Ontario and have 50 or more employees', name: 'Ontario\'s accessibility law (AODA)', ask: 'Ask for new pages to be built and tested to the WCAG standard, and for the test results in writing.' },
  out: { on: 'The company, or its tools, will be outside Canada', name: 'The federal privacy law (PIPEDA)', ask: 'Ask which customer details the company can see, in which country, and get its duties written into the contract. You stay accountable.' },
};

const TOOL = `
<style>
.crf{ border:1px solid var(--line); border-radius:18px; overflow:hidden; background:#fff; margin:22px 0 10px; }
.crf-q{ padding:18px 22px; border-bottom:1px solid var(--line); } .crf-q b{ display:block; margin-bottom:10px; }
.crf-o{ display:grid; grid-template-columns:1fr; gap:8px; }
.crf-o button{ min-height:52px; padding:10px 14px; text-align:left; font:inherit; font-weight:600; line-height:1.3; border:1.5px solid #63707f; border-radius:9px; background:#fff; color:#0B2036; cursor:pointer; }
.crf-o button[aria-pressed=true]{ background:#12355B; border-color:#12355B; color:#fff; } .crf-o button:focus-visible{ outline:3px solid #F08A4B; outline-offset:2px; }
.crf-r{ padding:22px; background:#0E3350; color:#dbe6ef; line-height:1.5; } .crf-r b.t{ display:block; font-size:1.35rem; line-height:1.25; color:#fff; }
.crf-r p{ margin:10px 0 0; } .crf-r ol{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:10px; }
.crf-r ol li{ margin:0; padding:12px 14px; border-radius:10px; background:#17466b; color:#fff; } .crf-r ol li span{ display:block; font-size:.8rem; letter-spacing:.08em; text-transform:uppercase; color:#F6C945; margin-bottom:2px; }
</style>
<div class="crf" id="crf">
  <div class="crf-q"><b id="crf-a">Tap every line that is true for your business.</b><div class="crf-o" role="group" aria-labelledby="crf-a">${Object.keys(RULES).map((k) => `<button type="button" data-k="${k}" aria-pressed="false">${RULES[k].on}</button>`).join('')}</div></div>
  <div class="crf-r" id="crf-r" aria-live="polite"><b class="t">Your rules appear here.</b><p>Tap one line or more. Two rules apply to everybody and are always shown.</p></div>
</div>
<script>
(function () {
  var box = document.getElementById('crf'), out = document.getElementById('crf-r'), R = ${JSON.stringify(RULES)}, on = {};
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-k]'); if (!b) return; var k = b.dataset.k; on[k] = !on[k]; b.setAttribute('aria-pressed', !!on[k]);
    var ks = Object.keys(R).filter(function (x) { return on[x]; });
    var h = '<b class="t">' + (ks.length ? ks.length + (ks.length === 1 ? ' Canadian rule touches' : ' Canadian rules touch') + ' your search work.' : 'Two points apply to every business.') + '</b><ol>';
    ks.forEach(function (x) { h += '<li><span>' + R[x].name + '</span>' + R[x].ask + '</li>'; });
    h += '<li><span>Always: Google\\'s own guidance</span>No company can guarantee first place. Ask what work is done each month, and to see it.</li>';
    h += '<li><span>Always: your accounts</span>Search Console, Analytics and the Business Profile stay in your name. The company is added as a user.</li></ol>';
    out.innerHTML = h;
  });
})();
</script>`;

module.exports = {
  url: '/blog/seo-company-canada/',
  title: 'SEO Company in Canada: 5 Canadian Rules It Must Know',
  description: 'Choosing an SEO company in Canada: five Canadian rules it must know, and what to ask. Start with a 2-week trial of real SEO work.',
  h1: 'SEO company in Canada: five rules it must know before it touches your site',
  lede: 'Most advice on choosing an SEO company is the same in every country: look at results, read reviews, compare prices. In Canada there is a better first test. Search work here runs into real Canadian rules, on email, on reviews, on French, on accessibility and on privacy. A company that knows them protects you. A company that has never heard of them can get you into trouble while it gets you clicks.',
  datePublished: '2026-12-28',
  region: 'Canada',
  hreflang: 'en-ca',
  locale: 'en_CA',
  cat: 'seo',
  catLabel: 'SEO, AEO and GEO',
  share: { image: IMG + 'share-1200x630.jpg', w: 1200, h: 630, alt: 'SEO company in Canada: the owner of a physiotherapy clinic in Ottawa and his receptionist read a printed sheet together at the reception counter.' },
  card: { image: IMG + 'card-700.jpg', w: 700, h: 368 },
  prompts: ['Search this guide and our blog', 'Can an SEO company guarantee first place?', 'Are paid reviews legal in Canada?', 'Does a Quebec website need French?', 'What is CASL?'],
  llms: 'How to choose an SEO company in Canada by the Canadian rules it must work within: Canada\'s anti-spam legislation for commercial emails and texts, the Competition Act on false or misleading representations and fake reviews, Quebec\'s duty to make advertising and websites available in French, Ontario\'s accessibility law for organizations with 50 or more employees, and the federal privacy regulator\'s guidance when work is done outside Canada. Includes a table of the five rules, a rule finder that shows which ones touch a given business, what Google itself says about guarantees, and eight questions to ask before signing.',

  hubPic: { src: IMG + 'scc-hub.webp', w: 1400, h: 735 },
  leadPic: { src: IMG + 'scc-owner.webp', w: 1400, h: 788, ai: true,
    alt: 'AI-made picture of the owner of a physiotherapy clinic in Ottawa in a navy polo shirt, standing at the reception counter with his receptionist, both reading a printed sheet, a bright treatment room behind them.',
    caption: 'An AI-made picture. A clinic has a good name to protect. So does every business that hires a search company.' },

  answerHtml: `
<p><span class="tag">Short answer</span>A good SEO company in Canada does the usual work, on pages, speed, the Business Profile and links, and it stays inside five Canadian rules while doing it. It gets consent before commercial emails or texts. It never buys or writes reviews. It provides French for Quebec. It builds to the accessibility standard that Ontario requires of larger organizations. And it is open about where your data goes. Google adds a sixth point: nobody can guarantee first place.</p>`,

  sections: [
    {
      id: 'what-it-does', toc: 'What an SEO company does', h2: 'What does an SEO company do, and what can it not do?',
      html: `
<p>An SEO company helps the right people find your business in Google, and now in AI answers too. The work falls into a few plain jobs: making sure Google can read your site, writing pages that answer what buyers ask, keeping your Business Profile complete, and earning mentions from other good websites. Our page on <a href="/ca/seo-services/">SEO services for Canadian businesses</a> walks through each one.</p>
<p>What it cannot do is control Google. Google's own guide to hiring an SEO is blunt about it, and tells owners to walk away from anyone who promises a ranking.</p>
<blockquote><p>No one can guarantee a #1 ranking on Google.</p></blockquote>
<p>So the promise to look for is not a position. It is a list of work, done every month, that you can see. Everything else on this page is about making sure that work is also safe for a business in Canada.</p>`,
    },
    {
      id: 'five-rules', toc: 'The five rules', h2: 'Which Canadian rules does search work run into?',
      html: `
<p>None of these rules was written for SEO. Each one is touched by something an SEO company does in a normal month.</p>
<div class="rwx-tablewrap">
<table class="rwx-table">
<thead><tr><th scope="col">Rule</th><th scope="col">What it covers</th><th scope="col">Where SEO work meets it</th><th scope="col" class="us">What a good company does</th></tr></thead>
<tbody>
<tr><th scope="row">Anti-spam legislation (CASL)</th><td>Commercial electronic messages, such as emails and texts that promote a business.</td><td>Emails that ask customers for reviews, newsletters, and messages to other sites asking for a link.</td><td class="us">Checks consent before anything is sent in your name, and keeps a record of it.</td></tr>
<tr><th scope="row">Competition Act</th><td>Promoting a business with a statement that is false or misleading in a material respect.</td><td>Reviews, testimonials and claims such as "number one in Toronto".</td><td class="us">Never writes, buys or rewards reviews. Keeps claims to what can be shown.</td></tr>
<tr><th scope="row">French in Quebec</th><td>Quebec asks businesses to make catalogues, advertising and websites available in French.</td><td>Any page, advertisement or profile aimed at customers in Quebec.</td><td class="us">Plans French pages written by a fluent writer, not a machine copy.</td></tr>
<tr><th scope="row">Accessibility in Ontario (AODA)</th><td>Public websites of businesses and non-profits with 50 or more employees, and of public bodies.</td><td>New pages, templates, forms and documents put on the site.</td><td class="us">Builds and tests to the WCAG standard, and shows you the test.</td></tr>
<tr><th scope="row">Privacy (PIPEDA)</th><td>Personal information that a business hands to another organization to process.</td><td>Analytics, form entries and customer lists that the company can open.</td><td class="us">Says which data it sees and where, and accepts its duties in the contract.</td></tr>
</tbody>
</table>
</div>
<p class="rwx-hint">On a phone, swipe the table sideways to see every column.</p>
<p>This is general information and not legal advice. For your own case, ask a lawyer in your province. The point here is narrower: an SEO company should at least know that these rules exist.</p>`,
    },
    {
      id: 'rule-finder', toc: 'Find your rules', h2: 'Which of the five rules touch your business?',
      html: `
<p>Not every rule applies to every company. A bakery in Halifax with six staff has a shorter list than a furniture maker in Mississauga with eighty. Tap what is true for you.</p>
${TOOL}
<p>Take the result into your first call with any SEO company. For each rule on your list, ask the question shown. You are not testing its legal knowledge. You are finding out whether it has ever thought about your side of the risk. Your taps stay in your browser.</p>`,
    },
    {
      id: 'reviews-and-email', toc: 'Reviews and email', h2: 'Where does SEO work most often go wrong in Canada?',
      html: `
<p>In two places: reviews and email.</p>
<p><strong>Reviews.</strong> Good reviews help a business show up in local results, so the temptation is obvious. The Competition Bureau has written about advertisements dressed up as independent reviews, a practice it calls astroturfing. Its digest on deceptive marketing describes companies that reward customers for positive reviews, and it mentions search engine optimization firms that pay people to post fake ones. The Competition Act prohibits promoting a business through a representation that is false or misleading in a material respect. So a fake review is not a clever shortcut. It is a misleading statement made to promote your business.</p>
<p><strong>Email and text.</strong> Asking customers for a review by email, sending a newsletter, writing to another website to ask for a link: all of these are electronic messages with a commercial purpose. Canada's anti-spam legislation covers commercial electronic messages, and the federal guidance for businesses says to understand the consent requirements before sending commercial emails. It says the same care applies to text messages.</p>
<p>The safe pattern is simple. Ask real customers, one at a time, through a channel where you already have their consent. Never offer a reward. Reply to every review, good or bad.</p>
${fig(2, 'AI-made picture of the receptionist of the clinic handing a small blank card across the reception counter to a smiling older patient in a winter coat and scarf.', 'Asking a real patient, one at a time, with no reward. That is the whole method.')}`,
    },
    {
      id: 'french-and-access', toc: 'French and accessibility', h2: 'Does your site need French pages, or an accessibility check?',
      html: `
<p><strong>French.</strong> The Government of Quebec lists what it expects of businesses. Among the duties: respect the right of consumers to be informed and served in French, make catalogues, advertising and websites available in French, and write contracts, invoices and receipts for consumers in French. If you sell to Quebec, an SEO company that proposes English-only pages for Montreal has not done its reading. French pages also do real search work: a search typed in French is best answered by a page written in French.</p>
<p><strong>Accessibility.</strong> Ontario's rule is specific. Since 1 January 2021, the province's accessibility law requires businesses and non-profit organizations with 50 or more employees, and designated public sector organizations, to make their public websites accessible. The guidance names the WCAG 2.0 standard. The organization that controls the website is the one that must comply, whether it runs the site itself or through a contractor.</p>
<p>Even where neither rule binds you, both are good practice. Clear headings, readable contrast and text alternatives for pictures help every visitor, and they help Google and AI assistants read the page as well.</p>
${fig(3, 'AI-made picture of an older man with a walking frame coming in through the wide automatic glass door of the clinic, a physiotherapist walking over to welcome him, snow on the pavement outside.', 'A door everyone can get through, and a website everyone can read. It is the same idea.')}`,
    },
    {
      id: 'outside-canada', toc: 'A company outside Canada', h2: 'Can an SEO company outside Canada do this work?',
      html: `
<p>Yes, and many Canadian businesses use one. We are one ourselves, so here is the careful answer and not the convenient one.</p>
<p>The Office of the Privacy Commissioner of Canada has guidelines on sending personal information to another organization for processing, including one outside Canada. They say the federal privacy law does not prohibit it. They also say the Canadian organization is held accountable for that information under each arrangement. So the work may be done abroad, and the responsibility stays with you.</p>
<p>In practice that means three habits. Keep every account in your own name and add the company as a user, so that you can remove it in one click. Give it only the access the work needs: search data, not your customer list. And put its duties in the contract, including what happens to your data when the work ends.</p>`,
    },
    {
      id: 'questions', toc: 'Eight questions to ask', h2: 'What should you ask an SEO company in Canada before you sign?',
      html: `
<ol class="rwx-steps">
<li><strong>What will you do in the first month?</strong> A list of jobs, not a promise of positions.</li>
<li><strong>Will the accounts be in my name?</strong> Search Console, Analytics and the Business Profile.</li>
<li><strong>How do you get reviews?</strong> The only good answer is: by asking real customers, with no reward.</li>
<li><strong>Who sends emails in my name, and with what consent?</strong> Think of CASL.</li>
<li><strong>Do you write French pages?</strong> If you sell to Quebec, by a fluent writer.</li>
<li><strong>Do you test for accessibility?</strong> Ask to see one test.</li>
<li><strong>Which of my data can you see, and where?</strong> And what happens to it afterwards.</li>
<li><strong>How do I leave?</strong> Notice period, and what you hand back.</li>
</ol>
<p>Prices come last, once the answers are in. Ours are public on the <a href="/ca/seo-pricing/">SEO pricing page for Canada</a>, so you can compare them with any quote.</p>
${fig(4, 'AI-made picture of the clinic owner at the desk in his small office, on a phone call with a printed list in front of him and a pen in his hand.', 'Eight questions, asked on one call, before anything is signed.')}`,
    },
    {
      id: 'our-work', toc: 'How we work', h2: 'An SEO company for Canada: how TechAuditPros works',
      html: `
<p>We are TechAuditPros, a team in Kochi, Kerala, India, that does search work, builds websites and writes business software. There is no Canadian office behind this page. Clients in Canada reach us by video call, WhatsApp and email, and the time gap is real: nine in the morning in Toronto in winter is half past seven in the evening in Kochi.</p>
<p>Your accounts stay in your name, and we are added as users. Each month you get one page that lists what was done, with numbers from your own accounts. We do not write reviews, and we do not promise positions.</p>
<p>Our search work covers Google and AI answers together, as our <a href="/seo-aeo-geo/">SEO, AEO and GEO service</a> explains. The same team builds websites and business software, so a technical fix does not wait for another company. If your stock and orders need a system as well, see our guide to <a href="/blog/erp-software-canada/">ERP software in Canada</a>. And you can begin with <a href="/seo-free-trial/">two weeks of real work</a> before you decide.</p>
${fig(5, 'AI-made picture of the clinic owner at his office desk on a laptop video call split into four squares, three members of our team each at their own desk and his own face in the fourth square, a snowy morning outside the window.', 'Nine in the morning in Ottawa, half past seven in the evening in Kochi: a call with our team.')}
{{CTA}}`,
    },
  ],

  cta: { title: 'Send us your web address and your province.', text: 'Add one line about what you sell. We reply within 1 working day to book a 30-minute call.' },

  faq: [
    { q: 'How do I choose an SEO company in Canada?', a: 'Ask what work it will do in the first month, check that your accounts stay in your name, and test whether it knows the Canadian rules its work touches: the anti-spam law, the Competition Act on reviews, French for Quebec, accessibility in Ontario and privacy. Compare prices last.' },
    { q: 'Can an SEO company guarantee first place on Google?', a: 'No. Google states in its guide to hiring an SEO that no one can guarantee a number one ranking, and advises owners to find someone else if an SEO guarantees first place.' },
    { q: 'Is it legal to pay for reviews in Canada?', a: 'The Competition Act prohibits promoting a business through a representation that is false or misleading in a material respect. The Competition Bureau has warned about advertisements that pose as independent reviews, including reviews that are paid for or rewarded. Ask real customers and offer nothing in return.' },
    { q: 'Does CASL apply to emails that ask for reviews or links?', a: 'Canada\'s anti-spam legislation covers commercial electronic messages, which are messages that encourage participation in a commercial activity. Federal guidance tells businesses to understand the consent requirements before sending commercial emails or texts. Ask your SEO company how it handles consent, and check your own case with a lawyer.' },
    { q: 'Does a website for Quebec customers have to be in French?', a: 'The Government of Quebec lists among the duties of businesses that catalogues, advertising and websites be made available in French, and that contracts, invoices and receipts for consumers be written in French. Other languages may sit beside the French version.' },
    { q: 'Which Ontario businesses must have an accessible website?', a: 'Ontario\'s guidance says that since 1 January 2021 the accessibility law requires public websites to be accessible for designated public sector organizations and for businesses and non-profit organizations with 50 or more employees. The standard named is WCAG 2.0.' },
    { q: 'Can I hire an SEO company that is outside Canada?', a: 'Yes. Guidelines from the Office of the Privacy Commissioner of Canada say the federal privacy law does not prohibit transferring personal information abroad for processing, and that the Canadian organization stays accountable for it. Keep accounts in your own name and limit what the company can see.' },
  ],

  related: [
    { tag: 'Guide', url: '/blog/local-seo-canada/' },
    { tag: 'Guide', url: '/blog/ai-seo-agency-canada/' },
    { tag: 'Canada', url: '/ca/seo-services/', title: 'SEO services for Canadian businesses' },
    { tag: 'Canada', url: '/ca/seo-pricing/', title: 'SEO pricing in Canada' },
    { tag: 'Guide', url: '/blog/erp-software-canada/' },
    { tag: 'Guide', url: '/blog/how-to-choose-a-web-design-company-canada/' },
    { tag: 'Service', url: '/seo-aeo-geo/', title: 'SEO, AEO and GEO by TechAuditPros' },
    { tag: 'Offer', url: '/seo-free-trial/', title: 'Two weeks of real SEO work' },
  ],

  sources: [
    { label: 'Google Search Central: Do you need an SEO?', url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo' },
    { label: 'Competition Bureau Canada: The Deceptive Marketing Practices Digest, Volume 1 (online reviews and astroturfing)', url: 'https://competition-bureau.canada.ca/en/deceptive-marketing-practices-digest-volume-1' },
    { label: 'Government of Canada: Canada\'s anti-spam legislation, Protect your business and comply', url: 'https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en/protect-your-business-and-comply' },
    { label: 'Gouvernement du Québec: Obligations des commerces et des entreprises en matière de langue française (in French)', url: 'https://www.quebec.ca/culture/langue-francaise/exercer-droits-langue-francaise/obligations' },
    { label: 'Government of Ontario: How to make websites accessible', url: 'https://www.ontario.ca/page/how-make-websites-accessible' },
    { label: 'Office of the Privacy Commissioner of Canada: Guidelines for processing personal data across borders', url: 'https://www.priv.gc.ca/en/privacy-topics/airports-and-borders/gl_dab_090127/' },
  ],

  note: '<strong>How this guide was made.</strong> Prepared by TechAuditPros, a digital marketing agency and software company ourselves, with the help of AI tools. The pictures are AI-made, and the Ottawa clinic is an example, not a client. This is general information, not legal advice for your case: for that, ask a lawyer in your province. Checked on 28 December 2026.',
};
