import { expect, it } from "vitest";
import { WindowProcessor } from "../../../src/processor";
import { SAMPLE_EVENTS } from "../../../src/sample";
import { windowsFor } from "../../../src/windows";

it("finds the tumbling window and every sliding window of an event", () => {
  expect(windowsFor(9_999, { kind: "tumbling", size: 10_000 })).toEqual([
    { start: 0, end: 10_000 },
  ]);
  expect(windowsFor(10_000, { kind: "tumbling", size: 10_000 })).toEqual([
    { start: 10_000, end: 20_000 },
  ]);
  expect(windowsFor(12_000, { kind: "sliding", size: 10_000, slide: 5_000 })).toEqual([
    { start: 5_000, end: 15_000 },
    { start: 10_000, end: 20_000 },
  ]);
});

it("emits each tumbling window once the watermark reaches its end, and sends a late event aside", () => {
  const p = new WindowProcessor({
    window: { kind: "tumbling", size: 10_000 },
    allowedLateness: 2_000,
  });
  const emitted = SAMPLE_EVENTS.map((e) => p.process(e));
  expect(emitted[5]).toEqual([
    { key: "cart", start: 0, end: 10_000, count: 2, sum: 5 },
    { key: "home", start: 0, end: 10_000, count: 2, sum: 2 },
  ]);
  expect(emitted[8]).toEqual([{ key: "home", start: 10_000, end: 20_000, count: 2, sum: 5 }]);
  expect(emitted.filter((e) => e.length).length).toBe(2);
  expect(p.watermark).toBe(23_000);
  expect(p.lateEvents()).toEqual([
    { event: { key: "home", eventTime: 6_000, value: 7 }, windows: [{ start: 0, end: 10_000 }] },
  ]);
});

it("flush emits the windows still open", () => {
  const p = new WindowProcessor({
    window: { kind: "tumbling", size: 10_000 },
    allowedLateness: 2_000,
  });
  for (const e of SAMPLE_EVENTS) p.process(e);
  expect(p.flush()).toEqual([
    { key: "cart", start: 20_000, end: 30_000, count: 1, sum: 5 },
    { key: "home", start: 20_000, end: 30_000, count: 1, sum: 1 },
  ]);
  expect(p.flush()).toEqual([]);
});
