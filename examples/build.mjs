import { build } from "esbuild";
import { copyFile } from "node:fs/promises";
await build({
  entryPoints: ["examples/gallery.jsx"],
  bundle: true,
  outfile: "demo/gallery.js",
  define: { "process.env.NODE_ENV": '"production"' },
});
await copyFile("examples/index.html", "demo/index.html");

await copyFile("examples/browser.html", "demo/browser.html");
await copyFile("dist/browser.js", "demo/browser.js");
await copyFile("dist/index.css", "demo/index.css");
