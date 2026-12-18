import { festivals, seasons, resolveScene } from "../src/calendar.mjs";
import { writeFile } from "node:fs/promises";
let text =
  "# Scene catalog\n\nPass the ID to either React component. The gallery includes every entry.\n";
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
