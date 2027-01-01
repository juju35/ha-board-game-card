import assert from "node:assert/strict";
import { test } from "node:test";
import * as csstree from "css-tree";
import { mod } from "./source.mjs";

const { BG_CSS, boardGameScene } = mod;

test("all CSS rules parse cleanly with css-tree", () => {
  const errors = [];
  csstree.parse(BG_CSS, { onParseError: (err) => errors.push(err.message) });
  assert.deepEqual(errors, []);
});

test("charter: no filled buttons, 10 px tiles, 90 px banner, 40 px badge", () => {
  const ast = csstree.parse(BG_CSS);
  let buttonTransparent = false;
  let hoverTintOk = false;
  let tileRadiusOk = false;
  let bannerHeightOk = false;
  let badgeSizeOk = false;

  csstree.walk(ast, {
    visit: "Rule",
    enter(node) {
      const sel = csstree.generate(node.prelude);
      const block = csstree.generate(node.block);
      if (sel === "button" && block.includes("background:transparent")) buttonTransparent = true;
      if (sel === "button:hover" && block.includes("8%")) hoverTintOk = true;
      if (sel === ".tile" && block.includes("border-radius:10px")) tileRadiusOk = true;
      if (sel === ".banner" && block.includes("height:90px")) bannerHeightOk = true;
      if (sel === ".badge" && block.includes("width:40px") && block.includes("height:40px")) badgeSizeOk = true;
    },
  });

  assert.ok(buttonTransparent && hoverTintOk && tileRadiusOk && bannerHeightOk && badgeSizeOk);
});

test("the scene is drawn by day and by night, without round halos, and with ids of its own", () => {
  for (const night of [false, true]) {
    const state = { night, won: true };
    const svg = boardGameScene({ ...state, uid: "t1" });
    assert.ok(svg.includes('viewBox="0 0 520 90"') && svg.includes('id="t1sky"'));
    assert.ok(!svg.includes("radialGradient"));
    assert.ok(!/undefined|NaN|@/.test(svg));
    assert.ok(!boardGameScene({ ...state, uid: "t2" }).includes('"t1'));
  }
});

test("the scene follows what the card knows", () => {
  const scene = (won) => boardGameScene({ night: false, uid: "t1", won });
  assert.ok(scene(true).length > scene(false).length, "the cup comes with the first play");
});

test("the ground bar keeps one plain colour: the veil behind the title stops above it", () => {
  const veil = mod.BG_CSS.match(/\.banner \.scrim \{([^}]*)\}/)[1];
  assert.match(veil, /inset: 0 0 8px;/);
});

test("the two dice roll", () => {
  const scene = (state) => boardGameScene({ night: false, uid: "t1", ...state });
  assert.equal(scene({ won: false }).split('class="die').length - 1, 2);
});
