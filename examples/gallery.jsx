import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  FestivalEffects,
  FestivalFooter,
  FestivalPreview,
} from "@nomadprogrammer/festive-scenes";
import { resolveScene } from "@nomadprogrammer/festive-scenes/calendar";
import "@nomadprogrammer/festive-scenes/styles.css";
function Gallery() {
  const [scene, choose] = useState("onam"),
    [dark, theme] = useState(true),
    [effects, toggle] = useState(true);
  const [key, restart] = useState(0);
  const [title] = scene === "off" ? ["Off"] : resolveScene(scene);
  return (
    <main className={dark ? "dark" : ""}>
      <section>
        <strong>Festive Scenes / React</strong>
        <h1>{title}</h1>
        <p>Try a scene, switch the theme or show just the footer.</p>
        <nav>
          <FestivalPreview
            enabled
            value={scene}
            onChange={(v) => {
              choose(v === "auto" ? "onam" : v);
              restart((i) => i + 1);
            }}
            dark={dark}
            canReplay={scene !== "off"}
          />
          <button onClick={() => theme(!dark)}>
            {dark ? "Light" : "Dark"} mode
          </button>
          <label>
            <input
              type="checkbox"
              checked={effects}
              onChange={() => toggle(!effects)}
            />{" "}
            Page effects
          </label>
        </nav>
        <p>
          {scene !== "off" && (
            <code>
              {'<FestivalFooter scene="' + scene + '" dark={' + dark + "} />"}
            </code>
          )}
        </p>
      </section>
      {scene !== "off" && (
        <FestivalFooter key={key} scene={scene} dark={dark} />
      )}
      {scene !== "off" && effects && (
        <FestivalEffects key={"effects-" + key} scene={scene} dark={dark} />
      )}
    </main>
  );
}
createRoot(document.getElementById("root")).render(<Gallery />);
