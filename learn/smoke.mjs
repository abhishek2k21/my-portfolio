#!/usr/bin/env node
/**
 * Playwright smoke test for the static Learn site.
 * Serves learn/ and fails on console errors, overflow, or an old step diagram.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const ARTIFACTS = "/opt/cursor/artifacts";
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".xml": "application/xml",
  ".txt": "text/plain",
};

function walk(dir, files = []) {
  for (const name of fs.readdirSync(dir)) {
    if (name === "node_modules" || name === "content" || name === "src" || name === "tools") continue;
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, files);
    else if (name.endsWith(".html")) files.push(path.relative(ROOT, full));
  }
  return files;
}

function serve() {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    let rel = decodeURIComponent(url.pathname);
    if (rel.endsWith("/")) rel += "index.html";
    const file = path.normalize(path.join(ROOT, rel));
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404, { "content-type": "text/plain" });
      res.end("not found");
      return;
    }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

function track(page, bucket, where) {
  page.on("console", (msg) => {
    const type = msg.type();
    if (type === "error" || type === "warning") bucket.push(`${where}: console ${type}: ${msg.text()}`);
  });
  page.on("pageerror", (error) => bucket.push(`${where}: pageerror: ${error.message}`));
}

async function overflow(page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

const failures = [];
const server = await serve();
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;
const pages = walk(ROOT).sort();
fs.mkdirSync(ARTIFACTS, { recursive: true });

const browser = await chromium.launch();
try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  track(page, failures, "desktop");
  for (const rel of pages) {
    const url = `${base}/${rel.split(path.sep).join("/")}`;
    const response = await page.goto(url, { waitUntil: "load" });
    if (!response || response.status() >= 400) failures.push(`${rel}: HTTP ${response ? response.status() : "none"}`);
    const extra = await overflow(page);
    if (extra > 1) failures.push(`${rel}: horizontal overflow ${extra}px at 1280`);
    const oldDiagram = await page.locator("[data-steps], .node__orb, [data-step='play']").count();
    if (oldDiagram) failures.push(`${rel}: old circle step diagram markup (${oldDiagram})`);
  }
  await context.close();

  const phone = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const narrow = await phone.newPage();
  track(narrow, failures, "390");
  for (const rel of pages) {
    const url = `${base}/${rel.split(path.sep).join("/")}`;
    await narrow.goto(url, { waitUntil: "load" });
    const extra = await overflow(narrow);
    if (extra > 1) failures.push(`${rel}: horizontal overflow ${extra}px at 390`);
  }

  await narrow.goto(`${base}/course/java-core/setup-hello-world/`, { waitUntil: "load" });
  await narrow.click("[data-nav-toggle]");
  const open = await narrow.locator("#sidebar").evaluate((node) => node.classList.contains("is-open"));
  if (!open) failures.push("sidebar did not open from the menu button");
  await narrow.keyboard.press("Escape");
  await phone.close();

  const desk = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await desk.grantPermissions(["clipboard-read", "clipboard-write"]);
  const flow = await desk.newPage();
  track(flow, failures, "flow");
  await flow.goto(`${base}/course/sql/transactions-acid/`, { waitUntil: "load" });
  await flow.click("[data-lang-set='en']");
  const diagram = flow.locator(".lang-en .fig").first();
  await diagram.scrollIntoViewIfNeeded();
  const diagramText = (await diagram.innerText()) || "";
  if (!/READ COMMITTED/.test(diagramText) || !/dirty read blocked/i.test(diagramText)) {
    failures.push(`isolation diagram does not show READ COMMITTED blocking a dirty read: ${diagramText.slice(0, 180)}`);
  }
  if (await flow.locator("[data-step='play'], .node__orb, [data-steps]").count()) {
    failures.push("transactions page still has a step player");
  }
  const animated = await diagram.locator("svg").evaluate((node) => node.getAnimations({ subtree: true }).length);
  if (animated) failures.push(`diagram has ${animated} animations`);
  await flow.screenshot({ path: path.join(ARTIFACTS, "acid-desktop-light.png") });
  await flow.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
  await flow.screenshot({ path: path.join(ARTIFACTS, "acid-desktop-dark.png") });
  await flow.setViewportSize({ width: 390, height: 844 });
  await diagram.scrollIntoViewIfNeeded();
  await flow.screenshot({ path: path.join(ARTIFACTS, "acid-390-dark.png") });
  await flow.evaluate(() => document.documentElement.removeAttribute("data-theme"));
  await flow.screenshot({ path: path.join(ARTIFACTS, "acid-390-light.png") });
  await flow.setViewportSize({ width: 1280, height: 900 });

  async function englishLeaks(where) {
    const hits = await flow.evaluate(() => {
      const marker = /\b(hai|hain|mein|kyunki|nahi|nahin|chahiye|kaise|wala|wali|kyun|matlab|aur)\b/gi;
      const chunks = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const el = node.parentElement;
        if (!el || el.closest("pre, code, script, style")) continue;
        if (!el.closest("header, .sidebar, .skip, .badge, .top")) continue;
        let hidden = false;
        let parent = el;
        while (parent && parent !== document.documentElement) {
          if (getComputedStyle(parent).display === "none") {
            hidden = true;
            break;
          }
          parent = parent.parentElement;
        }
        if (!hidden && node.textContent) chunks.push(node.textContent);
      }
      return (chunks.join(" ").match(marker) || []).slice(0, 8);
    });
    if (hits.length) failures.push(`${where}: English mode shows Hinglish (${hits.join(", ")})`);
  }
  await englishLeaks("rest-apis");
  await flow.goto(`${base}/course/spring/`, { waitUntil: "load" });
  await englishLeaks("spring course sidebar");
  await flow.goto(`${base}/`, { waitUntil: "load" });
  await englishLeaks("home");

  await flow.goto(`${base}/course/java-core/setup-hello-world/`, { waitUntil: "load" });
  const lang = await flow.evaluate(() => document.documentElement.getAttribute("data-lang"));
  if (lang !== "en") failures.push("English choice did not persist on the next page");
  await flow.click("[data-theme-toggle]");
  await flow.goto(`${base}/search/`, { waitUntil: "load" });
  const theme = await flow.evaluate(() => document.documentElement.getAttribute("data-theme"));
  if (theme !== "dark") failures.push("dark mode did not persist");
  await flow.waitForFunction(() => {
    const status = document.querySelector("[data-status]");
    return status && !/Loading/.test(status.textContent || "");
  });
  await flow.fill("input[name='q']", "HashMap");
  const results = await flow.locator("[data-results] a").count();
  if (!results) failures.push("search for HashMap returned nothing");
  await flow.goto(`${base}/course/java-core/setup-hello-world/`, { waitUntil: "load" });
  const copy = flow.locator(".lang-en [data-copy]").first();
  await copy.click();
  await flow.waitForTimeout(100);
  if ((await copy.textContent()) !== "Copied") failures.push("copy button did not confirm");
  await flow.locator(".lang-en .toc a").first().click();
  const hash = new URL(flow.url()).hash;
  if (!hash) failures.push("heading anchor did not update the URL");
  await desk.close();

  const calm = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1280, height: 900 } });
  const still = await calm.newPage();
  track(still, failures, "reduced");
  await still.goto(`${base}/course/sql/transactions-acid/`, { waitUntil: "load" });
  await still.click("[data-lang-set='en']");
  const quiet = still.locator(".lang-en .fig").first();
  if (!(await quiet.count())) failures.push("reduced motion page has no static diagram");
  if (await still.locator("[data-step='play']").count()) failures.push("reduced motion page still has a play button");
  await calm.close();
} finally {
  await browser.close();
  server.close();
}

if (failures.length) {
  console.error(`Smoke failed (${failures.length}):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log(`Smoke passed: ${pages.length} pages, static diagrams, search, theme, language, copy, anchors.`);
