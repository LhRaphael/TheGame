import { Room } from "../entities/Room";
import { MaestroCommand } from "../../types";

import { ActorExistsValidator } from "./validators/ActorExistsValidator";
import { ActorTurnValidator } from "./validators/ActorTurnValidator";
import { GlobalRuleDoesNotExistValidator } from "./validators/GlobalRuleDoesNotExistValidator";
import { GlobalRuleExistsValidator } from "./validators/GlobalRuleValidators";
import { HouseDoesNotExistValidator } from "./validators/HouseDoesNotExistValidator";
import { HouseExistsValidator } from "./validators/HouseExistsValidator";
import { HouseRuleDoesNotExistValidator } from "./validators/HouseRuleDoesNotExistValidator";
import { HouseRuleExistsValidator } from "./validators/HouseRuleExistsValidator";
import { MaestroValidationPipeline } from "./validators/MaestroValidationPipeline";

export class MaestroCommandValidator {
  private readonly pipeline: MaestroValidationPipeline;

  constructor() {
    this.pipeline = new MaestroValidationPipeline([
      new ActorExistsValidator(),
      new ActorTurnValidator(),
      new HouseExistsValidator(),
      new HouseDoesNotExistValidator(),
      new GlobalRuleExistsValidator(),
      new GlobalRuleDoesNotExistValidator(),
      new HouseRuleExistsValidator(),
      new HouseRuleDoesNotExistValidator()
    ]);
  }

  validate(command: MaestroCommand, room: Room): void {
    this.pipeline.validate(command, room);
  }
}