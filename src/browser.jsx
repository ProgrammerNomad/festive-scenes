import { render } from "preact";
import { FestivalScenes } from "./index.jsx";
export function mountFestiveScenes(element, options) {
  if (element?.nodeType !== 1)
    throw new TypeError("Provide a dedicated DOM element");
  let current,
    disposed = false;
  function update(patch) {
    if (disposed) throw new Error("Scene has been destroyed");
    const next = { ...current, ...patch };
    // Let FestivalScenes handle invalid IDs, including recovery on the next update.
    render(<FestivalScenes {...next} />, element);
    current = next;
  }
  update(options);
  return {
    update,
    destroy() {
      if (!disposed) render(null, element);
      disposed = true;
    },
  };
}
