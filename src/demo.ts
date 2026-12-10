// Try it by hand: npm run demo
import { WindowProcessor } from "./processor.ts";
import { SAMPLE_EVENTS } from "./sample.ts";

const processor = new WindowProcessor({
  window: { kind: "tumbling", size: 10_000 },
  allowedLateness: 2_000,
});
for (const event of SAMPLE_EVENTS) {
  const emitted = processor.process(event);
  console.log(`event ${event.key}@${event.eventTime} -> watermark ${processor.watermark}`);
  if (emitted.length) console.table(emitted);
}
console.table(processor.flush());
console.log("late:", JSON.stringify(processor.lateEvents()));
