// node build.mjs -> dist/  (no dependencies)
// Assembles site/shell.html + site/data.js + site/worlds/*.html into one page and copies public/.
// Each world is a fragment: optional "<!-- fonts: ... -->" line, <style>, <div class="app">, <script> (a function body
// that receives root, ABG, host and returns { destroy, goAgent }). Worlds are mounted in a Shadow DOM, so their CSS is isolated.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const site = (f) => path.join(here, "site", f);
const out = path.join(here, "dist");
const WORLDS = ["d1", "d2", "d3", "d4", "d5"];

let shell = fs.readFileSync(site("shell.html"), "utf8");
const data = fs.readFileSync(site("data.js"), "utf8");
const fonts = new Set(["Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700", "DM+Sans:ital,wght@0,400;0,500;0,700;1,400"]);
let templates = "", mounts = "", failed = false;

for (const id of WORLDS) {
  let frag = fs.readFileSync(site(`worlds/${id}.html`), "utf8");
  const fm = frag.match(/<!--\s*fonts:\s*([^>]*?)\s*-->/);
  if (fm) { fm[1].trim().split("&family=").forEach((f) => fonts.add(f)); frag = frag.replace(fm[0], ""); }
  const body = [...frag.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("\n;\n");
  const markup = frag.replace(/<script>[\s\S]*?<\/script>/g, "");
  const css = [...markup.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
  const problems = [];
  try { new Function("root", "ABG", "host", body); } catch (e) { problems.push("script syntax: " + e.message); }
  if (/\d(vw|vh|dvh|svh|lvh|vmin|vmax)\b/.test(css)) problems.push("viewport units (the stage is a container: use cqw/cqh or %)");
  if (/position\s*:\s*fixed/.test(css)) problems.push("position:fixed (use absolute inside .app)");
  if (/\bdocument\.(querySelector|getElementById|getElementsBy|body)/.test(body)) problems.push("script reaches into document (use root)");
  console.log(`${id}: ${(Buffer.byteLength(frag) / 1024).toFixed(1)} KB` + (problems.length ? "  FAIL\n  - " + problems.join("\n  - ") : "  ok"));
  if (problems.length) failed = true;
  templates += `<template id="tpl-${id}"><style>[hidden]{display:none!important}</style>${markup}</template>\n`;
  mounts += `M["${id}"]=function(root,ABG,host){\n${body}\n};\n`;
}

const fontLink = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${[...fonts].join("&family=")}&display=swap">`;
shell = shell.replace("<!--FONTS-->", () => fontLink).replace("<!--TEMPLATES-->", () => templates)
  .replace("/*DATA*/", () => data).replace("/*MOUNTS*/", () => mounts);

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(here, "public"), out, { recursive: true });
fs.writeFileSync(path.join(out, "index.html"), shell);
console.log(`dist/index.html ${(Buffer.byteLength(shell) / 1024).toFixed(0)} KB`);
process.exit(failed ? 1 : 0);
