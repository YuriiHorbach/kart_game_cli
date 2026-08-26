export class TrackSegment {
  #surface;
  #radius;

  static #MIN_RADIUS = 6;
  static #MAX_RADIUS = 23;
  static #SURFACE_FRICTION = {
    "сухий асфальт": 0.8,
    "бетонні плити": 0.6,
    "мокрий асфальт": 0.4,
    гравій: 0.3,
    "мокрий бетон": 0.2,
  };

  constructor() {
    this.#radius = this.#randomRadius(
      TrackSegment.#MIN_RADIUS,
      TrackSegment.#MAX_RADIUS
    );
    this.#surface = this.#randomSurface();

    Object.freeze(this);
  }

  getRadius() {
    return this.#radius;
  }

  getSurface() {
    return this.#surface;
  }

  getMaxSaveSpeed() {
    let trackSegmentFriction =
      TrackSegment.#SURFACE_FRICTION[this.getSurface()];

    return Math.round(
      this.#calculateSaveSpeed(this.#radius, trackSegmentFriction)
    );
  }

  #calculateSaveSpeed(radius, surface) {
    const GRAVITY = 9.81;
    const KM_H_TO_MS = 3.6;
    const PHYSICS_BRIDGE_CONSTANT = Math.round(
      GRAVITY * Math.pow(KM_H_TO_MS, 2)
    );
    return Math.sqrt(PHYSICS_BRIDGE_CONSTANT * surface * radius);
  }

  #randomRadius(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
  }

  #randomSurface() {
    const surfaces = [
      "сухий асфальт",
      "гравій",
      "бетонні плити",
      "мокрий асфальт",
      "мокрий бетон",
    ];
    const randomSurface = Math.floor(Math.random() * surfaces.length);
    return surfaces[randomSurface];
  }
}
