import { Effect } from "../entities/Effect";
import { EffectContext } from "./EffectContext";
import { EffectTargetRegistry } from "./EffectTargetRegistry";
import { ModifyAttributeEffectHandler } from "./handlers/ModifyAttributeEffectHandler";

export class EffectExecutor {
  constructor(
    private readonly targetRegistry = new EffectTargetRegistry(),
    private readonly modifyAttributeHandler = new ModifyAttributeEffectHandler()
  ) {}

  execute(effect: Effect, context: EffectContext): void {
    const resolver = this.targetRegistry.getResolver(effect.target);
    const targets = resolver.resolve(effect, context);

    for (const target of targets) {
      this.modifyAttributeHandler.execute(target, effect);
    }
  }
}