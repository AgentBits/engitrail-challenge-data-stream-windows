// Which windows an event belongs to.
import type { Window, WindowSpec } from "./types.ts";

/**
 * Throws a RangeError unless size and slide are positive safe integers and slide <= size.
 */
export function validateSpec(spec: WindowSpec): void {
  throw new Error("validateSpec isn't built yet");
}

/**
 * Every window that contains eventTime, ordered by start. Tumbling: exactly one. Sliding: every
 * window [k * slide, k * slide + size) with start <= eventTime < end.
 */
export function windowsFor(eventTime: number, spec: WindowSpec): Window[] {
  // Hint: Math.floor works for negative times too; % doesn't.
  throw new Error("windowsFor isn't built yet");
}
