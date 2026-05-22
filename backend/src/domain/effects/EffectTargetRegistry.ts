import { EffectTarget } from "../entities/Effect";
import { EffectTargetResolver } from "./targets/EffectTargetResolver";
import { CurrentPlayerResolver } from "./targets/CurrentPlayerResolver";
import { AllPlayersResolver } from "./targets/AllPlayersResolver";
import { OtherPlayersResolver } from "./targets/OtherPlayersResolver";

export class EffectTargetRegistry {
  private resolvers = new Map<EffectTarget, EffectTargetResolver>();

  constructor() {
    this.resolvers.set("CURRENT_PLAYER", new CurrentPlayerResolver());
    this.resolvers.set("ALL_PLAYERS", new AllPlayersResolver());
    this.resolvers.set("OTHER_PLAYERS", new OtherPlayersResolver());
  }

  getResolver(target: EffectTarget): EffectTargetResolver {
    const resolver = this.resolvers.get(target);

    if (!resolver) {
      throw new Error(`Resolvedor de alvo não encontrado: ${target}`);
    }

    return resolver;
  }
}