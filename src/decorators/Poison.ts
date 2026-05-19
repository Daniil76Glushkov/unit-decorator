import { Unit } from "../units/Unit";
import { UnitDecorator } from "./UnitDecorator";

export class Poison extends UnitDecorator {
  private poisonDamage: number;

  constructor(unit: Unit) {
    super(unit);
    this.poisonDamage = 7;
  }

  getDescription(): string {
    return `Ядовитый ${this.unit.getDescription()} с периодическим уроном от яда ${this.poisonDamage}`;
  }
}
