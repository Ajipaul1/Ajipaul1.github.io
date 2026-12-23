# site_extras.py : the small files and tags that help other sites, Google and phones read TechAuditPros.
#   python -I scripts/seo/site_extras.py      safe to run again; run after every build, after page_health.py
# Makes: feed.xml (the blog feed), image-sitemap.xml. Adds to pages: feed link, large-picture permission for Google,
# article dates, breadcrumb data where a page has none. Reads the pages in sitemap.xml, so a new page must be in there first.
import re, os, json, html, subprocess, datetime
from email.utils import format_datetime
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..') + '/'
SITE = 'https://techauditpros.com'
ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
FEED = '<link rel="alternate" type="application/rss+xml" href="/feed.xml" title="TechAuditPros blog"/>'
NAMES = {'ca': 'Canada', 'erp': 'ERP', 'seo-services': 'SEO services', 'toronto': 'Toronto', 'website-development': 'Website development', 'privacy': 'Privacy policy', 'terms': 'Terms'}
PLACES = {'Australia': 'australia|brisbane|sydney|melbourne|-au-', 'Canada': 'canada|calgary|toronto|vancouver', 'India': 'india|mumbai|pune|kochi|kerala', 'United Arab Emirates': 'uae|dubai|abu-dhabi', 'United Kingdom': '-uk', 'United States': 'usa|-us-'}
MANIFEST = '<link rel="manifest" href="/site.webmanifest"/>'
# posts that almost no other page linked to: (page that gets the link, post, words)
LINKS = [('web-design-company-canada', 'calgary-web-design-company', 'Web design company in Calgary'), ('website-designer-near-me-canada', 'calgary-web-design-company', 'Web design company in Calgary'),
  ('web-design-company-brisbane', 'ecommerce-website-development-australia', 'Ecommerce website development in Australia'), ('web-development-company-australia', 'ecommerce-website-development-australia', 'Ecommerce website development in Australia'),
  ('web-development-company-canada', 'ecommerce-website-development-canada', 'Ecommerce website development in Canada'), ('web-design-company-canada', 'ecommerce-website-development-canada', 'Ecommerce website development in Canada'),
  ('web-development-company-canada', 'how-to-choose-a-web-design-company-canada', 'How to choose a web design company in Canada'), ('website-designer-near-me-canada', 'how-to-choose-a-web-design-company-canada', 'How to choose a web design company in Canada')]
n = {}; warn = []; posts = []; pics = []
def bump(k): n[k] = n.get(k, 0) + 1
def text(s): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()
def x(s): return html.escape(html.unescape(s), quote=True)
def words(s):
    m = re.search(r'<(main|article)\b[\s\S]*</\1>', s); s = re.sub(r'<(script|style|nav|footer)\b[\s\S]*?</\1>', ' ', m[0] if m else s)
    return text(s).split()
def edited(f, first):   # date of the last commit that really changed the words of a post, never a template change
    log = subprocess.run(['git', 'log', '--format=%h %cs', '--', f], cwd=R, capture_output=True, text=True).stdout.split('\n')
    log = [l.split() for l in log if l]; get = lambda h: subprocess.run(['git', 'show', f'{h}:{f}'], cwd=R, capture_output=True, encoding='utf8', errors='replace').stdout
    new = words(get(log[0][0])) if log else []
    for i in range(len(log) - 1):
        old = words(get(log[i + 1][0]))
        if old and len(set(new) ^ set(old)) > 60: return max(log[i][1], first)
        new = old
    return first
urls = re.findall(r'<loc>' + SITE + r'(/[^<]*)</loc>', open(R + 'sitemap.xml', encoding='utf8').read())
for u in urls:
    f = u[1:] + ('index.html' if u.endswith('/') else '')
    if not os.path.exists(R + f): warn.append('missing ' + f); continue
    s = o = open(R + f, encoding='utf8', newline='').read()
    s = re.sub(r'content="index, ?follow"', f'content="{ROBOTS}"', s)
    if 'name="robots"' not in s: s = s.replace('</title>', f'</title>\n<meta name="robots" content="{ROBOTS}" />', 1); bump('robots tag')
    if 'rel="manifest"' not in s: s = s.replace('</head>', MANIFEST + '\n</head>', 1); bump('manifest')
    for a, b, t in LINKS:
        if f == f'blog/{a}/index.html' and f'/blog/{b}/' not in s and 'rwx-related' in s:
            i = s.index('</div>', s.index('<div class="rwx-related">')); s = s[:i] + f'<a href="/blog/{b}/"><small>Guide</small>{t}</a>\n' + s[i:]; bump('link to a lonely post')
    if ROBOTS not in s: warn.append('no robots tag ' + f)
    post = u.startswith('/blog/') and u != '/blog/'
    if 'application/rss+xml' not in s and (post or u in ('/', '/blog/', '/videos/')): s = s.replace('</head>', FEED + '\n</head>', 1); bump('feed link')
    h1 = re.search(r'<h1\b[^>]*>([\s\S]*?)</h1>', s); h1 = text(h1[1]) if h1 else ''
    if post:
        p = re.search(r'"datePublished"\s*:\s*"(\d{4}-\d\d-\d\d)', s)
        if not p: warn.append('no date ' + f); continue
        pub = p[1]; m = re.search(r'"dateModified"\s*:\s*"(\d{4}-\d\d-\d\d)', s)
        if not m:
            mod = edited(f, pub); i = s.index('"datePublished"'); s = s[:i] + f'"dateModified": "{mod}", ' + s[i:]; bump('edit date')
        else: mod = m[1]
        s = re.sub(r'(<meta property="og:type" content=")website"', r'\1article"', s)
        tags = f'<meta property="article:published_time" content="{pub}"/>\n<meta property="article:modified_time" content="{mod}"/>\n<meta property="article:publisher" content="https://www.facebook.com/techauditpros/"/>\n'
        if 'article:published_time' not in s: s = s.replace('</head>', tags + '</head>', 1); bump('article dates')
        else: s = re.sub(r'(article:modified_time" content=")[^"]*', r'\g<1>' + mod, s)
        g = lambda k: (re.search(r'<meta (?:property|name)="' + k + r'" content="([^"]*)"', s) or ['', ''])[1]
        posts.append((pub, u, h1, html.unescape(g('description') or g('og:description')), g('og:image')))
    if u != '/' and 'BreadcrumbList' not in s:
        parts = u.strip('/').split('/'); items = [('Home', '/')]
        if post: items += [('Blog', '/blog/'), (h1, u)]
        else:
            for i, q in enumerate(parts): items.append((NAMES.get(q, q.replace('-', ' ').capitalize()), '/' + '/'.join(parts[:i + 1]) + '/'))
        ld = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": a, "item": SITE + b} for i, (a, b) in enumerate(items)]}
        s = s.replace('</head>', '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + '</script>\n</head>', 1); bump('breadcrumb')
    main = re.search(r'<(main|article)\b[\s\S]*</\1>', s); own = []
    for q in re.findall(r'(?:src|content)="(?:' + SITE + r')?(/assets/images/[^"?]+\.(?:webp|jpe?g|png))', (main[0] if main else '') + ' '.join(re.findall(r'<meta property="og:image" [^>]*>', s))):
        if q not in own and os.path.exists(R + q[1:]) and not re.search(r'logo|icon|badge', q): own.append(q)
    if own: pics.append((u, own))
    if s != o: open(R + f, 'w', encoding='utf8', newline='').write(s); bump('PAGES CHANGED')
# blog feed: the 50 newest posts
posts.sort(key=lambda p: (p[0], p[1]), reverse=True)
def when(d): return format_datetime(datetime.datetime.fromisoformat(d + 'T00:00:00+00:00'), usegmt=True)
out = []
for pub, u, t, d, img in posts[:50]:
    cat = [k for k, v in PLACES.items() if re.search(v, u)]; path = R + img.replace(SITE + '/', '').split('?')[0]; size = os.path.getsize(path) if img and os.path.exists(path) else 0
    if not size: warn.append('feed: no picture ' + u)
    kind = 'image/png' if img.endswith('.png') else 'image/webp' if img.endswith('.webp') else 'image/jpeg'
    out.append(f'<item>\n<title>{x(t)}</title>\n<link>{SITE}{u}</link>\n<guid isPermaLink="true">{SITE}{u}</guid>\n<pubDate>{when(pub)}</pubDate>\n<dc:creator>Basil Varghese</dc:creator>\n'
        + ''.join(f'<category>{c}</category>\n' for c in cat) + f'<description>{x(d)}</description>\n' + (f'<enclosure url="{x(img)}" length="{size}" type="{kind}"/>\n' if size else '') + '</item>')
open(R + 'feed.xml', 'w', encoding='utf8', newline='\n').write(f'''<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>TechAuditPros blog</title>
<link>{SITE}/blog/</link>
<atom:link href="{SITE}/feed.xml" rel="self" type="application/rss+xml"/>
<description>Guides from TechAuditPros on ERP software, website design, SEO, AEO and GEO. Get found. Sell more. Run smarter.</description>
<language>en</language>
<lastBuildDate>{when(posts[0][0])}</lastBuildDate>
<image><url>{SITE}/assets/icons/icon-192.png</url><title>TechAuditPros blog</title><link>{SITE}/blog/</link></image>
''' + '\n'.join(out) + '\n</channel>\n</rss>\n')
open(R + 'image-sitemap.xml', 'w', encoding='utf8', newline='\n').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
    + '\n'.join(f'<url><loc>{SITE}{u}</loc>' + ''.join(f'<image:image><image:loc>{SITE}{x(q)}</image:loc></image:image>' for q in own) + '</url>' for u, own in pics) + '\n</urlset>\n')
print('pages', len(urls), n, '| feed', len(out), 'of', len(posts), '| pictures', sum(len(b) for a, b in pics), 'on', len(pics), 'pages')
for w in warn: print('  !', w)
