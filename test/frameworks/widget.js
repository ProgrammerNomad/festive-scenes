import { mountFestiveScenes } from "@nomadprogrammer/festive-scenes/browser";
import "@nomadprogrammer/festive-scenes/styles.css";
export function attach(host) {
  const widget = mountFestiveScenes(host, {
    scene: "diwali",
    dark: false,
    demo: true,
  });
  const change = (e) => widget.update(e.detail);
  window.addEventListener("widget", change);
  window.addEventListener(
    "unmount",
    () => {
      window.removeEventListener("widget", change);
      widget.destroy();
    },
    { once: true },
  );
  return () => {
    window.removeEventListener("widget", change);
    widget.destroy();
  };
}
