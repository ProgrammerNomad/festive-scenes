import type { ReactElement } from "react";
import type { Scene } from "./calendar.js";
export type SceneProps = {
  scene: Scene;
  interactive?: boolean;
  dark?: boolean;
};
export function FestivalFooter(props: SceneProps): ReactElement | null;
export function FestivalEffects(props: SceneProps): ReactElement | null;

import type { SceneOptions } from "./browser.js";
import type { Annual } from "./calendar.js";
export function FestivalScenes(props: SceneOptions): ReactElement | null;
export function FestivalPreview(props: {
  enabled?: boolean;
  value: string;
  onChange: (value: string) => void;
  events?: Annual;
  dark?: boolean;
  canReplay?: boolean;
  id?: string;
}): ReactElement | null;
