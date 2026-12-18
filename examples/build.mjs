import { build } from "esbuild";
import { copyFile, readFile, writeFile } from "node:fs/promises";
await build({
  entryPoints: ["examples/gallery.jsx"],
  bundle: true,
  outfile: "demo/gallery.js",
  define: { "process.env.NODE_ENV": '"production"' },
});
await copyFile("examples/index.html", "demo/index.html");

// demo/ is flat: browser.js and index.css sit beside the page there.
await writeFile(
  "demo/browser.html",
  (await readFile("examples/browser.html", "utf8")).replaceAll(
    "../dist/",
    "./",
  ),
);
await copyFile("dist/browser.js", "demo/browser.js");
await copyFile("dist/index.css", "demo/index.css");
