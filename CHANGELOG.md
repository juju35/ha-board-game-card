# Changelog

## 1.1.1 - 2027-01-02

### Fixes
- A tie for the first place counts the play without naming a winner; zero wins over a negative score
- After a change in the editor, the card no longer stays empty for a few seconds

## 1.1.0 - 2027-01-01

### Features
- **The header moves**: the two dice of the shelf roll now and then.
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

## 1.0.0 - 2026-12-31

### Features
- **Board Games card (`custom:board-game-card`)** with three layouts: game shelf (`shelf`), game table (`table`), scoreboard (`scoreboard`).
- **Board Games Mini card (`custom:board-game-mini-card`)**: the illustrated header alone, and a button that unfolds the full card; a click anywhere else folds it back.
- **The scores survive a reload**: they are kept in the browser of the screen.
- **Plays and winner kept in Home Assistant**, in a counter and a text helper per game.
- **Visual editor** for both cards, light and dark themes, 22 languages.
- **A header that follows the games**: the cup stands on the shelf once a play has been recorded.
