/**
 * Critically damped & momentum-aware spring physics integrator (Apple WWDC Fluid Interfaces).
 * Always animates from the live presentation value and preserves velocity across re-targets.
 */
export class FluidSpring {
  public value: number;
  public velocity = 0;
  public target: number;
  private dampingRatio: number;
  private response: number;

  constructor(initialValue = 0, dampingRatio = 1.0, response = 0.38) {
    this.value = initialValue;
    this.target = initialValue;
    this.dampingRatio = dampingRatio;
    this.response = response;
  }

  public setTarget(nextTarget: number): void {
    this.target = nextTarget;
  }

  public snap(nextValue: number): void {
    this.value = nextValue;
    this.target = nextValue;
    this.velocity = 0;
  }

  public step(dtSeconds: number): number {
    const dt = Math.min(Math.max(dtSeconds, 0.001), 0.064);
    const omega = (2 * Math.PI) / Math.max(this.response, 0.05);
    const stiffness = omega * omega;
    const damping = 2 * this.dampingRatio * omega;

    const displacement = this.value - this.target;
    const accel = -stiffness * displacement - damping * this.velocity;

    this.velocity += accel * dt;
    this.value += this.velocity * dt;

    if (Math.abs(displacement) < 0.0002 && Math.abs(this.velocity) < 0.0002) {
      this.value = this.target;
      this.velocity = 0;
    }

    return this.value;
  }
}
