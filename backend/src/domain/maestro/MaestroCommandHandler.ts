import { Room } from "../entities/Room";
import { MaestroCommand } from "../../types";

export class MaestroCommandHandler {
  handle(command: MaestroCommand, room: Room): void {
    const handlers: Record<MaestroCommand["type"], () => void> = {
      CREATE_HOUSE: () => {
        if (command.type === "CREATE_HOUSE") {
          room.addHouse(command.house, command.actorPlayerName);
        }
      },

      REMOVE_HOUSE: () => {
        if (command.type === "REMOVE_HOUSE") {
          room.removeHouse(command.houseName, command.actorPlayerName);
        }
      },

      CREATE_GLOBAL_RULE: () => {
        if (command.type === "CREATE_GLOBAL_RULE") {
          room.addGlobalRule(command.rule, command.actorPlayerName);
        }
      },

      REMOVE_GLOBAL_RULE: () => {
        if (command.type === "REMOVE_GLOBAL_RULE") {
          room.removeGlobalRule(command.ruleName, command.actorPlayerName);
        }
      },

      CREATE_HOUSE_RULE: () => {
        if (command.type === "CREATE_HOUSE_RULE") {
          room.addRuleToHouse(
            command.houseName,
            command.rule,
            command.actorPlayerName
          );
        }
      },

      REMOVE_HOUSE_RULE: () => {
        if (command.type === "REMOVE_HOUSE_RULE") {
          room.removeRuleFromHouse(
            command.houseName,
            command.ruleName,
            command.actorPlayerName
          );
        }
      },
    };

    handlers[command.type]();
  }
}