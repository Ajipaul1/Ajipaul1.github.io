# Builds 404.html ("page not found") from the shell of /contact/, so it has today's header, footer and form.
#   python -I scripts/seo/not_found.py      then run scripts/seo/page_health.py
import re, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..') + '/'
s = open(R + 'contact/index.html', encoding='utf8').read()
s = re.sub(r'<title>[\s\S]*?</title>', '<title>Page Not Found | TechAuditPros</title>', s)
for pat in (r'<script type="application/ld\+json">[\s\S]*?</script>\s*', r'<link [^>]*rel="canonical"[^>]*>\s*', r'<link [^>]*hreflang=[^>]*>\s*', r'<meta (?:property="og:|name="twitter:|name="description")[^>]*>\s*'): s = re.sub(pat, '', s)
s = re.sub(r'<meta name="robots"[^>]*>', '<meta name="robots" content="noindex"/>', s)
i = s.index('<section class="svc__hero"'); j = s.index('</section>', i) + 10
s = s[:i] + '''<section class="svc__hero" aria-labelledby="svc-h">
    <div class="w8">
      <p class="eyebrow">Page not found</p>
      <h1 id="svc-h">We could not find that page. <b>Let us take you somewhere useful.</b></h1>
      <p class="svc__answer">The address may be old or have a small typing mistake. Everything we do is one click away.</p>
      <div class="cta"><a class="btn btn--pri" href="/">Go to the homepage</a></div>
    </div>
  </section>''' + s[j:]
card = lambda u, h, p: f'<div class="tapc"><h3><a href="{u}">{h}</a></h3><p>{p}</p></div>'
main = '<section class="s8" aria-labelledby="go-h"><div class="w8"><div class="head8"><div><p class="eyebrow">Popular pages</p><h2 class="h8" id="go-h">What were you looking for?</h2><p class="sub8">Choose a page, or tell us what you need.</p></div></div><div class="tap__grid">' + (
    card('/erp-software/', 'ERP software', 'Stock, orders, jobs and billing in one system.')
    + card('/website-design/', 'Website design', 'Business websites and online stores built to be found and to sell.')
    + card('/seo-aeo-geo/', 'SEO, AEO and GEO', 'Be found on Google and in AI answers.')
    + card('/demo/', 'Live demos', 'Click through working systems we built.')
    + card('/blog/', 'Guides', 'Plain answers on software, websites and search.')
    + card('/contact/', 'Contact', 'Email, WhatsApp, phone and the enquiry form.')) + '</div></div></section>'
i = s.index('<main'); j = s.index('</main>') + 7
s = s[:i] + '<main id="main">\n' + main + '\n</main>' + s[j:]
s = s.replace('</head>', '<style>.tapc h3 a{color:inherit;text-decoration:none}.tapc h3 a:hover{text-decoration:underline}</style>\n</head>', 1)
open(R + '404.html', 'w', encoding='utf8', newline='\n').write(s); print('404.html', len(s))
