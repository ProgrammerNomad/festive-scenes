export * from "./calendar/festivalCalendar.mjs";
export { festivals, sceneFor } from "./calendar/festivalScenes.mjs";
import { festivals, sceneFor } from "./calendar/festivalScenes.mjs";
import { seasons, isWinter, eventAt } from "./calendar/festivalCalendar.mjs";
export function sceneAt(date, annual) {
  const [title, effect] = eventAt(date, annual);
  return isWinter(effect) ? effect : sceneFor(title, effect) || effect;
}
export function resolveScene(scene) {
  if (Object.hasOwn(festivals, scene)) return festivals[scene];
  if (Object.hasOwn(seasons, scene)) return [seasons[scene], scene];
  throw new RangeError("Unknown festive scene: " + scene);
}
