import { Effect } from "../../entities/Effect";

export class ModifyAttributeEffectHandler {
  execute(target: any, effect: Effect): void {
    const currentValue = target[effect.attribute];

    if (typeof currentValue !== "number") {
      throw new Error(`Atributo inválido para modificação: ${effect.attribute}`);
    }

    const operations: Record<string, number> = {
      SET: effect.value,
      INCREASE: currentValue + effect.value,
      DECREASE: currentValue - effect.value,
      MULTIPLY: currentValue * effect.value,
      DIVIDE: currentValue / effect.value,
    };

    target[effect.attribute] = operations[effect.operation];

    if (target.life !== undefined && target.life <= 0) {
      target.life = 0;
      target.status = "ELIMINATED";
    }
  }
}