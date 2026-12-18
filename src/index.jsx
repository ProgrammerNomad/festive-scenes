import { useEffect, useState } from "react";
import { resolveScene, isWinter } from "@nomadprogrammer/festive-scenes/calendar";
import Landscape from "./scenes/FestivalLandscape";
import Village from "./scenes/WinterVillage";
import Snow from "./scenes/ChristmasSnowfall";
import Effects from "./scenes/FestivalEffects";

export function FestivalFooter({ scene, dark = false }) {
  const [name, effect] = resolveScene(scene);
  return isWinter(effect) ? (
    <Village season={effect} dark={dark} />
  ) : (
    <Landscape id={scene} effect={effect} name={name} dark={dark} />
  );
}

export function FestivalEffects({ scene, dark = false }) {
  const [, effect] = resolveScene(scene);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAnimate(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  if (!animate) return null;
  return (
    <>
      {isWinter(effect) && <Snow season={effect} dark={dark} />}
      {effect !== "winter" && effect !== "advent" && (
        <Effects effect={effect} dark={dark} />
      )}
    </>
  );
}
