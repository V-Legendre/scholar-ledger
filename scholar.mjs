#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { lstat, mkdir, readFile, readdir, rename, unlink, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, isAbsolute, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { fileURLToPath } from "node:url";
import { parseFragment, serialize } from "parse5";

const env = process.env;
const defaults = join(homedir(), ".scholar-ledger");
const configFile = join(defaults, "config.json");
const config = await readFile(configFile, "utf8").then(JSON.parse, error => {
  if (error.code === "ENOENT") return {};
  throw error;
});
const homePath = env.SCHOLAR_HOME || config.home || defaults;
const root = env.SCHOLAR_LEDGER || config.ledger || fileURLToPath(new URL("../sre-ledger/", import.meta.url));
if (![homePath, root].every(p => typeof p === "string" && isAbsolute(p))) {
  throw new Error("Scholar Ledger : utiliser des chemins absolus pour home et ledger.");
}
const library = join(homePath, "studies");
const resource = name => readFile(new URL(name, import.meta.url), "utf8");
const fontRoot = new URL(".", import.meta.resolve("@fontsource/eb-garamond"));

async function garamond() {
  const license = await readFile(new URL("LICENSE", fontRoot), "utf8");
  const faces = await Promise.all([[400, "normal"], [400, "italic"], [600, "normal"]].map(async ([weight, style]) => {
    const file = new URL(`files/eb-garamond-latin-${weight}-${style}.woff2`, fontRoot);
    const data = await readFile(file, "base64");
    return `@font-face{font-family:"EB Garamond";font-weight:${weight};font-style:${style};src:url(data:font/woff2;base64,${data}) format("woff2")}`;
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
    if (!prefix && node.tagName === "div" && name === "tabindex" && value === "0") continue;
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

const localPath = /file:\/\/|\/(?:Users|home|private|tmp|var\/folders)\/|~\/|[a-z]:\\Users\\/i;

async function render(doc, sharing = false) {
  const heading = doc.match(/^\s*<title>([^<]+)<\/title>/);
  if (!heading) throw new Error("Le document doit commencer par <title>…</title>.");
  const title = parseFragment(heading[0].trim()).childNodes[0].childNodes[0]?.value?.trim();
  if (!title) throw new Error("Titre vide.");
  const fragment = parseFragment(doc.slice(heading[0].length), {
    onParseError: error => { throw new Error(`HTML invalide : ${error.code}`); },
  });
  fragment.childNodes.forEach(validate);
  if (sharing) {
    function inspect(node) {
      if (node.childNodes) {
        node.childNodes = node.childNodes.filter(child => child.nodeName !== "#comment");
        node.childNodes.forEach(inspect);
      }
      for (const text of [node.value, ...(node.attrs ?? []).map(a => a.value)]) {
        if (text && localPath.test(text)) {
          throw new Error("Chemin local dans le rendu : corriger la note avant partage.");
        }
      }
    }
    inspect(fragment);
    inspect({ value: title });
  }
  return { title, html: await page(title, serialize(fragment), sharing ? "note" : "personal") };
}

async function page(title, article, kind = "personal") {
  const [layout, style, symbols, fonts] = await Promise.all([
    resource("layout.html"), resource("ledger.css"), resource("symbols.svg"), garamond(),
  ]);
  const parts = { title: escape(title), fonts, style, symbols, article };
  const template = kind !== "personal" ? layout
    .replace("default-src 'none';", "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'; worker-src 'self' blob:;")
    .replace("style-src 'unsafe-inline'", "style-src 'unsafe-inline' 'self'")
    .replace("</style>", `</style><link rel="stylesheet" href="site.css"><script type="module" src="site.js"></script>`)
    .replace("<b>Scholar Ledger</b>", `<b><a href="./">SRE Ledger</a></b>`)
    .replace("</header>", `<button type="button" id="search">Rechercher… <kbd>⌘ K</kbd></button></header>`)
    .replace("<main>", kind === "index" ? "<main data-pagefind-ignore>" : "<main data-pagefind-body>")
    : layout;
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => parts[key]);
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

function origin(link) {
  const match = /^t3-thread:\/\/v2\/([^/?#]+)\/([^/?#]+)$/.exec(link);
  if (!match) throw new Error("Lien de fil T3 invalide.");
  const [environmentId, threadId] = match.slice(1).map(decodeURIComponent);
  if ([environmentId, threadId].some(id => !id.trim() || /[\x00-\x1f]/.test(id))) {
    throw new Error("Identifiant de fil T3 invalide.");
  }
  return { environmentId, threadId };
}

async function create(title, source) {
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
      ...source };
    const doc = `<title>${escape(title)}</title>\n<h1>${escape(title)}</h1>\n`;
    await writeFile(files.source, doc, { flag: "wx" });
    await save(files.index, (await render(doc)).html);
    await save(files.meta, json(data));
    console.log(files.source);
    return;
  }
}

const catalog = join(root, "ledger.json");
const home = join(root, "index.html");
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;

const sections = ["Incidents", "RFC", "Architecture", "TIL"];
function publicEntry({ id, title, section, labels, published = new Date().toISOString().slice(0, 10) }) {
  if (!sections.includes(section)) throw new Error(`Rubrique attendue : ${sections.join(", ")}.`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(published)) throw new Error("Date de publication invalide.");
  if (typeof id !== "string" || !uuid.test(id) || !Array.isArray(labels) || !labels.length ||
      ![title, section, ...labels].every(s => typeof s === "string" && s.trim() && !localPath.test(s) && !/[\x00-\x1f]/.test(s))) {
    throw new Error("Classement invalide : titre, rubrique et labels obligatoires.");
  }
  return { id, title, section, labels: [...new Set(labels.map(s => s.trim()))], published };
}

async function entries() {
  if (!await stat(catalog)) return [];
  await regular(catalog);
  return JSON.parse(await readFile(catalog, "utf8")).map(publicEntry);
}

function run(cmd, ...args) {
  return execFileSync(cmd, args, {
    cwd: root, encoding: "utf8", env: { ...env, GH_HOST: "github.com" },
  }).trim();
}

function pagesURL() {
  if (run("git", "rev-parse", "--show-prefix") || run("git", "branch", "--show-current") !== "main" ||
      !/^(?:git@github\.com:|https:\/\/github\.com\/)ouihelp-tech\/sre-ledger(?:\.git)?$/.test(run("git", "remote", "get-url", "origin"))) {
    throw new Error("Utiliser la racine du clone ouihelp-tech/sre-ledger sur main.");
  }
  const site = JSON.parse(run("gh", "api", "--hostname", "github.com", "repos/ouihelp-tech/sre-ledger/pages"));
  if (site.public !== false || (site.build_type !== "workflow" && (site.source?.branch !== "main" || site.source.path !== "/")) ||
      !site.html_url?.startsWith("https://")) throw new Error("Pages privé sur main:/ non confirmé.");
  return new URL(site.html_url.replace(/\/?$/, "/"));
}

async function navigation(notes) {
  const links = sections.map(s => `<a href="?section=${s}">${s}</a>`);
  const months = new Map();
  for (const n of [...notes].reverse().sort((a,b) => b.published.localeCompare(a.published))) {
    const date = new Date(n.published);
    const format = options => date.toLocaleDateString("fr-FR", { ...options, timeZone: "UTC" });
    const month = format({ month: "long", year: "numeric" });
    if (!months.has(month)) months.set(month, []);
    const labels = n.labels.map(l => `<a href="?label=${encodeURIComponent(l)}">${escape(l)}</a>`);
    months.get(month).push(`<div class="entry"><time datetime="${n.published}">${format({day:"numeric",month:"short"})}</time>
      <div><a href="${n.id}.html">${escape(n.title)}</a><div class="labels">${labels.join(" · ")}</div></div>
      <a class="caps" href="?section=${n.section}">${n.section}</a></div>`);
  }
  const groups = [...months].map(([month, rows]) => `<section><h2>${month}</h2>${rows.join("")}</section>`);
  return page("SRE Ledger", `<!-- scholar:ledger --><h1>Sommaire</h1>
    <nav id="sections"><a href="./">Toutes les notes</a> · ${links.join(" · ")}</nav>
    <p id="filter"></p>${groups.join("")}<p id="empty" ${notes.length ? "hidden" : ""}>Aucune note pour le moment.</p>`, "index");
}

async function share(command, id, args) {
  const publish = command === "publish";
  const { values } = parseArgs({ args, options: {
    json: { type: "boolean" }, apply: { type: "boolean" }, push: { type: "boolean" },
    ...(publish && { section: { type: "string" }, label: { type: "string", multiple: true } }),
  } });
  const files = await load(id);
  const base = pagesURL();
  if (values.push) {
    if (!values.apply) throw new Error("--push nécessite --apply.");
    if (run("git", "status", "--porcelain") ||
        run("git", "remote", "get-url", "--push", "--all", "origin") !== run("git", "remote", "get-url", "origin") ||
        run("git", "ls-remote", "origin", "refs/heads/main").split("\t")[0] !== run("git", "rev-parse", "HEAD")) {
      throw new Error("Vérifier le clone SRE Ledger : main doit être propre, synchronisée et sans redirection de push.");
    }
  }
  const notes = await entries();
  const key = files.data.shareId ?? randomUUID();
  if (typeof key !== "string" || !uuid.test(key)) throw new Error("Identifiant partagé invalide.");
  const current = notes.find(n => n.id === key);
  if (!publish && !current) throw new Error("Note absente du ledger local.");
  const output = join(root, `${key}.html`);
  const url = new URL(`${key}.html`, base).href;
  const next = notes.filter(n => n.id !== key);
  let doc, entry;
  if (publish) {
    await regular(files.source);
    doc = await render(await readFile(files.source, "utf8"), true);
    if (values.apply || values.section || values.label) {
      entry = publicEntry({ id: key, title: doc.title, section: values.section, labels: values.label, published: current?.published });
      next.push(entry);
    }
  }
  if (!values.apply) {
    return process.stdout.write(json({ command, id, title: doc?.title ?? current.title, current, catalog: notes,
      proposal: entry, sections, apply: false }));
  }
  if (await stat(home)) {
    await regular(home);
    if (!await stat(catalog) || !(await readFile(home, "utf8")).includes("<!-- scholar:ledger -->")) {
      throw new Error("Index existant non reconnu ou modifié.");
    }
  }
  if (current) await regular(output);
  else if (await stat(output)) throw new Error("Destination déjà occupée.");
  const marker = join(root, ".nojekyll");
  if (await stat(marker)) await regular(marker);
  else await save(marker, "");
  if (publish) {
    await save(files.meta, json({ ...files.data, shareId: key, shareUrl: url }));
    await save(output, doc.html);
  } else await unlink(output);
  await save(catalog, json(next));
  await save(home, await navigation(next));
  const result = { id, status: publish ? "shared-local" : "personal", url: publish ? url : null };
  if (values.push) {
    const paths = [".nojekyll", "index.html", "ledger.json", `${key}.html`];
    run("git", "add", "--", ...paths);
    if (run("git", "diff", "--cached", "--name-only", "--", ...paths)) {
      run("git", "commit", "--only", "-m", `${command}: ${key}`, "--", ...paths);
      if (pagesURL().href !== base.href) throw new Error("Configuration Pages modifiée, envoi interrompu.");
      run("git", "push", "--no-follow-tags", "origin", "HEAD:refs/heads/main");
      result.commit = run("git", "rev-parse", "HEAD");
      result.status = "pushed";
    } else result.status = "unchanged";
  }
  console.log(values.json ? json(result).trim() : `${id}\t${result.status}\t${result.url ?? ""}`);
}

async function main([command, arg, destination, ...extra]) {
  if (command === "shared" && arg === "--json" && !destination) {
    await regular(catalog);
    return process.stdout.write(json(await entries()));
  }
  if (command === "link" && arg && destination && !extra.length) {
    if (!(await stat(library))?.isDirectory()) throw new Error("Bibliothèque non sûre.");
    const files = await load(arg);
    await save(files.meta, json({ ...files.data, ...origin(destination) }));
    return;
  }
  if (command === "config" && !arg) return console.log(json({ home: homePath, ledger: root }).trim());
  if (command === "path" && arg && !destination) return console.log((await load(arg)).source);
  if (command === "init-ledger" && !arg) {
    if (await stat(home) || await stat(catalog)) throw new Error("Sommaire déjà présent.");
    await writeFile(home, await navigation([]), { flag: "wx" });
    await writeFile(catalog, json([]), { flag: "wx" });
    return;
  }
  if (["publish", "unpublish"].includes(command) && arg) {
    return share(command, arg, destination ? [destination, ...extra] : []);
  }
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
  const states = { archive: "archived", trash: "trash", restore: "active" };
  if ((destination !== undefined && (command !== "new" || extra.length)) || !(["new", "list", "build", "open"].includes(command) || Object.hasOwn(states, command))
      || (command === "list" ? arg !== undefined && arg !== "--json" : !arg)) {
    throw new Error('Usage : scholar new "Titre" | list [--json] | archive|trash|restore <id> | build <id> | build source.html [dossier] | open <id> | publish <id> [--section S --label L… --apply [--push]] [--json] | unpublish <id> [--apply [--push]] [--json]');
  }
  await mkdir(library, { recursive: true, mode: 0o700 });
  if (!(await stat(library)).isDirectory()) throw new Error("Bibliothèque non sûre.");
  if (command === "new") return create(arg.trim(), destination ? origin(destination) : {
    threadId: env.T3CODE_THREAD_ID || env.CODEX_THREAD_ID,
    environmentId: env.T3CODE_ENVIRONMENT_ID,
  });
  if (command === "list") {
    const studies = [];
    for (const entry of await readdir(library, { withFileTypes: true })) {
      if (!entry.isDirectory() || !idPattern.test(entry.name)) continue;
      if (!(await stat(paths(entry.name).meta))) continue;
      studies.push((await load(entry.name)).data);
    }
    studies.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const shared = studies.some(s => s.shareId) && await stat(catalog) ? await entries() : null;
    for (const study of studies) {
      study.status = study.shareId && !shared ? "unknown" :
        shared?.some(n => n.id === study.shareId) ? "shared-local" : "personal";
      study.url = study.status === "shared-local" ? study.shareUrl ?? null : null;
    }
    if (arg) process.stdout.write(json(studies));
    else for (const study of studies) console.log(`${study.id}\t${study.title}\t${study.status}\t${study.url ?? ""}\t${study.state ?? "active"}`);
    return;
  }
  const files = await load(arg);
  if (Object.hasOwn(states, command)) {
    await save(files.meta, json({ ...files.data, state: states[command] }));
    return;
  }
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
