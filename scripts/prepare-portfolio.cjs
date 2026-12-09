const fs = require("node:fs/promises");
const path = require("node:path");
const yaml = require("js-yaml");
const { marked } = require("marked");
const sharp = require("sharp");

const publicDir = path.resolve(__dirname, "../public");
const projectRoot = path.join(publicDir, "images/projects");
const outputRoot = path.join(publicDir, "portfolio-media");
const manifestPath = path.resolve(__dirname, "../src/generated/projects.json");
const numericOrder = (a, b) => a.localeCompare(b, "en", { numeric: true });

async function resize(source, destination, bounds) {
  await sharp(source, { failOn: "error" }).rotate().resize({ ...bounds, withoutEnlargement: true })
    .webp({ quality: 78 }).toFile(destination);
}

async function prepareProject(id) {
  if (!/^[a-zA-Z0-9_-]+$/.test(id)) throw new Error("Use letters, numbers, hyphens or underscores for the project folder: " + id);
  const folder = path.join(projectRoot, id);
  const post = await fs.readFile(path.join(folder, "post.md"), "utf8");
  const parts = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(post);
  if (!parts) throw new Error(id + "/post.md needs a header between two --- lines.");
  const meta = yaml.load(parts[1], { schema: yaml.JSON_SCHEMA });
  const { title, categories, cover, gallery, ...details } = meta;
  if (!title || !Array.isArray(categories) || !categories.length || !parts[2].trim()) {
    throw new Error(id + "/post.md needs a title, categories and a story.");
  }

  const pictures = (await fs.readdir(folder)).filter(name => /\.(jpe?g|png|webp)$/i.test(name)).sort(numericOrder);
  const filenames = [...new Set([cover, ...(gallery ?? pictures)])];
  const output = path.join(outputRoot, id);
  await fs.mkdir(output, { recursive: true });
  const photos = [];
  for (const [index, name] of filenames.entries()) {
    if (!pictures.includes(name)) throw new Error(id + ": image not found: " + name);
    const filename = index + ".webp";
    await resize(path.join(folder, name), path.join(output, filename), { width: 1600, height: 1600, fit: "inside" });
    photos.push({
      src: "portfolio-media/" + id + "/" + filename,
      original: "images/projects/" + id + "/" + encodeURIComponent(name),
    });
  }
  await resize(path.join(folder, cover), path.join(output, "cover.webp"), { width: 680, height: 425, fit: "cover" });
  // Keep old bookmarked story URLs pointing to the current post.
  const link = "../#portfolio/" + encodeURIComponent(id);
  const legacyPage = '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=' + link + '"><title>Portfolio</title><a href="' + link + '">Open project</a>';
  await fs.writeFile(path.join(publicDir, "portfolio", id + ".html"), legacyPage);
  return { id, title, categories, ...details, thumbnail: "portfolio-media/" + id + "/cover.webp", photos, story: marked.parse(parts[2]) };
}

async function main() {
  const folders = (await fs.readdir(projectRoot, { withFileTypes: true }))
    .filter(entry => entry.isDirectory()).map(entry => entry.name).sort(numericOrder);
  const projects = [];
  for (const folder of folders) projects.push(await prepareProject(folder));
  await resize(path.join(publicDir, "images/intro-bg.jpg"), path.join(outputRoot, "workshop.webp"), { width: 950 });
  await resize(path.join(publicDir, "images/profile.jpg"), path.join(outputRoot, "profile.webp"), { width: 320 });
  await fs.mkdir(path.dirname(manifestPath), { recursive: true });
  projects.sort((a, b) => (b.updated ?? "").localeCompare(a.updated ?? ""));
  await fs.writeFile(manifestPath, JSON.stringify(projects));
  console.log("Prepared " + projects.length + " portfolio posts.");
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
