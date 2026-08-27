export class Racer {
  #speed = 0;
  #name = "";

  constructor(name) {
    this.#name = name;
  }

  set speed(value) {
    if (value < 0 || value > 200) {
      throw new Error("Speed should be between 0 and 200");
    }

    this.#speed = value;
  }

  get speed() {
    return this.#speed;
  }

  get info() {
    return {
      name: this.#name,
      current_speeed: this.#speed,
    };
  }
}
