import { createElement } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import {
  FestivalFooter,
  FestivalEffects,
} from "@nomadprogrammer/festive-scenes";
import {
  festivals,
  seasons,
  sceneAt,
  calendar,
  sceneFor,
} from "@nomadprogrammer/festive-scenes/calendar";
import assert from "node:assert/strict";
const unique = new Set();
for (const scene of Object.keys({ ...festivals, ...seasons })) {
  for (const dark of [false, true]) {
    const html = render(createElement(FestivalFooter, { scene, dark }));
    assert.ok(
      html.includes('data-scene="' + scene + '"') &&
        html.includes('data-dark="' + dark + '"'),
      scene,
    );
    assert.ok(!html.includes("NaN"), scene);
    assert.equal(render(createElement(FestivalEffects, { scene, dark })), "");
    if (!dark && festivals[scene])
      unique.add(html.replace(/data-scene="[^"]+"/g, ""));
  }
  if (festivals[scene]) assert.equal(sceneFor(...festivals[scene]), scene);
}
assert.equal(unique.size, Object.keys(festivals).length);
for (const date of Object.keys(calendar))
  assert.ok(
    sceneAt(date.length === 5 ? "2027-" + date : date) in
      { ...festivals, ...seasons },
    date,
  );
console.log(unique.size, "distinct festival scenes rendered in both themes");

import { FestivalScenes } from "@nomadprogrammer/festive-scenes";
const preview = (props) =>
  render(createElement(FestivalScenes, { scene: "onam", ...props }));
assert.equal(preview({ enabled: false, demo: true }), "");
assert.ok(!preview({}).includes("<select"));
assert.equal(preview({ demo: true }).match(/<option /g).length, 67);

// An unknown scene ID is a hard error while developing, but decorative artwork
// must never take down a production page.
const bad = { scene: "not-a-real-scene" };

const originalEnv = process.env.NODE_ENV;
const warn = console.warn;
const warnings = [];
try {
  process.env.NODE_ENV = "development";
  for (const Component of [FestivalFooter, FestivalEffects, FestivalScenes]) {
    assert.throws(() => render(createElement(Component, bad)), RangeError);
  }
  console.warn = (message) => warnings.push(message);
  process.env.NODE_ENV = "production";
  for (const Component of [FestivalFooter, FestivalEffects, FestivalScenes]) {
    assert.equal(render(createElement(Component, bad)), "");
  }
  assert.equal(preview({ ...bad, demo: true }), "");
} finally {
  if (originalEnv === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = originalEnv;
  console.warn = warn;
}
assert.equal(warnings.length, 1, "warns once per unknown scene");
assert.match(warnings[0], /not-a-real-scene/);
console.log(
  "unknown scenes throw in development and render nothing in production",
);
