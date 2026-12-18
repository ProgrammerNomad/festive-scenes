import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { festivals, seasons } from "./src/calendar.mjs";
import { appendFile, copyFile, rm, writeFile } from "node:fs/promises";

// Start from an empty dist so a renamed or dropped artifact from an earlier
// build can never survive into the published tarball.
const root = fileURLToPath(new URL(".", import.meta.url));
const local = (path) => new URL(path, import.meta.url);
await rm(local("./dist/"), { recursive: true, force: true });

// src/index.jsx imports ./calendar.mjs relatively so the source stays
// resolvable without package self-reference. The built bundle still points at
// the separate dist/calendar.js chunk rather than inlining a second copy.
const calendarChunk = {
  name: "calendar-chunk",
  setup(builder) {
    builder.onResolve({ filter: /^\.\/calendar\.mjs$/ }, () => ({
      path: "./calendar.js",
      external: true,
    }));
  },
};
for (const [name, path] of Object.entries({
  calendar: "calendar.mjs",
  india: "calendar/indiaFestivals.mjs",
  index: "index.jsx",
})) {
  await build({
    absWorkingDir: root,
    entryPoints: ["src/" + path],
    outfile: "dist/" + name + ".js",
    bundle: true,
    jsx: "automatic",
    loader: { ".js": "jsx" },
    format: "esm",
    target: "es2020",
    external: ["react", "panchanga"],
    // Without this esbuild inlines its own default for process.env.NODE_ENV and
    // the development branch gets baked in. Defining it to itself keeps the
    // expression intact so the consumer's bundler decides.
    define: { "process.env.NODE_ENV": "process.env.NODE_ENV" },
    plugins: name === "index" ? [calendarChunk] : [],
    banner: name === "index" ? { js: '"use client";' } : {},
    minifyWhitespace: true,
    minifySyntax: true,
  });
  await copyFile(
    local("src/" + name + ".d.ts"),
    local("dist/" + name + ".d.ts"),
  );
}

for (const [name, items] of Object.entries({
  Festival: festivals,
  Season: seasons,
}))
  await appendFile(
    local("dist/calendar.d.ts"),
    "export type " +
      name +
      "=" +
      Object.keys(items)
        .map((x) => JSON.stringify(x))
        .join("|") +
      ";\n",
  );

// The browser bundle is standalone, so it inlines the calendar and Preact. Its
// stylesheet is byte for byte the one index.css already ships and is not
// reachable through "exports", so only the script is written to disk.
const browser = await build({
  absWorkingDir: root,
  entryPoints: ["src/browser.jsx"],
  outfile: "dist/browser.js",
  bundle: true,
  format: "esm",
  target: "es2020",
  jsx: "automatic",
  loader: { ".js": "jsx" },
  alias: {
    "react/jsx-runtime": "preact/jsx-runtime",
    react: "preact/compat",
  },
  // Prebuilt for consumers with no bundler to substitute the value.
  define: { "process.env.NODE_ENV": '"production"' },
  minifySyntax: true,
  minifyWhitespace: true,
  write: false,
});
for (const file of browser.outputFiles)
  if (file.path.endsWith(".js")) await writeFile(file.path, file.contents);
await copyFile(local("src/browser.d.ts"), local("dist/browser.d.ts"));
await copyFile(
  local("node_modules/preact/LICENSE"),
  local("dist/PREACT-LICENSE.txt"),
);
