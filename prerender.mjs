// Puts the rendered page into dist/index.html, so it shows before any JavaScript runs.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { render } from "./dist-ssr/entry-server.js";

const html = readFileSync("dist/index.html", "utf8");
if (!html.includes("<!--app-->")) throw new Error("dist/index.html has no <!--app--> marker");
writeFileSync("dist/index.html", html.replace("<!--app-->", () => render()));
rmSync("dist-ssr", { recursive: true });
