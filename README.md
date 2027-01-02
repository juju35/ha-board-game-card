# ha-board-game-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-board-game-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-board-game-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-board-game-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-board-game-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-board-game-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-board-game-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-board-game-card)](https://github.com/juju35/ha-board-game-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-board-game-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-board-game-card/main/images/icon.svg" alt="Board Games Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-board-game-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Lovelace card to pick a game from the family collection by player count and time available, then record the scores.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-board-game-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| Board Games | `custom:board-game-card` | The illustrated header, then one of three layouts: `shelf`, `table`, `scoreboard` |
| Board Games Mini | `custom:board-game-mini-card` | The header alone; a button unfolds the full card |

## Features

- **The scores survive a reload**: they are kept in the browser of the screen
- **Plays and winner kept in Home Assistant**, in a counter and a text helper per game
- Visual editor for both cards
- Light and dark themes
- 22 languages, those of Home Assistant; English is used for the others
- **A header that follows the games**: the cup stands on the shelf once a play has been recorded
- No external dependency: the scenes and the icons are drawn in SVG

### Board Games

- **Game shelf (`shelf`)**: The games that fit the players and the time you have, and a random pick.
- **Game table (`table`)**: The shelf as tiles, the game chosen in the header.
- **Scoreboard (`scoreboard`)**: The scores of the players, the leader first.

### Board Games Mini

- The same header, alone, 90 px high
- A detail button that unfolds the full card, and folds it back, as does a click anywhere else

## Supported integrations

| Integration | What the cards read |
|---|---|
| [Counter](https://www.home-assistant.io/integrations/counter/) | Plays of a game, raised by one by the **Save play** button |
| [Text helper](https://www.home-assistant.io/integrations/input_text/) | Last winner of a game, written by the same button |
| Sensors of a [BoardGameGeek](https://github.com/topics/boardgamegeek) integration | Games found by themselves when no `games` are written: the state is the number of plays, with `min_players`, `max_players` and `playing_time` as attributes |

## Prerequisites

- Home Assistant 2024.8.0 or newer.
- Nothing else is required: the games are written in the options. The **Save play** button needs a counter or a text helper on the game.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

<a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-board-game-card&category=plugin"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open in Marketplace"></a>

Then click **Install** and restart Home Assistant.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-board-game-card` — Category: **Dashboard** (Lovelace)
3. Open **Board Games Card** and click **Install**
4. Restart Home Assistant

### Manual

1. Download `board-game-card.js` (and `board-game-card.i18n.*.js` for non-English languages) from the [latest release](https://github.com/juju35/ha-board-game-card/releases).
2. Copy the files into `/config/www/community/ha-board-game-card/`.
3. Add `/local/community/ha-board-game-card/board-game-card.js` as a **JavaScript Module** resource in **Settings → Dashboards → Resources**.
<!-- ha-marketplace:exclude-end -->

## Configuration

### Visual editor

Both cards have a visual editor. The options marked **YAML only** below are written in the code editor.

### Minimal

```yaml
type: custom:board-game-card
```

### Full example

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
    plays_entity: counter.azul_plays
    winner_entity: input_text.azul_winner
  - name: 7 Wonders
    min_players: 3
    max_players: 7
    duration: 40
    plays: 6
    last_winner: Sam
  - name: Catan
    min_players: 3
    max_players: 4
    duration: 75
    plays: 3
    last_winner: Alex
```

### Options reference

| Option | Card | Default | Description |
|---|---|---|---|
| `title` | both | `Board Games` | Title of the card |
| `layout` | both | `shelf` | `shelf`, `table` or `scoreboard` |
| `players` | both | `Player 1` to `Player 3` | **YAML only.** Names on the scoreboard |
| `games` | both | Auto | **YAML only.** The games (see below) |
| `default_players` | both | — | **YAML only.** Filter on the number of players, already on |
| `default_max_minutes` | both | — | **YAML only.** Filter on the length, already on |
| `illustration` | both | `true` | The illustrated header; `false` for a classic header with a round icon |
| `animations` | both | `true` | The two dice of the shelf roll now and then. `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | both | `auto` | `auto` (night with a dark theme, day with a light theme), `day` or `night` |
| `zoom` | mini | `true` | Detail button at the top right: unfolds the full card and back (`false` removes it) |

### Keys of a game (`games`)

| Key | Default | Description |
|---|---|---|
| `name` | — | Name |
| `min_players`, `max_players` | — | Players it is made for |
| `duration` | — | Minutes |
| `plays_entity` | — | The counter of the plays |
| `winner_entity` | — | The text helper of the last winner |
| `plays`, `last_winner` | — | The same, written by hand |

## Screenshots

### Animations

The two dice of the shelf roll every 6 s:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-board-game-card/main/screenshots/dice.gif" alt="the two dice of the shelf roll every 6 s, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-board-game-card/main/screenshots/dice-dark.gif" alt="the two dice of the shelf roll every 6 s, dark" width="380"> |

### Board Games

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-board-game-card/main/screenshots/shelf.png" alt="Board Games, game shelf, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-board-game-card/main/screenshots/shelf-dark.png" alt="Board Games, game shelf, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-board-game-card/main/screenshots/table.png" alt="Board Games, game table, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-board-game-card/main/screenshots/table-dark.png" alt="Board Games, game table, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-board-game-card/main/screenshots/scoreboard.png" alt="Board Games, scoreboard, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-board-game-card/main/screenshots/scoreboard-dark.png" alt="Board Games, scoreboard, dark" width="380"> |

### Board Games Mini

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-board-game-card/main/screenshots/mini.png" alt="Board Games Mini, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-board-game-card/main/screenshots/mini-dark.png" alt="Board Games Mini, dark" width="380"> |

## How it works

Saving a play raises the counter of the game and writes the name of the highest score as the winner, then the scores start again. A tie for first place or an all-zero scoreboard counts as a play without changing the last winner.

The card is redrawn only when something it shows has changed: the other updates of Home Assistant cost nothing, and the page never scrolls by itself.

## Development

```bash
npm ci
npm run build
npm run check
npm test
```

The screenshots are rendered by the **Screenshots** workflow (`npm run screenshots`): do not commit them by hand.

### Releasing

1. Bump `version` in `package.json` and run `npm install` for `package-lock.json`
2. Add a `## <version> - <date>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-board-game-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`)

## Translations

The card follows the language of Home Assistant across 22 languages (English is bundled; other languages are loaded on demand):

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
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
