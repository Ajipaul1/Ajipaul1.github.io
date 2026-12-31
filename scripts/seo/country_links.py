"""Puts one sentence with a link to the matching country page inside every blog article.
Blogs about one country link to that page with its search words; general blogs link to all six.
Safe to repeat: it replaces its own block.   python -I -X utf8 scripts/seo/country_links.py [--show]"""
import re, glob, sys, zlib, collections
from html.parser import HTMLParser
A, Z = '<!--cc:link-->', '<!--/cc:link-->'
WHERE = [('uk', r'\b(uk|london|manchester|birmingham|scotland)\b'), ('ae', r'\b(uae|dubai|abu-dhabi)\b'), ('us', r'\b(usa|us|united-states)\b'),
         ('ca', r'\b(canada|toronto|calgary|vancouver)\b'), ('au', r'\b(au|australia|sydney|melbourne|brisbane|perth)\b'), ('in', r'\b(india|indian|mumbai|pune|kochi|kerala|calicut|gst)\b')]
SPECIAL = {'how-much-does-a-website-cost': 'us'}
WHO = {'uk': 'UK businesses', 'ae': 'UAE businesses', 'us': 'US businesses', 'ca': 'Canadian businesses', 'au': 'Australian businesses', 'in': 'Indian businesses'}
THE = {'uk': 'the UK', 'ae': 'the UAE', 'us': 'the USA', 'ca': 'Canada', 'au': 'Australia', 'in': 'India'}
FIRM = {'uk': 'agency'}
S = {
 'erp': ['We are a [web design, SEO and ERP {firm} for {who}], and we show a working demo before we talk about price.',
         'If you would like a team beside you for this, see how we do [ERP software, websites and SEO for {who}].',
         'Our page on [ERP, web design and SEO for {who}] shows how the software and the website can come from one team.',
         'You can read how we start, step by step, on our page about [custom ERP, web design and SEO in {the}].'],
 'web': ['We are a [web design and SEO {firm} for {who}], and our page gives the starter price.',
         'If you want it built for you, our page on [web design and SEO for {who}] shows what we make and what it starts at.',
         'To compare this with a real offer, look at our [web design and SEO services in {the}].',
         'See what you would own at the end on our page about [website design and SEO in {the}].'],
 'seo': ['We are an [SEO and web design {firm} for {who}], and our page shows the work and the first step.',
         'If you would rather hand this over, see our [SEO and web design for {who}].',
         'Our page on [SEO, AI search and web design in {the}] shows how we would do it for you.',
         'You can check how we work before you call, on our page about [SEO and web design for {who}].']}
GEN = {'erp': ['Rules and taxes change from country to country, so we keep a page for each: ERP and websites in {list}.', 'Looking for a team? See our ERP and website work for {list}.'],
       'web': ['Prices change from country to country, so we keep a page for each: web design and SEO in {list}.', 'Want it built for you? See our web design and SEO for {list}.'],
       'seo': ['Search is different in every country, so we keep a page for each: SEO and web design in {list}.', 'Want help with this? See our SEO and web design for {list}.']}
VOID = {'img', 'br', 'hr', 'input', 'meta', 'link', 'source', 'use', 'path', 'circle', 'rect', 'line', 'col', 'wbr', 'area', 'embed', 'track'}
BAD = {'li', 'td', 'th', 'details', 'figure', 'blockquote', 'aside', 'form', 'header', 'footer', 'nav', 'a', 'button', 'script', 'style', 'template', 'dialog'}
BADC = re.compile(r'card|note|faq|cta|quote|author|by-?line|source|hero|toc|calc|tool|foot|cv-|offer|related|disclaimer|lede|lead|kicker|meta|caption|box|tip|out\b|panel|result', re.I)

class P(HTMLParser):
    def __init__(s, t):
        super().__init__(convert_charrefs=True); s.st = []; s.ps = []; s.cur = None; s.h2 = 0; s.sec = ''; s.inh = False
        s.off = [0]
        for m in re.finditer('\n', t): s.off.append(m.end())
        s.feed(t)
    def pos(s): l, c = s.getpos(); return s.off[l - 1] + c
    def handle_starttag(s, t, a):
        a = dict(a); c = (a.get('class') or '') + ' ' + (a.get('id') or '')
        if t == 'h2': s.h2 += 1; s.sec = ''; s.inh = True
        if t == 'p' and s.h2 and not any(x[0] in BAD or (BADC.search(x[1]) and x[0] not in ('body', 'main', 'html', 'article')) for x in s.st) and not BADC.search(c): s.cur = ['', 0, 'class' in a]
        if t == 'a' and s.cur: s.cur[1] += 1
        if t not in VOID: s.st.append((t, c))
    def handle_startendtag(s, t, a): pass
    def handle_data(s, d):
        if s.inh: s.sec += d
        if s.cur: s.cur[0] += d
    def handle_endtag(s, t):
        if t == 'h2': s.inh = False
        if t == 'p' and s.cur: s.ps.append((s.pos(), ' '.join(s.cur[0].split()), s.cur[1], s.cur[2], s.h2, s.sec)); s.cur = None
        for i in range(len(s.st) - 1, -1, -1):
            if s.st[i][0] == t: del s.st[i:]; break

def topic(slug):
    if re.search(r'\berp\b|\bmrp|crm|hris|hr-software|payroll|accounting|tally|saas|software', slug): return 'erp'
    if re.search(r'web|site|developer|shopify|wordpress|ecommerce|template|react|landing|staff-aug|offshore', slug) and not re.search(r'seo', slug): return 'web'
    return 'seo'
KEY = {'erp': r'\berp|software|system|stock|module', 'web': r'website|web design|\bsite|page|develop|store|shop', 'seo': r'\bseo|search|google|rank|page|link'}
done = collections.Counter(); show = '--show' in sys.argv; nowhere = []
for p in sorted(glob.glob('blog/**/*.html', recursive=True)):
    p = p.replace('\\', '/')
    if p == 'blog/index.html': continue
    h0 = open(p, encoding='utf8', newline='').read()
    if re.search(r'http-equiv="refresh"|name="robots" content="[^"]*noindex', h0): continue
    h = re.sub(' ?' + re.escape(A) + '.*?' + re.escape(Z), '', h0, flags=re.S)
    slug = p[5:].replace('/index.html', '').replace('.html', ''); n = zlib.crc32(slug.encode()); k = topic(slug)
    c = SPECIAL.get(slug) or next((c for c, x in WHERE if re.search(x, slug)), None)
    if c: s = re.sub(r'\[(.*?)\]', r'<a href="/%s/">\1</a>' % c, S[k][n % 4]).format(who=WHO[c], the=THE[c], firm=FIRM.get(c, 'company'))
    else:
        o = list(THE); r = n // 7 % 6; o = o[r:] + o[:r]; L = ['<a href="/%s/">%s</a>' % (x, THE[x]) for x in o]
        s = GEN[k][n % 2].format(list=', '.join(L[:-1]) + ' and ' + L[-1])
    q = P(h).ps; q = [x for x in q if len(x[1]) >= 110 and re.search(r'[.!?)]$', x[1]) and not re.search(r'source|question|not our client|invented', (x[5] + ' ' + x[1])[:9999], re.I)]
    if not q: nowhere.append(slug); continue
    end = max(x[4] for x in q)
    def score(x): return (len(re.findall(KEY[k], x[1], re.I)) > 0) * 3 + (x[2] == 0) * 2 + (not x[3]) + (.25 <= x[4] / end <= .8) * 2 + bool(re.search(r'hire|choose|cost|price|quote|company|agency|partner|help|team|start', x[5] + ' ' + x[1], re.I)) * 2
    b = max(q, key=lambda x: (score(x), -abs(x[4] / end - .5)))
    h = h[:b[0]].rstrip() + ' ' + A + s + Z + h[b[0]:]
    done[c or 'general'] += 1
    if show: print(slug, '|', c, k, '|', b[5].strip()[:50], '|', b[1][-150:], '>>', re.sub('<[^>]+>', '', s))
    elif h != h0: open(p, 'w', encoding='utf8', newline='').write(h); done['written'] += 1
print(dict(done), 'no place:', nowhere)
