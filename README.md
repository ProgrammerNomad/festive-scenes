# Festive Scenes

Add an animated festival landscape to a React footer. Choose a scene yourself or use the India calendar to change it throughout the year. Page effects such as petals, fireworks and snow are optional.

![Six light and dark footer scenes including Diwali, Onam and Pongal](https://raw.githubusercontent.com/ProgrammerNomad/festive-scenes/main/docs/preview.png)

- 57 festival illustrations and 8 seasonal presets
- SVG footers, CSS animation and optional canvas effects
- Light and dark themes, reduced motion support and TypeScript declarations
- No API key, external artwork requests or UI framework required

## Try it locally

Use Node.js 22 or 24 with npm.

```sh
git clone https://github.com/ProgrammerNomad/festive-scenes.git
cd festive-scenes
npm ci
npm run demo
```

Open **demo/index.html** in a browser. The gallery has a scene picker, a theme switch and a page effects checkbox. Run the command again after source changes.

## Install

```sh
npm install @nomadprogrammer/festive-scenes
```

To test a local build before publication, run `npm pack` in this repository. In your app, run `npm install ../festive-scenes/nomadprogrammer-festive-scenes-0.1.0.tgz`, adjusting the path as needed.

Use React 18.2 or 19 with an ESM bundler that supports CSS imports. Include the stylesheet once at your application entry point.

```jsx
import "@nomadprogrammer/festive-scenes/styles.css";
import { FestivalFooter, FestivalEffects } from "@nomadprogrammer/festive-scenes";

export default function App() {
  return (
    <>
      <main>Your page</main>
      <footer style={{ background: "#101a32", color: "white" }}>
        <p>Contact us</p>
        <FestivalFooter scene="onam" dark />
      </footer>
      <FestivalEffects scene="onam" dark />
    </>
  );
}
```

Remove `FestivalEffects` for a footer alone. Try `diwali`, `pongal`, `holi`, `monsoon`, `christmas` or `newyear`. The [scene catalog](docs/SCENES.md) lists all IDs.

## Choose today's scene

Run this in a server route or during static generation. Pass the resulting ID to both components. Cache the annual table by year.

```js
import { indiaDay, sceneAt } from "@nomadprogrammer/festive-scenes/calendar";
import { calculateYear } from "@nomadprogrammer/festive-scenes/india";

const day = indiaDay(Date.now());
const events = calculateYear(Number(day.slice(0, 4)));
const scene = sceneAt(day, events);
```

Dates follow Indian Standard Time. Regional traditions and moon sightings can differ. [Calendar details and overrides](docs/CALENDAR.md) explain how to choose a local observance.

## Guides

- [React, Next.js and API reference](docs/USAGE.md)
- [Gallery source](examples/gallery.jsx)
- [Contributing and testing](CONTRIBUTING.md)
- [Release checklist](docs/RELEASING.md)

MIT licensed. The India calculator uses [panchanga](https://www.npmjs.com/package/panchanga).
