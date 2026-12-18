# India calendar

**Upgrading to 0.2.0** — Add `panchanga` to the application that imports `/india`, including Next.js projects with server-side calendar routes.

`@nomadprogrammer/festive-scenes/calendar` provides small, synchronous helpers. `@nomadprogrammer/festive-scenes/india` adds the yearly calculator and needs the optional peer `panchanga` installed alongside it (`npm install panchanga@^0.3.0`). Keep the latter in Node.js or a build step to keep astronomical calculations off the browser's main thread.

| Function | Result |
| --- | --- |
| indiaDay(timestamp) | An IST date string in YYYY-MM-DD form from Unix milliseconds |
| nextUpdate(timestamp) | Milliseconds until just after the next IST midnight |
| calculateYear(year) | Date keys mapped to [title, effect] tuples for integer years 2026–2099 |
| eventAt(date, annual) | Display title and particle theme |
| sceneAt(date, annual) | A scene ID for the React components |
| resolveScene(id) | Display title and particle theme for a scene ID |
| sceneFor(title, effect) | Festival ID for a known calendar label, or undefined |
| isWinter(effect) | Whether an effect uses the winter village |

Use valid ISO date strings. The exported `calendar` includes fixed dates and reviewed 2027 entries. A full date in that table takes precedence over the supplied annual data, followed by recurring month-day entries and a seasonal fallback. Omitting annual data skips calculated movable dates in other years.

The calculator uses New Delhi coordinates, Indian Standard Time, panchanga rules, calendar conversions through Intl and fixed observances. Use a Node build with full ICU. The year range is an input limit. Dates have not been independently verified for every year. An asterisk marks provisional moon-sighting dates. Regional calendars, religious authorities and local holidays can differ.

## Select a scene for the current day

~~~js
import { indiaDay, sceneAt } from "@nomadprogrammer/festive-scenes/calendar";
import { calculateYear } from "@nomadprogrammer/festive-scenes/india";

const day = indiaDay(Date.now());
const annual = calculateYear(Number(day.slice(0, 4)));
const scene = sceneAt(day, annual);
~~~

Pass the ID to `<FestivalScenes scene={scene} />` or `widget.update({ scene })`. Cache annual results on the server. With demo enabled, choosing Default scene returns to this value. See [framework examples](FRAMEWORKS.md).

## Overlapping dates and local choices

One scene appears per date. A combined label can include several observances. The selected effect determines priority, followed by label order. Choose an ID explicitly for your community.

```js
import { sceneAt } from "@nomadprogrammer/festive-scenes/calendar";
const overrides = { "2027-01-15": "pongal" };
const choose = (day, annual) => overrides[day] ?? sceneAt(day, annual);
```

## Refresh a long-running page

Fetch the new year's table when the year changes. A client-side timer can also refresh the day after a tab wakes up.

```js
import { indiaDay, nextUpdate } from "@nomadprogrammer/festive-scenes/calendar";
export function watchDay(update) {
  let timer;
  function sync() {
    clearTimeout(timer);
    const now = Date.now();
    update(indiaDay(now));
    timer = setTimeout(sync, nextUpdate(now));
  }
  sync();
  document.addEventListener("visibilitychange", sync);
  return () => {
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", sync);
  };
}
```

Call this from a React effect and return its cleanup function. If exposing a calendar endpoint, validate and limit the year before calculation. Cache the result and allow for a seasonal fallback when offline.
