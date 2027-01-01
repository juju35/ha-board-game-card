// The illustrated header (90 px, by day and by night) and the icons.
import { disc, line, parquet, place, rect, round, sceneSvg, shadow, shape, srand, times } from "./scene-kit.js";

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

// The games shelf. `won`: the cup stands on it once a play has been recorded.
const drawBoardGame = ({ night, won }) => {
  srand(321);
  const spine = (x, b, w, h, c, d) => rect(x, b - h, w, h, c, 0.8) + rect(x, b - h, 1.3, h, "#ffffff", 0.4, 'opacity=".35"') +
    rect(x + w - 1.6, b - h, 1.6, h, "#1b2430", 0.4, 'opacity=".22"') + d;
  const flat = (x, b, w, h, c, l, deco = "") => rect(x, b - h, w, h, c, 0.8) + rect(x, b - h, w, 1.2, "#ffffff", 0.4, 'opacity=".4"') +
    rect(x + w * 0.16, b - h * 0.68, w * 0.4, h * 0.36, l, 0.5) + deco;
  const cube = (x, y, body) => rect(x, y, 50, 35, "#8f7a5c") + rect(x, y, 50, 4, "#6f5c42", 0, 'opacity=".6"') +
    rect(x, y, 3, 35, "#6f5c42", 0, 'opacity=".45"') + body;
  const sun = (x, y, c) => disc(x, y, 2.5, c) + line(times(8, (i) => `M${round(x + Math.cos(i * 0.785) * 3.4)} ${round(y + Math.sin(i * 0.785) * 3.4)}l${round(Math.cos(i * 0.785) * 1.4)} ${round(Math.sin(i * 0.785) * 1.4)}`), c, 0.7);
  const die = (x, y, s, pips, c = "#fffdf5", p = "#22303a", rot = 0) => place(x, y, rect(0, 0, s, s, c, s * 0.2) +
    shape(`M${s * 0.86} 0.4Q${s} 0 ${s} ${s * 0.2}V${s * 0.8}Q${s} ${s} ${s * 0.8} ${s}H${s * 0.2}Q${s * 0.86} ${s * 0.9} ${s * 0.86} 0.4Z`, "#1b2430", 'opacity=".16"') +
    pips.map(([a, b]) => disc(a * s, b * s, s * 0.09, p)).join(""), 1, rot);
  const five = [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]], three = [[0.25, 0.25], [0.5, 0.5], [0.75, 0.75]], two = [[0.28, 0.28], [0.72, 0.72]];
  const pawn = (x, b, s, c, hi) => place(x, b, shadow(0, 0, 5) + shape("M-5 0Q-5-3-3-4Q-1-8-1.6-11H1.6Q1-8 3-4Q5-3 5 0Z", c) +
    disc(0, -13, 3.5, c) + disc(-1.1, -14.2, 1.1, hi) + line("M-3.4-1.4Q-2.6-3-1.8-4.4", hi, 0.8), s);
  const cup = place(0, 0, shape("M-11-27H11Q11-13 3-10V-6H-3V-10Q-11-13-11-27Z", "#e0a72e") + shape("M-9-26H-5Q-5-15-1-11.4Q-8-15-9-26Z", "#fbe3a0") +
    shape("M6-27H11Q11-13 3-10Q8-16 6-27Z", "#b57f17") + line("M-11-25q-6 0-5 5t6 5M11-25q6 0 5 5t-6 5", "#c9952f", 1.8) +
    rect(-7, -6, 14, 3, "#c9952f", 0.6) + rect(-9, -3, 18, 3, "#57301a", 0.5) + shape("M0-23.6l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3Z", "#fff6d8"));
  return {
    sky: ["#dfe3ea", "#eceef3"],
    back: times(26, (i) => rect(i * 20, 0, 0.8, 82, "#d3d8e0")) + rect(0, 74, 520, 8, "#f6f7f9") + rect(0, 74, 520, 0.9, "#c6ccd5"),
    front: `<g class="near">${shadow(412, 82, 92) + rect(332, 2, 162, 80, "#e8d3ad", 1) + rect(332, 2, 162, 2, "#f9ecd0", 0.6) +
    cube(335, 6, spine(337, 41, 8, 30, "#2f6f8f", sun(341, 19, "#ffd76a") + rect(339.6, 26, 2.8, 11, "#dcecf3")) +
      spine(346, 41, 6, 27, "#c8342c", rect(348, 19, 2, 17, "#ffe7cf")) + spine(353, 41, 9, 31, "#3f7452", shape("M357.5 15l3 6h-6Z M357.5 19l3.4 7h-6.8Z", "#cbe3b6") +
      rect(356, 30, 3, 7, "#cbe3b6")) + place(364, 41, spine(0, 0, 7, 28, "#d98a1f", rect(2.2, -22, 2.4, 15, "#fff1d2")), 1, 9) +
      pawn(380, 41, 0.8, "#7c3aed", "#c4a5fb")) +
    cube(388, 6, flat(390, 41, 45, 8, "#274b6b", "#e9c25e") + flat(392, 33, 41, 7, "#a33e4c", "#f6dcd0") + flat(391, 26, 43, 7.6, "#4f8741", "#f4ead0", disc(428, 22.4, 1.6, "#ffd76a")) +
      `<g class="die">${die(396, 9.6, 8.6, five)}</g>` + `<g class="die red">${die(407, 9.6, 8.6, three, "#c8342c", "#fffdf5")}</g>`) +
    cube(441, 6, spine(484, 41, 6, 29, "#8e5aa6", rect(486, 18, 2, 16, "#eeddf6")) + spine(476, 41, 7, 26, "#2a8a86", sun(479.5, 21, "#d6f3ef") +
      rect(478.4, 27, 2.2, 9, "#d6f3ef"))) +
    cube(335, 45, flat(337, 80, 46, 9, "#7c3aed", "#f1e7ff") + flat(339, 71, 42, 7, "#e0862a", "#fff1d8") + flat(338, 64, 44, 8, "#39424b", "#d7dee3") +
      flat(341, 56, 38, 6, "#2f6f8f", "#dcecf3")) +
    cube(388, 45, rect(391, 49, 44, 31, "#f4ead0", 0.6) + times(6, (j) => times(6, (i) => ((i + j) % 2 ? rect(394.5 +
      i * 6.2, 50.4 + j * 4.7, 6.2, 4.7, "#8a5230") : rect(394.5 + i * 6.2, 50.4 + j * 4.7, 6.2, 4.7, "#f2dfbb"))))) +
    cube(441, 45, spine(443, 80, 7, 30, "#c8342c", rect(445.4, 56, 2.2, 18, "#ffe7cf")) + spine(451, 80, 9, 28, "#274b6b", sun(455.5, 58, "#e9c25e") +
      rect(454, 65, 3, 10, "#cfe0ee")) + spine(461, 80, 6, 31, "#e0a72e", rect(463, 56, 2, 18, "#fff6d8")) + spine(468, 80, 8, 25, "#4f8741", rect(470.8, 61, 2.4, 13, "#e3f0d6")) +
      place(478, 80, spine(0, 0, 6, 27, "#6d4c8c", rect(1.8, -22, 2.4, 15, "#eeddf6")), 1, 11)) + (won ? place(458, 40.6, cup, 0.94) : "")}</g>` + `<g class="wide">${place(298, 82, shadow(0, 0, 25, 0.28) +
      shape("M-24-13L-18-20H24L22-13Z", "#57301a") + rect(-24, -13, 46, 13, "#c8342c", 0.8) + rect(-24, -13, 46, 1.4, "#f0847c", 0.4) +
      rect(-18, -9, 20, 5, "#ffe7cf", 0.6) + sun(13, -6.4, "#ffd76a") + place(-15, -18, [["#2f6f8f", -14], ["#4f8741", -3], ["#e0a72e", 9]].map(([c, a], i) => place(i * 9, 0, rect(0, -14, 10, 15, "#fffdf5", 1) +
      rect(1.4, -12.6, 7.2, 12, c, 0.6) + disc(5, -6.6, 1.8, "#fffdf5"), 1, a)).join("")) + shape("M-24-13L-18-18.6H24L22-13Z", "#a8281f"))}</g>`,
    ground: parquet("#b98a58", "#a87948", "#7f5831"),
    glow: night ? `<g class="near">${shape("M396 0H430L500 82H326Z", "#ffe2a0", 'opacity=".13"')}</g>` : "",
    indoors: true,
  };
};

export const boardGameScene = (state) => sceneSvg(drawBoardGame, state);
