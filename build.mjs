import { build } from "esbuild";
import { festivals, seasons } from "./src/calendar.mjs";
import { appendFile, copyFile } from "node:fs/promises";
for (const [name, path] of Object.entries({
  calendar: "calendar.mjs",
  india: "calendar/indiaFestivals.mjs",
  index: "index.jsx",
})) {
  await build({
    entryPoints: ["src/" + path],
    outfile: "dist/" + name + ".js",
    bundle: true,
    jsx: "automatic",
    loader: { ".js": "jsx" },
    format: "esm",
    target: "es2020",
    external: ["react", "panchanga", "@nomadprogrammer/festive-scenes/calendar"],
    banner: name === "index" ? { js: '"use client";' } : {},
    minifyWhitespace: true,
    minifySyntax: true,
  });
  await copyFile("src/" + name + ".d.ts", "dist/" + name + ".d.ts");
}

for (const [name, items] of Object.entries({
  Festival: festivals,
  Season: seasons,
}))
  await appendFile(
    "dist/calendar.d.ts",
    "export type " +
      name +
      "=" +
      Object.keys(items)
        .map((x) => JSON.stringify(x))
        .join("|") +
      ";\n",
  );
