import { Room } from "../entities/Room";

import { MaestroAIProvider } from "../../interfaces/maestro/MaestroAIProvider";

import { MaestroCommandValidator } from "./MaestroCommandValidator";
import { MaestroCommandHandler } from "./MaestroCommandHandler";

export class MaestroService {
  private readonly validator = new MaestroCommandValidator();

  private readonly handler = new MaestroCommandHandler();

  constructor(
    private readonly aiProvider: MaestroAIProvider
  ) {}

  async processInput(
    input: string,
    actorPlayerName: string,
    room: Room
  ): Promise<void> {
    const command = await this.aiProvider.interpret(
      input,
      actorPlayerName
    );

    this.validator.validate(command, room);

    this.handler.handle(command, room);
  }
}