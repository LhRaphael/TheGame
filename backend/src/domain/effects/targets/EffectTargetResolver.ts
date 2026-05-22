import { Effect } from "../../entities/Effect";
import { EffectContext } from "../EffectContext";

export interface EffectTargetResolver {
  resolve(effect: Effect, context: EffectContext): any[];
}