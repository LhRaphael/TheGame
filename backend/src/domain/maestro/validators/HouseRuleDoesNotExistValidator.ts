import { Room } from "../../entities/Room";
import { MaestroCommand } from "../../../types";
import { MaestroValidator } from "../../../interfaces/maestro/MaestroValidator";

export class HouseRuleDoesNotExistValidator implements MaestroValidator {
  validate(command: MaestroCommand, room: Room): void {
    if (command.type !== "CREATE_HOUSE_RULE") {
      return;
    }

    const house = room.houses.find(
      house => house.name === command.houseName
    );

    if (!house) {
      return;
    }

    const exists = house.rules.some(
      rule => rule.name === command.rule.name
    );

    if (exists) {
      throw new Error(`Já existe uma regra com esse nome na casa ${command.houseName}: ${command.rule.name}`);
    }
  }
}