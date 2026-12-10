// The watermark: how far event time has got, minus the allowed lateness.

export class Watermark {
  readonly allowedLateness: number;
  /** Throws a RangeError unless allowedLateness is a non-negative safe integer. */
  constructor(allowedLateness: number) {
    this.allowedLateness = allowedLateness;
    throw new Error("Watermark isn't built yet");
  }

  /** The largest event time seen minus allowedLateness; -Infinity before the first event. */
  get current(): number {
    throw new Error("Watermark.current isn't built yet");
  }

  /** Records an event time and returns the watermark after it. The watermark never moves back. */
  observe(eventTime: number): number {
    throw new Error("Watermark.observe isn't built yet");
  }

  /** Moves the watermark to +Infinity: the end of the stream. */
  close(): void {
    throw new Error("Watermark.close isn't built yet");
  }
}
