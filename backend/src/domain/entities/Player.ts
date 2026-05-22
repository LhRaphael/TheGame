export type PlayerStatus = "ACTIVE" | "ELIMINATED";

export class Player {
  constructor(
    public readonly id: string,
    public name: string,
    public life: number,
    public money: number,
    public currentHouseId: string,
    public status: PlayerStatus = "ACTIVE"
  ) {}
}