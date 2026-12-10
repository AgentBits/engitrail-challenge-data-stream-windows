// The shapes the processor works with. You don't need to change this file.

/** One event from the stream. eventTime is when it happened, in milliseconds (an integer). */
export type Event = { key: string; eventTime: number; value: number };

/**
 * How events are grouped in time. Windows are aligned to time 0: a tumbling window starts at a
 * multiple of size, and a sliding window starts at a multiple of slide.
 */
export type WindowSpec =
  { kind: "tumbling"; size: number } | { kind: "sliding"; size: number; slide: number };

/** A window covers [start, end): start is in it, end isn't. end = start + size. */
export type Window = { start: number; end: number };

/** One window's result for one key: how many events fell in it and the sum of their values. */
export type WindowResult = { key: string; start: number; end: number; count: number; sum: number };

/** A late event on the side output, with the closed windows it missed (ordered by start). */
export type LateEvent = { event: Event; windows: Window[] };

export type ProcessorOptions = {
  window: WindowSpec;
  /** How far the watermark trails the largest event time seen. A non-negative integer. */
  allowedLateness: number;
};
