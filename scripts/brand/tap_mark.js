'use strict';
// THE TECHAUDITPROS LOGO (owner's choice 2026-11-19: "A, Blocks"): the letters T, A, P built from plain blocks; the A
// is an orange arrow pointing up. Drawn once here, in 126 x 48 artwork units, and used by every place that shows the
// logo:
//   scripts/brand/apply_logo.js  - the website headers and footers (inline)
//   scripts/brand/build_kit.js   - favicons, app icons and every brand-kit download (PNG, SVG, PDF)
// The name beside it is one colour and is made of outlines too (tap_word.js, from make_tap_word.js), so nothing has to
// load a font. Change the drawing here, then re-run both scripts.
// (From 2026-10-15 to 2026-11-19 the logo was the laptop screen face; it is no longer used anywhere.)
const WORD = require('./tap_word');

const C = {
  navy: '#0B2036',      // T and P, and the name, on light backgrounds
  orange: '#D9531E',    // the A, on every background
  white: '#FFFFFF',     // T and P, and the name, on dark backgrounds
  rule: '#C3CDCA',      // the thin line between the mark and the name, on light backgrounds
  ruleDark: '#566B82'   // the same line on dark backgrounds
};

// The mark's own box (for lockups with the name). It is 126 x 48: wide, so in a square it sits in the middle.
const TIGHT = { x: 0, y: 0, w: 126, h: 48 };
const SQUARE_SHIFT = 0;

const T = 'M0 0H44V14H29V48H15V14H0Z';
const A = 'M42 48L66 0L90 48H74L66 32L58 48Z';
const P = 'M97 0H111A15 15 0 0 1 111 30V48H97Z';
// The A alone in a 48 x 48 box: the small square icon (browser tab), where three letters would be too small to read.
const A_ICON = 'M9.6 37.2L24 8.4L38.4 37.2H28.8L24 27.6L19.2 37.2Z';
// The A alone, filling a 48 x 48 box: the one-colour notification badge on phones.
const A_FULL = 'M4 44L24 4L44 44H30.67L24 30.67L17.33 44Z';

// variant: 'color' (light backgrounds), 'dark' (dark backgrounds), 'mono' (one colour, opt.fill), 'inline' (web pages:
// T and P take the text colour around them, and each block has a class so it can move).
function parts(variant, opt) {
  opt = opt || {};
  let tp = C.navy, a = C.orange;
  if (variant === 'mono') tp = a = opt.fill || '#000';
  else if (variant === 'dark') tp = C.white;
  else if (variant === 'inline') tp = 'currentColor';
  const cls = (n) => (variant === 'inline' ? ' class="tm-' + n + '"' : '');
  return '<path' + cls('t') + ' fill="' + tp + '" d="' + T + '"/><path' + cls('a') + ' fill="' + a + '" d="' + A + '"/><path' + cls('p') + ' fill="' + tp + '" d="' + P + '"/>';
}

// The small square icon: a navy tile with round corners and the orange A. 48 x 48 units.
function tile() {
  return '<rect width="48" height="48" rx="11" fill="' + C.navy + '"/><path fill="' + C.orange + '" d="' + A_ICON + '"/>';
}
// The notification badge: the A alone, one colour, on nothing. 48 x 48 units.
function badge(fill) {
  return '<path fill="' + (fill || '#FFFFFF') + '" d="' + A_FULL + '"/>';
}

// A complete SVG file. square: the small square icon (tile); otherwise the mark in its own box (lockups).
function svg(variant, opt) {
  opt = opt || {};
  const box = opt.square ? '0 0 48 48' : [TIGHT.x, TIGHT.y, TIGHT.w, TIGHT.h].join(' ');
  const inner = opt.square ? tile() : parts(variant, opt);
  const size = opt.width ? ' width="' + opt.width + '" height="' + (opt.height || opt.width) + '"' : '';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + box + '"' + size + ' role="img" aria-label="TechAuditPros">' + inner + '</svg>';
}

// The name for web pages: an inline picture of the letters that takes the text colour around it and is as tall as
// text of that size would be (WORD_EM of the font size). first: carries the outline; later ones on the same page
// point at it, so a page holds the outline once.
const L = WORD.LITE;
const WORD_BOX = [L.x1, L.y1, L.x2 - L.x1, L.y2 - L.y1].join(' ');
const WORD_EM = Math.round((L.y2 - L.y1) / L.size * 1000) / 1000;
function wordInline(first) {
  return '<svg class="tap-word" viewBox="' + WORD_BOX + '" role="img" aria-label="TechAuditPros" focusable="false">'
    + (first ? '<path id="tap-word-d" fill="currentColor" d="' + L.d + '"/>' : '<use href="#tap-word-d"/>') + '</svg>';
}

module.exports = { C, TIGHT, SQUARE_SHIFT, T, A, P, A_ICON, A_FULL, WORD, WORD_BOX, WORD_EM, parts, tile, badge, svg, wordInline };
