import Reactions from "./scenes/Reactions";
import { useEffect, useState } from "react";
import { resolveScene, isWinter } from "./calendar.mjs";
import Landscape from "./scenes/FestivalLandscape";
import Village from "./scenes/WinterVillage";
import Snow from "./scenes/ChristmasSnowfall";
import Effects from "./scenes/FestivalEffects";

// Decorative artwork must never take down the host application. An unknown
// scene ID throws while developing and degrades to nothing in production.
const warned = new Set();
function isDev() {
  try {
    return process.env.NODE_ENV !== "production";
  } catch {
    return false;
  }
}
function safeScene(scene) {
  try {
    return resolveScene(scene);
  } catch (error) {
    if (isDev()) throw error;
    if (!warned.has(scene) && warned.size < 100) {
      warned.add(scene);
      console.warn("[festive-scenes] " + error.message + ". Nothing rendered.");
    }
    return null;
  }
}

export function FestivalFooter({ scene, dark = false, interactive = true }) {
  const resolved = safeScene(scene);
  if (!resolved) return null;
  const [name, effect] = resolved;
  return (
    <Reactions
      scene={scene}
      effect={effect}
      dark={dark}
      interactive={interactive}
    >
      {isWinter(effect) ? (
        <Village interactive={interactive} season={effect} dark={dark} />
      ) : (
        <Landscape id={scene} effect={effect} name={name} dark={dark} />
      )}
    </Reactions>
  );
}

export function FestivalEffects({ scene, dark = false, interactive = true }) {
  const resolved = safeScene(scene);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAnimate(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  if (!animate || !resolved) return null;
  const [, effect] = resolved;
  return (
    <>
      {isWinter(effect) && (
        <Snow interactive={interactive} season={effect} dark={dark} />
      )}
      {effect !== "winter" && effect !== "advent" && (
        <Effects effect={effect} dark={dark} />
      )}
    </>
  );
}

import { festivals, seasons } from "./calendar.mjs";
import ui from "./Preview.module.css";
const choices = Object.entries(festivals).sort((a, b) =>
  a[1][0].localeCompare(b[1][0], "en"),
);
const ids = [...Object.keys(seasons), ...choices.map(([id]) => id)];

export function FestivalPreview({
  enabled = false,
  value,
  onChange,
  events = {},
  dark = false,
  canReplay = true,
  id = "preview-season",
}) {
  if (!enabled) return null;
  const step = (delta) => {
    const i = ids.indexOf(value);
    onChange(
      ids[
        i < 0
          ? delta > 0
            ? 0
            : ids.length - 1
          : (i + delta + ids.length) % ids.length
      ],
    );
  };
  return (
    <div
      role="group"
      aria-label="Festival preview"
      className={ui.controls}
      data-dark={dark}
    >
      <button
        type="button"
        aria-label="Previous scene"
        onClick={() => step(-1)}
      >
        ‹
      </button>
      <select
        id={id}
        aria-label="Preview scene"
        value={value}
        onChange={(e) => onChange(e.currentTarget.value)}
      >
        <option value="auto">
          {Object.keys(events).length ? "Automatic dates" : "Default scene"}
        </option>
        {value.includes("-") && !events[value] && (
          <option value={value}>Custom date</option>
        )}
        <optgroup label="Seasons">
          {Object.entries(seasons).map(([key, name]) => (
            <option key={key} value={key}>
              {name}
            </option>
          ))}
        </optgroup>
        {Object.keys(events).length > 0 && (
          <optgroup label="Festival dates · India">
            {Object.entries(events).map(([date, [name]]) => (
              <option key={date} value={date}>
                {date} · {name}
              </option>
            ))}
          </optgroup>
        )}
        <optgroup label="Individual festivals">
          {choices.map(([key, [name]]) => (
            <option key={key} value={key}>
              {name}
            </option>
          ))}
        </optgroup>
        <option value="off">Off</option>
      </select>
      <button type="button" aria-label="Next scene" onClick={() => step(1)}>
        ›
      </button>
      <button
        type="button"
        disabled={!canReplay}
        onClick={() => onChange(value)}
      >
        Replay
      </button>
    </div>
  );
}
function Demo({ scene, dark, pageEffects, interactive }) {
  const [value, set] = useState("auto");
  const [key, restart] = useState(0);
  const current = value === "auto" ? scene : value;
  return (
    <>
      <FestivalPreview
        enabled
        value={value}
        dark={dark}
        canReplay={value !== "off"}
        onChange={(v) => {
          set(v);
          restart((n) => n + 1);
        }}
      />
      {current !== "off" && (
        <FestivalScenes
          key={key}
          scene={current}
          dark={dark}
          interactive={interactive}
          pageEffects={pageEffects}
        />
      )}
    </>
  );
}
export function FestivalScenes({
  scene,
  dark = false,
  demo = false,
  enabled = true,
  interactive = true,
  pageEffects = true,
}) {
  if (!enabled || !safeScene(scene)) return null;
  if (demo)
    return (
      <Demo
        scene={scene}
        dark={dark}
        interactive={interactive}
        pageEffects={pageEffects}
      />
    );
  return (
    <>
      <FestivalFooter scene={scene} dark={dark} interactive={interactive} />
      {pageEffects && (
        <FestivalEffects scene={scene} dark={dark} interactive={interactive} />
      )}
    </>
  );
}
