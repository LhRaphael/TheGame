import { Room } from "../../entities/Room";
import { MaestroCommand } from "../../../types";
import { MaestroValidator } from "../../../interfaces/maestro/MaestroValidator";

export class GlobalRuleDoesNotExistValidator implements MaestroValidator {
  validate(command: MaestroCommand, room: Room): void {
    if (command.type !== "CREATE_GLOBAL_RULE") {
      return;
    }

    const exists = room.globalRules.some(
      rule => rule.name === command.rule.name
    );

    if (exists) {
      throw new Error(`Já existe uma regra global com esse nome: ${command.rule.name}`);
    }
  }
}