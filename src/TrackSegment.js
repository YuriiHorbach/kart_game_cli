export class TrackSegment {
  #surface;
  #radius;
  #maxSaveSpeed;

  static #MIN_RADIUS = 6;
  static #MAX_RADIUS = 23;
  static #SURFACE_FRICTION = {
    dryAsphalt: 0.8,
    concreteSlabs: 0.6,
    wetAsphalt: 0.4,
    gravel: 0.3,
    wetConcrete: 0.2,
  };

  constructor() {
    this.#radius = this.#randomRadius(
      TrackSegment.#MIN_RADIUS,
      TrackSegment.#MAX_RADIUS
    );
    this.#surface = this.#randomSurface();

    Object.freeze(this);
  }

  get radius() {
    return this.#radius;
  }

  get surface() {
    return this.#surface;
  }

  get maxSaveSpeed() {
    const friction = TrackSegment.#SURFACE_FRICTION[this.#surface];

    return Math.round(this.#calculateSaveSpeed(this.#radius, friction));
  }

  #calculateSaveSpeed(radius, surface) {
    // const GRAVITY = 9.81;
    // const KM_H_TO_MS = 3.6;
    // const PHYSICS_BRIDGE_CONSTANT = Math.round(
    //   GRAVITY * Math.pow(KM_H_TO_MS, 2)
    // );
    const PHYSICS_BRIDGE_CONSTANT = 12.96;

    return Math.sqrt(PHYSICS_BRIDGE_CONSTANT * surface * radius);
  }

  #randomRadius(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
  }

  #randomSurface() {
    const surfaces = [
      "dryAsphalt",
      "gravel",
      "concreteSlabs",
      "wetAsphalt",
      "wetConcrete",
    ];
    const randomIndex = Math.floor(Math.random() * surfaces.length);
    return surfaces[randomIndex];
  }
}
