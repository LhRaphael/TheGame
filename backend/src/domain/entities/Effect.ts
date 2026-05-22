import { EffectOperation } from "../../types/effect.types";
import { EffectTarget } from "../../types/effect.types";

export class Effect {
  constructor(
    public type: "MODIFY_ATTRIBUTE",
    public target: EffectTarget,
    public attribute: string,
    public operation: EffectOperation,
    public value: number
  ) {}
}