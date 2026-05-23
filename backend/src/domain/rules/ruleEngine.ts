import { GameRule } from "../entities/GameRule";
import { EffectExecutor } from "../effects/EffectExecutor";
import { EffectContext } from "../effects/EffectContext";
import { GameEvent } from "../../types";

export class RuleEngine {
  constructor(
    private readonly effectExecutor = new EffectExecutor()
  ) {}

  executeRules(
    rules: GameRule[],
    event: GameEvent,
    context: EffectContext
  ): void {
    const applicableRules = rules.filter(rule =>
      rule.active &&
      rule.trigger === event.type
    );

    for (const rule of applicableRules) {
      this.executeRule(rule, event, context);
    }
  }

  private executeRule(
    rule: GameRule,
    event: GameEvent,
    context: EffectContext
  ): void {
    const updatedContext: EffectContext = {
      ...context,
      currentPlayerName: event.currentPlayerName,
      currentHouseName: event.currentHouseName,
    };

    for (const effect of rule.effects) {
      this.effectExecutor.execute(effect, updatedContext);
    }
  }
}