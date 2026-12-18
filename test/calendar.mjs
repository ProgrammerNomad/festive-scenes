import { sceneAt, festivals, seasons } from "@nomadprogrammer/festive-scenes/calendar";
import { calculateYear } from "@nomadprogrammer/festive-scenes/india";
import assert from "node:assert/strict";
import {
  calendar,
  eventAt,
  indiaDay,
  nextUpdate,
} from "@nomadprogrammer/festive-scenes/calendar";

const before = Date.parse("2026-12-24T18:29:59.999Z");
assert.equal(indiaDay(before), "2026-12-24");
assert.equal(indiaDay(before + 1), "2026-12-25");
assert.equal(nextUpdate(before), 101);
for (const [day, effect] of Object.entries({
  "2026-12-18": "advent",
  "2026-12-25": "christmas",
  "2026-12-26": "winter",
  "2026-12-31": "newyear",
  "2027-01-01": "newyear",
  "2027-01-02": "winter",
  "2027-03-22": "holi",
  "2027-08-15": "tricolour",
  "2027-10-29": "diwali",
  "2027-12-25": "christmas",
  "2028-10-29": "autumn",
  "2028-01-26": "tricolour",
}))
  assert.equal(eventAt(day)[1], effect, day);
for (const [day, entry] of Object.entries(calendar)) {
  const iso = day.length === 5 ? "2026-" + day : day;
  assert.equal(new Date(iso).toISOString().slice(0, 10), iso);
  assert.deepEqual(eventAt(iso), entry);
}
console.log("Festival dates and IST boundaries passed");

for (const [year, checks] of Object.entries({
  2028: {
    "03-11": "holi",
    "04-07": "lotus",
    "04-16": "spring",
    "08-05": "threads",
    "08-13": "peacock",
    "09-01": "flowers",
    "10-17": "diwali",
    "12-13": "lights",
  },
  2029: {
    "03-01": "holi",
    "04-01": "spring",
    "08-22": "flowers",
    "11-05": "diwali",
  },
  2031: { "08-30": "flowers" },
  2042: { "01-26": "tricolour", "12-25": "christmas" },
})) {
  const events = calculateYear(Number(year));
  for (const [md, effect] of Object.entries(checks)) {
    const iso = year + "-" + md;
    assert.equal(eventAt(iso, events)[1], effect, iso);
  }
  for (const [iso, [name, effect]] of Object.entries(events)) {
    assert.match(iso, new RegExp("^" + year + "-\\d{2}-\\d{2}$"));
    assert.ok(name && effect);
    assert.ok(
      Object.hasOwn(festivals, sceneAt(iso, events)) ||
        Object.hasOwn(seasons, sceneAt(iso, events)),
      iso + " " + name,
    );
  }
  assert.ok(
    Object.values(events).some(([name]) => name.includes("Eid al-Fitr *")),
  );
}
console.log("Movable dates, collisions and future calendar checks passed");
