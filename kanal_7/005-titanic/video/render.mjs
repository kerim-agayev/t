// Stills: node render.mjs [rows...] [--u 0.93]  -> kareler/NNN.jpg
import { createRequire } from "module";
import { fileURLToPath, pathToFileURL } from "url";
import fs from "fs"; import path from "path";
const here = path.dirname(fileURLToPath(import.meta.url));
const puppeteer = createRequire(path.join(here, "../../../lydia/skill/scripts/package.json"))("puppeteer-core");
const args = process.argv.slice(2), iu = args.indexOf("--u"), u = iu < 0 ? .93 : +args.splice(iu, 2)[1];
const rows = args.length ? args.map(Number) : Array.from({ length: 100 }, (_, i) => i + 1);
const out = process.env.OUT || path.join(here, "kareler"); fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ headless: true, args: ["--allow-file-access-from-files", "--use-angle=d3d11", "--ignore-gpu-blocklist"],
  executablePath: process.env.CHROME_PATH || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" });
const page = await browser.newPage(); await page.setViewport({ width: 1920, height: 1080 });
let bad = 0;
page.on("pageerror", e => { bad++; console.log("page error:", e.message); });
page.on("requestfailed", r => console.log("missing:", r.url()));
page.on("console", m => { if (/missing|Error/.test(m.text())) console.log(m.text()); });
for (const n of rows) {
  try {
    await page.goto(pathToFileURL(path.join(here, "index.html")).href + `?n=${n}&u=${u}`);
    await page.waitForFunction("window.READY", { timeout: 30000 });
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.screenshot({ path: path.join(out, String(n).padStart(3, "0") + ".jpg"), quality: 90 });
  } catch (e) { bad++; console.log("row", n, e.message); if (bad > 5) break; }
}
await browser.close(); console.log("errors:", bad);
