import type { Scene } from "./calendar.js";
export interface SceneOptions {
  scene: Scene;
  interactive?: boolean;
  dark?: boolean;
  enabled?: boolean;
  pageEffects?: boolean;
  demo?: boolean;
}
export function mountFestiveScenes(
  element: Element,
  options: SceneOptions,
): { update(patch: Partial<SceneOptions>): void; destroy(): void };
