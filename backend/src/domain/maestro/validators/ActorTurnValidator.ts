import { Room } from "../../entities/Room";
import { MaestroCommand } from "../../../types";
import { MaestroValidator } from "../../../interfaces/maestro/MaestroValidator";

export class ActorTurnValidator implements MaestroValidator {
  validate(command: MaestroCommand, room: Room): void {
    if (room.currentTurnPlayerName !== command.actorPlayerName) {
      throw new Error("Apenas o jogador do turno atual pode executar essa ação.");
    }
  }
}