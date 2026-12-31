import { BG_ICONS, boardGameScene, svgPath, zoomButton } from "./scene.js";
import { BG_CSS } from "./styles.js";
import { filterGames, normalizeConfig, normalizeGames, rankScores } from "./model.js";
import { STRINGS } from "./i18n/strings.js";

export const bgWords = (h) => STRINGS[h?.language] || STRINGS[h?.language?.split("-")[0]] || STRINGS.en;

const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

let uidSeq = 0;

export class BoardGameCard extends HTMLElement {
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

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._uid = `bg${++uidSeq}`;
    this._content = null;
    this._playersFilter = null;
    this._maxMinutes = null;
    this._selectedId = null;
    this._scores = {};
    this._extraPlays = {};
    this.open = false;
  }

  setConfig(config) {
    this._config = normalizeConfig(config);
    this._playersFilter = this._config.default_players;
    this._maxMinutes = this._config.default_max_minutes;
    this._content = null;
    this._hassSig = null;
    this._gameIds = null;
    if (this._config.zoom === false) this.open = false;
    this._render();
  }

  _gameSources(h) {
    if (Array.isArray(this._config.games) && this._config.games.length) return [];
    const now = Date.now();
    if (!this._gameIds || this._gameReg !== h?.entities || now - this._gameAt >= 5000) {
      this._gameReg = h?.entities;
      this._gameAt = now;
      this._gameIds = Object.keys(h?.states || {}).filter((id) => /(board_game|boardgame|bgg)/i.test(id));
    }
    return this._gameIds;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const ids = this._gameSources(hass);
    const sig = [hass?.language, Boolean(hass?.themes?.darkMode), ...ids.map((id) => hass?.states?.[id])];
    if (this._hassSig && sig.length === this._hassSig.length && sig.every((v, i) => v === this._hassSig[i])) return;
    this._hassSig = sig;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  connectedCallback() {
    this._render();
  }

  disconnectedCallback() {
  }

  _fill(className, html) {
    const content = `${className}\n${html}`;
    if (content === this._content) return false;
    this._content = content;
    let card = this.shadowRoot.querySelector("ha-card");
    if (!card) {
      this.shadowRoot.innerHTML = `<style>${BG_CSS}</style><ha-card class="${className}">${html}</ha-card>`;
      card = this.shadowRoot.querySelector("ha-card");
      card.addEventListener("click", (ev) => this._onClick(ev));
      return true;
    }
    card.className = className;
    card.innerHTML = html;
    return true;
  }

  _onClick(ev) {
    const zoom = ev.target.closest(".zoom");
    if (zoom) {
      ev.stopPropagation();
      this.open = !this.open;
      this._render();
      if (ev.detail === 0) this.shadowRoot.querySelector(".zoom")?.focus({ preventScroll: true });
      return;
    }
    const pf = ev.target.closest("[data-players]");
    if (pf) {
      const n = Number(pf.dataset.players);
      this._playersFilter = this._playersFilter === n ? null : n;
      this._render();
      return;
    }
    const mf = ev.target.closest("[data-minutes]");
    if (mf) {
      const m = Number(mf.dataset.minutes);
      this._maxMinutes = this._maxMinutes === m ? null : m;
      this._render();
      return;
    }
    if (ev.target.closest("[data-random]")) {
      const games = filterGames(normalizeGames(this._config, this._hass, this._extraPlays), {
        players: this._playersFilter,
        maxMinutes: this._maxMinutes,
      });
      if (games.length) {
        const idx = Math.floor(Date.now() % games.length);
        this._selectedId = games[idx].id;
        this._render();
      }
      return;
    }
    const pick = ev.target.closest("[data-game]");
    if (pick) {
      this._selectedId = pick.dataset.game;
      this._render();
      return;
    }
    const step = ev.target.closest("[data-step]");
    if (step) {
      const player = step.dataset.player;
      const delta = Number(step.dataset.step);
      this._scores[player] = (this._scores[player] ?? 0) + delta;
      this._render();
      return;
    }
    if (ev.target.closest("[data-save]")) {
      const games = normalizeGames(this._config, this._hass, this._extraPlays);
      const active = games.find((g) => g.id === this._selectedId) || games[0];
      if (active) {
        const ranked = rankScores(this._config.players, this._scores);
        this._extraPlays[active.id] = [{ winner: ranked[0]?.name || "" }, ...(this._extraPlays[active.id] || [])];
        this._scores = {};
        this._render();
      }
    }
  }

  _t(key, vars) {
    const w = bgWords(this._hass);
    let str = w[key] ?? STRINGS.en[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) str = str.replaceAll(`{${k}}`, String(v));
    return str;
  }

  _plural(count, oneKey, otherKey) {
    const rule = new Intl.PluralRules(this._hass?.language || "en").select(count);
    return this._t(rule === "one" ? oneKey : otherKey, { count });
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
          <div class="tile-top"><span class="tile-name">${esc(g.name)}</span><span class="sbadge">${g.duration} min</span></div>
          <div class="tile-sub">${g.minPlayers}–${g.maxPlayers} ${esc(this._t("players_short"))} · ${esc(this._plural(g.plays, "play_one", "play_other"))}${g.lastWinner ? ` · ${esc(this._t("winner"))}: ${esc(g.lastWinner)}` : ""}</div>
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
          <div class="tile-sub">${g.minPlayers}–${g.maxPlayers} ${esc(this._t("players_short"))} · ${g.duration} min</div>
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
      <button type="button" data-save="1">+ ${esc(this._t("save_play"))}</button>
    </div>`;
    return `${rows}${save}`;
  }

  _render() {
    if (!this._config) return;
    const cfg = this._config;
    const hass = this._hass || { language: "en", states: {}, themes: { darkMode: false } };
    const dark = Boolean(hass.themes?.darkMode);
    const night = cfg.illustration_theme === "auto" ? dark : cfg.illustration_theme === "night";
    const allGames = normalizeGames(cfg, hass, this._extraPlays);
    const filtered = filterGames(allGames, { players: this._playersFilter, maxMinutes: this._maxMinutes });
    const selected = filtered.find((g) => g.id === this._selectedId) || filtered[0] || allGames[0] || null;

    const title = cfg.title || (cfg.layout === "scoreboard" && selected ? selected.name : this._t("card_title"));
    const sub = [
      this._playersFilter ? this._plural(this._playersFilter, "player_one", "player_other") : null,
      this._maxMinutes ? `≤ ${this._maxMinutes} min` : null,
      !this._playersFilter && !this._maxMinutes ? this._plural(allGames.length, "game_one", "game_other") : null,
    ]
      .filter(Boolean)
      .join(" · ");
    const pillTxt = cfg.layout === "table" && selected ? selected.name : this._plural(filtered.length, "game_one", "game_other");

    const header = `<header class="banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"}">
      ${cfg.illustration ? `${boardGameScene({ layout: cfg.layout, night, uid: this._uid })}<div class="scrim"></div>` : ""}
      <div class="head">
        <div class="badge">${svgPath(BG_ICONS.dice)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}
    </header>`;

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

    this._fill(dark ? "dark" : "", `${header}${body}`);
  }
}
