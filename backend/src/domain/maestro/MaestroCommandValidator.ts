import { Room } from "../entities/Room";
import { MaestroCommand } from "../../types";

import { MaestroValidationPipeline } from "./validators/MaestroValidationPipeline";
import { ActorExistsValidator } from "./validators/ActorExistsValidator";
import { ActorTurnValidator } from "./validators/ActorTurnValidator";
import { HouseExistsValidator } from "./validators/HouseExistsValidator";
import { HouseDoesNotExistValidator } from "./validators/HouseDoesNotExistValidator";

export class MaestroCommandValidator {
  private readonly pipeline: MaestroValidationPipeline;

  constructor() {
    this.pipeline = new MaestroValidationPipeline([
      new ActorExistsValidator(),
      new ActorTurnValidator(),
      new HouseExistsValidator(),
      new HouseDoesNotExistValidator(),
    ]);
  }

  validate(command: MaestroCommand, room: Room): void {
    this.pipeline.validate(command, room);
  }
}