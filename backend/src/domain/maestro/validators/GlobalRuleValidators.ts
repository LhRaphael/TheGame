import { Room } from "../../entities/Room";
import { MaestroCommand } from "../../../types";
import { MaestroValidator } from "../../../interfaces/maestro/MaestroValidator";

export class GlobalRuleExistsValidator implements MaestroValidator {
  validate(command: MaestroCommand, room: Room): void {
    if (command.type !== "REMOVE_GLOBAL_RULE") {
      return;
    }

    const exists = room.globalRules.some(
      rule => rule.name === command.ruleName
    );

    if (!exists) {
      throw new Error(`Regra global não encontrada: ${command.ruleName}`);
    }
  }
}