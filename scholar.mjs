#!/usr/bin/env node
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { basename, resolve } from "node:path";

const resource = name => readFile(new URL(name, import.meta.url), "utf8");
const [command, source, destination] = process.argv.slice(2);
if (command !== "build" || !source?.endsWith(".html")) {
  console.error("Usage : node scholar.mjs build source.html [dossier de sortie]");
  process.exit(1);
}
const [layout, style, symbols, doc] = await Promise.all([
  resource("layout.html"), resource("ledger.css"), resource("symbols.svg"),
  readFile(source, "utf8"),
]);
const heading = doc.match(/^\s*<title>([^<]+)<\/title>/);
if (!heading) throw new Error("Le document doit commencer par <title>…</title>.");
const parts = { title: heading[1], style, symbols, article: doc.slice(heading[0].length).trim() };
const html = layout.replace(/\{\{(\w+)\}\}/g, (_, key) => parts[key]);
const output = resolve(destination ?? "dist", basename(source));
if (output === resolve(source)) throw new Error("Choisir un dossier distinct de la source.");
await mkdir(destination ?? "dist", { recursive: true });
await writeFile(output, html);
console.log(output);
