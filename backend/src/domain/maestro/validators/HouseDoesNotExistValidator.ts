import { Room } from "../../entities/Room";
import { MaestroCommand } from "../../../types";
import { MaestroValidator } from "../../../interfaces/maestro/MaestroValidator";

export class HouseDoesNotExistValidator implements MaestroValidator {
  validate(command: MaestroCommand, room: Room): void {
    if (command.type !== "CREATE_HOUSE") {
      return;
    }

    const exists = room.houses.some(
      house => house.name === command.house.name
    );

    if (exists) {
      throw new Error(`Já existe uma casa com esse nome: ${command.house.name}`);
    }
  }
}