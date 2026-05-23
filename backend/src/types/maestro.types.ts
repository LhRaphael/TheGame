import { House } from "../domain/entities/House";
import { GameRule } from "../domain/entities/GameRule";

export type MaestroCommand =
  | {
      type: "CREATE_HOUSE";
      actorPlayerName: string;
      house: House;
    }
  | {
      type: "REMOVE_HOUSE";
      actorPlayerName: string;
      houseName: string;
    }
  | {
      type: "CREATE_GLOBAL_RULE";
      actorPlayerName: string;
      rule: GameRule;
    }
  | {
      type: "REMOVE_GLOBAL_RULE";
      actorPlayerName: string;
      ruleName: string;
    }
  | {
      type: "CREATE_HOUSE_RULE";
      actorPlayerName: string;
      houseName: string;
      rule: GameRule;
    }
  | {
      type: "REMOVE_HOUSE_RULE";
      actorPlayerName: string;
      houseName: string;
      ruleName: string;
    };