import { Unit } from "../units/Unit";

export abstract class UnitDecorator extends Unit {
  protected unit: Unit;

  constructor(unit: Unit) {
    super(unit.getName(), unit.getDamage());
    this.unit = unit;
  }
}
