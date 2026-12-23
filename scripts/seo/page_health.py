# page_health.py : keeps every public page inside the checks of the SEO audit of 15 Dec 2026.
#   python -I scripts/seo/page_health.py           fix (safe to run again; run after every build)
#   python -I scripts/seo/page_health.py --check   report only
# Does: title <= 60, description that fits Google's line, llms.txt link, skip link, big <style> blocks moved to shared
# files in /assets/css/p/, footer links (contact, editorial policy, privacy, terms), byline, film captions, logo sizes.
import json, re, sys, os, html, hashlib, posixpath, glob
sys.stdout.reconfigure(encoding='utf8')
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')).replace('\\', '/') + '/'
CHECK = '--check' in sys.argv
def table(f): return dict([y.strip() for y in x.split(' | ', 1)] for x in open(R + 'scripts/seo/' + f, encoding='utf8') if ' | ' in x)
DESC, TITLE = table('meta_descriptions.txt'), table('meta_titles.txt')
W = {c: w for cs, w in (("ijl.,:;'|!", 5), ("ftrI()-/ ", 6), ("mwMW", 16), ("ABCDEFGHJKLNOPQRSTUVXYZ&", 12.5)) for c in cs}
px = lambda t: sum(W.get(c, 10.2) for c in t) * 14 / 18.5
BRAND = ' | TechAuditPros'
urls = re.findall(r'<loc>https://techauditpros\.com(/[^<]*)</loc>', open(R + 'sitemap.xml', encoding='utf8').read())
files = sorted({(u.strip('/') + '/index.html' if u.endswith('/') else u.strip('/')).lstrip('/') for u in urls} | {'contact/index.html', 'editorial-policy/index.html', '404.html'})
CSS = '<style id="tap-health">.tap-skip{position:absolute;left:12px;top:-80px;z-index:99999;background:#0B2036;color:#fff;padding:12px 18px;border-radius:0 0 10px 10px;font:600 16px/1.2 sans-serif;text-decoration:none}.tap-skip:focus{top:0}.tap-legal{display:flex;flex-wrap:wrap;gap:4px 20px;margin:14px 0 0}.tap-legal a{color:inherit;display:inline-block;padding:6px 0;text-decoration:underline;text-underline-offset:3px}.tap-legal--bare{max-width:1180px;margin:0 auto;padding:22px 20px 34px;font-size:.95rem}.tap-by a{color:inherit}</style>'
LEGAL = '<a href="/contact/">Contact</a><a href="/why-us/#about">About us</a><a href="/editorial-policy/">How we write</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a>'
used, warn, n = set(), [], {}
def bump(k): n[k] = n.get(k, 0) + 1
def styles(s, f):
    def go(m):
        c = m[1]
        if len(c) < 4000: return m[0]
        base = posixpath.dirname('/' + f) + '/'
        c = re.sub(r'url\(\s*(["\']?)(?!["\']?(?:/|data:|https?:|#))([^)"\']+)\1\s*\)', lambda q: 'url(' + q[1] + posixpath.normpath(posixpath.join(base, q[2])) + q[1] + ')', c).strip() + '\n'
        h = hashlib.md5(c.encode()).hexdigest()[:10]; used.add(h); p = R + 'assets/css/p/' + h + '.css'
        if not CHECK and not os.path.exists(p):
            os.makedirs(R + 'assets/css/p', exist_ok=True); open(p, 'w', encoding='utf8', newline='\n').write(c)
        bump('style block moved'); return f'<link rel="stylesheet" href="/assets/css/p/{h}.css"/>'
    s = re.sub(r'<style(?: type="text/css")?>([\s\S]*?)</style>', go, s)
    used.update(re.findall(r'/assets/css/p/([0-9a-f]{10})\.css', s)); return s
def jsout(s, how):   # long inline scripts become cached files; same place, same order
    def go(m):
        c = m[1].strip() + '\n'
        if len(c) < 3000: return m[0]
        h = hashlib.md5(c.encode()).hexdigest()[:10]; p = R + 'assets/js/p/' + h + '.js'
        if not CHECK and not os.path.exists(p):
            os.makedirs(R + 'assets/js/p', exist_ok=True); open(p, 'w', encoding='utf8', newline='\n').write(c)
        bump('script moved'); return f'<script src="/assets/js/p/{h}.js"{how}></script>'
    return re.sub(r'<script>([\s\S]*?)</script>', go, s)
for f in files:
    if not os.path.exists(R + f): warn.append('missing file ' + f); continue
    s = o = open(R + f, encoding='utf8', newline='').read()
    if '</head>' not in s: warn.append('no head ' + f); continue
    # title and description
    m = re.search(r'<title>([\s\S]*?)</title>', s); t = html.unescape(m[1]).strip()
    t2 = TITLE.get(f, t) if len(t) > 60 or f == 'index.html' else t
    if len(t2) > 60 and t2.endswith(BRAND): t2 = t2[:-len(BRAND)]
    if t2 != t: s = s.replace(m[0], '<title>' + html.escape(t2, quote=False) + '</title>', 1); bump('title')
    if len(t2) > 60: warn.append(f'title {len(t2)}: {f}')
    m = re.search(r'(<meta\s+name="description"\s+content=")([^"]*)(")', s) or re.search(r'(<meta\s+content=")([^"]*)("\s+name="description")', s)
    if m:
        d = html.unescape(m[2]).strip(); d2 = d
        if px(d) > 930:
            d2 = DESC.get(f, d)
            if px(d2) > 930:
                cut = [d[:q.end()].strip() for q in re.finditer(r'[.?!](?=\s)', d)]; cut = [x for x in cut if len(x) >= 95 and px(x) <= 930]
                if cut: d2 = cut[-1]
            if px(d2) > 930: warn.append(f'description too wide: {f}')
        if d2 != d: s = s[:m.start()] + m[1] + html.escape(d2, quote=True) + m[3] + s[m.end():]; bump('description')
    # llms.txt, skip link, shared style
    if 'href="/llms.txt"' not in s: s = s.replace('</head>', '<link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt: guide for AI assistants"/>\n</head>', 1); bump('llms link')
    if 'id="tap-health"' in s: s = re.sub(r'<style id="tap-health">[\s\S]*?</style>', lambda m: CSS, s, count=1)
    else: s = s.replace('</head>', CSS + '\n</head>', 1)
    if 'class="tap-skip"' not in s:
        m = re.search(r'<main\b([^>]*)>', s); h1 = re.search(r'<h1\b([^>]*)>', s); target = None
        if f == 'index.html' or not m: m = h1
        if m:
            i = re.search(r'\bid="([^"]+)"', m[1])
            if i: target = i[1]
            else:
                target = 'main'
                if 'id="main"' in s: target = 'page-start'
                tag = re.match(r'<\w+', m[0])[0]; s = s[:m.start()] + tag + f' id="{target}"' + m[0][len(tag):] + s[m.end():]
            s = re.sub(r'(<body\b[^>]*>)', lambda b: b[1] + f'\n<a class="tap-skip" href="#{target}">Skip to content</a>', s, count=1); bump('skip link')
        else: warn.append('no main or h1 ' + f)
    s = styles(s, f)
    s = jsout(s, ' defer' if f == 'index.html' else '')
    # footer
    if 'aria-label="Company">' not in s:
        if '<footer class="foot">' in s: s = s.replace('</nav>\n  </div>\n</footer>', '</nav>\n  </div>\n  <nav class="w8 tap-legal" aria-label="Company">' + LEGAL + '</nav>\n</footer>', 1) if '</nav>\n  </div>\n</footer>' in s else re.sub(r'\s*</footer>', lambda m: '\n  <nav class="w8 tap-legal" aria-label="Company">' + LEGAL + '</nav>\n</footer>', s, count=1)
        elif 'class="footer-bottom"' in s:
            i = s.index('class="footer-bottom"'); i = s.rindex('<', 0, i)
            s = s[:i] + '<nav class="tap-legal" aria-label="Company">' + LEGAL + '</nav>\n' + s[i:]
        elif '</footer>' in s: s = s.replace('</footer>', '<nav class="tap-legal" aria-label="Company">' + LEGAL + '</nav>\n</footer>', 1)
        elif f != '404.html':
            i = s.rfind('<script src="/assets/js/tap-chat'); i = i if i > 0 else s.rindex('</body>')
            s = s[:i] + '<footer><nav class="tap-legal tap-legal--bare" aria-label="Company"><span>&copy; 2026 TechAuditPros, Kochi, Kerala, India</span><a href="/">Home</a><a href="/blog/">Blog</a>' + LEGAL + '</nav></footer>\n' + s[i:]
        bump('footer links')
    s = s.replace('<a href="#contact" class="footer-link">Contact Us</a>', '<a href="/contact/" class="footer-link">Contact Us</a>')
    # places we do not have offices in
    s2 = re.sub(r'\b(Mumbai|Bangalore|Edinburgh|Vadodara|Pune|Delhi|Chennai|Calicut) Office\b', r'\1', s)
    if s2 != s: s = s2; bump('"Office" labels removed')
    # byline
    if f.startswith('blog/') and f != 'blog/index.html' and 'By Basil Varghese' not in s and 'By TechAuditPros' not in s and 'class="tap-by"' not in s:
        a = s
        s = s.replace('<div class="rwx-by">', '<div class="rwx-by tap-by">', 1).replace('<strong>TechAuditPros</strong><span>Software', '<strong>By Basil Varghese</strong><span>Software', 1) if 'class="rwx-by"' in s else s
        s = s.replace('<div class="article-author-name">TechAuditPros</div>', '<div class="article-author-name">By Basil Varghese</div>', 1)
        if s == a:
            m = re.search(r'</h1>', s); day = re.search(r'"datePublished"\s*:\s*"(\d{4})-(\d\d)-(\d\d)', s)
            when = f' &middot; <time datetime="{"-".join(day.groups())}">{int(day[3])} {"January February March April May June July August September October November December".split()[int(day[2])-1]} {day[1]}</time>' if day else ''
            s = s[:m.end()] + f'\n<p class="tap-by">By Basil Varghese{when} &middot; <a href="/editorial-policy/">How we write our guides</a></p>' + s[m.end():]
        bump('byline')
    # older guides had no article data for search engines
    if f.startswith('blog/') and f != 'blog/index.html' and 'datePublished' not in s:
        m = re.search(r'Published on\s+([A-Z][a-z]+) (\d+), (\d{4})', s); h = re.search(r'<h1\b[^>]*>([\s\S]*?)</h1>', s); d = re.search(r'name="description"\s+content="([^"]*)"', s)
        if m and h:
            day = f"{m[3]}-{'January February March April May June July August September October November December'.split().index(m[1]) + 1:02d}-{int(m[2]):02d}"
            org = {"@type": "Organization", "@id": "https://techauditpros.com/#organization", "name": "TechAuditPros", "url": "https://techauditpros.com/", "logo": {"@type": "ImageObject", "url": "https://techauditpros.com/assets/logoonly.svg"}}
            ld = {"@context": "https://schema.org", "@type": "BlogPosting", "headline": re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', h[1]))).strip(), "description": html.unescape(d[1]) if d else '', "datePublished": day, "author": org, "publisher": org, "mainEntityOfPage": 'https://techauditpros.com/' + re.sub(r'index\.html$', '', f)}
            s = s.replace('</head>', '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + '</script>\n</head>', 1); bump('article data')
        else: warn.append('no date found ' + f)
    # captions for films with sound
    def cap(m):
        src = re.search(r'/assets/videos/blog/([^"]+)\.mp4', m[0])
        if not src or '<track' in m[0] or not os.path.exists(R + f'assets/videos/blog/{src[1]}.vtt'): return m[0]
        bump('captions'); return m[0].replace('</video>', f'<track kind="captions" src="/assets/videos/blog/{src[1]}.vtt" srclang="en" label="English"/></video>')
    s = re.sub(r'<video\b[\s\S]*?</video>', cap, s)
    if s != o and not CHECK: open(R + f, 'w', encoding='utf8', newline='').write(s)
    if s != o: bump('PAGES CHANGED')
# llms.txt: every guide that has no line of its own yet gets a title and a link
L = open(R + 'llms.txt', encoding='utf8').read(); L = re.sub(r'\n## More guides\n[\s\S]*?(?=\n## )', '', L); more = []
for f in files:
    if not f.startswith('blog/') or f == 'blog/index.html' or not os.path.exists(R + f): continue
    u = 'https://techauditpros.com/' + re.sub(r'index\.html$', '', f)
    if u + ')' in L: continue
    m = re.search(r'<h1\b[^>]*>([\s\S]*?)</h1>', open(R + f, encoding='utf8').read())
    if m: more.append('- [' + re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', m[1]))).strip() + '](' + u + ')')
L = L.replace('\n## Contact', '\n## More guides\n\n' + '\n'.join(more) + '\n\n## Contact', 1)
print('llms.txt', len(re.findall(r'^- \[', L, re.M)), 'links')
if not CHECK: open(R + 'llms.txt', 'w', encoding='utf8', newline='\n').write(L)
if not CHECK:
    for p in glob.glob(R + 'assets/css/p/*.css'):
        if os.path.basename(p)[:-4] not in used: os.remove(p)
print('checked', len(files), n)
for w in warn: print('  !', w)
