export class Racer {
  #speed = 0;
  #name = "";

  constructor(name) {
    this.#name = name;
  }

  setSpeed(value) {
    if (value < 0 || value > 200) {
      return "Speed should be between 0 and 200";
    }

    this.#speed = value;
  }

  get speed() {
    return this.#speed;
  }

  getInfo() {
    return {
      name: this.#name,
      current_speeed: this.#speed,
    };
  }
}
