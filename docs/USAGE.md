# Integration guide

## Settings in 0.2.1

[Framework examples](FRAMEWORKS.md) cover installation and cleanup. Both FestivalScenes and mountFestiveScenes accept the same six options. Set scene to a [catalog ID](SCENES.md). Set dark to match your background. The following example keeps the footer interactive while disabling the overlay.

~~~jsx
<FestivalScenes scene="holi" dark={false} enabled={true}
  demo={false} interactive={true} pageEffects={false} />
~~~

- Set enabled to false to unmount the entire widget.
- Enable demo to preview all scenes. Off hides the artwork while keeping the picker available. Default scene restores the supplied ID. Replay restarts the selected animation.
- Set interactive to false to suppress pointer and tap reactions. Set pageEffects to false to remove the full-page overlay independently.
- In the browser API, call `widget.update({ dark: true, demo: false })` to change just those settings. Call `widget.destroy()` once the host is removed.

## Separate components

Both components take a required `scene` ID and an optional boolean `dark` that defaults to false. Both are decorative. Keep meaningful festival announcements in your own text.

| Component | Placement | Behavior |
| --- | --- | --- |
| FestivalFooter | Last child of a full-width footer | Blends into its parent. Animation pauses off screen. |
| FestivalEffects | Once near the app root | Adds a fixed, pointer-transparent overlay with stacking levels 1199 and 1200. |

Set `dark` from the same theme state that paints your footer. Keep the background on the parent, put horizontal padding on a separate content wrapper and avoid a fixed height on the footer. Mount one scene per page because SVG paint references use shared IDs. Place dialogs above the overlay. To turn off all decoration, conditionally unmount both components.

With reduced motion enabled, the footer stays still and the overlay stays unmounted. Related observances share some particles and landscape elements. The center illustration identifies the selected festival. Christmas and New Year share a winter village with different page effects.

## Next.js

Install the optional calculator dependency for this example with `npm install panchanga@^0.3.0`. Applications that choose a fixed scene can skip it.

For the Pages Router, import `@nomadprogrammer/festive-scenes/styles.css` in `pages/_app.js`. For the App Router, import it in `app/layout.jsx`. Calculate the ID on the server, and pass the string to your component. A minimal App Router page follows.

```jsx
import { FestivalFooter } from "@nomadprogrammer/festive-scenes";
import { sceneAt, indiaDay } from "@nomadprogrammer/festive-scenes/calendar";
import { calculateYear } from "@nomadprogrammer/festive-scenes/india";

export const revalidate = 3600;

export default function Page() {
  const today = indiaDay(Date.now());
  const events = calculateYear(Number(today.slice(0, 4)));
  return <footer><FestivalFooter scene={sceneAt(today, events)} /></footer>;
}
```

Hourly revalidation may serve yesterday's scene for a while. For exact rollover use the [midnight timer](CALENDAR.md). A statically exported site needs a rebuild or a client-side date check.

## TypeScript and selection

```tsx
import type { Scene } from "@nomadprogrammer/festive-scenes/calendar";
import { festivals, seasons, resolveScene } from "@nomadprogrammer/festive-scenes/calendar";

const ids = Object.keys({ ...festivals, ...seasons }) as Scene[];
const options = ids.map(id => ({ id, label: resolveScene(id)[0] }));
```

Use a picker value from this list. The calendar helper `resolveScene` throws a RangeError for unknown IDs. React throws during development. In production React and the prebuilt browser module, an unknown ID renders nothing and logs a warning. Supply a valid ID to restore the scene. The TypeScript return type of `FestivalFooter` includes null. Use `key={scene}` on either component if you want to restart its animation when switching scenes.

If a scene is blank, check the stylesheet import, the ID spelling and the height of the parent. If only motion is missing, check the operating system's motion preference and scroll the footer into view.
