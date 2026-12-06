#!/usr/bin/env node
/**
 * Fail when a generated Learn page links to an external URL that returns 404.
 * 401, 403, and 429 count as reachable. Timeouts are retried once.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));

function walk(dir, files = []) {
  for (const name of fs.readdirSync(dir)) {
    if (name === "node_modules" || name === "content" || name === "src" || name === "tools") continue;
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, files);
    else if (name.endsWith(".html")) files.push(full);
  }
  return files;
}

const SELF = "https://abhishek2k21.github.io/my-portfolio/";
const urls = new Map();
for (const file of walk(ROOT)) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(/href="(https?:\/\/[^"]+)"/g)) {
    const url = match[1];
    if (url.startsWith(SELF)) continue;
    if (!urls.has(url)) urls.set(url, path.relative(ROOT, file));
  }
}

async function statusOf(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": "learn-link-check" },
    });
    return response.status;
  } finally {
    clearTimeout(timer);
  }
}

const failures = [];
const list = [...urls.entries()];
let checked = 0;
async function one([url, file]) {
  let status = 0;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      status = await statusOf(url);
      break;
    } catch (error) {
      status = 0;
      if (attempt === 1) failures.push(`${file}: ${url} (${error.name})`);
    }
  }
  checked += 1;
  if (status === 404 || status === 410) failures.push(`${file}: ${url} returned ${status}`);
}
const queue = list.slice();
async function worker() {
  while (queue.length) {
    const item = queue.shift();
    if (item) await one(item);
  }
}
await Promise.all(Array.from({ length: 8 }, () => worker()));

if (failures.length) {
  console.error(`External link check failed (${failures.length}):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log(`External links ok: ${checked} unique URL(s).`);
