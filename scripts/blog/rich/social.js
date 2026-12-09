'use strict';
// The company's own profiles and their icons, shared by the blog post builder (engine.js) and the blog hub
// builder (../hub/build_hub.js). The same five links as the site footer (scripts/seo/add_profiles.js).
// These are profile links ("follow us"), not share links.
const ICON = {
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0zM3.3 8.4h3.4V20H3.3zM9.2 8.4h3.26v1.58h.05c.45-.86 1.56-1.77 3.22-1.77 3.44 0 4.07 2.26 4.07 5.2V20h-3.4v-5.86c0-1.4-.03-3.2-1.95-3.2s-2.25 1.52-2.25 3.1V20H9.2z"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78zm-1.08 16.17h1.7L7.4 4.74H5.58z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.49-1.46h1.6V4.46a21 21 0 0 0-2.29-.16c-2.3 0-3.87 1.4-3.87 3.98v2.22H7.9v3h2.53V21z"/></svg>',
  instagram: '<svg class="ln" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.28 5 12 5 12 5s-6.28 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.72 19 12 19 12 19s6.28 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/></svg>',
};
const FOLLOW = [
  ['LinkedIn', 'https://www.linkedin.com/company/techauditpro/', 'linkedin'],
  ['Instagram', 'https://www.instagram.com/techauditpros/', 'instagram'],
  ['Facebook', 'https://www.facebook.com/techauditpros/', 'facebook'],
  ['X', 'https://x.com/techauditpros', 'x'],
  ['YouTube', 'https://www.youtube.com/@TechAuditPros', 'youtube'],
];
const followRow = (cls, label) => '<div class="' + cls + '"><span>' + label + '</span>' + FOLLOW.map(([n, u, k]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="TechAuditPros on ${n}" title="TechAuditPros on ${n}">${ICON[k]}</a>`).join('') + '</div>';
module.exports = { ICON, FOLLOW, followRow };
