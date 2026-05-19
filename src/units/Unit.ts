export abstract class Unit {
  protected name: string;
  protected damage: number;

  constructor(name: string, damage: number) {
    this.name = name;
    this.damage = damage;
  }

  getName(): string {
    return this.name;
  }

  getDamage(): number {
    return this.damage;
  }

  abstract getDescription(): string;
}
