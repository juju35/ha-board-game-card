// Data model, game collection filtering, and score tracking for ha-board-game-card.

const LAYOUTS = new Set(["shelf", "table", "scoreboard"]);

const num = (v) => {
  if (v == null || v === "unavailable" || v === "unknown") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

export function normalizeGames(config = {}, hass = null, extraPlays = {}) {
  const rawList = Array.isArray(config.games) ? config.games : [];
  if (rawList.length) {
    return rawList.map((g, idx) => {
      const id = g.id || `game-${idx}`;
      const plays = extraPlays[id] || [];
      const basePlays = num(g.plays) ?? 0;
      const lastWinner = plays[0]?.winner || g.last_winner || "";
      return {
        id,
        name: g.name || `Game #${idx + 1}`,
        minPlayers: num(g.min_players) ?? 2,
        maxPlayers: num(g.max_players) ?? 4,
        duration: num(g.duration) ?? 45,
        plays: basePlays + plays.length,
        lastWinner,
      };
    });
  }

  // Optional auto-discovery from Home Assistant entities tagged with board_game / bgg
  const states = hass?.states || {};
  const ids = Object.keys(states).filter((id) => {
    const reg = hass?.entities?.[id];
    if (reg?.hidden_by || reg?.entity_category === "config" || reg?.entity_category === "diagnostic") return false;
    const text = `${id} ${states[id]?.attributes?.friendly_name || ""}`.toLowerCase();
    return /\b(board_game|boardgame|bgg)\b/.test(text);
  });

  return ids.map((id) => {
    const st = states[id];
    const attrs = st?.attributes || {};
    return {
      id,
      name: attrs.friendly_name || id,
      minPlayers: num(attrs.min_players) ?? 2,
      maxPlayers: num(attrs.max_players) ?? 4,
      duration: num(attrs.duration ?? attrs.playing_time) ?? 45,
      plays: num(st.state) ?? 0,
      lastWinner: attrs.last_winner || "",
    };
  });
}

export function filterGames(games, { players = null, maxMinutes = null } = {}) {
  return games.filter((g) => {
    if (players != null && (players < g.minPlayers || players > g.maxPlayers)) return false;
    if (maxMinutes != null && g.duration > maxMinutes) return false;
    return true;
  });
}

export function rankScores(players = [], scores = {}) {
  return players
    .map((name) => ({ name, score: num(scores[name]) ?? 0 }))
    .sort((a, b) => b.score - a.score);
}

export function normalizeConfig(config = {}) {
  const players = Array.isArray(config.players) && config.players.length ? config.players : ["Player 1", "Player 2", "Player 3"];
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
    games: config.games,
  };
}
