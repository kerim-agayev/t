// Stills: node render.mjs [rows...]  -> kareler/NN.png (needs npm ci in ../../../vroid and ../../../lydia/skill/scripts)
import { createRequire } from "module";
import { fileURLToPath, pathToFileURL } from "url";
import fs from "fs"; import path from "path";
const here = path.dirname(fileURLToPath(import.meta.url));
const puppeteer = createRequire(path.join(here, "../../../lydia/skill/scripts/package.json"))("puppeteer-core");
const rows = process.argv.slice(2).map(Number);
fs.mkdirSync(path.join(here, "kareler"), { recursive: true });
const browser = await puppeteer.launch({ headless: true, args: ["--allow-file-access-from-files", "--use-angle=d3d11", "--ignore-gpu-blocklist"],
  executablePath: process.env.CHROME_PATH || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" });
const page = await browser.newPage(); await page.setViewport({ width: 1920, height: 1080 });
let bad = 0;
page.on("pageerror", e => { bad++; console.log("page error:", e.message); });
page.on("requestfailed", r => console.log("missing:", r.url()));
for (const n of rows.length ? rows : Array.from({ length: 83 }, (_, i) => i + 1)) {
  try {
    await page.goto(pathToFileURL(path.join(here, "kare.html")).href + "?n=" + n);
    await page.waitForFunction("window.READY", { timeout: 30000 });
    await page.screenshot({ path: path.join(here, "kareler", String(n).padStart(2, "0") + ".png") });
  } catch (e) { bad++; console.log("row", n, e.message); }
}
await browser.close(); console.log("errors:", bad);
