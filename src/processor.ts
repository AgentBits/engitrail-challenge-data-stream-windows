// The window processor: fed one event at a time, it emits each window once, when it's complete.
import type { Event, LateEvent, ProcessorOptions, WindowResult } from "./types.ts";
import { Watermark } from "./watermark.ts";
import { validateSpec, windowsFor } from "./windows.ts";

export class WindowProcessor {
  /** Validates the options (see validateSpec and Watermark); throws a RangeError if they're wrong. */
  constructor(options: ProcessorOptions) {
    void Watermark;
    void validateSpec;
    void windowsFor;
    throw new Error("WindowProcessor isn't built yet");
  }

  /** The current watermark: -Infinity before the first event, +Infinity after flush(). */
  get watermark(): number {
    throw new Error("WindowProcessor.watermark isn't built yet");
  }

  /**
   * Takes one event and returns the windows it completes, ordered by start and then key. See the
   * README for the order of the steps.
   */
  process(event: Event): WindowResult[] {
    throw new Error("WindowProcessor.process isn't built yet");
  }

  /** The end of the stream: emits every window still open, ordered by start and then key. */
  flush(): WindowResult[] {
    throw new Error("WindowProcessor.flush isn't built yet");
  }

  /** The side output: every late event so far, in arrival order. */
  lateEvents(): LateEvent[] {
    throw new Error("WindowProcessor.lateEvents isn't built yet");
  }
}
