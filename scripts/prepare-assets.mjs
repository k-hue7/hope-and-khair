import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const assets = [
  ["assets-base64/sudan-class-quran-reading-private.webp.b64", "public/images/sudan-class-quran-reading-private.webp"],
  ["assets-base64/sudan-class-student-group-private.webp.b64", "public/images/sudan-class-student-group-private.webp"],
  ["assets-base64/sudan-class-learning-space-private.webp.b64", "public/images/sudan-class-learning-space-private.webp"],
  ["assets-base64/hk-emblem.webp.b64", "public/hk-emblem.webp"],
  ["assets-base64/favicon.png.b64", "public/favicon.png"],
  ["assets-base64/apple-touch-icon.png.b64", "public/apple-touch-icon.png"],
];

for (const [source, destination] of assets) {
  const encoded = (await readFile(resolve(source), "utf8")).trim();
  if (!encoded || !/^[A-Za-z0-9+/=]+$/.test(encoded)) {
    throw new Error(`Invalid base64 asset: ${source}`);
  }
  const output = Buffer.from(encoded, "base64");
  if (!output.length) throw new Error(`Empty decoded asset: ${source}`);
  const target = resolve(destination);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, output);
  console.log(`Prepared ${destination} (${output.length} bytes)`);
}
