// Download licensed Unsplash photos into public/images.
// Run with: node scripts/download-images.mjs
import { writeFile, mkdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(__dirname, "..", "public", "images");

const base = "https://images.unsplash.com/";
const q = (id, w = 1600) =>
  `${base}photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const IMAGES = [
  { file: "hero.jpg",            id: "1731955138970-fc88fd48b80f", w: 2000 },
  { file: "musculacao.jpg",      id: "1620188526357-ff08e03da266", w: 1400 },
  { file: "funcional.jpg",       id: "1579364046732-c21c2177730d", w: 1400 },
  { file: "condicionamento.jpg", id: "1502904550040-7534597429ae", w: 1400 },
  { file: "g1.jpg",              id: "1722925541142-5db2668ca492", w: 1200 },
  { file: "g2.jpg",              id: "1706029831385-1c89922848eb", w: 1200 },
  { file: "g3.jpg",              id: "1733517301178-312a6f694f2d", w: 1200 },
  { file: "g4.jpg",              id: "1576678927484-cc907957088c", w: 1200 },
  { file: "cta.jpg",             id: "1706029831385-1c89922848eb", w: 2000 },
];

async function download(url, path) {
  const res = await fetch(url, {
    headers: { "User-Agent": "forja-fitness-portfolio/1.0 (local)" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 10 * 1024) {
    throw new Error(`Image seems empty (${buf.length} bytes): ${url}`);
  }
  await writeFile(path, buf);
  return buf.length;
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const results = [];
  for (const img of IMAGES) {
    const out = resolve(outDir, img.file);
    if (existsSync(out)) {
      const s = await stat(out);
      if (s.size > 10 * 1024) {
        results.push({ file: img.file, size: s.size, status: "exists" });
        continue;
      }
    }
    const url = q(img.id, img.w);
    try {
      const size = await download(url, out);
      results.push({ file: img.file, size, status: "ok" });
    } catch (err) {
      results.push({ file: img.file, status: "fail", error: String(err) });
    }
  }
  console.table(results);
  const failed = results.filter((r) => r.status === "fail");
  if (failed.length) {
    console.error("Failed:", failed.length);
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
