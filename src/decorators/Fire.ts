import { Unit } from "../units/Unit";
import { UnitDecorator } from "./UnitDecorator";

export class Fire extends UnitDecorator {
  private fireDamage: number;

  constructor(unit: Unit) {
    super(unit);
    this.fireDamage = 10;
  }

  getDescription(): string {
    return `Огненный ${this.unit.getDescription()} с дополнительным уроном от огня ${this.fireDamage}`;
  }
}
