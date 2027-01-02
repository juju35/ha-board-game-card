import { CardBase, esc } from "./base.js";
import { followSaved, keepSaved, loadSaved } from "./saved.js";
import { BG_ICONS, boardGameScene, svgPath, zoomButton } from "./scene.js";
import { BG_CSS } from "./styles.js";
import { filterGames, findGames, normalizeConfig, normalizeGames, rankScores, readScores } from "./model.js";

export class BoardGameCard extends CardBase {
  static prefix = "bg";
  static css = BG_CSS;

  static getStubConfig() {
    return {
      layout: "shelf",
      players: ["Léa", "Marc", "Camille"],
      games: [
        { name: "Azul", min_players: 2, max_players: 4, duration: 35, plays: 4, last_winner: "Léa" },
        { name: "7 Wonders", min_players: 3, max_players: 7, duration: 40, plays: 6, last_winner: "Marc" },
        { name: "Skyjo", min_players: 2, max_players: 8, duration: 30, plays: 8, last_winner: "Camille" },
      ],
    };
  }

  static getConfigElement() {
    return document.createElement("board-game-card-editor");
  }

  _normalize(config) {
    return normalizeConfig(config);
  }

  _configured() {
    const { players, default_players, default_max_minutes } = this._config;
    this._playersFilter = default_players;
    this._maxMinutes = default_max_minutes;
    this._key = `board-game-card:${JSON.stringify(players)}`;
    this._scores = readScores(loadSaved(this._key));
  }

  // The same game on two cards, or in two tabs, is one game.
  _sync() {
    if (!this.isConnected || this._followed === this._key) return;
    this._release();
    this._followed = this._key;
    this._unfollow = followSaved(this._key, (value) => {
      this._scores = readScores(value);
      this._render();
    });
    this._scores = readScores(loadSaved(this._key));
  }

  _release() {
    this._unfollow?.();
    this._unfollow = null;
    this._followed = null;
  }

  _gameIds() {
    return this._config.games.length ? [] : this._discover(findGames);
  }

  _watched() {
    return [...this._gameIds(), ...this._config.games.flatMap((g) => [g.plays_entity, g.winner_entity])].filter(Boolean);
  }

  _setScores(scores) {
    this._scores = scores;
    keepSaved(this._key, scores);
  }

  // A play is counted in the helpers of the game, the ones that are given.
  _savePlay(game) {
    // A double click is one play.
    if (Date.now() - (this._savedAt ?? 0) < 1000) return;
    this._savedAt = Date.now();
    const call = (entity, service, data) => this._hass.callService(entity.split(".")[0], service, data, { entity_id: entity });
    const [winner, runnerUp] = rankScores(this._config.players, this._scores);
    const uniqueWinner = winner && winner.score !== runnerUp?.score && (winner.score !== 0 || runnerUp);
    if (game.playsEntity) call(game.playsEntity, "increment", {});
    if (game.winnerEntity && uniqueWinner) call(game.winnerEntity, "set_value", { value: winner.name });
    this._setScores({});
  }

  _act(target) {
    const button = target.closest("button");
    if (!button) return;
    const { players, minutes, game, player, step, random, save, reset } = button.dataset;
    if (players) this._playersFilter = this._playersFilter === Number(players) ? null : Number(players);
    else if (minutes) this._maxMinutes = this._maxMinutes === Number(minutes) ? null : Number(minutes);
    else if (random) {
      const others = this._filtered.filter((g) => g.id !== this._selected?.id);
      if (others.length) this._selectedId = others[Math.floor(Math.random() * others.length)].id;
    } else if (game) this._selectedId = game;
    else if (player != null) this._setScores({ ...this._scores, [player]: (this._scores[player] ?? 0) + Number(step) });
    else if (save && this._selected) this._savePlay(this._selected);
    else if (reset) this._setScores({});
    this._render();
  }

  _facts(g) {
    const range = [g.minPlayers, g.maxPlayers].filter((v) => v != null).join("–");
    return [range && `${range} ${this._t("players_short")}`, g.duration != null && `${g.duration} min`].filter(Boolean);
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  _shelfBody(filtered, selected) {
    const filters = `<div class="filters">
      ${[2, 3, 4].map((p) => `<button type="button" data-players="${p}" aria-pressed="${this._playersFilter === p}">${esc(this._plural(p, "player_one", "player_other"))}</button>`).join("")}
      ${[30, 45, 60].map((m) => `<button type="button" data-minutes="${m}" aria-pressed="${this._maxMinutes === m}">≤ ${m} min</button>`).join("")}
      <button type="button" data-random="1">${esc(this._t("pick_random"))}</button>
    </div>`;
    if (!filtered.length) return `${filters}<div class="empty">${esc(this._t("empty"))}</div>`;
    const list = `<div class="list">${filtered
      .map(
        (g) => `<button type="button" class="tile tile-btn${selected && g.id === selected.id ? " selected" : ""}" data-game="${esc(g.id)}">
          <div class="tile-top"><span class="tile-name">${esc(g.name)}</span>${g.duration == null ? "" : `<span class="sbadge">${g.duration} min</span>`}</div>
          <div class="tile-sub">${esc([...this._facts({ ...g, duration: null }), this._plural(g.plays, "play_one", "play_other"), g.lastWinner && `${this._t("winner")}: ${g.lastWinner}`].filter(Boolean).join(" · "))}</div>
        </button>`,
      )
      .join("")}</div>`;
    return `${filters}${list}`;
  }

  _tableBody(filtered, selected) {
    if (!filtered.length) return `<div class="empty">${esc(this._t("empty"))}</div>`;
    return `<div class="grid">${filtered
      .map(
        (g) => `<button type="button" class="tile tile-btn${selected && g.id === selected.id ? " selected" : ""}" data-game="${esc(g.id)}">
          <div class="tile-name">${esc(g.name)}</div>
          <div class="tile-sub">${esc(this._facts(g).join(" · "))}</div>
        </button>`,
      )
      .join("")}</div>`;
  }

  _scoreboardBody(cfg, selected) {
    const ranked = rankScores(cfg.players, this._scores);
    const rows = `<div class="tile">${ranked
      .map(
        (r) => `<div class="score-row">
          <span class="tile-name">${esc(r.name)}</span>
          <div class="score-ctrl">
            <button type="button" data-player="${esc(r.name)}" data-step="-1">−1</button>
            <span class="score-val">${r.score}</span>
            <button type="button" data-player="${esc(r.name)}" data-step="1">+1</button>
            <button type="button" data-player="${esc(r.name)}" data-step="5">+5</button>
          </div>
        </div>`,
      )
      .join("")}</div>`;
    const save = `<div style="display:flex;justify-content:space-between;align-items:center">
      <span class="tile-sub">${selected ? esc(selected.name) : ""}</span>
      <span class="score-ctrl">
        ${ranked.some((r) => r.score) ? `<button type="button" data-reset="1">${esc(this._t("reset_scores"))}</button>` : ""}
        ${selected?.playsEntity || selected?.winnerEntity ? `<button type="button" data-save="1">+ ${esc(this._t("save_play"))}</button>` : ""}
      </span>
    </div>`;
    return `${rows}${save}`;
  }

  _render() {
    if (!this._config) return;
    const cfg = this._config;
    const hass = this._hass || { language: "en", states: {}, themes: { darkMode: false } };
    const dark = Boolean(hass.themes?.darkMode);
    const night = cfg.illustration_theme === "auto" ? dark : cfg.illustration_theme === "night";
    const allGames = normalizeGames(cfg, hass, this._gameIds());
    const filtered = filterGames(allGames, { players: this._playersFilter, maxMinutes: this._maxMinutes });
    const selected = filtered.find((g) => g.id === this._selectedId) || filtered[0] || allGames[0] || null;

    this._filtered = filtered;
    this._selected = selected;

    const title = cfg.title || (cfg.layout === "scoreboard" && selected ? selected.name : this._t("card_title"));
    const sub = [
      this._playersFilter ? this._plural(this._playersFilter, "player_one", "player_other") : null,
      this._maxMinutes ? `≤ ${this._maxMinutes} min` : null,
      !this._playersFilter && !this._maxMinutes ? this._plural(allGames.length, "game_one", "game_other") : null,
    ]
      .filter(Boolean)
      .join(" · ");
    const pillTxt = cfg.layout === "table" && selected ? selected.name : this._plural(filtered.length, "game_one", "game_other");

    const look = `banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"}`;
    const art = cfg.illustration ? `${boardGameScene({ night, uid: this._uid, won: allGames.some((g) => g.plays > 0 || g.lastWinner) })}<div class="scrim"></div>` : "";
    const head = `<div class="head">
        <div class="badge">${svgPath(BG_ICONS.dice)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}`;

    let body = "";
    if (!this.mini || this.open) {
      const inner =
        cfg.layout === "table"
          ? this._tableBody(filtered, selected)
          : cfg.layout === "scoreboard"
            ? this._scoreboardBody(cfg, selected)
            : this._shelfBody(filtered, selected);
      body = `<div class="body">${inner}</div>`;
    }

    this._fill(dark ? "dark" : "", { look, art, head, body });
  }
}
