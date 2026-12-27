// Site-wide settings and the list of mythologies.
// To add a new mythology later, add an entry here and to MYTH_ORDER.

export const SITE = {
  name: "Ananta Mythology",
  tagline: "Endless stories",
  url: "https://anantamythology.com" // change this if the site moves to a new address
};

// Only the mythologies listed here are shown on the site. Greek, Norse and Egyptian are switched off for now;
// their settings stay below so they can be switched back on by adding them to this list.
export const MYTH_ORDER = ["hindu"];

// color = accent (lines, dots), tint = soft background, line = soft rule colour
export const MYTHS = {
  hindu: {
    key: "hindu", name: "Hindu", label: "Hindu mythology", lang: "sa",
    color: "#B8732F", tint: "#FBF1E6", line: "#E8CBA9",
    blurb: "Gods, goddesses and heroes of the Vedas, the great epics and the Puranas."
  },
  greek: {
    key: "greek", name: "Greek", label: "Greek mythology", lang: "grc",
    color: "#4F6D8F", tint: "#EAF0F6", line: "#BFCDDC",
    blurb: "The Olympian gods, the Titans and the heroes of ancient Greece."
  },
  norse: {
    key: "norse", name: "Norse", label: "Norse mythology", lang: "non",
    color: "#5F7D63", tint: "#EDF3EE", line: "#C3D3C5",
    blurb: "The gods of Asgard, the giants and the Nine Worlds of the Norse."
  },
  egyptian: {
    key: "egyptian", name: "Egyptian", label: "Egyptian mythology", lang: "",
    color: "#A08443", tint: "#F6F1E4", line: "#DDD0AE",
    blurb: "The gods of the Nile, from Ra and Osiris to Isis and Anubis."
  }
};

// Line drawings (static, trusted markup) used for the logo and mythology cards.
const G = 'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"';
const HINDU = '<path d="M482 140 L482 116 C486 100 490 88 495 80 C500 88 504 100 508 116 L508 140"/><line x1="495" y1="80" x2="495" y2="73"/><line x1="486" y1="122" x2="504" y2="122" stroke-width="0.75"/><circle cx="495" cy="71" r="1.6" fill="currentColor" stroke="none"/>';
const GREEK = '<path d="M516 108 L538 96 L560 108 Z"/><line x1="521" y1="111" x2="521" y2="138"/><line x1="529.5" y1="111" x2="529.5" y2="138"/><line x1="538" y1="111" x2="538" y2="138"/><line x1="546.5" y1="111" x2="546.5" y2="138"/><line x1="555" y1="111" x2="555" y2="138"/>';
const NORSE = '<path d="M570 140 L571 112 Q579 100 588 112 L589 140"/><line x1="579" y1="116" x2="579" y2="132" stroke-width="1.25"/><line x1="579" y1="120" x2="584" y2="116" stroke-width="1.25"/><line x1="579" y1="125" x2="584" y2="121" stroke-width="1.25"/>';
const EGYPT = '<path d="M596 140 L621 102 L646 140"/><line x1="621" y1="102" x2="628" y2="140" stroke-width="0.75"/>';

// Logo: a temple tower (shikhara) in a turmeric tile.
export const LOGO_SVG = `<svg viewBox="272 44 136 152" width="38" height="42" aria-hidden="true" focusable="false"><g fill="#F2A900"><ellipse cx="290" cy="92" rx="13" ry="17"/><ellipse cx="315" cy="72" rx="13" ry="17"/><ellipse cx="340" cy="64" rx="14" ry="18"/><ellipse cx="365" cy="72" rx="13" ry="17"/><ellipse cx="390" cy="92" rx="13" ry="17"/></g><path d="M300 190 L340 100 L380 190" fill="none" stroke="#F7F1E3" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="M318 160 L362 160" stroke="#F7F1E3" stroke-width="10" stroke-linecap="round"/></svg>`;

export const FULL_LOGO = `<svg class="full-logo" viewBox="4 14 416 184" role="img" aria-label="Ananta Mythology"><svg x="10" y="20" width="118" height="132" viewBox="272 44 136 152"><g fill="#F2A900"><ellipse cx="290" cy="92" rx="13" ry="17"/><ellipse cx="315" cy="72" rx="13" ry="17"/><ellipse cx="340" cy="64" rx="14" ry="18"/><ellipse cx="365" cy="72" rx="13" ry="17"/><ellipse cx="390" cy="92" rx="13" ry="17"/></g><path d="M300 190 L340 100 L380 190" fill="none" stroke="#F7F1E3" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="M318 160 L362 160" stroke="#F7F1E3" stroke-width="10" stroke-linecap="round"/></svg><text x="118" y="145" font-family="Mythic, Georgia, serif" font-size="100" fill="#F2A900">nanta</text><text x="250" y="188" text-anchor="middle" font-family="Mukta, sans-serif" font-weight="600" font-size="24" letter-spacing="9" fill="#F7F1E3">MYTHOLOGY</text></svg>`;
export const HEADER_LOGO = `<svg class="full-logo" viewBox="4 14 416 190" role="img" aria-label="Ananta Mythology"><svg x="10" y="20" width="118" height="132" viewBox="272 44 136 152"><g fill="#F2A900"><ellipse cx="290" cy="92" rx="13" ry="17"/><ellipse cx="315" cy="72" rx="13" ry="17"/><ellipse cx="340" cy="64" rx="14" ry="18"/><ellipse cx="365" cy="72" rx="13" ry="17"/><ellipse cx="390" cy="92" rx="13" ry="17"/></g><path d="M300 190 L340 100 L380 190" fill="none" stroke="#F7F1E3" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="M318 160 L362 160" stroke="#F7F1E3" stroke-width="10" stroke-linecap="round"/></svg><text x="118" y="145" font-family="Mythic, Georgia, serif" font-size="100" fill="#F2A900">nanta</text><text x="266" y="194" text-anchor="middle" font-family="Mukta, sans-serif" font-weight="600" font-size="40" letter-spacing="6" fill="#F7F1E3">MYTHOLOGY</text></svg>`;

export const GLYPHS = {
  hindu: `<svg viewBox="474 66 42 78" width="22" height="40" aria-hidden="true" focusable="false"><g ${G}>${HINDU}<line x1="476" y1="140" x2="514" y2="140"/></g></svg>`,
  greek: `<svg viewBox="508 88 60 56" width="43" height="40" aria-hidden="true" focusable="false"><g ${G}>${GREEK}<line x1="512" y1="140" x2="564" y2="140"/></g></svg>`,
  norse: `<svg viewBox="560 96 38 48" width="32" height="40" aria-hidden="true" focusable="false"><g ${G}>${NORSE}<line x1="564" y1="140" x2="594" y2="140"/></g></svg>`,
  egyptian: `<svg viewBox="590 96 62 48" width="52" height="40" aria-hidden="true" focusable="false"><g ${G}>${EGYPT}<line x1="592" y1="140" x2="650" y2="140"/></g></svg>`
};
