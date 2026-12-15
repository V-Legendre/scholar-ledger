#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { lstat, mkdir, readFile, readdir, rename, unlink, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, join, resolve } from "node:path";
import { parseFragment, serialize } from "parse5";

const env = process.env;
const library = resolve(env.SCHOLAR_HOME || join(homedir(), ".scholar-ledger"), "studies");
const resource = name => readFile(new URL(name, import.meta.url), "utf8");
const fontRoot = new URL(".", import.meta.resolve("@fontsource/eb-garamond"));

async function garamond() {
  const license = await readFile(new URL("LICENSE", fontRoot), "utf8");
  const faces = await Promise.all(["normal", "italic"].map(async style => {
    const file = new URL(`files/eb-garamond-latin-400-${style}.woff2`, fontRoot);
    const data = await readFile(file, "base64");
    return `@font-face{font-family:"EB Garamond";font-style:${style};src:url(data:font/woff2;base64,${data}) format("woff2")}`;
  }));
  return `/* ${license} */\n${faces.join("\n")}`;
}
const escape = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const tags = new Set(`article section nav header footer aside div span p h1 h2 h3 h4 h5 h6
  a em strong b i u s small sup sub mark code pre kbd samp var abbr cite q blockquote br hr
  ul ol li dl dt dd time details summary table caption colgroup col thead tbody tfoot tr th td
  figure figcaption svg title desc g use path rect circle ellipse line polyline polygon text tspan`.split(/\s+/));
const attributes = new Set(`class id lang dir title role colspan rowspan scope datetime start open
  viewBox x y x1 y1 x2 y2 width height rx ry cx cy r d points transform text-anchor font-style
  font-size font-weight stroke-width stroke-dasharray stroke-linecap stroke-linejoin opacity dx dy`.split(/\s+/));

function validate(node) {
  if (!node.tagName) return;
  if (!tags.has(node.tagName)) throw new Error(`Balise interdite : ${node.tagName}`);
  for (const { name, value, prefix } of node.attrs) {
    if (!prefix && (attributes.has(name) || /^aria-[a-z-]+$/.test(name))) continue;
    const local = /^#[\w.:-]+$/.test(value);
    if (name === "href" && !prefix) {
      if (node.tagName === "use" && local) continue;
      if (node.tagName === "a" && (local || /^https?:\/\/\S+$/i.test(value))) continue;
    }
    if (/^marker-(start|mid|end)$/.test(name) && /^url\(#[\w.:-]+\)$/.test(value)) continue;
    if (/^(fill|stroke)$/.test(name) && /^#?[\w-]+$/.test(value)) continue;
    throw new Error(`Attribut ou ressource interdite : ${node.tagName}.${name}`);
  }
  if (node.tagName === "a" && node.attrs.some(a => a.name === "href" && /^https?:/i.test(a.value))) {
    node.attrs.push({ name: "target", value: "_blank" }, { name: "rel", value: "noopener noreferrer" });
  }
  node.childNodes.forEach(validate);
}

async function render(doc) {
  const heading = doc.match(/^\s*<title>([^<]+)<\/title>/);
  if (!heading) throw new Error("Le document doit commencer par <title>…</title>.");
  const title = parseFragment(heading[0].trim()).childNodes[0].childNodes[0]?.value?.trim();
  if (!title) throw new Error("Titre vide.");
  const fragment = parseFragment(doc.slice(heading[0].length), {
    onParseError: error => { throw new Error(`HTML invalide : ${error.code}`); },
  });
  fragment.childNodes.forEach(validate);
  const [layout, style, symbols, fonts] = await Promise.all([
    resource("layout.html"), resource("ledger.css"), resource("symbols.svg"), garamond(),
  ]);
  const parts = { title: escape(title), fonts, style, symbols, article: serialize(fragment) };
  return { title, html: layout.replace(/\{\{(\w+)\}\}/g, (_, key) => parts[key]) };
}

async function stat(path) {
  try { return await lstat(path); }
  catch (error) { if (error.code !== "ENOENT") throw error; }
}

async function regular(path) {
  const info = await stat(path);
  if (!info?.isFile()) throw new Error(`Fichier absent ou non ordinaire : ${path}`);
  return info;
}

async function save(path, text, source) {
  const old = await stat(path);
  if (old && (!old.isFile() || (source && old.dev === source.dev && old.ino === source.ino))) {
    throw new Error(`Destination non sûre : ${path}`);
  }
  const tmp = `${path}.${randomUUID()}`;
  await writeFile(tmp, text, { flag: "wx" });
  try { await rename(tmp, path); }
  catch (error) {
    await unlink(tmp);
    throw error;
  }
}

function paths(id) {
  if (!idPattern.test(id)) throw new Error("Identifiant invalide.");
  const dir = join(library, id);
  return { dir, meta: join(dir, "study.json"), source: join(dir, "source.html"), index: join(dir, "index.html") };
}

async function load(id) {
  const files = paths(id);
  if (!(await stat(files.dir))?.isDirectory()) throw new Error(`Étude introuvable : ${id}`);
  await regular(files.meta);
  const data = JSON.parse(await readFile(files.meta, "utf8"));
  if (data.id !== id || typeof data.title !== "string") throw new Error(`Métadonnées invalides : ${id}`);
  return { ...files, data };
}

function project() {
  try {
    return execFileSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch { return process.cwd(); }
}

const json = value => JSON.stringify(value, null, 2) + "\n";

async function create(title) {
  if (!title || /[\x00-\x1f]/.test(title)) throw new Error("Titre invalide.");
  const slug = title.normalize("NFD").toLowerCase().replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-").slice(0, 80).replace(/^-|-$/g, "") || "etude";
  for (let n = 1; ; n++) {
    const id = n === 1 ? slug : `${slug}-${n}`;
    const files = paths(id);
    try { await mkdir(files.dir, { mode: 0o700 }); }
    catch (error) { if (error.code === "EEXIST") continue; throw error; }
    const createdAt = new Date().toISOString();
    const data = { id, title, createdAt, updatedAt: createdAt, project: project(),
      threadId: env.T3CODE_THREAD_ID || env.CODEX_THREAD_ID,
      environmentId: env.T3CODE_ENVIRONMENT_ID };
    const doc = `<title>${escape(title)}</title>\n<h1>${escape(title)}</h1>\n`;
    await writeFile(files.source, doc, { flag: "wx" });
    await save(files.index, (await render(doc)).html);
    await save(files.meta, json(data));
    console.log(files.source);
    return;
  }
}

async function main([command, arg, destination, ...extra]) {
  if (!extra.length && command === "build" && arg?.endsWith(".html")) {
    const info = await regular(arg);
    const { html } = await render(await readFile(arg, "utf8"));
    const output = resolve(destination ?? "dist", basename(arg));
    await mkdir(destination ?? "dist", { recursive: true });
    if ((await stat(output))?.isFile() && /^\s*<title>/i.test(await readFile(output, "utf8"))) {
      throw new Error(`Impossible d’écraser une source : ${output}`);
    }
    await save(output, html, info);
    return console.log(output);
  }
  if (destination !== undefined || !["new", "list", "build", "open"].includes(command)
      || (command === "list" ? arg !== undefined && arg !== "--json" : !arg)) {
    throw new Error('Usage : scholar new "Titre" | list [--json] | build <id> | build source.html [dossier] | open <id>');
  }
  await mkdir(library, { recursive: true, mode: 0o700 });
  if (!(await stat(library)).isDirectory()) throw new Error("Bibliothèque non sûre.");
  if (command === "new") return create(arg.trim());
  if (command === "list") {
    const studies = [];
    for (const entry of await readdir(library, { withFileTypes: true })) {
      if (!entry.isDirectory() || !idPattern.test(entry.name)) continue;
      if (!(await stat(paths(entry.name).meta))) continue;
      studies.push((await load(entry.name)).data);
    }
    studies.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    if (arg) process.stdout.write(json(studies));
    else for (const study of studies) console.log(`${study.id}\t${study.title}`);
    return;
  }
  const files = await load(arg);
  if (command === "open") {
    await regular(files.index);
    const opener = { darwin: "open", win32: "explorer.exe" }[process.platform] ?? "xdg-open";
    execFileSync(opener, [files.index]);
  } else {
    const info = await regular(files.source);
    const { title, html } = await render(await readFile(files.source, "utf8"));
    await save(files.index, html, info);
    await save(files.meta, json({ ...files.data, title, updatedAt: new Date().toISOString() }), info);
  }
  console.log(files.index);
}

main(process.argv.slice(2)).catch(error => {
  console.error(`scholar : ${error.message}`);
  process.exitCode = 1;
});
