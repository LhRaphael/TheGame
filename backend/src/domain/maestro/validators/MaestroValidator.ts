import { Room } from "../../entities/Room";
import { MaestroCommand } from "../../../types";

export interface MaestroValidator {
  validate(command: MaestroCommand, room: Room): void;
}