class Character {
  constructor(name, health, power) {
    this.name = name;
    this.health = health;
    this.power = power;
  }

  // Name Getter & Setter
  get name() {
    return this._name;
  }
  set name(value) {
    if (typeof value !== 'string') {
      throw new TypeError('Name must be a string');
    }
    this._name = value;
  }

  // Health Getter & Setter
  get health() {
    return this._health;
  }
  set health(value) {
    if (typeof value !== 'number') {
      throw new TypeError('Health must be a number');
    }
    this._health = value;
  }

  // Power Getter & Setter
  get power() {
    return this._power;
  }
  set power(value) {
    if (typeof value !== 'number') {
      throw new TypeError('Power must be a number');
    }
    this._power = value;
  }

  // Mərhələ 1: Təsvir metodu
  describe() {
    return `${this.name} | HP: ${this.health} | Power: ${this.power}`;
  }

  // Mərhələ 3: Static döyüş metodu
  static battle(charA, charB) {
    // Hücum güclərini müəyyən etmək üçün metodları yoxlayırıq
    let powerA = 0;
    if (typeof charA.attack === 'function') {
      powerA = charA.attack();
    } else if (typeof charA.castSpell === 'function') {
      powerA = charA.castSpell();
    } else {
      powerA = charA.power; // Əgər xüsusi metodu yoxdursa baza gücü
    }

    let powerB = 0;
    if (typeof charB.attack === 'function') {
      powerB = charB.attack();
    } else if (typeof charB.castSpell === 'function') {
      powerB = charB.castSpell();
    } else {
      powerB = charB.power;
    }

    // Qalibi təyin edirik
    if (powerA > powerB) {
      return `Winner: ${charA.name}`;
    } else if (powerB > powerA) {
      return `Winner: ${charB.name}`;
    } else {
      return "It's a tie!"; // Heç-heçə
    }
  }

  // Mərhələ 4: Symbol.toPrimitive bonus mərhələsi
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') {
      return this._health;
    }
    if (hint === 'string' || hint === 'default') {
      return this.describe();
    }
    return null;
  }
}

// Mərhələ 2: Warrior sinfi
class Warrior extends Character {
  constructor(name, health, power) {
    super(name, health, power);
    this._shield = 0; // İlkin dəyər
  }

  get shield() {
    return this._shield;
  }
  set shield(value) {
    if (typeof value !== 'number') {
      throw new TypeError('Shield must be a number');
    }
    this._shield = value;
  }

  attack() {
    return this.power + this.shield / 2;
  }
}

// Mərhələ 2: Mage sinfi
class Mage extends Character {
  constructor(name, health, power) {
    super(name, health, power);
    this._mana = 0; // İlkin dəyər
  }

  get mana() {
    return this._mana;
  }
  set mana(value) {
    if (typeof value !== 'number') {
      throw new TypeError('Mana must be a number');
    }
    this._mana = value;
  }

  castSpell() {
    if (this.mana > 0) {
      return this.power * 2;
    }
    return 0;
  }
}

// --- Yoxlama hissəsi ---
try {
  const g = new Mage('Gandalf', 80, 40);   
  g.mana = 10;

  const a = new Warrior('Aragorn', 100, 30); 
  a.shield = 20;
   
  console.log(Character.battle(g, a));  // Hücum gücləri: Gandalf (40*2=80) vs Aragorn (30+20/2=40). Gandalf udmalıdır.
  console.log(`${a}`, +g);              // Sətir kimi Aragorn-un təsviri, rəqəm kimi Gandalf-ın HP-si (80)
} catch (error) {
  console.error("Xəta baş verdi:", error.message);
}
