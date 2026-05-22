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

export class Effect {
  constructor(
    public type: "MODIFY_ATTRIBUTE",
    public target: EffectTarget,
    public attribute: string,
    public operation: EffectOperation,
    public value: number
  ) {}
}