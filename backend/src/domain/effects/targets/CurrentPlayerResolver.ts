import { Effect } from "../../entities/Effect";
import { EffectContext } from "../EffectContext";
import { EffectTargetResolver } from "./EffectTargetResolver";

export class CurrentPlayerResolver implements EffectTargetResolver {
  resolve(effect: Effect, context: EffectContext): any[] {
    return context.players.filter(
      player => player.name === context.currentPlayerName
    );
  }
}