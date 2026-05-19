import { Unit } from "./units/Unit";
import { Warrior } from "./units/Warrior";
import { Archer } from "./units/Archer";
import { Wizard } from "./units/Wizard";

import { Fire } from "./decorators/Fire";
import { Frost } from "./decorators/Frost";
import { Poison } from "./decorators/Poison";

function getRandomItem<T>(items: T[]): T {
  const index = Math.floor(Math.random() * items.length);
  return items[index];
}

function createRandomBaseUnit(): Unit {
  const units = [
    () => new Warrior(),
    () => new Archer(),
    () => new Wizard(),
  ];

  const randomUnit = getRandomItem(units);
  return randomUnit();
}

function addRandomElement(unit: Unit): Unit {
  const decorators = [
    (unit: Unit) => new Fire(unit),
    (unit: Unit) => new Frost(unit),
    (unit: Unit) => new Poison(unit),
  ];

  const randomDecorator = getRandomItem(decorators);
  return randomDecorator(unit);
}

function createRandomUnit(): Unit {
  const unit = createRandomBaseUnit();
  return addRandomElement(unit);
}

const unitsCount = 10;

console.log("Случайные юниты:");
console.log("----------------");

for (let i = 0; i < unitsCount; i++) {
  const unit = createRandomUnit();
  console.log(`${i + 1}. ${unit.getDescription()}`);
}
