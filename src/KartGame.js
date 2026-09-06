import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { TrackSegment } from "./TrackSegment.js";
import { Racer } from "./Racer.js";

export class KartGame {
  #racer;
  #track;
  #distance;

  constructor() {
    this.#racer = new Racer("John");
    this.#distance = 300;
  }

  async startGame() {
    const rl = readline.createInterface({ input, output });
    try {
      while (!this.#checkFinish(this.#distance)) {
        this.#track = new TrackSegment();
        const track_surface = this.#track.surface;

        console.log(`Surface type: ${this.#track.surface}`);

        console.log(
          `Radius: ${this.#track.radius} Surface: ${this.#track.surface}`
        );

        const speed = Number(
          await rl.question(
            `The approximate optimal speed on this track is ${this.#speedTipp()}(+/-). What is your speed?\n`
          )
        );

        if (Number.isNaN(speed) || speed < 0) {
          console.log("Invalid value");
          continue;
        }

        if (!this.#checkCrash(speed)) {
          this.#racer.speed = speed;
          console.log(`current speed ${this.#racer.speed}`);
          console.log(this.#track.surface);

          this.#distance = this.#distance - speed;

          if (this.#distance < 0) {
            this.#distance = 0;
          }
          console.log(`To finish still ${this.#distance}`);
        } else {
          console.log("Crach. Race canseled");
          break;
        }

        if (this.#checkFinish(this.#distance)) {
          console.log("Kart is on the finish");
        }
      }
    } finally {
      rl.close();
    }
  }

  #speedTipp() {
    return this.#track.maxSaveSpeed + this.#randomNumber();
  }

  #randomNumber() {
    return Math.floor(Math.random() * 10 + 1);
  }

  #checkCrash(racer_speed) {
    return racer_speed > this.#track.maxSaveSpeed;
  }

  #checkFinish(distance) {
    return distance <= 0;
  }
}
