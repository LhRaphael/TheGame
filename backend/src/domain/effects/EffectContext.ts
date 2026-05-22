import { Player } from "../entities/Player";
import { House } from "../entities/House";

export type EffectContext = {
  players: Player[];
  houses: House[];

  currentPlayerName?: string;
  currentHouseName?: string;
};