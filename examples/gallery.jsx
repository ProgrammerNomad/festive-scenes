import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { FestivalEffects, FestivalFooter } from "@nomadprogrammer/festive-scenes";
import { seasons, festivals, resolveScene } from "@nomadprogrammer/festive-scenes/calendar";
import "@nomadprogrammer/festive-scenes/styles.css";
function Gallery() {
  const [scene, choose] = useState("onam"),
    [dark, theme] = useState(true),
    [effects, toggle] = useState(true);
  const [title] = resolveScene(scene);
  return (
    <main className={dark ? "dark" : ""}>
      <section>
        <strong>Festive Scenes / React</strong>
        <h1>{title}</h1>
        <p>Try a scene, switch the theme or show just the footer.</p>
        <nav>
          <select
            aria-label="Scene"
            value={scene}
            onChange={(e) => choose(e.target.value)}
          >
            {[seasons, festivals].map((list, i) => (
              <optgroup key={i} label={i ? "Festivals" : "Seasons"}>
                {Object.keys(list)
                  .sort((a, b) =>
                    resolveScene(a)[0].localeCompare(resolveScene(b)[0]),
                  )
                  .map((id) => (
                    <option key={id} value={id}>
                      {resolveScene(id)[0]}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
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
          <code>
            {'<FestivalFooter scene="' + scene + '" dark={' + dark + "} />"}
          </code>
        </p>
      </section>
      <FestivalFooter scene={scene} dark={dark} />
      {effects && <FestivalEffects scene={scene} dark={dark} />}
    </main>
  );
}
createRoot(document.getElementById("root")).render(<Gallery />);
