import type { TableColumn } from "./html_table";

export type Player = {
  name: string;
  player_id: string;
}

export const PLAYER_KEYS: Readonly<(keyof Player)[]> = [
  "name",
  "player_id"
];

export const PLAYER_COLUMNS: TableColumn<keyof Player>[] = [
  { field: 'name',      display: 'Name' },
  { field: 'player_id', display: 'Player id' },
]