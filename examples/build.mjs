import { build } from "esbuild";
import { copyFile } from "node:fs/promises";
await build({
  entryPoints: ["examples/gallery.jsx"],
  bundle: true,
  outfile: "demo/gallery.js",
  define: { "process.env.NODE_ENV": '"production"' },
});
await copyFile("examples/index.html", "demo/index.html");
