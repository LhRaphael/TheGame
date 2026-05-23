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

    this.validateHouseConnections(house.connectedHouseNames);

    this.houses.push(house);
  }

  removeHouse(houseName: string, actorPlayerName: string): void {
    this.ensureGameInProgress();
    this.ensureCurrentTurn(actorPlayerName);

    this.findHouseOrThrow(houseName);

    this.houses = this.houses.filter(
      h => h.name !== houseName
    );

    for (const house of this.houses) {
      house.disconnectFrom(houseName);
    }
  }

  updateHouseDescription(
    houseName: string,
    description: string,
    actorPlayerName: string
  ): void {
    this.ensureGameInProgress();
    this.ensureCurrentTurn(actorPlayerName);

    const house = this.findHouseOrThrow(houseName);

    house.updateDescription(description);
  }

  connectHouseToHouse(
    sourceHouseName: string,
    targetHouseName: string,
    actorPlayerName: string
  ): void {
    this.ensureGameInProgress();
    this.ensureCurrentTurn(actorPlayerName);

    const sourceHouse = this.findHouseOrThrow(sourceHouseName);
    this.findHouseOrThrow(targetHouseName);

    sourceHouse.connectTo(targetHouseName);
  }

  disconnectHouseFromHouse(
    sourceHouseName: string,
    targetHouseName: string,
    actorPlayerName: string
  ): void {
    this.ensureGameInProgress();
    this.ensureCurrentTurn(actorPlayerName);

    const sourceHouse = this.findHouseOrThrow(sourceHouseName);
    this.findHouseOrThrow(targetHouseName);

    sourceHouse.disconnectFrom(targetHouseName);
  }

  addRuleToHouse(
    houseName: string,
    rule: GameRule,
    actorPlayerName: string
  ): void {
    this.ensureGameInProgress();
    this.ensureCurrentTurn(actorPlayerName);

    const house = this.findHouseOrThrow(houseName);

    house.addRule(rule);
  }

  removeRuleFromHouse(
    houseName: string,
    ruleName: string,
    actorPlayerName: string
  ): void {
    this.ensureGameInProgress();
    this.ensureCurrentTurn(actorPlayerName);

    const house = this.findHouseOrThrow(houseName);

    house.removeRule(ruleName);
  }

  addGlobalRule(rule: GameRule, actorPlayerName: string): void {
    this.ensureGameInProgress();
    this.ensureCurrentTurn(actorPlayerName);

    const alreadyExists = this.globalRules.some(
      r => r.name === rule.name
    );

    if (alreadyExists) {
      throw new Error("Já existe uma regra global com esse nome.");
    }

    this.globalRules.push(rule);
  }

  removeGlobalRule(ruleName: string, actorPlayerName: string): void {
    this.ensureGameInProgress();
    this.ensureCurrentTurn(actorPlayerName);

    this.globalRules = this.globalRules.filter(
      rule => rule.name !== ruleName
    );
  }

  nextTurn(): void {
    this.ensureGameInProgress();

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

  private findHouseOrThrow(houseName: string): House {
    const house = this.houses.find(
      h => h.name === houseName
    );

    if (!house) {
      throw new Error(`Casa não encontrada: ${houseName}`);
    }

    return house;
  }

  private validateHouseConnections(houseNames: string[]): void {
    for (const houseName of houseNames) {
      this.findHouseOrThrow(houseName);
    }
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

  private shufflePlayers(): string[] {
    return [...this.players]
      .map(player => player.name)
      .sort(() => Math.random() - 0.5);
  }
}