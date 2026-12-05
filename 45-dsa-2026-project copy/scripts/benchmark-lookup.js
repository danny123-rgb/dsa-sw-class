import { randomInt } from "node:crypto";
import { performance } from "node:perf_hooks";

const BOOKING_COUNT = 100_000;
const LOOKUP_COUNT = 500;

const bookings = Array.from({ length: BOOKING_COUNT }, (_, index) => ({
  reference: `BK-${index}`,
  index,
}));
const bookingMap = new Map(bookings.map((booking) => [booking.reference, booking]));
const targets = Array.from(
  { length: LOOKUP_COUNT },
  () => `BK-${randomInt(0, BOOKING_COUNT)}`,
);

const arrayStart = performance.now();
for (const reference of targets) {
  bookings.find((booking) => booking.reference === reference);
}
const arrayTime = performance.now() - arrayStart;

const mapStart = performance.now();
for (const reference of targets) {
  bookingMap.get(reference);
}
const mapTime = performance.now() - mapStart;

console.log(`Array.find: ${arrayTime.toFixed(3)} ms`);
console.log(`Map.get:    ${mapTime.toFixed(3)} ms`);
console.log(
  mapTime === 0
    ? "Map lookup was too fast to measure."
    : `Map lookup was ${(arrayTime / mapTime).toFixed(1)}x faster.`,
);
