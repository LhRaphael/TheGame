import { GameRule } from "./GameRule";

export class House {
  constructor(
    public readonly name: string,
    public description: string,
    public createdByPlayerName: string,
    public connectedHouseNames: string[] = [],
    public rules: GameRule[] = []
  ) {}

  updateDescription(description: string): void {
    this.description = description;
  }

  connectTo(houseName: string): void {
    if (houseName === this.name) {
      throw new Error("Uma casa não pode se conectar a ela mesma.");
    }

    const alreadyConnected = this.connectedHouseNames.includes(houseName);

    if (alreadyConnected) {
      throw new Error("Essa casa já está conectada.");
    }

    this.connectedHouseNames.push(houseName);
  }

  disconnectFrom(houseName: string): void {
    this.connectedHouseNames = this.connectedHouseNames.filter(
      name => name !== houseName
    );
  }

  addRule(rule: GameRule): void {
    const alreadyExists = this.rules.some(
      existingRule => existingRule.name === rule.name
    );

    if (alreadyExists) {
      throw new Error("Já existe uma regra com esse nome nessa casa.");
    }

    this.rules.push(rule);
  }

  removeRule(ruleName: string): void {
    this.rules = this.rules.filter(
      rule => rule.name !== ruleName
    );
  }
}