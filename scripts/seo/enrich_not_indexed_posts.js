// Strengthens the blog posts that Search Console listed as not indexed on 10 Dec 2026 and that were still thin:
// adds real sections, takes out numbers nobody can prove, and sets an honest reading time.
// Run: node scripts/seo/enrich_not_indexed_posts.js   (safe to run again)
const fs = require('fs');
const TODAY = '2026-12-10';
const TBL = 'style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.95rem;"';
const TH = 'style="padding: 10px 8px; border-bottom: 2px solid #CBD5E1;"';
const TD = 'style="padding: 12px 8px; border-bottom: 1px solid #E3E8EF; vertical-align: top;"';
const table = (head, rows) => '<div style="overflow-x: auto; margin: 25px 0;"><table ' + TBL + '><thead><tr>' + head.map((c) => '<th ' + TH + '>' + c + '</th>').join('') + '</tr></thead><tbody>'
  + rows.map((r) => '<tr>' + r.map((c) => '<td ' + TD + '>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';

const POSTS = {
'blog/why-agencies-outsource-seo-to-india.html': {
  paras: [
    ['employee payroll represents up to 65%', 'Staff costs are the largest line in most agency budgets. As salaries for senior technical developers and SEO leads rise in North America, Europe and Australia, agencies face a hard question: how to keep margins healthy and still stay competitive?'],
    ['costs an average of CA$8,200 per month', 'A local hire costs more than the salary. Payroll taxes, benefits, equipment, software licences and office space all sit on top. An offshore partner charges for the work alone, so the full cost is known before the month starts.'],
    ['The same margins apply across all other', null],
  ],
  dropBlock: 'Global Monthly Salary Comparison',
  html: `
<h2>Three sound reasons, and one poor one</h2>
<ul>
<li><strong>Depth of skill.</strong> Technical SEO needs people who read code: rendering, structured data, redirects and server logs. A partner who does this all day is usually further along than a generalist hired nearby.</li>
<li><strong>Capacity that moves with your workload.</strong> A new client can double the technical work in a month, and a lost client can halve it. A partner absorbs that swing; a salaried team cannot.</li>
<li><strong>A longer working day.</strong> Work handed over at the end of your day is already in progress while your office is closed.</li>
<li><strong>The poor reason: price alone.</strong> An agency that chooses only on the lowest quote tends to pay twice, once in rework and once in client complaints. Judge the work first and the price second.</li>
</ul>
<h2>How the working day overlaps, region by region</h2>
<p>India keeps one time zone all year and never changes its clocks. The gap to your office depends on where you are, and on the season.</p>
${table(['Your office', 'Time difference with India', 'What it means in practice'], [
  ['Dubai and Abu Dhabi', 'India is 1.5 hours ahead', 'Almost the whole working day is shared.'],
  ['London', 'India is 4.5 hours ahead in summer, 5.5 in winter', 'Your morning is shared, and the Indian team has a head start when you log on.'],
  ['New York and Toronto', 'India is 9.5 hours ahead in summer, 10.5 in winter', 'Little live overlap. Work moves overnight on written notes, with one call in your morning.'],
  ['Los Angeles and Vancouver', 'India is 12.5 hours ahead in summer, 13.5 in winter', 'A true day-and-night handover. The written brief matters most here.'],
  ['Sydney and Melbourne', 'India is 4.5 hours behind in winter, 5.5 in summer', 'Your afternoon is shared, and the Indian team carries on after you close.'],
])}
<h2>What a careful agency checks before it signs</h2>
<ul>
<li>A sample of real work: one audit and the fixes that followed it, on a site you can open yourself.</li>
<li>Who will do the work, and who checks it before it reaches you.</li>
<li>A written scope for each kind of task, with a turnaround time beside it.</li>
<li>How logins to client websites are stored, and who is allowed to use them.</li>
<li>A one-month trial on a single client before anything wider.</li>
</ul>
<h2>What stays with your agency</h2>
<p>The client relationship, the strategy and the final say on anything published stay with you. The partner works behind your name. That split keeps trust where it was built, and it lets your own people spend their hours on clients, not on crawl reports.</p>
<h2>Questions agencies often ask</h2>
<h3>Will our clients know the work is done in India?</h3>
<p>Only if you tell them. In a white-label arrangement every report and message carries your agency's name. Many agencies choose to be open about it and present the partner as their technical team.</p>
<h3>Who owns the audits, the content and the code?</h3>
<p>Put it in the agreement: everything produced for your clients belongs to you or to them. A partner who resists that clause is the wrong partner.</p>
<h3>How small can we start?</h3>
<p>One client and one kind of task is enough. A month of technical audits will show you the quality, the speed and the way questions are handled.</p>
<p>TechAuditPros does this work from Kochi, Kerala, India. Our <a href="/seo-aeo-geo/">SEO, AEO and GEO</a> page describes the service. Two guides go further: <a href="/blog/white-label-seo-agency-uk-growth.html">white-label SEO for UK agencies</a> and <a href="/blog/outsource-seo-services-au-tips.html">timezone-aligned outsourcing for Australian agencies</a>.</p>` },

'blog/how-to-outsource-web-development-to-india.html': {
  global: [
    ['A Journalist’s Deep Dive: ', ''], ["A Journalist's Deep Dive: ", ''], ['A Journalist&rsquo;s Deep Dive: ', ''], ['A Journalist&#8217;s Deep Dive: ', ''],
    ['A journalist investigation and operational guide on outsourcing web development to India, setting code standards, and hiring dedicated offshore engineers.', 'A practical guide to outsourcing web development to India: the written brief, the working model, code standards, a paid trial and a clean handover.'],
    ['we investigated the operational structures of modern offshore developer hubs. The findings are clear:', 'this guide sets out how well-run offshore projects are organised. The short version:'],
    ['code quality remains identical to an in-house engineer', 'the code can match what an in-house engineer would write'],
    ['remain 100% secure', 'stay protected by contract'],
    ['India has the largest concentration of software engineering talent globally.', 'India has one of the largest pools of software engineers in the world.'],
    ['expand capacity, cut payroll by 80%, and deploy flawless web applications', 'expand capacity, control their costs and ship dependable web applications'],
  ],
  html: `
<h2>Start with a written brief</h2>
<p>Most outsourcing trouble begins before the first line of code, with a brief that lives only in someone's head. Write it down, even on one page:</p>
<ul>
<li>What the website or application must do, as a list of pages or features.</li>
<li>Who will use it, and on which devices.</li>
<li>Two or three existing sites you like, and what you like about each one.</li>
<li>What "finished" means, and who on your side approves it.</li>
<li>The date you need it by, and what depends on that date. Larger companies can start from our <a href="/blog/website-development-company-india/#brief">two-page brief</a>.</li>
</ul>
<h2>Choose the working model that fits the job</h2>
${table(['Model', 'Best when', 'Watch for'], [
  ['Fixed scope, fixed price', 'The job is clear and has an end, such as a new company website.', 'Changes after sign-off need a written change request.'],
  ['Dedicated team', 'The work is ongoing and the priorities shift from month to month.', 'Someone on your side must set the priorities every week.'],
  ['Hours as needed', 'Small fixes and upkeep on a site that is already live.', 'Ask for a monthly statement of hours and tasks.'],
])}
<h2>A small paid trial tells you more than a long pitch</h2>
<p>Before a large project, give the team one real task that takes a week or two. Then judge four things: the questions they asked before starting, whether the work arrived when promised, how readable the code is to another developer, and the notes they handed over with it. A team that does a small job properly will usually do a large one properly.</p>
<h2>What you should see every week</h2>
<ul>
<li>A working version on a test address you can open, not a set of screenshots.</li>
<li>A short written note with three headings: done, next, blocked.</li>
<li>The code, in a repository that your company owns.</li>
</ul>
<h2>Warning signs</h2>
<ul>
<li>No questions about your business before a price is given.</li>
<li>The code, the hosting or the domain is kept in the supplier's own account.</li>
<li>One person is said to handle design, coding, testing and support.</li>
<li>The price moves after work has started, without any change in the scope.</li>
</ul>
<h2>The handover checklist</h2>
<p>When the project ends, you should hold all of this in your own name:</p>
<ul>
<li>The full code repository, with its history.</li>
<li>Logins for hosting, the domain, email and analytics.</li>
<li>Design source files, and the content in a form you can edit.</li>
<li>A list of every outside service the site depends on, and who pays for each.</li>
<li>A short document on how to make the common changes.</li>
</ul>
<p>TechAuditPros is a software development, web design and digital marketing company in Kochi, Kerala, India. See our <a href="/website-design/">website design</a> page, or read <a href="/blog/how-to-choose-a-web-development-company.html">how to choose a web development company</a>.</p>` },

'blog/advantages-partnering-ai-white-label-seo.html': {
  paras: [
    ['scale their output by 400%', 'AI tools find technical problems quickly, and trained developers fix them. An agency that pairs the two can take on more technical work without building a large in-house team.'],
  ],
  global: [
    ['rapid AI insights and flawless code deployment by offshore teams', 'rapid AI insights and careful code deployment by offshore teams'],
    ['guarantees sustainable agency scale, lower client churn, and superior search positioning', 'supports steady agency growth, lower client churn and stronger search positions'],
  ],
  html: `
<h2>What AI does well in SEO work, and where a person must decide</h2>
${table(['Task', 'What AI tools do well', 'What a person still does'], [
  ['Site audits', 'Crawl thousands of pages and group the errors by pattern.', 'Decide which errors matter for this client, and in what order to fix them.'],
  ['Structured data', 'Draft the markup for a type of page.', 'Check it against what the page really says, then test it and deploy it.'],
  ['Content', 'Outline a topic and suggest the questions people ask.', 'Add first-hand knowledge, check every fact, and write in the client\'s voice.'],
  ['Reporting', 'Summarise a month of data in plain words.', 'Explain what it means for the client\'s business and what happens next.'],
])}
<h2>Five questions to ask an AI-driven partner</h2>
<ul>
<li>Which tools do you use, and who reviews what they produce?</li>
<li>Is any client data sent to an AI service, and under what terms?</li>
<li>Does a person approve every change before it goes live on a client's site?</li>
<li>How do you check AI-written text for facts, and for sameness with other pages?</li>
<li>Can we see one finished audit, and the fixes that followed it?</li>
</ul>
<h2>Being found in AI answers is now part of the brief</h2>
<p>Clients have started to ask a new question: why does an AI assistant not mention us? Answer engines and AI overviews draw on pages that are easy to read, clearly structured and trusted elsewhere on the web. A white-label partner should cover the groundwork for this too: clean structured data, direct answers near the top of key pages, and crawl access for the AI services the client wants to be seen in. Our guide <a href="/blog/aeo-and-geo-explained.html">AEO and GEO explained</a> sets out the terms.</p>
<h2>How to measure the partnership</h2>
<ul>
<li><strong>Turnaround:</strong> the days from a request to a fix that is live.</li>
<li><strong>Fixes shipped:</strong> the number completed each month, not the number recommended.</li>
<li><strong>Search Console:</strong> error counts before and after, report by report.</li>
<li><strong>Rework:</strong> how often a task comes back because it was wrong the first time.</li>
</ul>
<p>Be wary of any partner who promises a ranking. Nobody controls the search results. A good partner controls the quality and the speed of the work.</p>
<h2>Where this model goes wrong</h2>
<ul>
<li>AI-written pages are published without a person reading them.</li>
<li>Tool reports are forwarded to the client with no fixes behind them.</li>
<li>The scope is so loose that neither side can say what was promised.</li>
</ul>
<p>TechAuditPros is an AI-first tech consultancy in Kochi, Kerala, India. Read about the service on our <a href="/seo-aeo-geo/">SEO, AEO and GEO</a> page.</p>` },

'blog/outsourcing-technical-seo-agency-guide.html': {
  paras: [
    ['Wholesale pricing is the fuel', 'White-label pricing usually takes one of three shapes: a fixed price for a one-time audit, a monthly retainer for ongoing fixes, or a block of developer hours. Ask for the scope behind each price in writing, so that you can compare partners like for like.'],
    ['retail markup', 'Your margin is the difference between what you charge the client and what the partner charges you, less the time your own team spends on account management and on checking the work. Count that time honestly before you set the retail price.'],
  ],
  toc: [['access-and-safety', '6. Access, Safety and Rollback'], ['verify-the-work', '7. How to Verify the Work'], ['first-30-days', '8. A First 30 Days That Works']],
  html: `
<h2 id="access-and-safety">6. Access, Safety and Rollback</h2>
<p>Technical fixes touch live client websites, so agree the safety rules before the first change is made:</p>
<ul>
<li><strong>Staging first.</strong> Every change is made and checked on a copy of the site before it reaches the live one.</li>
<li><strong>Least access.</strong> The team gets only the logins the task needs, each person has their own, and access ends when the work ends.</li>
<li><strong>Backup before change.</strong> A fresh backup is taken, and the way back is tested, before any deployment.</li>
<li><strong>A change log.</strong> One shared record lists what changed, when, by whom and why. It is the first place to look when a ranking moves.</li>
</ul>
<h2 id="verify-the-work">7. How to Verify the Work</h2>
<p>Do not accept "fixed" without evidence. For each kind of task, ask for a before and an after:</p>
${table(['Task', 'Evidence to ask for'], [
  ['Speed work', 'Lighthouse or PageSpeed Insights reports for the same page, before and after, on mobile.'],
  ['Structured data', 'A pass in Google\'s Rich Results Test, and the item appearing in the Search Console enhancement reports.'],
  ['Indexing fixes', 'The URL Inspection result in Search Console, and the affected count falling in the Page indexing report.'],
  ['Redirects and hreflang', 'A crawl export that shows each old address, its new address and the status code.'],
])}
<h2 id="first-30-days">8. A First 30 Days That Works</h2>
<ul>
<li><strong>Week 1:</strong> access, a full crawl, and a list of findings ranked by effect and by effort.</li>
<li><strong>Week 2:</strong> the quick, safe fixes go live, each with its evidence.</li>
<li><strong>Week 3:</strong> the larger items, such as templates, speed and structured data, are built and tested on staging.</li>
<li><strong>Week 4:</strong> deployment, a second crawl to confirm, and a report your client can read.</li>
</ul>
<p>TechAuditPros does technical SEO from Kochi, Kerala, India. The service is described on our <a href="/seo-aeo-geo/">SEO, AEO and GEO</a> page, and <a href="/blog/technical-seo-vs-on-page-seo-explained.html">technical SEO vs on-page SEO</a> explains where the technical part begins and ends.</p>` },
};

for (const [f, a] of Object.entries(POSTS)) {
  let h = fs.readFileSync(f, 'utf8'); const nl = h.includes('\r\n') ? '\r\n' : '\n'; const notes = [];
  h = h.replace(/<!-- enrich:start -->[\s\S]*?<!-- enrich:end -->\r?\n?/, '');
  for (const [from, to] of a.global || []) { if (h.includes(from)) { h = h.split(from).join(to); notes.push('reworded'); } }
  for (const [key, inner] of a.paras || []) {
    const j = h.indexOf(key, h.lastIndexOf('<article')); if (j < 0) continue;
    const s = h.lastIndexOf('<p', j), e = h.indexOf('</p>', j) + 4, open = h.slice(s, h.indexOf('>', s) + 1);
    h = h.slice(0, s) + (inner === null ? '' : open + inner + '</p>') + h.slice(e); notes.push(inner === null ? 'paragraph removed' : 'paragraph rewritten');
  }
  if (a.dropBlock) { const j = h.indexOf(a.dropBlock); if (j > 0) { const s = h.lastIndexOf('<div', j), e = h.indexOf('</div>', h.indexOf('</table>', j)) + 6; h = h.slice(0, s) + h.slice(e); notes.push('unproven table removed'); } }
  for (const [id, label] of a.toc || []) {
    if (h.includes('href="#' + id + '"')) continue;
    const m = h.match(/<li><a href="#white-label-pricing"( style="[^"]*")>[^<]*<\/a><\/li>/); if (!m) throw new Error(f + ': contents list not found');
    const last = [...h.matchAll(/<li><a href="#[a-z0-9-]+" style="[^"]*">[^<]*<\/a><\/li>/g)].filter((x) => x.index >= m.index).pop();
    const at = last.index + last[0].length; h = h.slice(0, at) + nl + '                    <li><a href="#' + id + '"' + m[1] + '>' + label + '</a></li>' + h.slice(at);
  }
  const end = h.indexOf('</article>'); if (end < 0) throw new Error(f + ': no article');
  const d2 = h.lastIndexOf('</div>', end); const d1 = h.lastIndexOf('</div>', d2 - 1);   // d1 closes the post body
  if (d1 < 0) throw new Error(f + ': body end not found');
  h = h.slice(0, d1) + '<!-- enrich:start -->' + a.html.replace(/\r?\n/g, nl) + nl + '<!-- enrich:end -->' + nl + h.slice(d1);
  const words = h.slice(h.lastIndexOf('<article'), h.indexOf('</article>')).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  h = h.replace(/\d+ Min Read/, Math.max(2, Math.round(words / 200)) + ' Min Read');
  h = h.replace(/("dateModified"\s*:\s*")[^"]*(")/g, '$1' + TODAY + '$2');
  for (const m of h.matchAll(/href="(\/[^"#?]*)"/g)) { let p = m[1].slice(1); if (p === '' || p.endsWith('/')) p += 'index.html'; if (!/\.(css|js|png|jpg|webp|svg|ico|json|xml|txt|mp4)$/.test(p) && !fs.existsSync(p)) throw new Error(f + ': broken link ' + m[1]); }
  if (/\*\*/.test(h.slice(h.lastIndexOf('<article'), h.indexOf('</article>')))) notes.push('WARNING: stray ** left in the article');
  fs.writeFileSync(f, h);
  console.log(f + ' -> ' + words + ' words in the article' + (notes.length ? ' | ' + [...new Set(notes)].join(', ') : ''));
}
