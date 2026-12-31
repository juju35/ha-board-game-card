import { pickerDefine } from "../card-picker.js";
import { BoardGameCard } from "./card.js";
import { BoardGameCardEditor } from "./editor.js";
import { BoardGameMiniCard } from "./mini.js";

const BOARD_GAME_CARD_VERSION = "__VERSION__";

pickerDefine("board-game-card-editor", BoardGameCardEditor);
for (const [type, Card] of [
  ["board-game-card", BoardGameCard],
  ["board-game-mini-card", BoardGameMiniCard],
]) {
  pickerDefine(type, Card);
  (window.customCards ??= []).push({
    type,
    version: BOARD_GAME_CARD_VERSION,
    name: type === "board-game-card" ? "Board Games" : "Board Games Mini",
    preview: true,
    description: "Pick a game from the family collection by player count and time available, then record scores",
    documentationURL: "https://github.com/juju35/ha-board-game-card",
  });
}

console.info(`%c HA-BOARD-GAME-CARD %c v${BOARD_GAME_CARD_VERSION} `, "background:#7c3aed;color:#fff;font-weight:700", "");
