import { Room } from "../../entities/Room";
import { MaestroCommand } from "../../../types";
import { MaestroValidator } from "../../../interfaces/maestro/MaestroValidator";

export class MaestroValidationPipeline {
  constructor(
    private readonly validators: MaestroValidator[] = []
  ) {}

  addValidator(validator: MaestroValidator): void {
    this.validators.push(validator);
  }

  validate(command: MaestroCommand, room: Room): void {
    for (const validator of this.validators) {
      validator.validate(command, room);
    }
  }
}