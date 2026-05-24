import { Room } from "../../entities/Room";
import { MaestroCommand } from "../../../types";
import { MaestroValidator } from "../../../interfaces/maestro/MaestroValidator";

export class ActorExistsValidator implements MaestroValidator {
  validate(command: MaestroCommand, room: Room): void {
    const actorExists = room.players.some(
      player => player.name === command.actorPlayerName
    );

    if (!actorExists) {
      throw new Error("Jogador não encontrado na sala.");
    }
  }
}