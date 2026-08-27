import { test, expect, jest } from "@jest/globals";
import { TrackSegment } from "./TrackSegment.js";

test("TrackSegment return number for radius", () => {
  const segment = new TrackSegment();
  const radius = segment.radius;

  expect(typeof radius).toBe("number");
  expect(radius).toBeGreaterThanOrEqual(6);
  expect(radius).toBeLessThanOrEqual(23);
});

test("Getter surface return part of track", () => {
  const segment = new TrackSegment();
  const surface = segment.surface;
  const surfaces = [
    "dryAsphalt",
    "gravel",
    "concreteSlabs",
    "wetAsphalt",
    "wetConcrete",
  ];

  expect(typeof surface).toBe("string");
  expect(surfaces).toContain(surface);
});

test("maxSaveSpeed use mock for Math.random", () => {
  jest.spyOn(Math, "random").mockReturnValueOnce(0.5).mockReturnValueOnce(0.8);

  const segment = new TrackSegment();
  const speed = segment.maxSaveSpeed;

  expect(speed).toBeDefined();
  expect(speed).toBe(6);
  expect(typeof speed).toBe("number");
  expect(speed).toBeGreaterThan(0);

  Math.random.mockRestore();
});
