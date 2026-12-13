// Screenshot key screens at desktop and mobile widths into research/screens/.
// Usage: npm run screens [-- --base http://localhost:3000] [route ...]
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const baseIdx = args.indexOf("--base");
const BASE = baseIdx >= 0 ? args.splice(baseIdx, 2)[1] : "http://localhost:3000";
const ROUTES = args.length ? args : ["/", "/about-us", "/support", "/app", "/app/festivals", "/app/edit/fe-diwali-hi-01", "/app/create", "/app/premium", "/app/profile", "/app/login"];
const OUT = path.resolve("research/screens");
fs.mkdirSync(OUT, { recursive: true });

const PROFILE = {
  profile: { name: "Asha Verma", subtitle: "Jaipur", photo: null, languages: ["hi", "en"], phone: null, loggedIn: false, onboarded: true, defaultFrame: "classic" },
  premium: null,
  posts: [],
  favorites: [],
};

const browser = await chromium.launch(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {});
for (const [label, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  await ctx.addInitScript((s) => localStorage.setItem("postr:v1", s), JSON.stringify(PROFILE));
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const r of ROUTES) {
    await page.goto(BASE + r, { waitUntil: "networkidle" });
    await page.waitForTimeout(1200);
    const file = path.join(OUT, `${label}${r === "/" ? "-home" : r.replaceAll("/", "-")}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(file);
  }
  if (errors.length) console.error(`[${label}] page errors:\n` + errors.join("\n"));
  await ctx.close();
}
await browser.close();
