# Festive Scenes

[Scene catalog](https://github.com/ProgrammerNomad/festive-scenes/blob/main/docs/SCENES.md) · [Next.js guide](https://github.com/ProgrammerNomad/festive-scenes/blob/main/docs/USAGE.md) · [Calendar rules](https://github.com/ProgrammerNomad/festive-scenes/blob/main/docs/CALENDAR.md) · [Report an issue](https://github.com/ProgrammerNomad/festive-scenes/issues)

Add an animated festival landscape to your website. Choose a scene yourself or use the India calendar to change it throughout the year. Page effects such as petals, fireworks and snow are optional.

![Six light and dark footer scenes including Diwali, Onam and Pongal](https://raw.githubusercontent.com/ProgrammerNomad/festive-scenes/main/docs/preview.png)

- 57 festival illustrations and 8 seasonal presets
- SVG footers, CSS animation and optional canvas effects
- Light and dark themes, reduced motion support and TypeScript declarations
- No API key, external artwork requests or UI framework required

## Install

~~~sh
npm install @nomadprogrammer/festive-scenes
~~~

The package ships ES modules. Use the React entry with React 18.2 or 19, or use the standalone browser entry with any DOM-based framework.

**Upgrading to 0.2.0** — If your app imports `@nomadprogrammer/festive-scenes/india`, add `panchanga` directly with `npm install panchanga@^0.3.0`. Fixed scenes and the browser entry need no calendar dependency.

## React and Next.js

Use React 18.2 or 19. Import the CSS once at the application root. In Next.js use `app/layout.tsx` or `pages/_app.tsx`.

~~~jsx
import "@nomadprogrammer/festive-scenes/styles.css";
import { FestivalScenes } from "@nomadprogrammer/festive-scenes";

export function Footer() {
  return <FestivalScenes scene="onam" dark pageEffects={false} />;
}
~~~

## Vue, Nuxt, Angular, Svelte, SvelteKit and plain JavaScript

The browser entry bundles its renderer. Mount it after your framework creates an empty `<div id="festival"></div>`.

~~~js
import "@nomadprogrammer/festive-scenes/styles.css";
import { mountFestiveScenes } from "@nomadprogrammer/festive-scenes/browser";

const widget = mountFestiveScenes(document.getElementById("festival"), {
  scene: "diwali", dark: true, interactive: true
});
widget.update({ scene: "holi" });
// Call widget.destroy() when the host is removed.
~~~

[Copy the example for your framework](https://github.com/ProgrammerNomad/festive-scenes/blob/main/docs/FRAMEWORKS.md) or [browse the 65 scene IDs](https://github.com/ProgrammerNomad/festive-scenes/blob/main/docs/SCENES.md).

## Settings

| Option | Default | What it controls |
| --- | --- | --- |
| `scene` | Required | Festival or season ID |
| `dark` | false | Colors for dark backgrounds |
| `enabled` | true | The entire widget, including its controls |
| `demo` | false | Picker, previous, next, replay and off |
| `interactive` | true | Mouse and tap reactions such as ripples, petals and sparks |
| `pageEffects` | true | Full-page particles, snow, sleigh and fireworks |

To show the picker only in development, pass `demo={import.meta.env.DEV}` in Vite or `demo={process.env.NODE_ENV === "development"}` in Next.js. Omit `demo` to keep controls hidden. Reduced motion disables animation and pointer reactions.

Unknown scene IDs throw in React development builds. In production React and the browser module, an invalid ID clears the artwork. Pass a valid ID to restore it.

## Custom React layout

Place the overlay and footer separately when they need different parents.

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

Remove `FestivalEffects` for a footer alone. Try `diwali`, `pongal`, `holi`, `monsoon`, `christmas` or `newyear`. The [scene catalog](https://github.com/ProgrammerNomad/festive-scenes/blob/main/docs/SCENES.md) lists all IDs.

## Scenes to try

| Scene ID | What visitors see |
| --- | --- |
| `onam` | A snake boat with moving oars on the water |
| `pongal` | A bubbling pot framed by sugarcane |
| `diwali` | Glowing lamps and rangoli, with optional fireworks |
| `holi` | Bowls of colored powder and drifting color |
| `independence` | A waving tricolor above the Red Fort |
| `christmas` | A snowy village with an optional sleigh crossing the page |
| `newyear` | A winter landscape with optional fireworks |

For weather scenes, use `spring`, `summer`, `monsoon`, `autumn` or `winter`. The [full catalog](https://github.com/ProgrammerNomad/festive-scenes/blob/main/docs/SCENES.md) lists all 65 IDs.

## Separate React components and layout

Both components accept a required `scene` string and an optional `dark` boolean that defaults to false. Mount one of each at most.

- **FestivalFooter** fills the width of its parent. Place it after your footer links, outside the padded content wrapper. Set the background on the parent so the transparent top blends into it.
- **FestivalEffects** adds a fixed overlay that lets clicks pass through. Mount it near the application root. Leave it out when you only want the landscape.

When visitors prefer reduced motion, the footer stays still and the overlay stays off. Footer animation pauses off screen. Keep announcements and links in your own HTML because the artwork is decorative.

### Next.js

Import `@nomadprogrammer/festive-scenes/styles.css` once in `app/layout.tsx` for the App Router or `pages/_app.tsx` for the Pages Router. Keep the yearly calculator in a server route or build step. Pass the selected scene ID to the components.

### TypeScript

```tsx
import type { Scene } from "@nomadprogrammer/festive-scenes/calendar";
import { FestivalFooter } from "@nomadprogrammer/festive-scenes";

export function SiteFooter({ scene, dark }: { scene: Scene; dark: boolean }) {
  return <footer><FestivalFooter scene={scene} dark={dark} /></footer>;
}
```

## Choose today's scene

The yearly calculator is the one feature with a dependency, so it ships as an optional peer. Install it only when you import `/india`.

~~~sh
npm install panchanga@^0.3.0
~~~

Run this in a server route or during static generation. Pass the resulting ID to both components. Cache the annual table by year.

```js
import { indiaDay, sceneAt } from "@nomadprogrammer/festive-scenes/calendar";
import { calculateYear } from "@nomadprogrammer/festive-scenes/india";

const day = indiaDay(Date.now());
const events = calculateYear(Number(day.slice(0, 4)));
const scene = sceneAt(day, events);
```

Dates follow Indian Standard Time. Regional traditions and moon sightings can differ. [Calendar details and overrides](https://github.com/ProgrammerNomad/festive-scenes/blob/main/docs/CALENDAR.md) explain how to choose a local observance.

For a local celebration, choose a scene explicitly. For example, use `day === "2027-01-15" ? "pongal" : sceneAt(day, events)` to feature Pongal when several observances share a date. Refresh the date at midnight IST on long-running pages.

## Try it locally

Use Node.js 22 or 24 with npm.

```sh
git clone https://github.com/ProgrammerNomad/festive-scenes.git
cd festive-scenes
npm ci
npm run demo
```

Open **demo/index.html** in a browser. The gallery has a scene picker, a theme switch and a page effects checkbox. Run the command again after source changes.

## Guides

- [React, Next.js and API reference](https://github.com/ProgrammerNomad/festive-scenes/blob/main/docs/USAGE.md)
- [Gallery source](https://github.com/ProgrammerNomad/festive-scenes/blob/main/examples/gallery.jsx)
- [Contributing and testing](https://github.com/ProgrammerNomad/festive-scenes/blob/main/CONTRIBUTING.md)
- [Release checklist](https://github.com/ProgrammerNomad/festive-scenes/blob/main/docs/RELEASING.md)

MIT licensed. The India calculator uses [panchanga](https://www.npmjs.com/package/panchanga).
