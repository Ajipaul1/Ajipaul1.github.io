// Homepage "Films" section. Run: node scripts/videos/home.js   (idempotent; newest film big, next four beside it)
const fs = require('fs'), R = __dirname + '/../../';
const films = require('./films.js');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const [a, ...rest] = films;
const PLAY = '<i class="flm__play" aria-hidden="true"></i>';
const BIG = '/assets/images/videos/home-the-other-side.webp'; // make a new 1400 px picture when the first film changes
const html = `<!-- films:start -->
<section class="s8 flm" id="films" aria-labelledby="flm-h">
  <div class="w8">
    <div class="head8 rv">
      <div>
        <p class="eyebrow">Films</p>
        <h2 class="h8" id="flm-h">Short films about good work.</h2>
        <p class="sub8">Forty-two seconds each. Every film starts with a problem a business knows, and its page gives the answer in plain words.</p>
      </div>
      <a class="btn btn--ghost" href="/videos/">All films <svg class="arr" aria-hidden="true"><use href="#i-arrow"/></svg></a>
    </div>
    <div class="flm__grid">
      <a class="flm__big rv" href="/videos/${a.slug}/"><span class="flm__pic"><img src="${BIG}" width="1400" height="788" loading="lazy" decoding="async" alt="Still from the film ${esc(a.name)}">${PLAY}</span><h3>${esc(a.name)}</h3><p>${esc(a.q)}</p></a>
      <div class="flm__list">
${rest.slice(0, 4).map((f, i) => `        <a class="rv" style="--d:${(i + 1) * 80}ms" href="/videos/${f.slug}/"><span class="flm__pic"><img src="/assets/images/videos/${f.slug}-card.webp" width="800" height="450" loading="lazy" decoding="async" alt="Still from the film ${esc(f.name)}">${PLAY}</span><span><h3>${esc(f.name)}</h3><p>${esc(f.q)}</p></span></a>`).join('\n')}
      </div>
    </div>
  </div>
</section>
<!-- films:end -->

`;
let s = fs.readFileSync(R + 'index.html', 'utf8');
const crlf = s.includes('\r\n'); s = s.replace(/\r\n/g, '\n');
s = s.replace(/<!-- films:start -->[\s\S]*?<!-- films:end -->\n\n/, '');
const at = '<section class="s8" id="seo"'; if (!s.includes(at)) throw new Error('anchor missing');
s = s.replace(at, () => html + at);
const css = '<link rel="stylesheet" href="/assets/css/home-films.css"/>';
if (!s.includes(css)) s = s.replace(/(<link rel="stylesheet" href="\/assets\/css\/p\/[0-9a-f]{10}\.css"\/>)/, '$1\n' + css);
if (!s.includes(css)) throw new Error('css not linked');
fs.writeFileSync(R + 'index.html', crlf ? s.replace(/\n/g, '\r\n') : s);
console.log('homepage films:', films.slice(0, 5).map(f => f.name).join(' | '));
