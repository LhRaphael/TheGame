import { GameRule } from "./GameRule";

export class House {
  constructor(
    public readonly name: string,
    public description: string,
    public createdByPlayerName: string,
    public connectedHouseNames: string[] = [],
    public rules: GameRule[] = []
  ) {}
}