<p align="center">
  <img src="https://raw.githubusercontent.com/juju35/ha-board-game-card/main/images/icon.svg" alt="Board Games Card" width="128" height="128">
</p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-board-game-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

<h1 align="center">Board Games Card</h1>

<p align="center">
  Lovelace card for board games in Home Assistant: pick a game by players and time available, then record the scores.
</p>

<p align="center">
  <a href="https://github.com/juju35/ha-board-game-card/releases"><img src="https://img.shields.io/github/v/release/juju35/ha-board-game-card?style=flat-square" alt="Release"></a>
  <a href="https://github.com/juju35/ha-board-game-card/blob/main/LICENSE"><img src="https://img.shields.io/github/license/juju35/ha-board-game-card?style=flat-square" alt="License"></a>
  <a href="https://github.com/juju35/ha-board-game-card/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/juju35/ha-board-game-card/validate.yml?branch=main&label=validate&style=flat-square" alt="Validate"></a>
  <a href="https://github.com/juju35/ha-board-game-card/actions/workflows/hacs.yml"><img src="https://img.shields.io/github/actions/workflow/status/juju35/ha-board-game-card/hacs.yml?branch=main&label=Marketplace&style=flat-square" alt="Marketplace"></a>
  <a href="https://buymeacoffee.com/julienstep9"><img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?style=flat-square&logo=buy-me-a-coffee&logoColor=black" alt="Buy Me a Coffee"></a>
</p>

<p align="center">
  <a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-board-game-card&category=plugin"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open in Marketplace"></a>
</p>

| Card | Type | What it shows |
|---|---|---|
| Board Games | `custom:board-game-card` | Full collection card with 3 layouts (`shelf`, `table`, `scoreboard`), player/duration filters, random picker and score tracking |
| Board Games Mini | `custom:board-game-mini-card` | Compact 90 px illustrated header with status pill and detail button to open the full card |

## Features

### Game shelf (`layout: shelf`)
- **Illustrated shelf header**: game boxes, die and meeple on a wooden floor.
- **Quick filters**: filter the collection by player count (`2`, `3`, `4`) and max duration (`≤ 30`, `≤ 45`, `≤ 60 min`), or pick one at random.

### Game table (`layout: table`)
- **Illustrated felt table header**: cards and token on a green felt game board.
- **Collection grid**: 2-column grid of calm tiles showing player counts and durations.

### Scoreboard (`layout: scoreboard`)
- **Illustrated trophy header**: score pad and trophy on an oak surface.
- **Live score steppers**: increment/decrement player scores (`−1`, `+1`, `+5`) and save the play winner.

### Mini card (`custom:board-game-mini-card`)
- Compact 90 px illustrated banner stopping on the ground bar, with a top-right detail button (`mdi:arrow-expand` / `mdi:arrow-collapse`) to toggle the full card.

## Prerequisites

- Home Assistant `2024.8.0` or newer.
- A `games` list in YAML or Home Assistant entities matching `board_game` / `bgg`.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

<a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-board-game-card&category=plugin"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open in Marketplace"></a>

Then click **Install** and restart Home Assistant.

Or manually:
1. Open **Settings → Marketplace** in Home Assistant.
2. Open the top-right menu → **Custom repositories**.
3. Add `https://github.com/juju35/ha-board-game-card` as **Dashboard** (`plugin`).
4. Search for **Board Games Card**, click **Install** and restart Home Assistant.

### Manual

1. Download `board-game-card.js` (and `board-game-card.i18n.*.js` for non-English languages) from the [latest release](https://github.com/juju35/ha-board-game-card/releases).
2. Copy the files into `/config/www/community/ha-board-game-card/`.
3. Add `/local/community/ha-board-game-card/board-game-card.js` as a **JavaScript Module** resource in **Settings → Dashboards → Resources**.
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Both `custom:board-game-card` and `custom:board-game-mini-card` include a full visual editor. Lists (`games`, `players`) are configured in YAML only.

### YAML example

```yaml
type: custom:board-game-card
layout: shelf
players:
  - Alex
  - Sam
  - Robin
games:
  - name: Azul
    min_players: 2
    max_players: 4
    duration: 35
    plays: 4
    last_winner: Alex
```

### Options

| Option | Type | Default | Editor | Description |
|---|---|---|---|---|
| `title` | string | Auto | both | Custom header title |
| `layout` | string | `shelf` | both | Card layout: `shelf`, `table` or `scoreboard` |
| `illustration` | boolean | `true` | both | Show the 90 px illustrated header |
| `illustration_theme` | string | `auto` | both | `auto` (follows HA theme), `day` or `night` |
| `zoom` | boolean | `true` | mini | Show the detail button on `custom:board-game-mini-card` |
| `players` | list | — | YAML only | Household player names for the scoreboard |
| `games` | list | — | YAML only | Game entries (`name`, `min_players`, `max_players`, `duration`, `plays`, `last_winner`) |

## Screenshots

| Light | Dark |
|---|---|
| <img src="screenshots/shelf.png" alt="Shelf layout (light)" width="380"> | <img src="screenshots/shelf-dark.png" alt="Shelf layout (dark)" width="380"> |
| <img src="screenshots/table.png" alt="Table layout (light)" width="380"> | <img src="screenshots/table-dark.png" alt="Table layout (dark)" width="380"> |
| <img src="screenshots/scoreboard.png" alt="Scoreboard layout (light)" width="380"> | <img src="screenshots/scoreboard-dark.png" alt="Scoreboard layout (dark)" width="380"> |
| <img src="screenshots/mini.png" alt="Mini card (light)" width="380"> | <img src="screenshots/mini-dark.png" alt="Mini card (dark)" width="380"> |

## How it works

The card filters configured or discovered games by player count and available minutes, lets you pick one at random, and ranks live player scores in the scoreboard layout.

## Development

```bash
npm install
npm run check
npm test
```

Frontend modules live in `src/boardgame/`, assembled by `scripts/bundle.mjs`, split by language via `scripts/i18n-split.mjs` and minified with `scripts/minify.mjs` (`esbuild`).

### Releasing

1. Update the version in `package.json`, run `npm install` and add the `## X.Y.Z - YYYY-MM-DD` section to `CHANGELOG.md`.
2. Merge the bump PR into `main`.
3. Run the **Release** workflow manually (`Actions → Release → Run workflow`).

## Translations

The card follows the language of Home Assistant across 22 languages (English is bundled; other languages are loaded on demand):

| Language | Code |
|---|---|
| French | `fr` |
| English | `en` |
| German | `de` |
| Spanish | `es` |
| Italian | `it` |
| Dutch | `nl` |
| Portuguese | `pt` |
| Polish | `pl` |
| Serbian (Cyrillic) | `sr` |
| Serbian (Latin) | `sr-Latn` |
| Romanian | `ro` |
| Danish | `da` |
| Swedish | `sv` |
| Bulgarian | `bg` |
| Russian | `ru` |
| Ukrainian | `uk` |
| Hungarian | `hu` |
| Slovak | `sk` |
| Czech | `cs` |
| Slovenian | `sl` |
| Latvian | `lv` |
| Greek | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-board-game-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
