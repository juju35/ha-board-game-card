// Illustrated 90 px headers (shelf, table, scoreboard) with textured ground bars and zoom button.

export const BG_ICONS = {
  dice: "M5,3H19A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3M7,5A2,2 0 0,0 5,7A2,2 0 0,0 7,9A2,2 0 0,0 9,7A2,2 0 0,0 7,5M17,15A2,2 0 0,0 15,17A2,2 0 0,0 17,19A2,2 0 0,0 19,17A2,2 0 0,0 17,15M17,5A2,2 0 0,0 15,7A2,2 0 0,0 17,9A2,2 0 0,0 19,7A2,2 0 0,0 17,5M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M7,15A2,2 0 0,0 5,17A2,2 0 0,0 7,19A2,2 0 0,0 9,17A2,2 0 0,0 7,15Z",
  expand: "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",
  collapse: "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",
};

export const svgPath = (d, cls = "icon") =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

export function zoomButton(open, t) {
  const label = t(open ? "zoom_out" : "zoom_in");
  return `<button class="zoom" type="button" title="${label}" aria-label="${label}" aria-expanded="${open}">${svgPath(open ? BG_ICONS.collapse : BG_ICONS.expand)}</button>`;
}

export function boardGameScene({ layout, night, uid }) {
  const id = (n) => `${uid}${n}`;

  if (layout === "table") {
    return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <rect width="520" height="82" fill="${night ? "#18231e" : "#eef4f0"}"/>
      <g transform="translate(340,26)">
        <rect y="20" width="120" height="36" rx="4" fill="#1b5e3a" stroke="#7c5432" stroke-width="2"/>
        <rect x="18" y="28" width="18" height="22" rx="2" fill="#fffaf0"/>
        <rect x="42" y="26" width="18" height="22" rx="2" fill="#fffaf0" transform="rotate(-8 51 37)"/>
        <circle cx="92" cy="38" r="7" fill="#d97706"/>
      </g>
      <rect y="82" width="520" height="8" fill="${night ? "#113823" : "#1b5e3a"}"/>
      <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.20)"/>
    </svg>`;
  }

  if (layout === "scoreboard") {
    return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <pattern id="${id("sb")}" width="48" height="8" patternUnits="userSpaceOnUse">
          <rect width="48" height="8" fill="${night ? "#4a3520" : "#c29a68"}"/>
          <line x1="0" y1="4" x2="48" y2="4" stroke="${night ? "#362616" : "#a88052"}" stroke-width=".6"/>
        </pattern>
      </defs>
      <rect width="520" height="82" fill="${night ? "#1e2026" : "#f5f2eb"}"/>
      <g transform="translate(360,20)">
        <rect y="10" width="44" height="52" rx="3" fill="#fffaf0" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="8" y1="22" x2="36" y2="22" stroke="#94a3b8" stroke-width="1.2"/>
        <line x1="8" y1="32" x2="36" y2="32" stroke="#94a3b8" stroke-width="1.2"/>
        <line x1="8" y1="42" x2="30" y2="42" stroke="#7c3aed" stroke-width="1.5"/>
      </g>
      <g transform="translate(424,22)">
        <path d="M12 12 H36 V26 C36 36 28 42 24 42 C20 42 12 36 12 26 Z" fill="#f59e0b"/>
        <rect x="21" y="42" width="6" height="12" fill="#d97706"/>
        <rect x="14" y="54" width="20" height="6" rx="2" fill="#92400e"/>
      </g>
      <rect y="82" width="520" height="8" fill="url(#${id("sb")})"/>
      <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.20)"/>
    </svg>`;
  }

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
    <defs>
      <pattern id="${id("sh")}" width="52" height="8" patternUnits="userSpaceOnUse">
        <rect width="52" height="8" fill="${night ? "#4f3722" : "#a87948"}"/>
        <line x1="0" y1="4" x2="52" y2="4" stroke="${night ? "#3a2716" : "#8f6338"}" stroke-width=".6"/>
      </pattern>
    </defs>
    <rect width="520" height="82" fill="${night ? "#1c1f29" : "#f3eff8"}"/>
    <g transform="translate(330,18)">
      <rect y="10" width="18" height="54" rx="2" fill="#7c3aed"/>
      <rect x="20" y="4" width="20" height="60" rx="2" fill="#d97706"/>
      <rect x="42" y="14" width="16" height="50" rx="2" fill="#1b8a4b"/>
      <rect x="60" y="8" width="22" height="56" rx="2" fill="#1d6fd6"/>
      <rect y="64" width="90" height="4" fill="#7c5432"/>
    </g>
    <g transform="translate(438,48)">
      <rect y="14" width="18" height="18" rx="3" fill="#fffaf0" stroke="#cbd5e1" stroke-width="1"/>
      <circle cx="5" cy="19" r="1.5" fill="#1c222b"/><circle cx="13" cy="27" r="1.5" fill="#1c222b"/><circle cx="9" cy="23" r="1.5" fill="#1c222b"/>
      <path d="M32 32 L28 32 L30 22 L24 19 L27 16 L32 18 L34 11 C36 9 38 9 40 11 L42 18 L47 16 L50 19 L44 22 L46 32 L42 32 L37 25 Z" fill="#7c3aed"/>
    </g>
    <rect y="82" width="520" height="8" fill="url(#${id("sh")})"/>
    <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.20)"/>
  </svg>`;
}
