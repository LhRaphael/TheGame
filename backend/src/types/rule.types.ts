export type RuleScope = "GLOBAL" | "LOCAL";

export type RuleTrigger =
  | "HOUSE_CREATED"
  | "PLAYER_CREATED_RULE"
  | "PLAYER_CREATED_HOUSE"
  | "PLAYER_MOVED"
  | "PLAYER_ENTERED_HOUSE"
  | "TURN_STARTED"
  | "TURN_ENDED"
  | "PLAYER_ELIMINATED"
  | "PLAYER_DELETED_RULE"
  | "PLAYER_DELETED_HOUSE";

export type RuleCondition = {
  attribute: string;
  operator:
    | "EQUALS"
    | "GREATER_THAN"
    | "LESS_THAN"
    | "GREATER_OR_EQUAL"
    | "LESS_OR_EQUAL";
  value: string | number | boolean;
};