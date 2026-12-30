// Run once from the website's root folder: node move-remote-assets.mjs
// Saves the remotely hosted logo, video and product images into public/images/site
// and points the code at the local copies. Nothing is changed unless every download works.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const FILES = ["src/lib/data.ts", "src/components/Hero.tsx", "src/components/Navigation.tsx"];
const LINK = /https:\/\/slelguoygbfzlpylpxfs\.supabase\.co\/storage\/v1\/[^"'\s)]+/g;
const OUT = "public/images/site";

const isMedia = (b) =>
  (b[0] === 0xff && b[1] === 0xd8) ||
  b.subarray(1, 4).toString() === "PNG" ||
  b.subarray(8, 12).toString() === "WEBP" ||
  b.subarray(4, 8).toString() === "ftyp";

async function download(link) {
  const original = link.split("?")[0].replace("/render/image/public/", "/object/public/");
  for (const url of [original, link]) {
    const res = await fetch(url).catch(() => null);
    if (!res?.ok) continue;
    const body = Buffer.from(await res.arrayBuffer());
    if (isMedia(body)) return body;
  }
  throw new Error(`Could not download ${original}`);
}

const sources = await Promise.all(FILES.map(async (f) => [f, await readFile(f, "utf8")]));
const links = [...new Set(sources.flatMap(([, text]) => text.match(LINK) ?? []))];
if (!links.length) {
  console.log("Nothing to do: no remote links found.");
  process.exit(0);
}

const assets = [];
for (const link of links) {
  const base = path.basename(new URL(link).pathname);
  const ext = path.extname(base);
  const name = link.includes("generated_videos")
    ? "homepage-hero.mp4"
    : base.startsWith("RLE-")
      ? "raise-lab-logo.png"
      : base.slice(0, -ext.length).replace(/-\d{13}$/, "").replace(/-resized$/, "").toLowerCase().replaceAll("_", "-") + ext;
  if (assets.some((a) => a.name === name)) throw new Error(`Two files would be called ${name}`);
  assets.push({ link, name, body: await download(link) });
  console.log(`Downloaded ${name}`);
}

await mkdir(OUT, { recursive: true });
for (const a of assets) await writeFile(path.join(OUT, a.name), a.body);
for (const [file, text] of sources) {
  await writeFile(file, assets.reduce((t, a) => t.replaceAll(a.link, `/images/site/${a.name}`), text));
}
console.log(`Done: ${assets.length} files saved in ${OUT} and all links updated.`);
