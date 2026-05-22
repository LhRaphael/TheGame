export type EffectOperation =
  | "SET"
  | "INCREASE"
  | "DECREASE"
  | "MULTIPLY"
  | "DIVIDE";

export type EffectTarget =
  | "CURRENT_PLAYER"
  | "ALL_PLAYERS"
  | "OTHER_PLAYERS";

export type EffectType = "MODIFY_ATTRIBUTE";