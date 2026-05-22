import { Effect } from "./Effect";
import { RuleTrigger, RuleScope, RuleCondition } from "../../types";


export class GameRule {
  constructor(
    public readonly name: string,
    public description: string,
    public scope: RuleScope,
    public trigger: RuleTrigger, // São as condições de ativação de uma regra associadas a um evento
    public effects: Effect[] = [],
    public conditions: RuleCondition[] = [],
    public createdByPlayerName: string,
    public active: boolean = true
  ) {}
}