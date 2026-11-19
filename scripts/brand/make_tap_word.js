'use strict';
// One-off: writes scripts/brand/tap_word.js in the website repo: the name "TechAuditPros" (Outfit SemiBold, -0.01em
// tracking, the font's own kerning) as outlines, so no page, app screen or logo file needs the font.
//   node make_tap_word.js <Outfit-SemiBold.ttf> <out tap_word.js>
const fs = require('fs');
const opentype = require('opentype.js');
const font = opentype.loadSync(process.argv[2]);
const out = process.argv[3];
const str = 'TechAuditPros', tracking = -0.01;

function build(size, decimals) {
  const scale = size / font.unitsPerEm, glyphs = font.stringToGlyphs(str);
  let pen = 0;
  const p = new opentype.Path();
  glyphs.forEach(function (g, i) {
    p.extend(g.getPath(pen, 0, size));
    pen += g.advanceWidth * scale;
    if (i < glyphs.length - 1) pen += font.getKerningValue(g, glyphs[i + 1]) * scale + tracking * size;
  });
  const b = p.getBoundingBox(), r = (v) => Math.round(v * 100) / 100;
  return { size: size, d: p.toPathData(decimals), x1: r(b.x1), y1: r(b.y1), x2: r(b.x2), y2: r(b.y2) };
}
const fine = build(100, 2), lite = build(200, 0);
const q = (o) => '{ size: ' + o.size + ', x1: ' + o.x1 + ', y1: ' + o.y1 + ', x2: ' + o.x2 + ', y2: ' + o.y2 + ',\n  d: \'' + o.d + '\' }';
fs.writeFileSync(out, "'use strict';\n"
  + '// THE NAME "TechAuditPros" AS OUTLINES (made once from Outfit SemiBold, free from Google Fonts, -0.01em tracking):\n'
  + '// the letters are shapes, so the logo looks the same everywhere and nothing has to load the font.\n'
  + '// The baseline is at y = 0; x1..x2 and y1..y2 are the ink box. FINE is for logo files (size 100, two decimals);\n'
  + '// LITE is for web pages (size 200, whole numbers: one third smaller, the same at header sizes).\n'
  + '// Generated file: do not edit by hand. Used by tap_mark.js.\n'
  + 'const FINE = ' + q(fine) + ';\n'
  + 'const LITE = ' + q(lite) + ';\n'
  + 'module.exports = { FINE, LITE };\n');
console.log('fine', fine.d.length, 'chars; lite', lite.d.length, 'chars; ink', fine.x1, fine.y1, fine.x2, fine.y2, '| lite ink', lite.x1, lite.y1, lite.x2, lite.y2);
