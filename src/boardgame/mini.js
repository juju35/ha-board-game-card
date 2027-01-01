import { BoardGameCard } from "./card.js";

export class BoardGameMiniCard extends BoardGameCard {
  mini = true;

  static getConfigElement() {
    const editor = BoardGameCard.getConfigElement();
    editor.mini = true;
    return editor;
  }

  getGridOptions() {
    return this.open ? { columns: 12, min_columns: 6 } : { columns: 6, min_columns: 6 };
  }
}
