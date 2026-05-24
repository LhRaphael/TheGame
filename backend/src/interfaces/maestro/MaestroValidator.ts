import { Room } from "../../domain/entities/Room";
import { MaestroCommand } from "../../types";

export interface MaestroValidator {
  validate(command: MaestroCommand, room: Room): void;
}