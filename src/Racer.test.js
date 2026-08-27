import { test, expect, jest } from "@jest/globals";
import { Racer } from "./Racer.js";

describe("Racer car speed setter end getter", () => {
  test("sets update correctly the value", () => {
    const racer = new Racer();
    racer.speed = 100;
    expect(racer.speed).toBe(100);
  });

  test("throws an error when speed is above 200", () => {
    const racer = new Racer();
    expect(() => {
      racer.speed = 250;
    }).toThrow("Speed should be between 0 and 200");
  });

  test("throws an error when speed is below 0", () => {
    const racer = new Racer();
    expect(() => {
      racer.speed = -5;
    }).toThrow("Speed should be between 0 and 200");
  });

  test("returns default initial speed as zero", () => {
    const racer = new Racer("John");
    expect(racer.speed).toBe(0);
  });
});

test("Return general info about racer name and car speed", () => {
  const racer = new Racer("John");
  racer.speed = 10;
  expect(racer.info).toStrictEqual({ name: "John", current_speeed: 10 });
});
