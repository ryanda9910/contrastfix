/** Render contrastfix in a real browser, record a before→after video + shots. */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const require = createRequire(import.meta.url);
const { chromium } = require("/Users/aldoryanda/project/design-id/node_modules/playwright");
const here = dirname(fileURLToPath(import.meta.url));
const url = "file://" + join(here, "index.html");

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 920, height: 760 }, deviceScaleFactor: 2,
  recordVideo: { dir: here, size: { width: 920, height: 760 } } });
const page = await ctx.newPage();
await page.goto(url);
await page.waitForTimeout(1200);
const before = await page.locator("#sum").innerText();
await page.screenshot({ path: join(here, "before.png") });
await page.waitForTimeout(700);
await page.click("#fixall");
await page.waitForTimeout(1600);
const after = await page.locator("#sum").innerText();
await page.screenshot({ path: join(here, "after.png") });
await page.waitForTimeout(900);
await ctx.close();
await browser.close();
console.log("BEFORE:", before);
console.log("AFTER :", after);
if (!/[1-9]\d* of/.test(before)) { console.error("FAIL: before should have failing pairs"); process.exit(1); }
if (!/^0 of/.test(after)) { console.error("FAIL: after should have 0 failing"); process.exit(1); }
console.log("PASS: fix-all cleared every failing pair");
