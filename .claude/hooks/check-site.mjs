// Revisa index.html: imágenes, textos alternativos y coherencia de las galerías.
// Como hook recibe JSON por stdin. A mano: node .claude/hooks/check-site.mjs --manual
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const manual = process.argv.includes("--manual");
if (!manual) {
  const input = JSON.parse(readFileSync(0, "utf8"));
  if (basename((input.tool_input?.file_path ?? "").replaceAll("\\", "/")) !== "index.html") process.exit(0);
}
const root = process.env.CLAUDE_PROJECT_DIR ?? join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const html = readFileSync(join(root, "index.html"), "utf8");
// Comparación exacta: en Vercel (Linux) Foto.JPG y foto.jpg son archivos distintos.
const files = new Set(readdirSync(root));
const problems = new Set();

for (const [, f] of html.matchAll(/["'(]([^"'()<>]+\.(?:jpe?g|png|webp))["')]/gi)) {
  if (/^(https?:)?\/\//.test(f)) continue;
  const name = decodeURIComponent(f).replace(/^\.?\//, "");
  if (name.includes("/") ? !existsSync(join(root, name)) : !files.has(name)) problems.add(`Falta la imagen: ${name}`);
}
for (const [tag] of html.matchAll(/<img\b[^>]*>/g))
  if (!/\balt=/.test(tag)) problems.add(`Imagen sin texto alternativo: ${tag.slice(0, 90)}`);

try {
  const galleries = JSON.parse(html.match(/const galleries = (\[.*\]);/)[1]);
  const links = JSON.parse(html.match(/const projectLinks = (\{.*?\});/)[1]);
  for (const g of galleries)
    for (const [src, alt] of g.imgs) if (!alt?.trim()) problems.add(`Foto sin descripción en la galería "${g.t}": ${src}`);
  for (const [slug, i] of Object.entries(links)) {
    if (!galleries[i]) problems.add(`projectLinks: "${slug}" apunta a la galería ${i}, que no existe`);
    if (!html.includes(`id="${slug}"`)) problems.add(`projectLinks: no hay ninguna sección con id="${slug}"`);
  }
  for (const [block, attrs] of html.matchAll(/<article\b([^>]*)>.*?<\/article>/gs)) {
    const i = block.match(/openGallery\((\d+)\)/)?.[1];
    if (i === undefined) continue;
    const g = galleries[i];
    if (!g) { problems.add(`openGallery(${i}) no existe en galleries`); continue; }
    const slug = attrs.match(/\bid="([^"]+)"/)?.[1];
    if (slug && links[slug] !== Number(i)) problems.add(`"${slug}" abre la galería ${i}, pero projectLinks dice ${links[slug]}`);
    const n = block.match(/Ver proyecto · (\d+) fotos?/)?.[1];
    if (n && Number(n) !== g.imgs.length) problems.add(`"${g.t}" dice ${n} fotos, pero su galería tiene ${g.imgs.length}`);
  }
} catch (e) {
  problems.add(`No se pudo leer galleries o projectLinks (¿coma o comilla mal puesta?): ${e.message}`);
}

if (problems.size) {
  console.error("Problemas en index.html:\n- " + [...problems].join("\n- "));
  process.exit(2);
}
if (manual) console.log("index.html: todo en orden");
