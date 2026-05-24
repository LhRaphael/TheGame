import { Room } from "../../entities/Room";
import { MaestroCommand } from "../../../types";
import { MaestroValidator } from "../../../interfaces/maestro/MaestroValidator";

export class HouseExistsValidator implements MaestroValidator {
  validate(command: MaestroCommand, room: Room): void {
    if (
      command.type !== "REMOVE_HOUSE" &&
      command.type !== "CREATE_HOUSE_RULE" &&
      command.type !== "REMOVE_HOUSE_RULE"
    ) {
      return;
    }

    const exists = room.houses.some(
      house => house.name === command.houseName
    );

    if (!exists) {
      throw new Error(`Casa não encontrada: ${command.houseName}`);
    }
  }
}