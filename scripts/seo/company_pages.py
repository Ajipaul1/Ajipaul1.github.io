# Builds /contact/ and /editorial-policy/ from the shell of /website-design/ (same header, footer, enquiry form).
#   python -I scripts/seo/company_pages.py      then run scripts/seo/page_health.py
import re, json, os, html
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..') + '/'
shell = open(R + 'website-design/index.html', encoding='utf8').read()
SITE = 'https://techauditpros.com'
ORG = {"@id": SITE + "/#organization"}
def build(slug, name, title, desc, crumb, eyebrow, h1, lead, main, ld, cta):
    s = shell; url = f'{SITE}/{slug}/'
    s = re.sub(r'<title>[\s\S]*?</title>', lambda m: f'<title>{title}</title>', s)
    e = html.escape(desc, quote=True)
    for k in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
        s = re.sub(r'<meta ' + re.escape(k) + r' content="[^"]*"', lambda m: f'<meta {k} content="{e}"', s)
    for k in ('property="og:title"', 'name="twitter:title"'):
        s = re.sub(r'<meta ' + re.escape(k) + r' content="[^"]*"', lambda m: f'<meta {k} content="{title}"', s)
    a, b = s.index('<header'), s.index('</header>')
    head = s[:s.index('</head>')].replace(SITE + '/website-design/', url); s = head + s[s.index('</head>'):]
    blocks = list(re.finditer(r'<script type="application/ld\+json">[\s\S]*?</script>\s*', s))
    keep = blocks[0].group(0)
    bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"}, {"@type": "ListItem", "position": 2, "name": name, "item": url}]}
    new = keep + ''.join('<script type="application/ld+json">\n' + json.dumps(x, indent=2, ensure_ascii=False) + '\n</script>\n' for x in (ld, bc))
    s = s[:blocks[0].start()] + new + s[blocks[-1].end():]
    h = f'''<section class="svc__hero" aria-labelledby="svc-h">
    <div class="w8">
      <p class="crumbs"><a href="/">Home</a><i>/</i>{crumb}</p>
      <p class="eyebrow">{eyebrow}</p>
      <h1 id="svc-h">{h1}</h1>
      <p class="svc__answer">{lead}</p>
      <div class="cta">{cta}</div>
    </div>
  </section>'''
    i = s.index('<section class="svc__hero"'); j = s.index('</section>', i) + 10
    s = s[:i] + h + s[j:]
    i = s.index('<main'); j = s.index('</main>') + 7
    s = s[:i] + '<main id="main">\n' + main + '\n</main>' + s[j:]
    s = s.replace('</head>', '<style>.tapc p{font-size:1.05rem;line-height:1.55}.tapc p a{color:#FF9A6B;text-decoration:underline;text-underline-offset:3px;font-weight:500}</style>\n</head>', 1)
    os.makedirs(R + slug, exist_ok=True); open(R + slug + '/index.html', 'w', encoding='utf8', newline='').write(s); print(slug, len(s))

btn = '<a class="btn btn--pri" href="#enquiry">Start a Project</a>'
card = lambda h, p: f'<div class="tapc"><h3>{h}</h3><p>{p}</p></div>'
sec = lambda i, eb, h, sub, body, lite='': f'<section class="s8 {lite}" aria-labelledby="{i}"><div class="w8"><div class="head8"><div><p class="eyebrow">{eb}</p><h2 class="h8" id="{i}">{h}</h2><p class="sub8">{sub}</p></div></div><div class="tap__grid">{body}</div></div></section>'

build('contact', 'Contact', 'Contact TechAuditPros: Email, WhatsApp, Phone',
  'Contact TechAuditPros in Kochi, India, about ERP software, a website, or SEO, AEO and GEO. Write, call or message us on WhatsApp.',
  'Contact', 'Contact', 'Tell us what you need. <b>We will take it from there.</b>',
  'Write to info@techauditpros.com, message us on WhatsApp, or send the short enquiry form. TechAuditPros is an AI-first tech consultancy in Kochi, Kerala, India, and we work online with businesses in India and worldwide.',
  sec('ways-h', 'Ways to reach us', 'Choose what suits you.', 'Every message reaches the same team.',
    card('Email', '<a href="mailto:info@techauditpros.com">info@techauditpros.com</a>. Good for longer notes, drawings and files.')
    + card('WhatsApp', '<a href="https://wa.me/916282520339" target="_blank" rel="noopener">+91 62825 20339</a>. Good for a quick question.')
    + card('Phone', '<a href="tel:+916282520339">+91 62825 20339</a>.')
    + card('Enquiry form', '<a href="#enquiry">Open the form</a>, tell us what you need and how we should reply.')
    + card('Where we are', 'Kochi, Kerala, India. We have no other office. Meetings with clients elsewhere are by video call.')
    + card('Follow us', '<a href="https://www.linkedin.com/company/techauditpro/" target="_blank" rel="noopener">LinkedIn</a>, <a href="https://www.instagram.com/techauditpros/" target="_blank" rel="noopener">Instagram</a>, <a href="https://www.facebook.com/techauditpros/" target="_blank" rel="noopener">Facebook</a> and <a href="https://www.youtube.com/@TechAuditPros" target="_blank" rel="noopener">YouTube</a>.'))
  + sec('say-h', 'Before you write', 'Three things that help us answer well.', 'A few lines are enough. You do not need a brief.',
    card('What your business does', 'What you sell, and who buys it.')
    + card('What is not working', 'The part of the day, or of the website, that costs you time or customers.')
    + card('What a good result looks like', 'One thing that should be different in six months.')),
  {"@context": "https://schema.org", "@type": "ContactPage", "name": "Contact TechAuditPros", "url": SITE + "/contact/", "about": ORG}, btn)

build('editorial-policy', 'Editorial policy', 'Editorial Policy: How We Write | TechAuditPros',
  'How TechAuditPros writes and checks its guides: official sources first, AI use stated openly, samples labelled and mistakes corrected.',
  'Editorial policy', 'Editorial policy', 'How we write <b>and check our guides.</b>',
  'Our guides are written by the TechAuditPros team in Kochi, India, with the help of AI tools, and checked before they go live. We sell the services we write about, so this page tells you how to judge what you read.',
  sec('how-h', 'How a guide is made', 'What we do before we publish.', 'The same steps for every new guide.',
    card('Read what is already there', 'We read the pages people find today and look for the questions they leave open.')
    + card('Go to the source', 'For laws, taxes and deadlines we use the official page or document where we can, and link to it under the guide.')
    + card('Say who it is not for', 'When a simpler or cheaper choice is better for you, the guide should say so.')
    + card('Check the page', 'We test it on a phone and on a desktop, and show the date it was published.'))
  + sec('ai-h', 'AI and samples', 'What is real, and what is made for the page.', 'You should never have to guess.',
    card('AI tools', 'We use AI tools to help research, write, draw and film. The team decides what is published.')
    + card('Pictures and films', 'Our team directs the lead pictures and story films in our guides and makes them with AI tools. The people and sample businesses in them are invented.')
    + card('Sample businesses', 'Businesses in our sample screens are invented and marked SAMPLE or described as made up.')
    + card('Clients and numbers', 'Real client work is named and shown in our <a href="/results/">case studies</a>.'))
  + sec('fix-h', 'Corrections', 'Found a mistake? Tell us.', 'Rules change, and we can be wrong.',
    card('Write to us', 'Send the page and the line to <a href="mailto:info@techauditpros.com">info@techauditpros.com</a>. We check it and correct the page.')
    + card('General information', 'Our guides are not legal, tax or financial advice. Please confirm important decisions with your own adviser.')),
  {"@context": "https://schema.org", "@type": "WebPage", "name": "Editorial policy", "url": SITE + "/editorial-policy/", "publisher": ORG, "dateModified": "2026-12-15"}, '<a class="btn btn--pri" href="/blog/">Read our guides</a>')
