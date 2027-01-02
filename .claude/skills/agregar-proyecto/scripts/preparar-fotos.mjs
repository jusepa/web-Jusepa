// Achica fotos para la web, las endereza, las pasa a JPG y les quita los metadatos (incluida la ubicación GPS).
// Uso: node preparar-fotos.mjs <carpeta-destino> "<original>=<nombre-final.jpg>" ...
import { existsSync } from "node:fs";
import { mkdir, stat } from "node:fs/promises";
import { join, resolve } from "node:path";
import { homedir } from "node:os";
import { execSync } from "node:child_process";
import { createRequire } from "node:module";

const [dest, ...pairs] = process.argv.slice(2);
if (!dest || !pairs.length) { console.error('Uso: preparar-fotos.mjs <destino> "<original>=<final.jpg>" ...'); process.exit(1); }

// sharp se instala una sola vez fuera del repositorio, para no ensuciar el sitio.
const cache = join(homedir(), ".cache", "jusepa-fotos");
if (!existsSync(join(cache, "node_modules", "sharp"))) {
  await mkdir(cache, { recursive: true });
  execSync("npm install --no-audit --no-fund --prefix . sharp@0.34", { cwd: cache, stdio: "inherit" });
}
const sharp = createRequire(join(cache, "x.js"))("sharp");

let failed = false;
for (const p of pairs) {
  const cut = p.lastIndexOf("=");
  const src = p.slice(0, cut), name = p.slice(cut + 1);
  const out = join(resolve(dest), name);
  try {
    if (!/^[a-z0-9-]+\.jpg$/.test(name)) throw new Error("el nombre final debe ir en minúsculas, sin tildes ni espacios, y terminar en .jpg");
    if (existsSync(out)) throw new Error("ya existe un archivo con ese nombre; no se reemplaza");
    const i = await sharp(src).rotate().resize(1200, 1200, { fit: "inside", withoutEnlargement: true })
      .flatten({ background: "#fff" }).jpeg({ quality: 80, mozjpeg: true }).toFile(out);
    console.log(`${name}  ${i.width}x${i.height}  ${Math.round((await stat(out)).size / 1024)} KB`);
  } catch (e) {
    failed = true;
    console.error(`ERROR ${src}: ${e.message}${/\.hei[cf]$/i.test(src) ? " (foto HEIC de iPhone: expórtela primero como JPG)" : ""}`);
  }
}
process.exit(failed ? 1 : 0);
