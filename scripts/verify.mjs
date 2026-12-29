import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.VERIFY_URL || "http://127.0.0.1:3099";
const SHOTS_DIR = "/workspace/signature-3d-shots";

fs.mkdirSync(SHOTS_DIR, { recursive: true });

async function measureNearWhitePct(page, pngBuffer) {
  const b64 = pngBuffer.toString("base64");
  return await page.evaluate(async (dataUrl) => {
    const img = new Image();
    img.src = dataUrl;
    await new Promise((res, rej) => {
      img.onload = res;
      img.onerror = rej;
    });
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let nearWhite = 0;
    const total = c.width * c.height;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i] > 240 && data[i + 1] > 240 && data[i + 2] > 240) {
        nearWhite++;
      }
    }
    return Number(((nearWhite / total) * 100).toFixed(2));
  }, "data:image/png;base64," + b64);
}

const executablePath = fs.existsSync("/usr/bin/google-chrome")
  ? "/usr/bin/google-chrome"
  : undefined;

const browser = await chromium.launch({
  headless: true,
  executablePath,
  args: [
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-webgl",
    "--ignore-gpu-blocklist",
    "--no-sandbox",
  ],
});

const results = [];
const allConsoleErrors = [];
const allPageErrors = [];

async function testViewport(name, viewport, routes) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      allConsoleErrors.push({ viewport: name, text: msg.text() });
    }
  });
  page.on("pageerror", (err) => {
    allPageErrors.push({ viewport: name, text: String(err) });
  });

  for (const route of routes) {
    const url = BASE_URL + route.path;
    await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
    // Wait for preloader (~480ms) + WebGL frames to render
    await page.waitForTimeout(1100);

    // Move pointer across multiple positions to verify no white-outs on hover/move
    for (const [px, py] of route.pointers) {
      await page.mouse.move(px, py);
      await page.waitForTimeout(160);
    }

    // Optional action (e.g., switch hero scene or click Test run)
    if (route.clickText) {
      const btn = page.getByRole("button", { name: route.clickText }).first();
      if (await btn.isVisible().catch(() => false)) {
        await btn.click();
        await page.waitForTimeout(450);
      }
    }

    // Capture at requested scroll depths
    for (const depth of route.scrolls) {
      await page.evaluate((d) => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo(0, Math.floor(max * d));
      }, depth);
      await page.waitForTimeout(550);

      const fileName = route.slug + "-" + name + "-s" + Math.round(depth * 100) + ".png";
      const filePath = path.join(SHOTS_DIR, fileName);
      const buf = await page.screenshot({ path: filePath, type: "png" });
      const nearWhitePct = await measureNearWhitePct(page, buf);
      results.push({ file: filePath, route: route.path, viewport: name, scroll: depth, nearWhitePct });
    }
  }

  await context.close();
}

await testViewport("desktop", { width: 1440, height: 900 }, [
  { slug: "gallery", path: "/", scrolls: [0, 0.45], pointers: [[260, 220], [720, 440], [1160, 560]] },
  { slug: "gallery-morph", path: "/", scrolls: [0], pointers: [[720, 420]], clickText: "Particle Morph Logo" },
  { slug: "relay", path: "/demo/relay", scrolls: [0, 0.42, 0.78], pointers: [[300, 260], [980, 420], [1220, 680]], clickText: "Test run" },
  { slug: "astra", path: "/demo/astra", scrolls: [0, 0.45, 0.82], pointers: [[240, 300], [760, 460], [1180, 340]] },
  { slug: "summit", path: "/demo/summit", scrolls: [0, 0.45, 0.82], pointers: [[280, 240], [720, 460], [1150, 580]] },
]);

await testViewport("mobile", { width: 430, height: 932 }, [
  { slug: "gallery", path: "/", scrolls: [0], pointers: [[215, 320]] },
  { slug: "relay", path: "/demo/relay", scrolls: [0, 0.45], pointers: [[215, 380]] },
  { slug: "astra", path: "/demo/astra", scrolls: [0], pointers: [[215, 380]] },
  { slug: "summit", path: "/demo/summit", scrolls: [0], pointers: [[215, 380]] },
]);

await browser.close();

const maxNearWhite = Math.max(...results.map((r) => r.nearWhitePct));
const summary = {
  totalShots: results.length,
  maxNearWhitePct: maxNearWhite,
  allUnder30Pct: maxNearWhite < 30,
  consoleErrorCount: allConsoleErrors.length,
  pageErrorCount: allPageErrors.length,
  consoleErrors: allConsoleErrors,
  pageErrors: allPageErrors,
  results,
};

console.log(JSON.stringify(summary, null, 2));
if (!summary.allUnder30Pct || summary.consoleErrorCount > 0 || summary.pageErrorCount > 0) {
  process.exitCode = 1;
}
