import { festivals, seasons, resolveScene } from "../src/calendar.mjs";
import { writeFile } from "node:fs/promises";
let text =
  "# Scene catalog\n\nUse these IDs in FestivalScenes or mountFestiveScenes. Choosing an ID directly works without panchanga. Set demo to true to browse all 65 scenes. See the [framework examples](FRAMEWORKS.md) and [controls](USAGE.md).\n";
for (const [name, list] of Object.entries({
  Seasons: seasons,
  Festivals: festivals,
})) {
  text += "\n## " + name + "\n\n| Scene | ID |\n| --- | --- |\n";
  for (const id of Object.keys(list).sort((a, b) =>
    resolveScene(a)[0].localeCompare(resolveScene(b)[0], "en"),
  ))
    text += "| " + resolveScene(id)[0] + " | `" + id + "` |\n";
}
await writeFile("docs/SCENES.md", text);
