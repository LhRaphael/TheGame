import { Room } from "../../entities/Room";
import { MaestroCommand } from "../../../types";
import { MaestroValidator } from "../../../interfaces/maestro/MaestroValidator";

export class HouseRuleExistsValidator implements MaestroValidator {
  validate(command: MaestroCommand, room: Room): void {
    if (command.type !== "REMOVE_HOUSE_RULE") {
      return;
    }

    const house = room.houses.find(
      house => house.name === command.houseName
    );

    if (!house) {
      return;
    }

    const exists = house.rules.some(
      rule => rule.name === command.ruleName
    );

    if (!exists) {
      throw new Error(`Regra não encontrada na casa ${command.houseName}: ${command.ruleName}`);
    }
  }
}