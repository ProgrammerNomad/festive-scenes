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
