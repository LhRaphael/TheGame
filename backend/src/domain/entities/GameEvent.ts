import { RuleTrigger } from "../../types";

export type GameEvent = {
  type: RuleTrigger; // são os eventos que ocorrem no jogo

  currentPlayerName?: string;
  currentHouseName?: string;

  createdHouseName?: string;
  createdRuleName?: string;

  metadata?: Record<string, unknown>;
};