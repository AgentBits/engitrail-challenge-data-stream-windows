import { expect, it } from "vitest";
import { SAMPLE_EVENTS, seededRandom, seededShuffle } from "../src/sample";

it("the seeded shuffle is repeatable and keeps every item", () => {
  const a = seededShuffle(SAMPLE_EVENTS, 7);
  expect(seededShuffle(SAMPLE_EVENTS, 7)).toEqual(a);
  expect(seededShuffle(SAMPLE_EVENTS, 8)).not.toEqual(a);
  const byTime = (xs: typeof SAMPLE_EVENTS) => [...xs].sort((x, y) => x.eventTime - y.eventTime);
  expect(byTime(a)).toEqual(byTime(SAMPLE_EVENTS));
  const r = seededRandom(1);
  for (let i = 0; i < 100; i++) expect(r()).toBeGreaterThanOrEqual(0);
});

it("the sample stream has integer event times", () => {
  for (const e of SAMPLE_EVENTS) expect(Number.isSafeInteger(e.eventTime)).toBe(true);
});
