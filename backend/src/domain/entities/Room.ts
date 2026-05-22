import { Player } from "./Player";
import { House } from "./House";
import { GameRule } from "./GameRule";
import { RoomStatus } from "../../types";

export class Room {
  constructor(
    public readonly name: string,
    public hostPlayerName: string,
    public players: Player[] = [],
    public houses: House[] = [],
    public globalRules: GameRule[] = [],
    public status: RoomStatus = "WAITING",
    public currentTurnPlayerName?: string,
    public turnOrder: string[] = [],
    public round: number = 1
  ) {}

  addPlayer(player: Player): void {
    if (this.status !== "WAITING") {
      throw new Error("Não é possível entrar em uma sala já iniciada.");
    }

    const alreadyExists = this.players.some(
      p => p.name === player.name
    );

    if (alreadyExists) {
      throw new Error("Já existe um jogador com esse nome na sala.");
    }

    this.players.push(player);
  }

  private shufflePlayers(): string[] {
    return [...this.players]
        .map(player => player.name)
        .sort(() => Math.random() - 0.5);
  }

  startGame(): void {
    if (this.status !== "WAITING") {
        throw new Error("A sala já foi iniciada.");
    }

    if (this.players.length < 2) {
        throw new Error("A sala precisa de pelo menos 2 jogadores.");
    }

    this.turnOrder = this.shufflePlayers();
    this.currentTurnPlayerName = this.turnOrder[0];
    this.status = "IN_PROGRESS";
  }

  addHouse(house: House, actorPlayerName: string): void {
    this.ensureGameInProgress();
    this.ensureCurrentTurn(actorPlayerName);

    const alreadyExists = this.houses.some(
      h => h.name === house.name
    );

    if (alreadyExists) {
      throw new Error("Já existe uma casa com esse nome.");
    }

    this.houses.push(house);
  }

  removeHouse(houseName: string, actorPlayerName: string): void {
    this.ensureGameInProgress();
    this.ensureCurrentTurn(actorPlayerName);

    const houseExists = this.houses.some(
      h => h.name === houseName
    );

    if (!houseExists) {
      throw new Error("Casa não encontrada.");
    }

    this.houses = this.houses.filter(
      h => h.name !== houseName
    );

    for (const house of this.houses) {
      house.connectedHouseNames = house.connectedHouseNames.filter(
        name => name !== houseName
      );
    }
  }

  addGlobalRule(rule: GameRule, actorPlayerName: string): void {
    this.ensureGameInProgress();
    this.ensureCurrentTurn(actorPlayerName);

    const alreadyExists = this.globalRules.some(
      r => r.name === rule.name
    );

    if (alreadyExists) {
      throw new Error("Já existe uma regra com esse nome.");
    }

    this.globalRules.push(rule);
  }

  removeGlobalRule(ruleName: string, actorPlayerName: string): void {
    this.ensureGameInProgress();
    this.ensureCurrentTurn(actorPlayerName);

    this.globalRules = this.globalRules.filter(
      r => r.name !== ruleName
    );
  }

  nextTurn(): void {
    if (!this.currentTurnPlayerName) {
        throw new Error("Nenhum turno atual definido.");
    }

    const currentIndex = this.turnOrder.indexOf(this.currentTurnPlayerName);

    if (currentIndex === -1) {
        throw new Error("Jogador atual não está na ordem de turnos.");
    }

    const nextIndex = (currentIndex + 1) % this.turnOrder.length;

    if (nextIndex === 0) {
        this.round += 1;
    }

    this.currentTurnPlayerName = this.turnOrder[nextIndex];
  }

  private ensureCurrentTurn(playerName: string): void {
    if (this.currentTurnPlayerName !== playerName) {
      throw new Error("Apenas o jogador do turno atual pode realizar essa ação.");
    }
  }

  private ensureGameInProgress(): void {
    if (this.status !== "IN_PROGRESS") {
      throw new Error("A partida não está em andamento.");
    }
  }
}