import { copyFile, access } from "node:fs/promises";
import { constants } from "node:fs";
import { resolve } from "node:path";

const output = resolve("dist/client");
const index = resolve(output, "index.html");
const fallback = resolve(output, "404.html");

await access(index, constants.R_OK);
await copyFile(index, fallback);
console.log("Prepared GitHub Pages 404.html fallback.");
