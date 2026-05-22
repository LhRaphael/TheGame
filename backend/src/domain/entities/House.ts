import { Effect } from "./Effect";

export class House {
  constructor(
    public readonly name: string,
    public description: string,
    public connectedHouseNames: string[] = [],
    public effects: Effect[] = [],
    public createdByPlayerName: string
  ) {}
}