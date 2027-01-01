// Data model, game collection filtering, and score tracking for ha-board-game-card.

const LAYOUTS = new Set(["shelf", "table", "scoreboard"]);

const num = (v) => {
  if (v == null || v === "unavailable" || v === "unknown") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

const rows = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : []);

const GAME = /(^|[^a-z])(board[ _]?game|bgg)([^a-z]|$)/;

// The sensors that stand for a game, found by their name.
export function findGames(hass) {
  const states = hass?.states || {};
  return Object.keys(states).filter((id) => {
    if (!id.startsWith("sensor.")) return false;
    const reg = hass.entities?.[id];
    if (reg?.hidden || reg?.hidden_by || reg?.entity_category) return false;
    return GAME.test(`${id} ${states[id].attributes?.friendly_name || ""}`.toLowerCase());
  });
}

// The games of the options, or the ones found. What is not given (players, duration) stays null.
export function normalizeGames(config = {}, hass = null, found = null) {
  const states = hass?.states || {};
  const written = rows(config.games);
  if (!written.length) {
    return (found ?? findGames(hass)).map((id) => {
      const attrs = states[id]?.attributes || {};
      return gameOf(id, attrs.friendly_name || id, { ...attrs, duration: attrs.duration ?? attrs.playing_time, plays: states[id]?.state });
    });
  }
  return written.map((g, idx) => {
    const text = (id) => (states[id] && !["unknown", "unavailable"].includes(states[id].state) ? states[id].state : null);
    const game = gameOf(String(g.id || `game-${idx}`), g.name || `Game #${idx + 1}`, {
      ...g,
      plays: num(text(g.plays_entity)) ?? g.plays,
      last_winner: text(g.winner_entity) || g.last_winner,
    });
    return { ...game, playsEntity: states[g.plays_entity] ? g.plays_entity : null, winnerEntity: states[g.winner_entity] ? g.winner_entity : null };
  });
}

const gameOf = (id, name, g) => ({
  id,
  name,
  minPlayers: num(g.min_players),
  maxPlayers: num(g.max_players),
  duration: num(g.duration),
  plays: num(g.plays) ?? 0,
  lastWinner: g.last_winner || "",
});

// The scores kept in the browser: what is not a number is left out.
export function readScores(kept) {
  return Object.fromEntries(Object.entries(kept && typeof kept === "object" ? kept : {}).filter(([, v]) => Number.isFinite(v)));
}

export function filterGames(games, { players = null, maxMinutes = null } = {}) {
  return games.filter((g) => {
    if (players != null && (players < (g.minPlayers ?? 1) || players > (g.maxPlayers ?? Infinity))) return false;
    if (maxMinutes != null && g.duration != null && g.duration > maxMinutes) return false;
    return true;
  });
}

export function rankScores(players = [], scores = {}) {
  return players
    .map((name) => ({ name, score: num(scores[name]) ?? 0 }))
    .sort((a, b) => b.score - a.score);
}

export function normalizeConfig(config = {}) {
  const players = Array.isArray(config.players) && config.players.length ? config.players.map(String) : ["Player 1", "Player 2", "Player 3"];
  return {
    layout: LAYOUTS.has(config.layout) ? config.layout : "shelf",
    illustration: config.illustration !== false,
    illustration_theme: config.illustration_theme === "day" || config.illustration_theme === "night" ? config.illustration_theme : "auto",
    animations: config.animations !== false,
    default_players: num(config.default_players),
    default_max_minutes: num(config.default_max_minutes),
    zoom: config.zoom !== false,
    title: config.title || "",
    players,
    games: rows(config.games),
  };
}
