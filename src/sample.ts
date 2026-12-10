// A sample stream and a seeded shuffle for your own tests. You don't need to change this file.
import type { Event } from "./types.ts";

/** Page views from a shop, keyed by page. Times are milliseconds. */
export const SAMPLE_EVENTS: Event[] = [
  { key: "home", eventTime: 1_000, value: 1 },
  { key: "cart", eventTime: 3_500, value: 2 },
  { key: "home", eventTime: 9_999, value: 1 },
  { key: "home", eventTime: 10_000, value: 4 },
  { key: "cart", eventTime: 8_000, value: 3 },
  { key: "home", eventTime: 14_000, value: 1 },
  { key: "cart", eventTime: 21_000, value: 5 },
  { key: "home", eventTime: 6_000, value: 7 },
  { key: "home", eventTime: 25_000, value: 1 },
];

/** A small deterministic random number generator (mulberry32): the same seed, the same numbers. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A shuffled copy of items (Fisher-Yates), the same order for the same seed. */
export function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const random = seededRandom(seed);
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
