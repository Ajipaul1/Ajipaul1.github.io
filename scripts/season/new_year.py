"""New Year 2027 hero on the homepage and the six country pages.
  python -I -X utf8 scripts/season/new_year.py        put it on (safe to run again)
  python -I -X utf8 scripts/season/new_year.py --off  take it off: the pages go back exactly as they were
Pictures: assets/images/newyear/ny-<page>.webp (1920) and ny-<page>-m.webp (phone)."""
import re, sys, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
V = '1'
P = {
 '': ('home', 'New Year 2027 in Kochi: colleagues on an office terrace watch the fireworks over the harbour', 'From our team to yours. Let&rsquo;s grow together.'),
 'uk': ('uk', 'New Year 2027 in London: a company director and her team watch the fireworks over the Thames', 'Here&rsquo;s to a year of better orders in the UK.'),
 'ae': ('ae', 'New Year 2027 in Dubai: a business owner and her team watch the fireworks from their office terrace', 'May 2027 bring bigger orders to the UAE.'),
 'us': ('us', 'New Year 2027 in New York: a company owner and her team watch the fireworks over the Manhattan skyline', 'May buyers find you first, coast to coast.'),
 'ca': ('ca', 'New Year 2027 in Toronto: a company owner and her team watch the fireworks from a snowy office terrace', 'Here&rsquo;s to a warm and busy year, Canada.'),
 'au': ('au', 'New Year 2027 in Sydney: a company owner and her team watch the harbour fireworks from their office terrace', 'Here&rsquo;s to a cracking year, Australia.'),
 'in': ('in', 'New Year 2027 in Mumbai: a business owner and her team watch the fireworks over the bay', 'May this year bring more orders to your door.'),
}
HERO = re.compile(r'<div class="[^"]*\bcv-hero\b[^"]*">')
def off(h):
    h = re.sub(r'<!--ny:\w+-->.*?<!--/ny:\w+-->\n?', '', h, flags=re.S)
    h = h.replace('<b class="ny-swap">', '<b>').replace(' cv-hero ny-on"', ' cv-hero"').replace('" aria-hidden="false" data-ny>', '" aria-hidden="true">').replace(' ny-swap" aria-hidden', '" aria-hidden')
    h = h.replace('</svg>New Year gift</i>', '</svg>Christmas gift</i>').replace('Our New Year gift to your business', 'Our Christmas gift to your business')
    return h.replace(' data-ny-late loading="lazy"', ' fetchpriority="high"')
def on(h, page):
    k, alt, line = P[page]
    i = HERO.search(h); a = i.start(); b = h.index('</div>\n', h.index('<h1', a)) ; top, hero, rest = h[:a], h[a:b], h[b:]
    hero = hero.replace(' cv-hero"', ' cv-hero ny-on"', 1)
    hero = re.sub(r'(<div class="x-film[^"]*)" aria-hidden="true">', r'\1" aria-hidden="false" data-ny>', hero, count=1)
    hero = hero.replace(' fetchpriority="high"', ' data-ny-late loading="lazy"', 1)
    pic = (f'<!--ny:pic--><div class="ny"><picture><source media="(max-width:760px)" srcset="/assets/images/newyear/ny-{k}-m.webp"><img src="/assets/images/newyear/ny-{k}.webp" width="1920" height="1080" alt="{alt}" fetchpriority="high"></picture><canvas aria-hidden="true"></canvas></div><!--/ny:pic-->\n')
    j = hero.index('</video></div>') + len('</video>'); hero = hero[:j] + pic + hero[j:]
    say = lambda c: f'<!--ny:say--><p class="ny-say{c}"><b>Happy New Year 2027</b><span>{line}</span></p><!--/ny:say-->\n'
    m = re.search(r'<ol class="\w+-(?:say|line)" aria-hidden', hero)
    if page == '': j = hero.index('<div class="x-hero__say">'); hero = hero[:j] + say('') + hero[j:]
    elif m and page not in ('uk', 'ae'): hero = hero[:m.start()] + say('') + m.group(0).replace('" aria-hidden', ' ny-swap" aria-hidden') + hero[m.end():]
    else:
        hero = re.sub(r'(<h1 id="main">.*?)<b>', r'\1<b class="ny-swap">', hero, count=1, flags=re.S)
        j = hero.index('</h1>') + 5; hero = hero[:j] + say(' ny-up' + (' ny-one' if page == 'ae' else '')) + hero[j:]
    h = (top + hero + rest).replace('</svg>Christmas gift</i>', '</svg>New Year gift</i>').replace('Our Christmas gift to your business', 'Our New Year gift to your business')
    h = h.replace('</head>', f'<!--ny:css--><link rel="stylesheet" href="/assets/css/tap-newyear.css?v={V}"><!--/ny:css-->\n</head>', 1)
    return re.sub(r'(<script[^>]*src="/assets/js/home10\.js[^>]*></script>)', lambda m: m.group(1) + f'<!--ny:js--><script src="/assets/js/tap-newyear.js?v={V}" defer></script><!--/ny:js-->\n', h, count=1)
for page in P:
    f = os.path.join(ROOT, page, 'index.html'); s = open(f, encoding='utf-8', newline='').read(); crlf = '\r\n' in s; base = off(s.replace('\r\n', '\n'))
    n = base if '--off' in sys.argv else on(base, page)
    if '--off' not in sys.argv: assert off(n) == base, page; assert n.count('<!--ny:') == 4, (page, n.count('<!--ny:'))
    if crlf: n = n.replace('\n', '\r\n')
    if n != s: open(f, 'w', encoding='utf-8', newline='').write(n)
    print(page or 'home', 'changed' if n != s else 'same')
