# Framework examples

Install with `npm install @nomadprogrammer/festive-scenes@0.2.1`. Import the stylesheet once in your app. React 18.2 and 19 use the main entry. Other frameworks use the browser entry, which includes Preact.

If you use `@nomadprogrammer/festive-scenes/india`, also run `npm install panchanga@^0.3.0`. Fixed scenes and `/calendar` work without this peer.

## Controls

Use one widget on the page. The scene ID is required. The default option returns to the ID supplied by your application. Pass a calendar result as that ID for automatic dates. Selections stay in memory. Turning off demo mode clears any preview override.

| Option | Default | Purpose |
| --- | --- | --- |
| scene | required | ID such as onam or diwali |
| dark | false | Match a dark footer |
| demo | false | Show all 65 options, previous, next, replay and off |
| enabled | true | Set false to remove the entire widget |
| interactive | true | Set false to stop mouse and tap reactions, including winter snow interaction |
| pageEffects | true | Set false for landscape only |

In a Vite project use import.meta.env.DEV for the demo flag. In Next.js use process.env.NODE_ENV === "development". In production omit demo unless you intend to expose a public gallery.

Use interactive independently of pageEffects. For example, keep a quiet page with pageEffects set to false and interactive set to true. A tap inside the footer triggers a short burst. Touch movement leaves scrolling alone. Reduced motion suppresses the reactions.

## React with Vite

~~~jsx
import "@nomadprogrammer/festive-scenes/styles.css";
import { FestivalScenes } from "@nomadprogrammer/festive-scenes";

export default function Footer({ dark, enabled = true }) {
  return <FestivalScenes scene="pongal" demo={import.meta.env.DEV}
    dark={dark} enabled={enabled} interactive pageEffects={false} />;
}
~~~

## Next.js

Import the stylesheet in app/layout.tsx or pages/_app.tsx. This component works with either router.

~~~tsx
import { FestivalScenes } from "@nomadprogrammer/festive-scenes";
import type { Scene } from "@nomadprogrammer/festive-scenes/calendar";

export function Footer({ scene }: { scene: Scene }) {
  return <FestivalScenes scene={scene} demo={process.env.NODE_ENV === "development"} />;
}
~~~

See [automatic dates](CALENDAR.md) for a server-side scene selection example.

### Controlled React picker

Import the stylesheet once at the app root. Use FestivalScenes as in the README. For separate footer and overlay components, use the controlled FestivalPreview with enabled, value and onChange. Supply an annual events table for dated choices. The callback receives a scene ID, ISO date, auto or off. Reselecting the current value means replay. Remount both components with fresh distinct keys. Hide the picker in production by omitting enabled.

## Browser module

The browser entry bundles Preact. It needs a browser DOM and no host React installation. Load CSS once, mount into an empty element after hydration, and call destroy when removing the element. Do not mount on an element whose children are managed by your framework.

```js
import "@nomadprogrammer/festive-scenes/styles.css";
import { mountFestiveScenes } from "@nomadprogrammer/festive-scenes/browser";

const widget = mountFestiveScenes(document.querySelector("#festival"), {
  scene: "diwali", dark: true, demo: true
});
widget.update({ demo: false, scene: "onam" });
// On page teardown call widget.destroy()
```

For plain HTML without a bundler, serve dist/browser.js and dist/index.css on your site. Import browser.js in a module script and use a stylesheet link for index.css. See examples/browser.html. Run npm run demo and serve the demo directory via HTTP to try the standalone version.

## Vue 3 with Vite

```vue
<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { mountFestiveScenes } from "@nomadprogrammer/festive-scenes/browser";
import "@nomadprogrammer/festive-scenes/styles.css";
const host = ref(null);
let widget;
onMounted(() => {
  widget = mountFestiveScenes(host.value, { scene: "onam", demo: import.meta.env.DEV });
});
onBeforeUnmount(() => widget?.destroy());
</script>
<template><div ref="host"></div></template>
```

## Nuxt

Use the Vue component above in a Nuxt page or place this in app/components/SiteFooter.vue. The mount runs on the client after hydration.

~~~vue
<script setup>
import { mountFestiveScenes } from "@nomadprogrammer/festive-scenes/browser";
import "@nomadprogrammer/festive-scenes/styles.css";
const host = ref(null);
let widget;
onMounted(() => {
  widget = mountFestiveScenes(host.value, {
    scene: "monsoon", demo: import.meta.dev, pageEffects: false
  });
});
onBeforeUnmount(() => widget?.destroy());
</script>
<template><div ref="host"></div></template>
~~~

## Svelte with Vite

```svelte
<script>
  import { onMount } from "svelte";
  import { mountFestiveScenes } from "@nomadprogrammer/festive-scenes/browser";
  import "@nomadprogrammer/festive-scenes/styles.css";
  let host;
  onMount(() => {
    const widget = mountFestiveScenes(host, { scene: "holi", demo: import.meta.env.DEV });
    return () => widget.destroy();
  });
</script>
<div bind:this={host}></div>
```

## SvelteKit

Use this in src/routes/+layout.svelte with Svelte 5.

~~~svelte
<script>
  import { dev } from "$app/environment";
  import { onMount } from "svelte";
  import { mountFestiveScenes } from "@nomadprogrammer/festive-scenes/browser";
  import "@nomadprogrammer/festive-scenes/styles.css";
  let { children } = $props();
  let host;
  onMount(() => {
    const widget = mountFestiveScenes(host, { scene: "spring", demo: dev });
    return () => widget.destroy();
  });
</script>
{@render children()}
<div bind:this={host}></div>
~~~

## Angular

Import the CSS globally in styles.css. Use a dedicated host in a standalone component.

```ts
import { Component, ElementRef, afterNextRender, inject, DestroyRef, isDevMode } from "@angular/core";
import { mountFestiveScenes } from "@nomadprogrammer/festive-scenes/browser";

@Component({ selector: "app-scene", standalone: true, template: "" })
export class SceneComponent {
  constructor() {
    const host = inject(ElementRef).nativeElement;
    const lifecycle = inject(DestroyRef);
    afterNextRender(() => {
      const widget = mountFestiveScenes(host, { scene: "diwali", demo: isDevMode() });
      lifecycle.onDestroy(() => widget.destroy());
    });
  }
}
```

## Plain HTML without a bundler

Copy dist/browser.js and dist/index.css from the installed package to /assets/ and serve them over HTTP.

~~~html
<link rel="stylesheet" href="/assets/index.css">
<div id="festival"></div>
<script type="module">
  import { mountFestiveScenes } from "/assets/browser.js";
  const widget = mountFestiveScenes(document.getElementById("festival"), {
    scene: "diwali", demo: location.hostname === "localhost"
  });
</script>
~~~

Other browser frameworks can use the same mount, update and destroy lifecycle. Native mobile runtimes without a DOM require a web view.
