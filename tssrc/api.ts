export type Player = {
  name: string;
}

export const PLAYER_KEYS: Readonly<(keyof Player)[]> = [
  "name"
];