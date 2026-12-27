// Writes each page as an HTML file, so it shows before any JavaScript runs. GitHub Pages serves
// download.html at /download, and 404.html for addresses that don't exist.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { render } from "./dist-ssr/entry-server.js";

const SITE = "https://lynxlang.dev";
const pages = [
  { file: "index.html", page: "home", path: "/", title: "Lynx: a native, null-safe programming language", about: "Lynx is a statically typed language that compiles to native code. It reads like Java, is shaped like C#, and imports like JavaScript." },
  { file: "download.html", page: "download", path: "/download", title: "Download Lynx", about: "Get the Lynx toolchain for Windows, macOS and Linux: the compiler, the Den package manager and the language server. How to install, check and remove it, and the code signing policy." },
  { file: "404.html", page: null, path: null, title: "Page not found, Lynx", about: "There is no page at this address." },
];

const template = readFileSync("dist/index.html", "utf8");
const root = '<div id="root"><!--app--></div>';
for (const marker of ["<!--head-->", root]) if (!template.includes(marker)) throw new Error(`dist/index.html has no ${marker}`);
const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
for (const { file, page, path, title, about } of pages) {
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${esc(about)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(about)}" />`,
    `<meta property="og:type" content="website" />`,
    ...(path === null ? [`<meta name="robots" content="noindex" />`] : [`<meta property="og:url" content="${SITE}${path}" />`, `<link rel="canonical" href="${SITE}${path}" />`]),
  ].join("\n    ");
  writeFileSync(`dist/${file}`, template.replace("<!--head-->", () => head).replace(root, () => `<div id="root" data-page="${page ?? ""}">${render(page)}</div>`));
}
rmSync("dist-ssr", { recursive: true });
