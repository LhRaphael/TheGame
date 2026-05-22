import { Effect } from "./Effect";

export type RuleScope = "GLOBAL" | "LOCAL";

export type RuleTrigger =
  | "HOUSE_CREATED"
  | "PLAYER_CREATED_RULE"
  | "PLAYER_CREATED_HOUSE"
  | "PLAYER_MOVED"
  | "PLAYER_ENTERED_HOUSE"
  | "TURN_STARTED"
  | "TURN_ENDED";

export type RuleCondition = {
  attribute: string;
  operator: "EQUALS" | "GREATER_THAN" | "LESS_THAN" | "GREATER_OR_EQUAL" | "LESS_OR_EQUAL";
  value: string | number | boolean;
};

export class GameRule {
  constructor(
    public readonly name: string,
    public description: string,
    public scope: RuleScope,
    public trigger: RuleTrigger,
    public effects: Effect[] = [],
    public conditions: RuleCondition[] = [],
    public createdByPlayerName: string,
    public active: boolean = true
  ) {}
}