import assert from "node:assert/strict";
import { test } from "node:test";
import { mod } from "./source.mjs";

const { normalizeGames, filterGames, rankScores, normalizeConfig } = mod;

test("filters games by player count and max duration", () => {
  const games = normalizeGames({
    games: [
      { name: "Azul", min_players: 2, max_players: 4, duration: 35 },
      { name: "Catan", min_players: 3, max_players: 4, duration: 75 },
      { name: "7 Wonders", min_players: 3, max_players: 7, duration: 40 },
    ],
  });
  assert.equal(filterGames(games, { players: 2 }).length, 1);
  assert.equal(filterGames(games, { players: 4, maxMinutes: 45 }).length, 2);
});

test("ranks scores descending and normalizes config", () => {
  const ranked = rankScores(["Léa", "Marc", "Camille"], { Léa: 68, Marc: 54, Camille: 72 });
  assert.equal(ranked[0].name, "Camille");
  assert.equal(ranked[0].score, 72);
  const cfg = normalizeConfig({ layout: "invalid" });
  assert.equal(cfg.layout, "shelf");
  assert.equal(cfg.players.length, 3);
});

test("editing the configuration invalidates discovery immediately", () => {
  const card = Object.create(mod.BoardGameCard.prototype);
  card._render = () => {};
  const hass = { entities: {}, states: {} };
  card.setConfig({});
  card.hass = hass;
  const before = card._watched();
  card.setConfig({ title: "Updated" });
  card.hass = hass;
  assert.deepEqual(card._watched(), before);
  assert.ok(card._foundAt > 0);
});

test("a tie has no winner, but zero beats a negative score", () => {
  const calls = [];
  const save = (scores) => mod.BoardGameCard.prototype._savePlay.call({
    _config: { players: ["Alex", "Sam"] },
    _scores: scores,
    _hass: { callService: (_domain, service, data) => calls.push([service, data]) },
    _setScores() {},
  }, { playsEntity: "counter.game", winnerEntity: "input_text.winner" });
  save({ Alex: 2, Sam: 2 });
  save({ Alex: 0, Sam: -1 });
  assert.deepEqual(calls, [["increment", {}], ["increment", {}], ["set_value", { value: "Alex" }]]);
});
