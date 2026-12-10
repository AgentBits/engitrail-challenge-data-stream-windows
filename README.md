# EngiTrail data challenge: Count events in event-time windows

A practice challenge from the [EngiTrail](https://engitrail.com) data track. Level: **Advanced**.
Interview type: **coding**.

## The problem

A shop's live dashboard shows page views per page, per 10-second window. Phones send their events
over flaky mobile networks, so events arrive late and out of order. The first version counted each
event in the window of the moment it _arrived_, so the same traffic gave different numbers on every
replay, and a phone that came back online put a burst of old views into the current window.

Build a stream processor that groups events by when they _happened_ (event time). It is fed one
event at a time, decides when a window is complete, emits each window exactly once, and puts events
that come too late on a side output instead of silently dropping or miscounting them.

| File               | What you build                                                                       |
| ------------------ | ------------------------------------------------------------------------------------ |
| `src/windows.ts`   | `validateSpec(spec)` and `windowsFor(eventTime, spec)`: which windows hold an event. |
| `src/watermark.ts` | `Watermark`: the largest event time seen, minus the allowed lateness.                |
| `src/processor.ts` | `WindowProcessor`: `process(event)`, `flush()`, `watermark` and `lateEvents()`.      |

`src/types.ts` has the shapes, and `src/sample.ts` a sample stream and a seeded shuffle for your own
tests. `npm run demo` runs the sample through 10-second tumbling windows.

### Windows

An event is `{ key, eventTime, value }`; `eventTime` is an integer number of milliseconds. Every
window covers **`[start, end)`**: `start` is in it and `end` isn't, and `end = start + size`.
Windows are aligned to time 0, and times can be negative (use `Math.floor`).

- **Tumbling** `{ kind: "tumbling", size }`: windows `[k·size, (k+1)·size)` for every integer `k`. An
  event is in exactly one.
- **Sliding** `{ kind: "sliding", size, slide }`: a window starts at every multiple of `slide`, and
  each is `size` long, so they overlap. An event belongs to **every** window that contains it, so the
  same event counts in several windows. `size` doesn't have to be a multiple of `slide`.

`windowsFor` returns the windows ordered by `start`. `validateSpec` throws a `RangeError` unless
`size` and `slide` are positive safe integers and `slide <= size`.

### The watermark

The watermark says "I don't expect any more events older than this". It is the **largest event time
seen so far minus `allowedLateness`** (a non-negative safe integer, else a `RangeError`). Before the
first event it is `-Infinity`. It never moves back: an older event doesn't lower it. `flush()` moves
it to `+Infinity`.

### What `process(event)` does, in this order

1. Check the event: `eventTime` must be a safe integer and `value` a finite number, otherwise throw a
   `RangeError` and change nothing.
2. For each window the event belongs to, compare its `end` with the watermark **before** this event:
   - `end <= watermark`: that window is already closed and emitted, so the event is **late** for it.
     It isn't counted there, and the window is never emitted again.
   - otherwise the window is open: add the event to it (for the event's key).
3. If the event was late for at least one window, add one entry to the side output:
   `{ event, windows }`, where `windows` lists the closed windows it missed, ordered by `start`. With
   sliding windows an event can be late for some windows and still count in the others.
4. Update the watermark with the event's time.
5. Emit every open window whose `end <= watermark`, then forget it.

Lateness is judged **per window**: an event older than the watermark still counts if its window is
still open (its `end` is after the watermark).

Each emitted result is `{ key, start, end, count, sum }`: the number of events and the sum of their
`value`s for that key in that window. Only windows that received at least one event are emitted. One
call returns its results ordered by `start`, then by `key` (plain string order, `<`); it returns `[]`
when nothing completes.

`flush()` is the end of the stream: it moves the watermark to `+Infinity` and emits every window still
open, in the same order. After it, every event is late, and another `flush()` returns `[]`.
`lateEvents()` returns the side output so far, in arrival order.

### Order doesn't matter

For events that aren't late, the results must not depend on the order they arrive in: shuffle them
(as long as none becomes late) and the set of windows emitted, with every count and sum, is the same.
EngiTrail checks this with seeded shuffles of generated streams.

## Constraints

- Work in `src/windows.ts`, `src/watermark.ts` and `src/processor.ts`. Don't change `src/types.ts`,
  `src/sample.ts` or the exported names and types.
- Event time only: no real clock, timers or randomness. The results depend only on the events, their
  order and the options.
- Keep only open windows in memory: a window is dropped once it's emitted.
- Use plain TypeScript and Node's built-ins: no extra packages.
- Don't write answers in for particular values: EngiTrail checks the rules with other streams.

## Done means

- Tumbling and sliding windows hold the right events, including at the `[start, end)` boundary and for
  negative times.
- Each window is emitted exactly once, as soon as the watermark reaches its end, with the right count
  and sum per key, in the stated order.
- Late events go to the side output with the windows they missed and never change an emitted result.
- `flush()` emits everything still open; results for on-time events don't depend on arrival order.
- Bad options and bad events throw a `RangeError`.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the processor
npm run typecheck
npm run demo        # run the sample stream through 10-second tumbling windows
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
