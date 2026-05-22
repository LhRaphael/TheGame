import { RuleTrigger } from "./rule.types";

export type GameEvent = {
  type: RuleTrigger;

  currentPlayerName?: string;
  currentHouseName?: string;

  createdHouseName?: string;
  createdRuleName?: string;

  metadata?: Record<string, unknown>;
};