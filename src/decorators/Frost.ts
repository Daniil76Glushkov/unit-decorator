import { Unit } from "../units/Unit";
import { UnitDecorator } from "./UnitDecorator";

export class Frost extends UnitDecorator {
  private slowdown: number;

  constructor(unit: Unit) {
    super(unit);
    this.slowdown = 30;
  }

  getDescription(): string {
    return `Морозный ${this.unit.getDescription()} с замедлением ${this.slowdown}%`;
  }
}
