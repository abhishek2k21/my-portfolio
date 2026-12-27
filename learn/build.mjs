#!/usr/bin/env node
/**
 * Static builder for /learn.
 *
 *   node learn/build.mjs           build pages, compile Java, run checked SQL
 *   node learn/build.mjs --draft   allow Java Core chapters that are still missing
 *   node learn/build.mjs --no-java skip javac and the SQLite SQL checker
 *
 * Source markdown lives in learn/content. Generated HTML is written next to
 * this script and is what GitHub Pages serves. Re-run after adding a post
 * or a chapter, then commit both the markdown and the generated pages.
 */

import { spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const CONTENT = path.join(ROOT, "content");
const SRC = path.join(ROOT, "src");
const SITE_URL = "https://abhishek2k21.github.io/my-portfolio/learn/";
// Set either token/ID to enable free privacy-friendly analytics on rebuild.
const ANALYTICS_CONFIG = {
  cfBeaconToken: process.env.LEARN_CF_BEACON || "",
  gaMeasurementId: process.env.LEARN_GA_ID || "",
};
const COMMUNITY_URL = "https://github.com/abhishek2k21/my-portfolio/discussions";
const DRAFT = process.argv.includes("--draft");
const SKIP_JAVA = process.argv.includes("--no-java");

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const JAVA_KEYWORDS = new Set(
  `abstract assert boolean break byte case catch char class const continue
   default do double else enum extends final finally float for if implements
   import instanceof int interface long native new package private protected
   public return short static strictfp super switch synchronized this throw
   throws transient try var void volatile while yield record sealed permits
   when`.split(/\s+/),
);

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function parseScalar(raw) {
  const value = raw.trim();
  if (value.startsWith("[") && value.endsWith("]")) {
    return value
      .slice(1, -1)
      .split(",")
      .map((part) => part.trim().replace(/^["']|["']$/g, ""))
      .filter(Boolean);
  }
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

function parseFrontMatter(raw) {
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  if (!text.startsWith("---\n")) {
    throw new Error("missing front matter (file must start with ---)");
  }
  const end = text.indexOf("\n---\n", 4);
  if (end === -1) throw new Error("front matter is not closed with ---");
  const data = {};
  for (const line of text.slice(4, end).split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) throw new Error(`bad front matter line: ${line}`);
    data[match[1]] = parseScalar(match[2]);
  }
  if (!Array.isArray(data.tags)) data.tags = data.tags ? [String(data.tags)] : [];
  return { data, body: text.slice(end + 5).replace(/^\n/, "") };
}

function isBlockStart(line) {
  return (
    line.startsWith("```") ||
    line.trim() === ":::qa" ||
    line.trim() === ":::steps" ||
    line.trim() === ":::company" ||
    line.trim() === ":::diagram" ||
    line.trim() === ":::speak" ||
    line.trim() === ":::answer" ||
    /^#{1,4}\s+/.test(line) ||
    /^---+$/.test(line.trim()) ||
    /^\*\*\*+$/.test(line.trim()) ||
    line.startsWith(">") ||
    /^[-*]\s+/.test(line) ||
    /^\d+\.\s+/.test(line)
  );
}

function splitRow(line) {
  let cells = line.trim();
  if (cells.startsWith("|")) cells = cells.slice(1);
  if (cells.endsWith("|")) cells = cells.slice(0, -1);
  const out = [];
  let buf = "";
  for (let i = 0; i < cells.length; i += 1) {
    if (cells[i] === "\\" && cells[i + 1] === "|") {
      buf += "|";
      i += 1;
      continue;
    }
    if (cells[i] === "|") {
      out.push(buf.trim());
      buf = "";
      continue;
    }
    buf += cells[i];
  }
  out.push(buf.trim());
  return out;
}

function tableShapeErrors(blocks) {
  const errors = [];
  for (const block of blocks) {
    if (block.type !== "table") continue;
    const width = block.header.length;
    block.rows.forEach((row, index) => {
      if (row.length !== width) {
        errors.push(`table row ${index + 1} has ${row.length} cells, header has ${width} (a | inside a cell must be written as \\|)`);
      }
    });
  }
  return errors;
}

function isTableStart(lines, index) {
  if (!lines[index].includes("|") || index + 1 >= lines.length) return false;
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[index + 1]);
}

function parseBlocks(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "") {
      i += 1;
      continue;
    }

    const fence = line.match(/^```([A-Za-z0-9_-]*)(?:\s+(.*))?$/);
    if (fence) {
      const lang = fence[1] || "";
      const meta = (fence[2] || "").trim();
      const buf = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith("```")) {
        buf.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      blocks.push({ type: "code", lang, meta, text: buf.join("\n").replace(/\n$/, "") });
      continue;
    }

    if (line.trim() === ":::qa") {
      const buf = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== ":::") {
        buf.push(lines[i]);
        i += 1;
      }
      if (i >= lines.length) throw new Error("a :::qa block is not closed with :::");
      i += 1;
      const sep = buf.findIndex((row) => row.trim() === "---");
      if (sep === -1) throw new Error("a :::qa block needs a --- line between question and answer");
      blocks.push({
        type: "qa",
        question: buf.slice(0, sep).join("\n").trim(),
        answer: buf.slice(sep + 1).join("\n").trim(),
      });
      continue;
    }

    if (line.trim() === ":::answer") {
      const buf = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== ":::") {
        buf.push(lines[i]);
        i += 1;
      }
      if (i >= lines.length) throw new Error("a :::answer block is not closed with :::");
      i += 1;
      blocks.push({ type: "answer", text: buf.join("\n").trim() });
      continue;
    }

    if (line.trim() === ":::speak") {
      const buf = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== ":::") {
        buf.push(lines[i]);
        i += 1;
      }
      if (i >= lines.length) throw new Error("a :::speak block is not closed with :::");
      i += 1;
      let voice = "en-US";
      const linesOut = [];
      for (const row of buf) {
        const voiceMatch = row.match(/^voice:\s*(.*)$/);
        const lineMatch = row.match(/^line:\s*(.*)$/);
        if (voiceMatch) voice = voiceMatch[1].trim() || "en-US";
        else if (lineMatch) {
          const parts = lineMatch[1].split("|");
          const say = (parts[0] || "").trim();
          const gloss = parts.slice(1).join("|").trim();
          if (say) linesOut.push({ say, gloss });
        }
      }
      if (!linesOut.length) throw new Error("a :::speak block needs at least one line:");
      blocks.push({ type: "speak", voice, lines: linesOut });
      continue;
    }

    if (line.trim() === ":::diagram") {
      const buf = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== ":::") {
        buf.push(lines[i]);
        i += 1;
      }
      if (i >= lines.length) throw new Error("a :::diagram block is not closed with :::");
      i += 1;
      const diagram = { type: "diagram", title: "", caption: "", lanes: [], nodes: [], links: [] };
      for (const row of buf) {
        const match = row.match(/^(title|caption|lane|node|link):\s*(.*)$/);
        if (!match) continue;
        const value = match[2].trim();
        if (match[1] === "title") diagram.title = value;
        else if (match[1] === "caption") diagram.caption = value;
        else if (match[1] === "lane") {
          diagram.lanes.push(value.split("|").map((part) => part.trim()).filter(Boolean));
        } else if (match[1] === "node") {
          const parts = value.split("|").map((part) => part.trim());
          diagram.nodes.push({ id: parts[0] || "", label: parts[1] || parts[0] || "", parent: parts[2] || "" });
        } else if (match[1] === "link") {
          const parts = value.split("|").map((part) => part.trim());
          diagram.links.push({ from: parts[0] || "", to: parts[1] || "", label: parts[2] || "" });
        }
      }
      blocks.push(diagram);
      continue;
    }

    if (line.trim() === ":::steps" || line.trim() === ":::company") {
      const kind = line.trim() === ":::steps" ? "steps" : "company";
      const buf = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== ":::") {
        buf.push(lines[i]);
        i += 1;
      }
      if (i >= lines.length) throw new Error(`a ::: ${kind} block is not closed with :::`);
      i += 1;
      const fields = {};
      const steps = [];
      for (const row of buf) {
        const match = row.match(/^(title|subtitle|nodes|captions|pill|step|name|hi|en|url):\s*(.*)$/);
        if (!match) continue;
        const key = match[1];
        const value = match[2].trim();
        if (key === "step") {
          const parts = value.split("|").map((part) => part.trim());
          const head = parts[0] || "";
          const detail = parts[1] || "";
          let focus = null;
          if (parts.length > 2 && parts[2] !== "") {
            const raw = parts[2].replace(/^focus:\s*/i, "");
            const parsed = Number(raw);
            if (Number.isInteger(parsed)) focus = parsed;
          }
          steps.push({ title: head, line: detail, focus });
        } else if (key === "nodes" || key === "captions") {
          fields[key] = value.split("|").map((part) => part.trim()).filter(Boolean);
        } else {
          fields[key] = value;
        }
      }
      if (kind === "steps") {
        const pill = String(fields.pill || "");
        const [pillKind, pillText] = pill.split("|").map((part) => part.trim());
        blocks.push({
          type: "steps",
          title: fields.title || "",
          subtitle: fields.subtitle || "",
          nodes: fields.nodes || [],
          captions: fields.captions || [],
          pillKind: pillText ? pillKind : "ok",
          pill: pillText || pillKind || "",
          steps,
        });
      } else {
        blocks.push({
          type: "company",
          name: fields.name || "",
          hi: fields.hi || "",
          en: fields.en || "",
          url: fields.url || "",
        });
      }
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.*?)\s*#*$/);
    if (heading) {
      blocks.push({
        type: "heading",
        level: heading[1].length,
        text: heading[2].trim(),
      });
      i += 1;
      continue;
    }

    if (/^---+$/.test(line.trim()) || /^\*\*\*+$/.test(line.trim())) {
      blocks.push({ type: "hr" });
      i += 1;
      continue;
    }

    if (line.startsWith(">")) {
      const buf = [];
      while (i < lines.length && (lines[i].startsWith(">") || lines[i].trim() === "")) {
        if (lines[i].trim() === "") {
          if (i + 1 < lines.length && lines[i + 1].startsWith(">")) {
            buf.push("");
            i += 1;
            continue;
          }
          break;
        }
        buf.push(lines[i].replace(/^>\s?/, ""));
        i += 1;
      }
      blocks.push({ type: "quote", text: buf.join("\n").trim() });
      continue;
    }

    if (isTableStart(lines, i)) {
      const header = splitRow(lines[i]);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim() !== "") {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      blocks.push({ type: "table", header, rows });
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ""));
        i += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const start = Number(line.match(/^(\d+)\./)[1]);
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push({ type: "ol", start, items });
      continue;
    }

    const buf = [line];
    i += 1;
    while (i < lines.length && lines[i].trim() !== "" && !isBlockStart(lines[i]) && !isTableStart(lines, i)) {
      buf.push(lines[i]);
      i += 1;
    }
    blocks.push({ type: "p", text: buf.join(" ") });
  }
  return blocks;
}

function safeHref(href) {
  const value = href.trim();
  if (value.startsWith("#")) return true;
  if (/^(https?:|mailto:)/i.test(value)) return !/^javascript:/i.test(value);
  return !/^[a-z]+:/i.test(value);
}

function renderInline(text) {
  let out = "";
  let i = 0;
  while (i < text.length) {
    if (text[i] === "`") {
      const end = text.indexOf("`", i + 1);
      if (end !== -1) {
        out += `<code>${esc(text.slice(i + 1, end))}</code>`;
        i = end + 1;
        continue;
      }
    }
    if (text.startsWith("**", i)) {
      const end = text.indexOf("**", i + 2);
      if (end !== -1) {
        out += `<strong>${renderInline(text.slice(i + 2, end))}</strong>`;
        i = end + 2;
        continue;
      }
    }
    if (text[i] === "*" && text[i + 1] && text[i + 1] !== " " && text[i + 1] !== "*") {
      const end = text.indexOf("*", i + 1);
      if (end !== -1) {
        out += `<em>${renderInline(text.slice(i + 1, end))}</em>`;
        i = end + 1;
        continue;
      }
    }
    if (text[i] === "!" && text[i + 1] === "[") {
      const close = text.indexOf("]", i + 2);
      if (close !== -1 && text[close + 1] === "(") {
        const end = text.indexOf(")", close + 2);
        if (end !== -1) {
          const src = text.slice(close + 2, end).trim();
          const alt = text.slice(i + 2, close);
          if (safeHref(src)) {
            out += `<img src="${esc(src)}" alt="${esc(alt)}">`;
            i = end + 1;
            continue;
          }
        }
      }
    }
    if (text[i] === "[") {
      const close = text.indexOf("]", i + 1);
      if (close !== -1 && text[close + 1] === "(") {
        const end = text.indexOf(")", close + 2);
        if (end !== -1) {
          const href = text.slice(close + 2, end).trim();
          if (safeHref(href)) {
            const external = /^https?:/i.test(href);
            const attrs = external ? ' rel="noopener noreferrer" target="_blank"' : "";
            out += `<a href="${esc(href)}"${attrs}>${renderInline(text.slice(i + 1, close))}</a>`;
            i = end + 1;
            continue;
          }
        }
      }
    }
    out += esc(text[i]);
    i += 1;
  }
  return out;
}

function slugify(text) {
  const plain = text
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[*_]/g, "")
    .toLowerCase();
  const slug = plain
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
  return slug || "section";
}

function assignIds(blocks, prefix = "") {
  const used = new Set();
  for (const block of blocks) {
    if (block.type !== "heading") continue;
    const base = slugify(block.text);
    let id = base;
    let n = 2;
    while (used.has(id)) {
      id = `${base}-${n}`;
      n += 1;
    }
    used.add(id);
    block.id = prefix ? `${prefix}-${id}` : id;
  }
}

function buildToc(blocks) {
  const items = [];
  let current = null;
  for (const block of blocks) {
    if (block.type !== "heading" || block.level > 3) continue;
    if (block.level <= 2) {
      current = { id: block.id, text: block.text, children: [] };
      items.push(current);
    } else if (!current) {
      current = { id: block.id, text: block.text, children: [] };
      items.push(current);
    } else {
      current.children.push({ id: block.id, text: block.text });
    }
  }
  return items;
}

function renderToc(items, lang = "hi") {
  if (!items.length) return "";
  const lis = items
    .map((item) => {
      const children = item.children.length
        ? `<ol>${item.children
            .map((child) => `<li><a href="#${child.id}">${renderInline(child.text)}</a></li>`)
            .join("")}</ol>`
        : "";
      return `<li><a href="#${item.id}">${renderInline(item.text)}</a>${children}</li>`;
    })
    .join("");
  const label = lang === "en" ? "Contents" : "Is page mein";
  return `<nav class="toc" aria-label="Table of contents"><p class="toc__label">${label}</p><ol>${lis}</ol></nav>`;
}

function highlightJava(code) {
  let i = 0;
  let out = "";
  const n = code.length;
  while (i < n) {
    if (/\s/.test(code[i])) {
      let j = i + 1;
      while (j < n && /\s/.test(code[j])) j += 1;
      out += esc(code.slice(i, j));
      i = j;
      continue;
    }
    if (code.startsWith("//", i)) {
      const j = code.indexOf("\n", i);
      const end = j === -1 ? n : j;
      out += `<span class="tok-c">${esc(code.slice(i, end))}</span>`;
      i = end;
      continue;
    }
    if (code.startsWith("/*", i)) {
      const j = code.indexOf("*/", i + 2);
      const end = j === -1 ? n : j + 2;
      out += `<span class="tok-c">${esc(code.slice(i, end))}</span>`;
      i = end;
      continue;
    }
    if (code[i] === '"') {
      let end;
      if (code.startsWith('"""', i)) {
        const j = code.indexOf('"""', i + 3);
        end = j === -1 ? n : j + 3;
      } else {
        end = i + 1;
        while (end < n) {
          if (code[end] === "\\") {
            end += 2;
            continue;
          }
          if (code[end] === '"' || code[end] === "\n") {
            if (code[end] === '"') end += 1;
            break;
          }
          end += 1;
        }
      }
      out += `<span class="tok-s">${esc(code.slice(i, end))}</span>`;
      i = end;
      continue;
    }
    if (code[i] === "'") {
      let end = i + 1;
      while (end < n) {
        if (code[end] === "\\") {
          end += 2;
          continue;
        }
        if (code[end] === "'" || code[end] === "\n") {
          if (code[end] === "'") end += 1;
          break;
        }
        end += 1;
      }
      out += `<span class="tok-s">${esc(code.slice(i, end))}</span>`;
      i = end;
      continue;
    }
    if (/[A-Za-z_$]/.test(code[i]) || code[i] === "@") {
      const start = i;
      if (code[i] === "@") i += 1;
      while (i < n && /[\w$]/.test(code[i])) i += 1;
      const word = code.slice(start, i);
      const bare = word.startsWith("@") ? word.slice(1) : word;
      let cls = "";
      if (word.startsWith("@")) cls = "tok-a";
      else if (JAVA_KEYWORDS.has(bare)) cls = "tok-k";
      else if (bare === "true" || bare === "false" || bare === "null") cls = "tok-l";
      out += cls ? `<span class="${cls}">${esc(word)}</span>` : esc(word);
      continue;
    }
    if (/[0-9]/.test(code[i])) {
      let j = i + 1;
      while (j < n && /[0-9a-fA-FxX._]/.test(code[j])) j += 1;
      out += `<span class="tok-n">${esc(code.slice(i, j))}</span>`;
      i = j;
      continue;
    }
    out += esc(code[i]);
    i += 1;
  }
  return out;
}

function stdinFromMeta(meta) {
  const parts = String(meta || "").split(/\s+/).filter(Boolean);
  const raw = parts.find((part) => part.startsWith("stdin:"));
  if (!raw) return null;
  return raw.slice("stdin:".length).replaceAll("|", "\n");
}

function argsFromMeta(meta) {
  const parts = String(meta || "").split(/\s+/).filter(Boolean);
  const raw = parts.find((part) => part.startsWith("args:"));
  if (!raw) return [];
  return raw.slice("args:".length).split("|").filter((part) => part.length > 0);
}

function codeCaption(lang, meta) {
  const parts = meta.split(/\s+/).filter(Boolean);
  const filename = parts.find((part) => part !== "run" && !part.startsWith("stdin:") && !part.startsWith("args:")) || "";
  const labels = {
    java: "Java",
    junit: "Java",
    sql: "SQL",
    xml: "XML",
    gradle: "Gradle",
    bash: "Shell",
    sh: "Shell",
    js: "JavaScript",
    javascript: "JavaScript",
    ts: "TypeScript",
    yaml: "YAML",
    yml: "YAML",
    json: "JSON",
    groovy: "Groovy",
    jenkins: "Jenkinsfile",
    dockerfile: "Dockerfile",
    output: "Output",
    text: "Text",
  };
  return {
    filename,
    run: parts.includes("run"),
    label: labels[lang] || (lang ? lang : "Code"),
  };
}

function renderCode(block) {
  const { filename, label } = codeCaption(block.lang, block.meta);
  const highlighted = block.lang === "java" || block.lang === "junit"
    ? highlightJava(block.text)
    : esc(block.text);
  const klass = block.lang === "output" || block.lang === "text" ? "code code--out" : "code";
  const concept = (block.lang === "java" || block.lang === "junit" || block.lang === "js" || block.lang === "javascript" || block.lang === "ts") && /\/\/\s*concept-model\b/.test(block.text);
  const conceptLabel = concept ? `<span class="code__concept">Concept model</span>` : "";
  const title = filename
    ? `<span>${esc(filename)}</span><span class="code__lang">${esc(label)}</span>${conceptLabel}`
    : `<span>${esc(label)}</span>${conceptLabel}`;
  return `<figure class="${klass}"><figcaption>${title}<button type="button" data-copy>Copy</button></figcaption><pre><code>${highlighted}</code></pre></figure>`;
}

function renderCompany(block) {
  const url = /^https:\/\/[^\s]+$/.test(block.url || "")
    ? `<p class="company__link"><a href="${esc(block.url)}">${esc(block.url)}</a></p>`
    : "";
  return `<aside class="company"><p class="company__kicker"><span class="lang-hi">Asli company ka example</span><span class="lang-en">Real company example</span></p><p class="company__name">${esc(block.name)}</p><p class="company__line lang-hi">${esc(block.hi)}</p><p class="company__line lang-en">${esc(block.en)}</p>${url}</aside>`;
}

function renderSpeak(block) {
  const voice = block.voice || "en-US";
  const items = block.lines
    .map((row) => {
      const gloss = row.gloss ? `<span class="speak__gloss">${esc(row.gloss)}</span>` : "";
      return `<li><button type="button" class="speak__btn" data-speak data-voice="${esc(voice)}" data-text="${esc(row.say)}" aria-label="Play: ${esc(row.say)}">🔊</button><span class="speak__say">${esc(row.say)}</span>${gloss}</li>`;
    })
    .join("");
  return `<div class="note speak" data-speak-box>
    <div class="speak__bar">
      <span class="speak__label"><span class="lang-hi">Suno</span><span class="lang-en">Listen</span></span>
      <button type="button" class="speak__rate" data-speak-rate="0.75" aria-pressed="false">0.75×</button>
      <button type="button" class="speak__rate" data-speak-rate="1" aria-pressed="true">1×</button>
      <span class="speak__note" data-speak-note hidden><span class="lang-hi">Is browser mein awaaz nahi hai. Line padh kar khud bolo.</span><span class="lang-en">This browser has no speech voice. Read the line and say it yourself.</span></span>
    </div>
    <ul class="speak__list">${items}</ul>
  </div>`;
}

function diagramLines(label) {
  const text = String(label);
  if (text.length <= 22) return [text];
  const mid = Math.floor(text.length / 2);
  let cut = text.lastIndexOf(" ", mid + 8);
  if (cut < 6) cut = text.indexOf(" ", 6);
  if (cut <= 0) return [text];
  return [text.slice(0, cut), text.slice(cut + 1)];
}

function diagramBoxWidth(label) {
  const longest = diagramLines(label).reduce((max, line) => Math.max(max, line.length), 0);
  return Math.min(188, Math.max(72, Math.round(longest * 7.2 + 22)));
}

function renderDiagram(block) {
  const gapX = 36;
  const gapY = 48;
  const pad = 8;
  let rows = [];
  if (block.nodes.length) {
    const byId = new Map(block.nodes.map((node) => [node.id, node]));
    const depthOf = new Map();
    const depth = (id, guard = 0) => {
      if (depthOf.has(id)) return depthOf.get(id);
      if (guard > 24) return 0;
      const node = byId.get(id);
      const value = node && node.parent && byId.has(node.parent) ? depth(node.parent, guard + 1) + 1 : 0;
      depthOf.set(id, value);
      return value;
    };
    for (const node of block.nodes) depth(node.id);
    const maxDepth = Math.max(0, ...depthOf.values());
    rows = Array.from({ length: maxDepth + 1 }, (_, level) =>
      block.nodes.filter((node) => depthOf.get(node.id) === level).map((node) => ({ ...node })),
    );
  } else {
    rows = block.lanes.map((lane) => lane.map((label, index) => ({ id: "", label, parent: "", key: index })));
  }

  const boxH = 42;
  const rowWidths = rows.map((row) =>
    row.reduce((sum, node, index) => sum + diagramBoxWidth(node.label) + (index ? gapX : 0), 0),
  );
  const contentW = Math.max(160, ...rowWidths, 0);
  const contentH = rows.length * boxH + Math.max(0, rows.length - 1) * gapY;
  const placed = [];
  rows.forEach((row, rowIndex) => {
    const rowW = rowWidths[rowIndex] || 0;
    let x = (contentW - rowW) / 2;
    const y = rowIndex * (boxH + gapY);
    for (const node of row) {
      const w = diagramBoxWidth(node.label);
      placed.push({ ...node, x, y, w, h: boxH });
      if (node.id) node._box = placed[placed.length - 1];
      x += w + gapX;
    }
  });
  const byId = new Map();
  if (block.nodes.length) {
    let cursor = 0;
    for (const row of rows) {
      for (const node of row) {
        byId.set(node.id, placed[cursor]);
        cursor += 1;
      }
    }
  }

  const edges = block.nodes.length
    ? (block.links.length
      ? block.links
      : block.nodes.filter((node) => node.parent).map((node) => ({ from: node.parent, to: node.id, label: "" })))
    : [];

  const drawings = [];
  const arrow = (x1, y1, x2, y2) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const head = 7;
    const hx = x2 - ux * head;
    const hy = y2 - uy * head;
    const px = -uy;
    const py = ux;
    drawings.push(`<line class="fig__edge" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" />`);
    drawings.push(`<polygon class="fig__head" points="${x2.toFixed(1)},${y2.toFixed(1)} ${(hx + px * 4).toFixed(1)},${(hy + py * 4).toFixed(1)} ${(hx - px * 4).toFixed(1)},${(hy - py * 4).toFixed(1)}" />`);
  };

  if (!block.nodes.length) {
    placed.forEach((box, index) => {
      const next = placed[index + 1];
      if (!next || next.y !== box.y) return;
      arrow(box.x + box.w + 2, box.y + box.h / 2, next.x - 2, next.y + next.h / 2);
    });
  } else {
    for (const edge of edges) {
      const from = byId.get(edge.from);
      const to = byId.get(edge.to);
      if (!from || !to) continue;
      const x1 = from.x + from.w / 2;
      const y1 = from.y + from.h;
      const x2 = to.x + to.w / 2;
      const y2 = to.y;
      arrow(x1, y1 + 2, x2, y2 - 2);
      if (edge.label) {
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        drawings.push(`<text class="fig__note" x="${mx.toFixed(1)}" y="${(my - 4).toFixed(1)}" text-anchor="middle">${esc(edge.label)}</text>`);
      }
    }
  }

  for (const box of placed) {
    const lines = diagramLines(box.label);
    const text = lines
      .map((line, index) => {
        const dy = lines.length === 1 ? 0 : index === 0 ? -8 : 9;
        return `<tspan x="${(box.x + box.w / 2).toFixed(1)}" y="${(box.y + box.h / 2 + dy).toFixed(1)}">${esc(line)}</tspan>`;
      })
      .join("");
    drawings.push(`<rect class="fig__box" x="${box.x.toFixed(1)}" y="${box.y.toFixed(1)}" width="${box.w.toFixed(1)}" height="${box.h}" rx="8" />`);
    drawings.push(`<text class="fig__label" text-anchor="middle" dominant-baseline="middle">${text}</text>`);
  }

  const svgW = Math.ceil(contentW + pad * 2);
  const svgH = Math.ceil(contentH + pad * 2);
  const shifted = drawings.join("");
  return `<figure class="fig"><figcaption><strong>${esc(block.title)}</strong><span>${esc(block.caption)}</span></figcaption><svg class="fig__svg" viewBox="${-pad} ${-pad} ${svgW} ${svgH}" role="img" aria-label="${esc(block.title)}"><title>${esc(block.title)}</title>${shifted}</svg></figure>`;
}

function renderBlocks(blocks, options = {}) {
  const lang = options.lang || "hi";
  let qa = options.qaStart || 1;
  let inSummary = false;
  const nextPointerHtml = () => {
    const next = options.nextChapter;
    if (!next) return "";
    const nTitle = lang === "en" ? (next.enTitle || next.title) : next.title;
    const nDesc = lang === "en" ? (next.enDescription || next.summaryEn || next.description || "") : (next.description || next.summary || "");
    const prefix = lang === "en" ? "Next chapter" : "Agla chapter";
    const dash = nDesc ? ` — ${esc(nDesc)}` : "";
    return `\n<p class="next-pointer">${prefix}: <a href="../${esc(next.slug)}/"><strong>${esc(nTitle)}</strong></a>${dash}</p>`;
  };
  const out = blocks
    .map((block) => {
      if (block.type === "heading") {
        const level = block.level === 1 ? 2 : Math.min(block.level, 4);
        const tag = `h${level}`;
        let before = "";
        if (level === 2 && inSummary) {
          before = nextPointerHtml();
          inSummary = false;
        }
        if (level === 2 && block.text.trim().toLowerCase() === "summary") {
          inSummary = true;
        }
        return `${before}<${tag} id="${block.id}"><a href="#${block.id}" tabindex="-1">${renderInline(block.text)}</a></${tag}>`;
      }
      if (block.type === "p") return `<p>${renderInline(block.text)}</p>`;
      if (block.type === "quote") {
        const paras = block.text.split(/\n\s*\n/).map((part) => `<p>${renderInline(part.replace(/\n/g, " "))}</p>`).join("");
        return `<blockquote class="note">${paras}</blockquote>`;
      }
      if (block.type === "ul") {
        return `<ul>${block.items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</ul>`;
      }
      if (block.type === "ol") {
        const start = block.start === 1 ? "" : ` start="${block.start}"`;
        return `<ol${start}>${block.items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</ol>`;
      }
      if (block.type === "hr") return "<hr>";
      if (block.type === "code") return renderCode(block);
      if (block.type === "table") {
        const head = block.header
          .map((cell) =>
            cell.trim()
              ? `<th scope="col">${renderInline(cell)}</th>`
              : `<td aria-hidden="true"></td>`
          )
          .join("");
        const body = block.rows
          .map((row) => {
            const cells = row
              .map((cell, idx) =>
                idx === 0
                  ? `<th scope="row">${renderInline(cell)}</th>`
                  : `<td>${renderInline(cell)}</td>`
              )
              .join("");
            return `<tr>${cells}</tr>`;
          })
          .join("");
        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
      }
      if (block.type === "answer") {
        const label = lang === "en" ? "Show answer" : "Jawab dikhao";
        const answerBlocks = parseBlocks(block.text);
        assignIds(answerBlocks);
        const answer = renderBlocks(answerBlocks, { lang });
        return `<details class="note answer"><summary>${label}</summary><div class="answer__body prose">${answer}</div></details>`;
      }
      if (block.type === "qa") {
        const id = `q${qa}`;
        qa += 1;
        const answerBlocks = parseBlocks(block.answer);
        assignIds(answerBlocks);
        for (const child of answerBlocks) {
          if (child.id) child.id = `${id}-${child.id}`;
        }
        const answer = renderBlocks(answerBlocks, { lang });
        return `<details class="note qa" id="${lang}-${id}"><summary>${renderInline(block.question)}</summary><div class="qa__a prose">${answer}</div></details>`;
      }
      if (block.type === "company") return renderCompany(block);
      if (block.type === "speak") return renderSpeak(block);
      if (block.type === "diagram") return renderDiagram(block);
      if (block.type === "steps") return "";
      return "";
    })
    .join("\n");
  return inSummary ? `${out}${nextPointerHtml()}` : out;
}

function headingsOf(blocks) {
  if (!blocks) return "";
  return blocks.filter((block) => block.type === "heading").map((block) => block.text).join("\n");
}

function plainText(blocks, options = {}) {
  const parts = [];
  for (const block of blocks) {
    if (block.type === "heading" || block.type === "p" || block.type === "quote") parts.push(block.text);
    else if (block.type === "ul" || block.type === "ol") parts.push(block.items.join(" "));
    else if (block.type === "qa") parts.push(`${block.question} ${block.answer}`);
    else if (block.type === "answer") parts.push(block.text);
    else if (block.type === "steps") parts.push([block.title, block.subtitle, ...block.steps.map((step) => `${step.title} ${step.line}`)].join(" "));
    else if (block.type === "diagram") {
      const labels = [
        ...block.lanes.flat(),
        ...block.nodes.map((node) => node.label),
        ...block.links.map((link) => link.label),
      ];
      parts.push(`${block.title} ${block.caption} ${labels.join(" ")}`);
    }
    else if (block.type === "company") parts.push(options.skipCompanyHi ? `${block.name} ${block.en}` : `${block.name} ${block.hi} ${block.en}`);
    else if (block.type === "speak") parts.push(block.lines.map((row) => `${row.say} ${row.gloss}`).join(" "));
    else if (block.type === "table") parts.push([...block.header, ...block.rows.flat()].join(" "));
    else if (block.type === "code" && block.lang !== "java" && block.lang !== "junit") parts.push(block.text);
  }
  return parts.join("\n");
}

function wordCount(text) {
  const words = text.trim().match(/\S+/g);
  return words ? words.length : 0;
}

function formatDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

function readingTime(words) {
  return Math.max(1, Math.round(words / 200));
}

function rel(depth, urlPath) {
  const prefix = "../".repeat(depth);
  if (!urlPath) return prefix || "./";
  return `${prefix || "./"}${urlPath}`;
}

function stripForSignature(code) {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/\/\/.*$/gm, " ")
    .replace(/"""[\s\S]*?"""/g, '""')
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])'/g, "''");
}

function publicTypeName(code) {
  const stripped = stripForSignature(code);
  const match = stripped.match(/\bpublic\s+(?:(?:final|abstract|sealed|non-sealed)\s+)*(?:class|interface|enum|record)\s+(\w+)/);
  return match ? match[1] : null;
}

function packageName(code) {
  const stripped = stripForSignature(code);
  const match = stripped.match(/\bpackage\s+([A-Za-z_][\w.]*)\s*;/);
  return match ? match[1] : null;
}

function attachedOutput(blocks, index) {
  let cursor = index + 1;
  if (cursor < blocks.length && blocks[cursor].type === "p") cursor += 1;
  const next = blocks[cursor];
  if (next && next.type === "code" && (next.lang === "output" || next.lang === "text")) return next;
  return null;
}

function javaJobsFrom(blocks) {
  const jobs = [];
  function walk(list) {
    list.forEach((block, index) => {
      if (block.type === "code" && block.lang === "java") {
        const info = codeCaption(block.lang, block.meta);
        if (!info.filename && !info.run) return;
        const output = info.run ? attachedOutput(list, index) : null;
        jobs.push({
          filename: info.filename,
          run: info.run,
          code: block.text,
          expected: output ? output.text : null,
          stdin: stdinFromMeta(block.meta),
          args: argsFromMeta(block.meta),
        });
      }
      if (block.type === "qa" && block.answer) {
        walk(parseBlocks(block.answer));
      }
      if (block.type === "answer" && block.text) {
        walk(parseBlocks(block.text));
      }
    });
  }
  walk(blocks);
  return jobs;
}

function sectionBlocks(blocks, title) {
  const start = blocks.findIndex(
    (block) => block.type === "heading" && block.level === 2 && block.text.trim().toLowerCase() === title,
  );
  if (start === -1) return null;
  const out = [];
  for (let i = start + 1; i < blocks.length; i += 1) {
    const block = blocks[i];
    if (block.type === "heading" && block.level === 2) break;
    out.push(block);
  }
  return out;
}

const DIAGRAM_CHAPTERS = new Set([
  "dsa/arrays", "dsa/two-pointers", "dsa/sliding-window", "dsa/binary-search", "dsa/hashing",
  "dsa/linked-list", "dsa/stack", "dsa/queue-deque", "dsa/trees", "dsa/bst",
  "dsa/heap-priority-queue", "dsa/graphs-bfs-dfs", "dsa/shortest-path", "dsa/tries",
  "java-core/jdk-jre-jvm", "java-core/variables", "java-core/arrays",
  "java-core/maps", "java-core/jvm-memory", "java-core/multithreading", "java-core/concurrency",
  "sql/indexes", "sql/transactions-acid", "sql/redis",
  "nosql-kafka/redis-types", "nosql-kafka/redis-patterns",
  "nosql-kafka/kafka-topics", "nosql-kafka/kafka-partitions",
  "nosql-kafka/kafka-consumer-groups", "nosql-kafka/kafka-delivery",
  "spring/transactions", "spring/microservices",
  "system-design/scalability", "system-design/latency-throughput", "system-design/load-balancers",
  "system-design/caching", "system-design/cdn", "system-design/databases-replication",
  "system-design/sharding", "system-design/cap", "system-design/consistency",
  "system-design/queues", "system-design/rate-limiting", "system-design/api-design",
  "system-design/idempotency", "system-design/estimation",
  "system-design/trade-offs", "system-design/url-shortener",
  "system-design/edge-and-gateway", "system-design/rate-limiter-design",
  "system-design/service-discovery", "system-design/chat",
  "system-design/news-feed", "system-design/ride-hailing",
  "system-design/ticket-booking", "system-design/interview-framework",
  "system-design/leader-election", "system-design/api-styles",
  "system-design/pagination", "system-design/schema-design",
  "system-design/cache-patterns", "system-design/sql-vs-nosql",
  "system-design/indexing", "system-design/consistent-hashing",
  "system-design/monolith-and-services", "system-design/acid-base-pacelc",
  "system-design/delivery-guarantees", "system-design/stateless-and-autoscale",
  "system-design/retries-and-backoff", "system-design/circuit-breaker",
  "system-design/bulkheads", "system-design/observability",
  "system-design/two-phase-and-saga", "system-design/id-generation",
  "system-design/bloom-filters", "system-design/crdts",
  "system-design/networking-http-tls", "system-design/realtime-transports",
  "system-design/object-storage", "system-design/authn-authz",
  "system-design/consensus-quorum", "system-design/kafka-streams",
  "system-design/backpressure-dlq", "system-design/event-driven",
  "system-design/cqrs-event-sourcing", "system-design/multi-region",
  "system-design/cicd-rollouts", "system-design/notification-system",
  "system-design/file-storage", "system-design/video-streaming",
  "system-design/search-crawler", "system-design/payment-system",
  "system-design-cases/url-shortener", "system-design-cases/rate-limiter-design",
  "system-design-cases/chat", "system-design-cases/news-feed", "system-design-cases/notifications",
  "system-design-cases/ride-hailing", "system-design-cases/video-streaming",
  "system-design-cases/payments", "system-design-cases/autocomplete",
  "system-design-cases/distributed-cache", "system-design-cases/checkout",
  "system-design-cases/file-storage",
  "cs-fundamentals/process-and-thread", "cs-fundamentals/cpu-scheduling",
  "cs-fundamentals/virtual-memory", "cs-fundamentals/os-deadlock",
  "cs-fundamentals/osi-and-tcpip", "cs-fundamentals/http-and-https",
  "cs-fundamentals/dns", "cs-fundamentals/tcp-vs-udp",
  "cs-fundamentals/typing-a-url", "cs-fundamentals/ports-and-sockets",
]);

const GENERIC_BOX = /^(start|check|result|edge|shuru|trace|node|step|ok)$/i;

function chapterKeyFromFile(file) {
  const norm = String(file).replaceAll("\\", "/");
  const match = norm.match(/chapters\/([^/]+)\/([^/]+?)(?:\.en)?\.md$/);
  if (!match) return "";
  return `${match[1]}/${match[2].replace(/^\d+-/, "")}`;
}

function companySourceOk(url) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    const pathName = parsed.pathname.replace(/\/+$/, "");
    if (!pathName) return false;
    const host = parsed.hostname.replace(/^www\./, "");
    const engineeringHost = /(^engineering\.|techblog|netflixtechblog|developer\.|blog\.)/i.test(host);
    const engineeringPath = /\/(blog|blogs|engineering|eng|developers)\b/i.test(pathName);
    return engineeringHost || engineeringPath;
  } catch {
    return false;
  }
}

function claimsCompanyInternals(text) {
  return /diagram yahi dikhata hai/i.test(text)
    || /\b(HashMap|hash map)\b/i.test(text)
    || /\b(stores|keeps|rakh\w*|counts)\b[\s\S]{0,60}\b(Redis|Kafka|database)\b/i.test(text);
}

function validateVisualPolicy(file, blocks, lang) {
  const errors = [];
  const key = chapterKeyFromFile(file);
  const diagrams = blocks.filter((block) => block.type === "diagram");
  const companies = blocks.filter((block) => block.type === "company");
  if (blocks.some((block) => block.type === "steps")) {
    errors.push("circle step diagrams (:::steps) are not allowed");
  }
  if (diagrams.length > 3) errors.push(`has ${diagrams.length} diagrams, the maximum is 3`);
  if (diagrams.length && !DIAGRAM_CHAPTERS.has(key) && !key.startsWith("sde-projects/")) {
    errors.push("a diagram is only allowed where the idea needs a picture (arrays, lists, trees, graphs, stacks, queues, hash buckets, request flow, transactions, Kafka, Redis, microservices, system design)");
  }
  for (const block of diagrams) {
    const labels = [...block.lanes.flat(), ...block.nodes.map((node) => node.label)];
    if (!block.title || block.caption.trim().length < 40) {
      errors.push(`diagram "${block.title || "untitled"}" needs a title and a caption of at least 40 characters`);
    }
    if (labels.length < 2) errors.push(`diagram "${block.title || "untitled"}" needs at least 2 boxes`);
    for (const label of labels) {
      if (GENERIC_BOX.test(label)) errors.push(`diagram "${block.title}" uses a generic box label "${label}"`);
    }
    const genericCaption = /\b(start\s*\|\s*check\s*\|\s*result\s*\|\s*edge|shuru\s*\|\s*check\s*\|\s*result\s*\|\s*edge)\b/i;
    if (genericCaption.test(`${block.caption} ${labels.join(" | ")}`)) {
      errors.push(`diagram "${block.title}" uses a generic start | check | result | edge caption`);
    }
  }
  if (key === "sql/transactions-acid") {
    const blob = diagrams.map((block) => `${block.title} ${block.caption} ${block.lanes.flat().join(" ")}`).join(" ");
    const statesFact = lang === "en"
      ? /READ COMMITTED/i.test(blob) && /dirty read blocked|blocks a dirty read/i.test(blob)
      : /READ COMMITTED/i.test(blob) && /dirty read (rok|blocked)/i.test(blob);
    if (!statesFact) {
      errors.push("transactions-acid diagram must show that READ COMMITTED blocks a dirty read");
    }
  }
  if (companies.length > 1) errors.push(`has ${companies.length} company cards, the maximum is 1`);
  for (const block of companies) {
    if (!companySourceOk(block.url || "")) {
      errors.push(`company card "${block.name}" needs an https link to a public engineering post, not a marketing homepage`);
    }
    const text = `${block.hi} ${block.en}`;
    if (claimsCompanyInternals(text)) {
      errors.push(`company card "${block.name}" states an internal implementation as fact`);
    }
    if ((block.hi || "").trim().length < 40 || (block.en || "").trim().length < 40) {
      errors.push(`company card "${block.name}" needs a Hinglish line and an English line`);
    }
  }
  return errors;
}

function duplicateCompanyCards(sections) {
  const seen = new Map();
  const errors = [];
  for (const section of sections) {
    for (const chapter of section.chapters) {
      for (const source of [chapter.blocks, chapter.enBlocks]) {
        if (!source) continue;
        for (const block of source) {
          if (block.type !== "company") continue;
          const key = `${block.name}`.trim().toLowerCase() + "\n" + `${block.en}`.trim();
          const where = `${section.id}/${chapter.slug}`;
          if (seen.has(key)) errors.push(`${where}: company card repeats ${seen.get(key)}`);
          else seen.set(key, where);
        }
      }
    }
  }
  return errors;
}

function glossCompletesSay(say, gloss) {
  if (!gloss) return false;
  const norm = (value) => value.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  const left = norm(say).split(" ").filter(Boolean);
  const right = norm(gloss).split(" ").filter(Boolean);
  if (left.length < 4) return false;
  for (let drop = 0; drop <= 3; drop += 1) {
    const head = left.slice(0, left.length - drop);
    if (head.length < 4) continue;
    if (head.every((word, index) => word === right[index]) && right.length > head.length) return true;
  }
  return false;
}

function validateSpeak(blocks, lang) {
  const errors = [];
  const hinglish = /\b(hai|hain|mein|hum|yeh|isliye|kyunki|nahi|nahin|matlab|jaise|chahiye|dekho|yaad|samajh|karo|hota|hoti|hote|wala|wali)\b/i;
  for (const block of blocks) {
    if (block.type !== "speak") continue;
    const seen = new Set();
    block.lines.forEach((line, index) => {
      const say = (line.say || "").trim();
      const gloss = (line.gloss || "").trim();
      const label = `Speak it line ${index + 1}`;
      if (!say) errors.push(`${label} is empty`);
      if (seen.has(say)) errors.push(`${label} is repeated`);
      seen.add(say);
      if (glossCompletesSay(say, gloss)) errors.push(`${label} is cut off and repeated in the note beside it`);
      if (lang === "en" && (hinglish.test(say) || hinglish.test(gloss))) {
        errors.push(`${label} shows Hinglish in an English chapter`);
      }
    });
  }
  return errors;
}

function summaryItems(blocks) {
  const start = blocks.findIndex(
    (block) => block.type === "heading" && block.level === 2 && block.text.trim().toLowerCase() === "summary",
  );
  if (start < 0) return null;
  const items = [];
  for (let i = start + 1; i < blocks.length; i += 1) {
    const block = blocks[i];
    if (block.type === "heading" && block.level === 2) break;
    if (block.type === "ul") items.push(...block.items);
  }
  return items;
}

function validateSummary(blocks) {
  const items = summaryItems(blocks);
  if (!items) return ["missing section \"## Summary\""];
  const errors = [];
  if (items.length !== 5) errors.push(`Summary needs 5 key points, found ${items.length}`);
  const seen = new Set();
  items.forEach((item, index) => {
    const body = item.replace(/\*\*[^*]+\*\*/g, "").replace(/\s+/g, " ").trim();
    if (body.length < 20) errors.push(`Summary point ${index + 1} is too short to be a real point`);
    const key = body.toLowerCase();
    if (seen.has(key)) errors.push(`Summary point ${index + 1} repeats an earlier point`);
    seen.add(key);
  });
  return errors;
}

function hasRunnableCode(blocks) {
  let found = false;
  const walk = (list) => {
    list.forEach((block, index) => {
      if (block.type === "code" && !/\/\/\s*concept-model\b/.test(block.text)) {
        const lang = block.lang;
        if ((lang === "java" || lang === "junit" || lang === "js" || lang === "javascript" || lang === "ts") && /\brun\b/.test(block.meta || "")) {
          found = true;
        }
        if (/project:/.test(block.meta || "")) found = true;
        if (lang === "sql" && !/\billustrative\b/i.test(block.meta || "") && attachedOutput(list, index)) {
          found = true;
        }
      }
      if (block.type === "qa" && block.answer) walk(parseBlocks(block.answer));
      if (block.type === "answer" && block.text) walk(parseBlocks(block.text));
    });
  };
  walk(blocks || []);
  return found;
}

function codeKindOf(data) {
  if (data && (data.code === "java" || data.code === "js" || data.code === "none")) return data.code;
  if (data && data.kind === "exercises") return "none";
  return "java";
}

function validateConceptTemplate(file, blocks, lang) {
  const errors = [];
  const course = chapterKeyFromFile(file).split("/")[0] || "chapter";
  const h2 = blocks
    .filter((block) => block.type === "heading" && block.level === 2)
    .map((block) => block.text.trim().toLowerCase());
  const expect = [
    "why it matters",
    "definition",
    "how it works",
    "example",
    "common mistakes",
    "summary",
    "practice",
    "interview q&a",
  ];
  expect.forEach((title, index) => {
    if (h2[index] !== title) errors.push(`${course} concept heading ${index + 1} must be "## ${title}"`);
  });
  if (h2.length !== expect.length) errors.push(`${course} concept chapter must have exactly ${expect.length} level-2 headings`);

  const proseBlocks = blocks.filter((block) => block.type !== "code");
  const words = wordCount(plainText(proseBlocks, { skipCompanyHi: lang === "en" }));
  if (words < 450 || words > 2600) errors.push(`concept chapter is ${words} words; keep it between 450 and 2600`);
  if (!blocks.some((block) => block.type === "table")) {
    errors.push("concept chapter needs a comparison table");
  }

  const definition = sectionBlocks(blocks, "definition");
  const defWords = definition ? wordCount(plainText(definition)) : 0;
  if (defWords < 25 || defWords > 220) {
    errors.push(`Definition must stay on one concept (2 to 4 sentences, an analogy, a tiny example); found ${defWords} words`);
  }

  const why = sectionBlocks(blocks, "why it matters");
  if (!why || wordCount(plainText(why)) < 20) errors.push("Why it matters needs a short hook before the definition");

  const how = sectionBlocks(blocks, "how it works");
  if (!how || wordCount(plainText(how)) < 80) errors.push("How it works needs the reason and the internals");

  const example = sectionBlocks(blocks, "example");
  const exampleText = example ? plainText(example) : "";
  if (/\bbrute\b/i.test(exampleText) && /\bbetter\b/i.test(exampleText) && /\boptimal\b/i.test(exampleText)) {
    errors.push("concept chapters do not use a brute, better, and optimal walk");
  }

  const mistakes = sectionBlocks(blocks, "common mistakes");
  const mistakeCount = mistakes
    ? mistakes.filter((block) => block.type === "ul").reduce((sum, block) => sum + block.items.length, 0)
    : 0;
  if (mistakeCount < 3 || mistakeCount > 6) errors.push(`Common mistakes needs 3 to 6 points, found ${mistakeCount}`);

  const practice = sectionBlocks(blocks, "practice");
  const questions = practice
    ? practice.filter((block) => block.type === "ol").reduce((sum, block) => sum + block.items.length, 0)
    : 0;
  const answers = practice ? practice.filter((block) => block.type === "answer").length : 0;
  if (questions < 1 || questions > 2 || answers !== questions) {
    errors.push("Practice needs 1 or 2 numbered problems, each with an :::answer");
  }

  const qa = sectionBlocks(blocks, "interview q&a");
  const qaCount = qa ? qa.filter((block) => block.type === "qa").length : 0;
  if (qaCount < 3 || qaCount > 5) errors.push(`Interview Q&A needs 3 to 5 :::qa answers, found ${qaCount}`);

  if (blocks.some((block) => block.type === "company")) errors.push("concept chapters do not use company cards");

  return errors;
}

function validateCourseTemplate(file, blocks) {
  const errors = [];
  const course = chapterKeyFromFile(file).split("/")[0] || "chapter";
  const h2 = blocks
    .filter((block) => block.type === "heading" && block.level === 2)
    .map((block) => block.text.trim().toLowerCase());
  const caseStudy = course === "system-design-cases";
  const expect = caseStudy
    ? [
        "why it matters",
        "requirements",
        "estimates",
        "high-level design",
        "deep dive",
        "trade-offs",
        "summary",
        "practice",
        "interview q&a",
        "problems",
      ]
    : [
        "why it matters",
        "definition",
        "example",
        "dry run",
        "common mistakes",
        "summary",
        "practice",
        "interview q&a",
        "problems",
      ];
  expect.forEach((title, index) => {
    if (h2[index] !== title) errors.push(`${course} heading ${index + 1} must be "## ${title}"`);
  });
  if (h2.length !== expect.length) errors.push(`${course} chapter must have exactly ${expect.length} level-2 headings`);

  const words = wordCount(plainText(blocks.filter((block) => block.type !== "code")));
  if (words < 1200 || words > 1800) errors.push(`${course} chapter is ${words} words; keep it between 1200 and 1800`);

  if (!caseStudy) {
    const example = sectionBlocks(blocks, "example");
    const exampleText = example ? plainText(example) : "";
    if (!/\bbrute\b/i.test(exampleText) || !/\bbetter\b/i.test(exampleText) || !/\boptimal\b/i.test(exampleText)) {
      errors.push("Example must walk brute, then better, then optimal");
    }
    const dry = sectionBlocks(blocks, "dry run");
    if (!dry || wordCount(plainText(dry)) < 40) errors.push("Dry run must walk the sample in at least 40 words");
  } else if (blocks.some((block) => block.type === "code" && block.lang === "java")) {
    errors.push("a case study explains the design in prose and a diagram, not a toy Java loop");
  }

  const practice = sectionBlocks(blocks, "practice");
  const questions = practice
    ? practice.filter((block) => block.type === "ol").reduce((sum, block) => sum + block.items.length, 0)
    : 0;
  const answers = practice ? practice.filter((block) => block.type === "answer").length : 0;
  if (questions < 3 || questions > 5 || answers !== questions) {
    errors.push("Practice needs 3 to 5 numbered questions, each with an :::answer");
  }

  const slug = chapterKeyFromFile(file).split("/")[1] || "";
  const qa = sectionBlocks(blocks, "interview q&a");
  const qaCount = qa ? qa.filter((block) => block.type === "qa").length : 0;
  const capstone = slug === "interview-patterns" || slug === "junit-mockito" || slug === "service-calls" || slug === "redis" || slug === "virtual-threads-and-futures" || slug === "estimation" || slug === "file-storage" || slug === "vending-machine";
  if (capstone) {
    if (qaCount < 15 || qaCount > 20) errors.push(`${slug} needs 15 to 20 :::qa model answers, found ${qaCount}`);
  } else if (qaCount < 5 || qaCount > 8) {
    errors.push(`Interview Q&A needs 5 to 8 :::qa answers, found ${qaCount}`);
  }

  const problems = sectionBlocks(blocks, "problems");
  const problemText = problems
    ? problems
        .map((block) => block.text || (block.items || []).join("\n"))
        .join("\n")
    : "";
  if (course === "dsa") {
    const links = problemText.match(/https:\/\/leetcode\.com\/problems\/[a-z0-9-]+\/|https:\/\/www\.geeksforgeeks\.org\/problems\/[a-z0-9-]+\/\d+\/?/gi) || [];
    const tags = problemText.match(/\b(Easy|Medium|Hard)\b/g) || [];
    if (links.length < 5 || links.length > 8) errors.push(`Problems needs 5 to 8 LeetCode or GFG links, found ${links.length}`);
    if (tags.length < links.length) errors.push("every problem link needs an Easy, Medium, or Hard tag");
  } else if (course === "sql") {
    const links = problemText.match(/https:\/\/www\.postgresql\.org\/docs\/\S+|https:\/\/dev\.mysql\.com\/doc\/\S+|https:\/\/www\.sqlite\.org\/\S+/gi) || [];
    if (links.length < 5 || links.length > 8) errors.push(`Problems needs 5 to 8 Postgres, MySQL, or SQLite doc links, found ${links.length}`);
    const tables = blocks.filter((block) => block.type === "table").length;
    const queries = blocks.filter((block) => block.type === "code" && block.lang === "sql" && !/\billustrative\b/i.test(block.meta || "")).length;
    if (queries < 1) errors.push("a SQL chapter needs at least one query the build runs");
    if (tables < queries) errors.push("every SQL query needs an input table before it");
    if (!/\bMySQL\b/.test(problemText + plainText(blocks)) || !/\bPostgres\b/.test(plainText(blocks))) {
      errors.push("a SQL chapter must name MySQL and Postgres where their behavior differs");
    }
  } else if (course === "system-design" || course === "system-design-cases") {
    const links = problemText.match(/https:\/\/docs\.aws\.amazon\.com\/\S+|https:\/\/www\.postgresql\.org\/docs\/\S+|https:\/\/www\.rfc-editor\.org\/\S+|https:\/\/developer\.mozilla\.org\/\S+|https:\/\/redis\.io\/docs\/\S+/gi) || [];
    if (links.length < 5 || links.length > 8) errors.push(`Problems needs 5 to 8 AWS, Postgres, RFC, MDN, or Redis doc links, found ${links.length}`);
  } else if (course === "spring") {
    const links = problemText.match(/https:\/\/docs\.spring\.io\/\S+|https:\/\/spring\.io\/\S+|https:\/\/jakarta\.ee\/\S+|https:\/\/flywaydb\.org\/\S+/gi) || [];
    if (links.length < 5 || links.length > 8) errors.push(`Problems needs 5 to 8 Spring, Jakarta, or Flyway doc links, found ${links.length}`);
    errors.push(...projectFenceErrors(blocks));
  } else {
    const links = problemText.match(/https:\/\/docs\.oracle\.com\/\S+|https:\/\/www\.slf4j\.org\/\S+|https:\/\/junit\.org\/\S+|https:\/\/site\.mockito\.org\/\S+|https:\/\/maven\.apache\.org\/\S+|https:\/\/docs\.gradle\.org\/\S+/gi) || [];
    if (links.length < 5 || links.length > 8) errors.push(`Problems needs 5 to 8 official doc links, found ${links.length}`);
  }
  return errors;
}

function projectFenceErrors(blocks) {
  const errors = [];
  let found = 0;
  for (const block of blocks) {
    if (block.type !== "code" || !/project:/.test(block.meta || "")) continue;
    const rel = (block.meta.match(/project:(\S+)/) || [])[1];
    if (!rel) {
      errors.push("a project fence needs project:path");
      continue;
    }
    const full = path.join(ROOT, "projects/food-order", rel);
    if (!fs.existsSync(full)) {
      errors.push(`missing food-order file ${rel}`);
      continue;
    }
    const disk = fs.readFileSync(full, "utf8").replace(/\r\n/g, "\n").trim();
    const shown = block.text.replace(/\r\n/g, "\n").trim();
    if (disk !== shown) errors.push(`project fence does not match ${rel}`);
    found += 1;
  }
  if (found < 1) errors.push("a Spring chapter must show at least one file from the food-order project");
  return errors;
}

async function checkFoodOrder() {
  const dir = path.join(ROOT, "projects/food-order");
  const ran = await runCmd(path.join(dir, "mvnw"), ["-s", ".mvn/settings.xml", "-q", "test"], dir, 360000);
  if (ran.code !== 0) {
    const tail = `${ran.stdout}\n${ran.stderr}`.trim().split("\n").slice(-40).join("\n");
    return [`food-order Maven test failed\n${tail}`];
  }
  return [];
}

async function mavenClasspath(dir, label, profiles = []) {
  const out = path.join(dir, "target", profiles.length ? `cp-${profiles.join("-")}.txt` : "cp.txt");
  const args = ["-s", ".mvn/settings.xml", "-q"];
  if (profiles.length) args.push(`-P${profiles.join(",")}`);
  args.push("test", "dependency:build-classpath", "-DincludeScope=runtime", `-Dmdep.outputFile=${out}`);
  const ran = await runCmd(path.join(dir, "mvnw"), args, dir, 360000);
  if (ran.code !== 0) {
    const tail = `${ran.stdout}\n${ran.stderr}`.trim().split("\n").slice(-40).join("\n");
    throw new Error(`${label} Maven test failed\n${tail}`);
  }
  return fs.readFileSync(out, "utf8").trim();
}

async function springLibraryClasspath() {
  const dir = path.join(ROOT, "projects/spring-library");
  const out = path.join(dir, "target", "cp.txt");
  const ran = await runCmd(
    path.join(dir, "mvnw"),
    ["-s", ".mvn/settings.xml", "-q", "test", "dependency:build-classpath", "-DincludeScope=compile", `-Dmdep.outputFile=${out}`],
    dir,
    360000,
  );
  if (ran.code !== 0) {
    const tail = `${ran.stdout}\n${ran.stderr}`.trim().split("\n").slice(-40).join("\n");
    throw new Error(`spring-library Maven test failed\n${tail}`);
  }
  return fs.readFileSync(out, "utf8").trim();
}

function needsJpaCode(code) {
  return /jakarta\.persistence|org\.springframework\.data|org\.springframework\.transaction/.test(code);
}

function needsTestCode(code) {
  return /org\.mockito|org\.junit|org\.springframework\.test|org\.springframework\.boot\.webmvc\.test/.test(code);
}

function needsSecurityCode(code) {
  return /org\.springframework\.security/.test(code);
}

function needsActuatorCode(code) {
  return /\/actuator\/health|management\.endpoints\.web\.exposure/.test(code);
}

async function springProfileClasspath(profiles, testName) {
  const dir = path.join(ROOT, "projects/spring-library-jpa");
  const out = path.join(dir, "target", `cp-${profiles.join("-")}.txt`);
  const ran = await runCmd(
    path.join(dir, "mvnw"),
    [
      "-s", ".mvn/settings.xml", "-q",
      `-P${profiles.join(",")}`,
      "test",
      `-Dtest=${testName}`,
      "-Dsurefire.failIfNoSpecifiedTests=true",
      "dependency:build-classpath",
      "-DincludeScope=runtime",
      `-Dmdep.outputFile=${out}`,
    ],
    dir,
    360000,
  );
  if (ran.code !== 0) {
    const tail = `${ran.stdout}\n${ran.stderr}`.trim().split("\n").slice(-40).join("\n");
    throw new Error(`spring-library-jpa ${profiles.join(",")} test failed\n${tail}`);
  }
  return fs.readFileSync(out, "utf8").trim();
}

async function springJpaClasspath() {
  return mavenClasspath(path.join(ROOT, "projects/spring-library-jpa"), "spring-library-jpa");
}

async function springTestClasspath() {
  const dir = path.join(ROOT, "projects/spring-library-jpa");
  const out = path.join(dir, "target", "cp-test.txt");
  const ran = await runCmd(
    path.join(dir, "mvnw"),
    ["-s", ".mvn/settings.xml", "-q", "dependency:build-classpath", "-DincludeScope=test", `-Dmdep.outputFile=${out}`],
    dir,
    180000,
  );
  if (ran.code !== 0) {
    const tail = `${ran.stdout}\n${ran.stderr}`.trim().split("\n").slice(-40).join("\n");
    throw new Error(`spring-library-jpa test classpath failed\n${tail}`);
  }
  return fs.readFileSync(out, "utf8").trim();
}

function validateGuideTemplate(file, blocks, lang) {
  const errors = [];
  const h2 = blocks
    .filter((block) => block.type === "heading" && block.level === 2)
    .map((block) => block.text.trim().toLowerCase());
  const expect = [
    "why it matters",
    "features",
    "chapters",
    "architecture",
    "data and api",
    "milestones",
    "hints",
    "testing and deployment",
    "resume",
    "interview q&a",
    "pitfalls",
  ];
  expect.forEach((title, index) => {
    if (h2[index] !== title) errors.push(`guide heading ${index + 1} must be "## ${title}"`);
  });
  if (h2.length !== expect.length) errors.push(`a project guide must have exactly ${expect.length} level-2 headings`);
  const words = wordCount(plainText(blocks.filter((block) => block.type !== "code"), { skipCompanyHi: lang === "en" }));
  if (words < 1100 || words > 2800) errors.push(`project guide is ${words} words; keep it between 1100 and 2800`);
  if (!blocks.some((block) => block.type === "table")) errors.push("a project guide needs a comparison table");
  if (!blocks.some((block) => block.type === "diagram")) errors.push("a project guide needs an architecture diagram");
  const chapters = sectionBlocks(blocks, "chapters");
  const chapterText = chapters ? plainText(chapters) : "";
  const links = chapterText.match(/\]\(\.\.\/\.\.\//g) || [];
  if (links.length < 4) errors.push("Chapters needs at least 4 links to earlier courses");
  const milestones = sectionBlocks(blocks, "milestones");
  const mileText = milestones ? plainText(milestones) : "";
  const donePhrase = lang === "en" ? /done when/gi : /ho gaya jab/gi;
  const doneCount = (mileText.match(donePhrase) || []).length;
  if (doneCount < 3) errors.push("Milestones needs at least 3 done-when checks");
  const resume = sectionBlocks(blocks, "resume");
  const resumeText = resume ? plainText(resume) : "";
  if (!resumeText.includes("[")) errors.push("Resume bullets need a [placeholder] the learner fills in");
  if (/\b\d+(\.\d+)?\s*%|\bmillion users\b|\breduced latency by \d+/i.test(resumeText)) {
    errors.push("Resume bullets must not invent a metric");
  }
  const pitfalls = sectionBlocks(blocks, "pitfalls");
  const pitCount = pitfalls
    ? pitfalls.filter((block) => block.type === "ul").reduce((sum, block) => sum + block.items.length, 0)
    : 0;
  if (pitCount < 3 || pitCount > 6) errors.push(`Pitfalls needs 3 to 6 points, found ${pitCount}`);
  const qa = sectionBlocks(blocks, "interview q&a");
  const qaCount = qa ? qa.filter((block) => block.type === "qa").length : 0;
  if (qaCount < 3 || qaCount > 5) errors.push(`Interview Q&A needs 3 to 5 :::qa answers, found ${qaCount}`);
  return errors;
}

function validateChapter(file, blocks, codeKind, lang = "hi", template = "") {
  const errors = [];
  const courseKey = chapterKeyFromFile(file);
  const usesConcept = template === "concept";
  const usesGuide = template === "guide";
  const usesCourseTemplate = !usesConcept && !usesGuide && (courseKey.startsWith("dsa/") || courseKey.startsWith("java-core/") || courseKey.startsWith("spring/") || courseKey.startsWith("sql/") || courseKey.startsWith("java-concurrency/") || courseKey.startsWith("system-design/") || courseKey.startsWith("system-design-cases/") || courseKey.startsWith("lld/"));
  if (usesGuide) {
    errors.push(...validateGuideTemplate(file, blocks, lang));
  } else if (usesConcept) {
    errors.push(...validateConceptTemplate(file, blocks, lang));
  } else if (usesCourseTemplate) {
    errors.push(...validateCourseTemplate(file, blocks));
  } else {
    const need = ["introduction", "practice questions", "assignment", "q&a"];
    for (const title of need) {
      if (!sectionBlocks(blocks, title)) errors.push(`missing section "## ${title.replace(/\b\w/g, (c) => c.toUpperCase())}"`);
    }
    const intro = sectionBlocks(blocks, "introduction");
    if (intro && plainText(intro).length < 280) errors.push("Introduction is too short");

    const numbered = [];
    let current = null;
    for (const block of blocks) {
      if (block.type === "heading" && block.level === 2) {
        current = { text: block.text.trim(), h3: 0 };
        if (/^\d+\.\s+/.test(current.text)) numbered.push(current);
      } else if (block.type === "heading" && block.level === 3 && current) {
        current.h3 += 1;
      }
    }
    if (numbered.length < 3) errors.push("need at least 3 numbered sections, like '## 1. Title'");
    for (const section of numbered) {
      if (section.h3 < 2) errors.push(`"${section.text}" needs at least 2 subsections (###)`);
    }

    const practice = sectionBlocks(blocks, "practice questions");
    if (practice) {
      const count = practice.filter((block) => block.type === "ol").reduce((sum, block) => sum + block.items.length, 0);
      if (count < 5) errors.push("Practice Questions needs at least 5 numbered questions");
    }
    const assignment = sectionBlocks(blocks, "assignment");
    if (assignment && plainText(assignment).length < 80) errors.push("Assignment is too short");
  }

  const qaBlocks = blocks.filter((block) => block.type === "qa");
  if (!usesConcept && !usesGuide && qaBlocks.length < 5) errors.push("need at least 5 :::qa interview answers");
  qaBlocks.forEach((block, index) => {
    if (!block.question) errors.push(`Q&A ${index + 1} has an empty question`);
    if (block.answer.length < 80) errors.push(`Q&A ${index + 1} answer is too short`);
  });

  const prose = plainText(blocks.filter((block) => block.type !== "code"), { skipCompanyHi: lang === "en" });
  if (!usesCourseTemplate && !usesGuide && wordCount(prose) < 450) errors.push(`chapter is too short (${wordCount(prose)} words, need 450)`);
  errors.push(...validateVisualPolicy(file, blocks, lang));
  errors.push(...validateSpeak(blocks, lang));
  if (!usesGuide) errors.push(...validateSummary(blocks));
  if (/order 12 (?:aur|and) amount 100|order id 12 hai aur amount 100|order id is 12 and the amount is 100/i.test(prose)) {
    errors.push("repeated formula: order 12 and amount 100");
  }
  if (/\bbaant hai\b|\bhle\b|\bja hain\b/i.test(prose)) {
    errors.push("Hinglish typo: use a real verb instead of baant hai, hle, or ja hain");
  }

  blocks.forEach((block, index) => {
    if (block.type !== "code" || block.lang !== "sql") return;
    if (/\billustrative\b/i.test(block.meta || "")) return;
    if (!attachedOutput(blocks, index)) {
      errors.push("a ```sql example needs an output fence, or mark the fence ```sql illustrative");
    }
  });

  const markers = prose.match(/\b(hai|hain|mein|hum|yeh|isliye|kyunki|nahi|nahin|matlab|jaise|chahiye|dekho|yaad|samajh|karo|hota|hoti|hote)\b/gi);
  if (lang === "en") {
    const english = prose.match(/\b(the|and|this|that|with|from|when|each|because|which|into|their)\b/gi);
    if (!english || english.length < 40) errors.push("English chapter does not read as full English");
    if (markers && markers.length > 8) errors.push("English chapter still has too much Hinglish");
  } else if (!markers || markers.length < 20) {
    errors.push("explanations should be simple Hinglish (not enough Hinglish markers)");
  }
  if (codeKind === "java") {
    const jobs = javaJobsFrom(blocks);
    if (jobs.length < 2) errors.push("need at least 2 ```java File.java examples");
    const runnable = jobs.filter((job) => job.run);
    if (runnable.length < 2) errors.push("need at least 2 runnable examples marked ```java File.java run");
    for (const job of jobs) {
      if (!/^[A-Za-z_][A-Za-z0-9_]*\.java$/.test(job.filename || "")) {
        errors.push("every java fence needs a filename, like ```java Hello.java");
        continue;
      }
      if (!/\/\/|\/\*/.test(job.code)) errors.push(`${job.filename} needs a comment`);
      const typeName = publicTypeName(job.code);
      const base = job.filename.replace(/\.java$/, "");
      if (typeName !== base) errors.push(`${job.filename} must declare public class/interface/enum/record ${base}`);
      if (job.run && job.expected == null) errors.push(`${job.filename} is marked run but has no output fence after it`);
    }
  }
  if (codeKind === "js") {
    const jobs = jsJobsFrom(blocks);
    if (jobs.length < 2) errors.push("need at least 2 ```js or ```ts examples");
    const runnable = jobs.filter((job) => job.run);
    if (runnable.length < 2) errors.push("need at least 2 runnable examples marked ```js File.js run");
    for (const job of jobs) {
      if (!/^[A-Za-z_][A-Za-z0-9_-]*\.(js|mjs|ts)$/.test(job.filename || "")) {
        errors.push("every js/ts fence needs a filename, like ```js Order.js");
        continue;
      }
      if (!/\/\/|\/\*/.test(job.code)) errors.push(`${job.filename} needs a comment`);
      if (job.run && job.expected == null) errors.push(`${job.filename} is marked run but has no output fence after it`);
    }
  }
  errors.push(...tableShapeErrors(blocks));
  return errors;
}

function runCmd(command, args, cwd, timeoutMs, stdinText = null) {
  return new Promise((resolve) => {
    const child = spawn(command, args, { cwd });
    if (stdinText != null && child.stdin) {
      let text = String(stdinText).replace(/\r\n/g, "\n");
      if (!text.endsWith("\n")) text += "\n";
      child.stdin.write(text);
      child.stdin.end();
    }
    let stdout = "";
    let stderr = "";
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(result);
    };
    const timer = setTimeout(() => {
      stderr += `\nTimed out after ${timeoutMs}ms`;
      child.kill("SIGKILL");
    }, timeoutMs);
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", (error) => {
      finish({ code: 1, stdout, stderr: `${stderr}${error.message}` });
    });
    child.on("close", (code) => {
      finish({ code: code ?? 1, stdout, stderr });
    });
  });
}

async function pool(items, limit, task) {
  const results = new Array(items.length);
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await task(items[index], index);
    }
  }
  const workers = Array.from({ length: Math.min(limit, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

async function ensureJar(fileName, url) {
  const jar = path.join(ROOT, "tools", fileName);
  if (fs.existsSync(jar)) return jar;
  let lastStatus = 0;
  for (let attempt = 1; attempt <= 5; attempt += 1) {
    const response = await fetch(url);
    if (response.ok) {
      fs.mkdirSync(path.dirname(jar), { recursive: true });
      fs.writeFileSync(jar, Buffer.from(await response.arrayBuffer()));
      return jar;
    }
    lastStatus = response.status;
    await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
  }
  throw new Error(`could not download ${fileName} from ${url} (${lastStatus})`);
}

async function ensureH2() {
  await ensureJar("h2-2.3.232.jar", "https://repo1.maven.org/maven2/com/h2database/h2/2.3.232/h2-2.3.232.jar");
}

async function ensureSlf4j() {
  await ensureJar("slf4j-api-2.0.16.jar", "https://repo1.maven.org/maven2/org/slf4j/slf4j-api/2.0.16/slf4j-api-2.0.16.jar");
  await ensureJar("slf4j-simple-2.0.16.jar", "https://repo1.maven.org/maven2/org/slf4j/slf4j-simple/2.0.16/slf4j-simple-2.0.16.jar");
}

async function checkJava(jobs, springCp = "", jpaCp = "", testCp = "", securityCp = "", actuatorCp = "", serviceCp = "") {
  if (!jobs.length) return [];
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "learn-java-"));
  const springJars = springCp ? springCp.split(path.delimiter).filter(Boolean) : [];
  const jpaJars = jpaCp ? jpaCp.split(path.delimiter).filter(Boolean) : [];
  const testJars = testCp ? testCp.split(path.delimiter).filter(Boolean) : [];
  const securityJars = securityCp ? securityCp.split(path.delimiter).filter(Boolean) : [];
  const actuatorJars = actuatorCp ? actuatorCp.split(path.delimiter).filter(Boolean) : [];
  const serviceJars = serviceCp ? serviceCp.split(path.delimiter).filter(Boolean) : [];
  const jpaClasses = path.join(ROOT, "projects/spring-library-jpa/target/classes");
  try {
    const failures = await pool(jobs, 4, async (job) => {
      const dir = fs.mkdtempSync(path.join(tmp, "ex-"));
      const pkg = packageName(job.code);
      const folder = pkg ? path.join(dir, ...pkg.split(".")) : dir;
      fs.mkdirSync(folder, { recursive: true });
      const filePath = path.join(folder, job.filename);
      fs.writeFileSync(filePath, job.code.endsWith("\n") ? job.code : `${job.code}\n`);
      const h2 = path.join(ROOT, "tools", "h2-2.3.232.jar");
      const slf4j = [
        path.join(ROOT, "tools", "slf4j-api-2.0.16.jar"),
        path.join(ROOT, "tools", "slf4j-simple-2.0.16.jar"),
      ];
      const needsJpa = needsJpaCode(job.code);
      const needsTest = needsTestCode(job.code);
      const needsSecurity = needsSecurityCode(job.code);
      const needsActuator = needsActuatorCode(job.code);
      const needsH2 = /jdbc:h2|org\.h2/.test(job.code);
      const needsSlf4j = /org\.slf4j/.test(job.code);
      if (needsH2 && !needsJpa && !fs.existsSync(h2)) {
        return `${job.where} :: ${job.filename}\nmissing H2 jar at learn/tools/h2-2.3.232.jar`;
      }
      if (needsSlf4j && slf4j.some((jar) => !fs.existsSync(jar))) {
        return `${job.where} :: ${job.filename}\nmissing SLF4J jars in learn/tools`;
      }
      const needsSpring = /org\.springframework/.test(job.code);
      if (needsSecurity && needsActuator && !serviceJars.length) {
        return `${job.where} :: ${job.filename}\nmissing Spring service classpath from learn/projects/spring-library-jpa`;
      }
      if (needsSecurity && !needsActuator && !securityJars.length) {
        return `${job.where} :: ${job.filename}\nmissing Spring security classpath from learn/projects/spring-library-jpa`;
      }
      if (needsActuator && !needsSecurity && !actuatorJars.length) {
        return `${job.where} :: ${job.filename}\nmissing Spring actuator classpath from learn/projects/spring-library-jpa`;
      }
      if (needsTest && !needsSecurity && !testJars.length) {
        return `${job.where} :: ${job.filename}\nmissing Spring test classpath from learn/projects/spring-library-jpa`;
      }
      if (needsJpa && !needsTest && !needsSecurity && !needsActuator && !jpaJars.length) {
        return `${job.where} :: ${job.filename}\nmissing Spring JPA classpath from learn/projects/spring-library-jpa`;
      }
      if (needsSpring && !needsJpa && !needsTest && !needsSecurity && !needsActuator && !springJars.length) {
        return `${job.where} :: ${job.filename}\nmissing Spring classpath from learn/projects/spring-library`;
      }
      const stackJars = needsSecurity && needsActuator
        ? serviceJars
        : needsSecurity
          ? securityJars
          : needsActuator
            ? actuatorJars
            : needsTest
              ? [jpaClasses, ...testJars]
              : needsJpa
                ? jpaJars
                : needsSpring
                  ? springJars
                  : [];
      const extraJars = [
        ...stackJars,
        ...(needsH2 && !needsJpa && !needsSecurity && !needsActuator && !needsTest ? [h2] : []),
        ...(needsSlf4j && !needsSpring && !needsJpa && !needsSecurity && !needsActuator && !needsTest ? slf4j : []),
      ];
      const javacArgs = extraJars.length
        ? ["--release", "21", "-cp", extraJars.join(path.delimiter), filePath]
        : ["--release", "21", filePath];
      const compiled = await runCmd("javac", javacArgs, dir, 30000);
      if (compiled.code !== 0) {
        return `${job.where} :: ${job.filename}\n${compiled.stderr || compiled.stdout}`;
      }
      if (!job.run) return "";
      const className = job.filename.replace(/\.java$/, "");
      const main = pkg ? `${pkg}.${className}` : className;
      const classpath = [dir, ...extraJars].join(path.delimiter);
      const ran = await runCmd("java", ["-cp", classpath, main, ...(job.args || [])], dir, needsJpa || needsSecurity || needsActuator ? 30000 : 15000, job.stdin);
      if (ran.code !== 0) {
        return `${job.where} :: ${job.filename} exited ${ran.code}\n${ran.stderr}${ran.stdout}`;
      }
      const actual = ran.stdout.replace(/\r\n/g, "\n").trimEnd();
      const expected = job.expected.replace(/\r\n/g, "\n").trimEnd();
      if (actual !== expected) {
        return `${job.where} :: ${job.filename} output mismatch\nexpected: ${JSON.stringify(expected)}\nactual:   ${JSON.stringify(actual)}`;
      }
      return "";
    });
    return failures.filter(Boolean);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

function isScriptLang(lang) {
  return lang === "js" || lang === "javascript" || lang === "mjs" || lang === "ts";
}

function jsJobsFrom(blocks) {
  const jobs = [];
  function walk(list) {
    list.forEach((block, index) => {
      if (block.type === "code" && isScriptLang(block.lang)) {
        const info = codeCaption(block.lang, block.meta);
        const output = info.run ? attachedOutput(list, index) : null;
        jobs.push({
          filename: info.filename,
          run: info.run,
          code: block.text,
          expected: output ? output.text : null,
          lang: block.lang,
        });
      }
      if (block.type === "qa" && block.answer) walk(parseBlocks(block.answer));
      if (block.type === "answer" && block.text) walk(parseBlocks(block.text));
    });
  }
  walk(blocks);
  return jobs;
}

async function checkJs(jobs) {
  if (!jobs.length) return [];
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "learn-js-"));
  try {
    const failures = await pool(jobs, 4, async (job) => {
      if (!job.run) return "";
      const filePath = path.join(tmp, `${Math.random().toString(16).slice(2)}-${job.filename}`);
      fs.writeFileSync(filePath, job.code.endsWith("\n") ? job.code : `${job.code}\n`);
      const args = job.filename.endsWith(".ts") ? ["--experimental-strip-types", filePath] : [filePath];
      const ran = await runCmd("node", args, tmp, 15000);
      if (ran.code !== 0) {
        return `${job.where} :: ${job.filename} exited ${ran.code}\n${ran.stderr}${ran.stdout}`;
      }
      const actual = ran.stdout.replace(/\r\n/g, "\n").trimEnd();
      const expected = (job.expected || "").replace(/\r\n/g, "\n").trimEnd();
      if (actual !== expected) {
        return `${job.where} :: ${job.filename} output mismatch\nexpected: ${JSON.stringify(expected)}\nactual:   ${JSON.stringify(actual)}`;
      }
      return "";
    });
    return failures.filter(Boolean);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

function syntaxJobsFrom(blocks) {
  const jobs = [];
  function walk(list) {
    for (const block of list) {
      if (block.type !== "code") {
        if (block.type === "qa" && block.answer) walk(parseBlocks(block.answer));
        if (block.type === "answer" && block.text) walk(parseBlocks(block.text));
        continue;
      }
      if (block.lang === "yaml" || block.lang === "yml") jobs.push({ kind: "yaml", text: block.text });
      else if (block.lang === "json") jobs.push({ kind: "json", text: block.text });
      else if (block.lang === "groovy" || block.lang === "jenkins") jobs.push({ kind: "groovy", text: block.text });
      else if (block.lang === "dockerfile" || block.lang === "docker") jobs.push({ kind: "docker", text: block.text });
    }
  }
  walk(blocks);
  return jobs;
}

function stripYamlComment(line) {
  let out = "";
  let quote = "";
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quote) {
      out += ch;
      if (ch === quote && line[i - 1] !== "\\") quote = "";
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      out += ch;
      continue;
    }
    if (ch === "#") break;
    out += ch;
  }
  return out.trimEnd();
}

function parseSimpleYaml(text) {
  const lines = [];
  text.replace(/\r\n/g, "\n").split("\n").forEach((line, index) => {
    if (line.includes("\t")) throw new Error(`line ${index + 1}: tabs are not allowed`);
    const stripped = stripYamlComment(line);
    if (!stripped.trim()) return;
    const indent = stripped.match(/^ */)[0].length;
    lines.push({ indent, body: stripped.trim(), line: index + 1 });
  });
  if (!lines.length) throw new Error("empty YAML");

  function parseBlock(start, indent) {
    if (lines[start].body.startsWith("- ") || lines[start].body === "-") return parseList(start, indent);
    return parseMap(start, indent);
  }

  function parseMap(start, indent) {
    const obj = {};
    let i = start;
    while (i < lines.length && lines[i].indent === indent && !lines[i].body.startsWith("- ")) {
      const row = lines[i];
      const colon = row.body.indexOf(":");
      if (colon <= 0) throw new Error(`line ${row.line}: expected key:`);
      const key = row.body.slice(0, colon).trim();
      const rest = row.body.slice(colon + 1).trim();
      if (rest === "|" || rest === ">") {
        const buf = [];
        i += 1;
        while (i < lines.length && lines[i].indent > indent) {
          buf.push(lines[i].body);
          i += 1;
        }
        obj[key] = buf.join("\n");
        continue;
      }
      if (rest === "") {
        if (i + 1 >= lines.length || lines[i + 1].indent <= indent) {
          obj[key] = "";
          i += 1;
          continue;
        }
        const parsed = parseBlock(i + 1, lines[i + 1].indent);
        obj[key] = parsed.value;
        i = parsed.next;
        continue;
      }
      obj[key] = rest;
      i += 1;
    }
    return { value: obj, next: i };
  }

  function parseList(start, indent) {
    const arr = [];
    let i = start;
    while (i < lines.length && lines[i].indent === indent && (lines[i].body.startsWith("- ") || lines[i].body === "-")) {
      const row = lines[i];
      const rest = row.body === "-" ? "" : row.body.slice(2).trim();
      if (rest === "") {
        if (i + 1 < lines.length && lines[i + 1].indent > indent) {
          const parsed = parseBlock(i + 1, lines[i + 1].indent);
          arr.push(parsed.value);
          i = parsed.next;
        } else {
          arr.push("");
          i += 1;
        }
        continue;
      }
      const inlineKey = rest.match(/^([A-Za-z0-9_.-]+):\s*(.*)$/);
      if (inlineKey) {
        const obj = {};
        const value = inlineKey[2].trim();
        if (value === "") {
          if (i + 1 < lines.length && lines[i + 1].indent > indent) {
            const parsed = parseBlock(i + 1, lines[i + 1].indent);
            obj[inlineKey[1]] = parsed.value;
            i = parsed.next;
          } else {
            obj[inlineKey[1]] = "";
            i += 1;
          }
        } else {
          obj[inlineKey[1]] = value;
          i += 1;
        }
        while (i < lines.length && lines[i].indent > indent && !(lines[i].body.startsWith("- ") && lines[i].indent === indent)) {
          if (lines[i].indent === indent) break;
          if (lines[i].body.startsWith("- ") && lines[i].indent !== indent) {
            break;
          }
          const child = lines[i];
          const c = child.body.indexOf(":");
          if (c <= 0) throw new Error(`line ${child.line}: expected key`);
          const ck = child.body.slice(0, c).trim();
          const cv = child.body.slice(c + 1).trim();
          if (cv === "") {
            if (i + 1 < lines.length && lines[i + 1].indent > child.indent) {
              const parsed = parseBlock(i + 1, lines[i + 1].indent);
              obj[ck] = parsed.value;
              i = parsed.next;
              continue;
            }
            obj[ck] = "";
            i += 1;
            continue;
          }
          obj[ck] = cv;
          i += 1;
        }
        arr.push(obj);
        continue;
      }
      arr.push(rest);
      i += 1;
    }
    return { value: arr, next: i };
  }

  const parsed = parseBlock(0, lines[0].indent);
  if (parsed.next < lines.length) throw new Error(`line ${lines[parsed.next].line}: could not place this line`);
  return parsed.value;
}

function checkBraces(text) {
  const cleaned = text
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/.*$/gm, "")
    .replace(/"(?:\\.|[^"\\])*"/g, "\"\"")
    .replace(/'(?:\\.|[^'\\])'/g, "''");
  const pairs = { "{": "}", "(": ")", "[": "]" };
  const stack = [];
  for (const ch of cleaned) {
    if (pairs[ch]) stack.push(pairs[ch]);
    else if (ch === "}" || ch === ")" || ch === "]") {
      if (stack.pop() !== ch) return "unbalanced bracket";
    }
  }
  if (stack.length) return "unbalanced bracket";
  return "";
}

function checkSyntax(jobs) {
  const errors = [];
  for (const job of jobs) {
    try {
      if (job.kind === "json") JSON.parse(job.text);
      else if (job.kind === "yaml") parseSimpleYaml(job.text);
      else if (job.kind === "groovy") {
        const problem = checkBraces(job.text);
        if (problem) throw new Error(problem);
      } else if (job.kind === "docker" && !/^FROM\s+\S+/m.test(job.text)) {
        throw new Error("Dockerfile needs a FROM line");
      }
    } catch (error) {
      errors.push(`${job.where} :: ${job.kind} syntax\n${error.message}`);
    }
  }
  return errors;
}

function sqlJobsFrom(blocks) {
  const jobs = [];
  function walk(list) {
    list.forEach((block, index) => {
      if (block.type === "code" && block.lang === "sql" && !/\billustrative\b/i.test(block.meta || "")) {
        const output = attachedOutput(list, index);
        if (output) jobs.push({ code: block.text, expected: output.text });
      }
      if (block.type === "qa" && block.answer) walk(parseBlocks(block.answer));
      if (block.type === "answer" && block.text) walk(parseBlocks(block.text));
    });
  }
  walk(blocks);
  return jobs;
}

async function checkSql(jobs) {
  if (!jobs.length) return [];
  const script = path.join(ROOT, "tools", "run_sql.py");
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "learn-sql-"));
  try {
    const failures = await pool(jobs, 4, async (job, index) => {
      const file = path.join(tmp, `${index}.sql`);
      fs.writeFileSync(file, job.code.endsWith("\n") ? job.code : `${job.code}\n`);
      const ran = await runCmd("python3", [script, file], tmp, 8000);
      if (ran.code !== 0) {
        return `${job.where} :: SQL failed\n${ran.stderr || ran.stdout}\n${job.code}`;
      }
      const actual = ran.stdout.replace(/\r\n/g, "\n").trimEnd();
      const expected = job.expected.replace(/\r\n/g, "\n").trimEnd();
      if (actual !== expected) {
        return `${job.where} :: SQL output mismatch\nexpected: ${JSON.stringify(expected)}\nactual:   ${JSON.stringify(actual)}`;
      }
      return "";
    });
    return failures.filter(Boolean);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

const SEARCH_STOP = new Set(["vs", "and", "the", "a", "an", "of", "or", "to", "in", "for"]);

function searchTokens(query) {
  return query.toLowerCase().split(/[^a-z0-9+]+/).filter((word) => word && !SEARCH_STOP.has(word));
}

function searchWords(text) {
  return String(text || "").toLowerCase().split(/[^a-z0-9+]+/).filter(Boolean);
}

function searchHits(token, text) {
  return searchWords(text).some((word) => word.includes(token));
}

function searchScore(item, tokens) {
  const title = item.titleEn || item.title || "";
  const headings = item.headingsEn || item.headings || "";
  const body = `${item.summaryEn || item.summary || ""}\n${item.textEn || item.text || ""}`;
  let matched = 0;
  let points = 0;
  for (const token of tokens) {
    if (searchHits(token, title)) {
      matched += 1;
      points += 100;
    } else if (searchHits(token, headings)) {
      matched += 1;
      points += 40;
    } else if (searchHits(token, body)) {
      matched += 1;
      points += 10;
    }
  }
  if (!matched) return -1;
  return matched * 1000 + points;
}

function checkSearchRanking(items) {
  const expect = [
    ["primary key vs foreign", "keys-constraints"],
    ["gosling", "what-is-java"],
    ["binary sea", "binary-search"],
  ];
  const errors = [];
  for (const [query, slug] of expect) {
    const tokens = searchTokens(query);
    const ranked = items
      .map((item) => ({ item, score: searchScore(item, tokens) }))
      .filter((row) => row.score >= 0)
      .sort((a, b) => b.score - a.score || String(a.item.title).localeCompare(String(b.item.title)));
    const top = ranked[0];
    if (!top || !String(top.item.url || "").includes(slug)) {
      errors.push(`search ${JSON.stringify(query)} top is ${top ? top.item.url : "nothing"}, expected ${slug}`);
    }
  }
  return errors;
}

function localLinkErrors() {
  const errors = [];
  const files = [];
  const walk = (dir) => {
    for (const name of fs.readdirSync(dir)) {
      if (name === "node_modules" || name === "tools") continue;
      const full = path.join(dir, name);
      if (fs.statSync(full).isDirectory()) walk(full);
      else if (name.endsWith(".html")) files.push(full);
    }
  };
  walk(ROOT);
  const attr = /(?:href|src)="([^"]*)"/g;
  for (const file of files) {
    const html = fs.readFileSync(file, "utf8");
    for (const match of html.matchAll(attr)) {
      const raw = match[1].trim();
      if (!raw || raw.startsWith("#") || /^[a-z][a-z0-9+.-]*:/i.test(raw)) continue;
      const pathOnly = raw.split("#")[0].split("?")[0];
      if (!pathOnly) continue;
      const target = path.normalize(path.resolve(path.dirname(file), pathOnly));
      const rel = path.relative(ROOT, target);
      if (rel.startsWith("..") || path.isAbsolute(rel)) continue;
      const asDir = pathOnly.endsWith("/") || (fs.existsSync(target) && fs.statSync(target).isDirectory());
      const check = asDir ? path.join(target, "index.html") : target;
      if (!fs.existsSync(check)) {
        errors.push(`${path.relative(ROOT, file)}: broken link ${raw}`);
      }
    }
  }
  return errors;
}

function generatedVisualErrors() {
  const errors = [];
  const walk = (dir) => {
    for (const name of fs.readdirSync(dir)) {
      if (name === "node_modules" || name === "tools" || name === "content" || name === "src") continue;
      const full = path.join(dir, name);
      if (fs.statSync(full).isDirectory()) walk(full);
      else if (name.endsWith(".html")) {
        const html = fs.readFileSync(full, "utf8");
        const rel = path.relative(ROOT, full);
        if (/data-steps|node__orb|data-step="play"|class="diagram"/.test(html)) {
          errors.push(`${rel}: old circle step diagram is still on the page`);
        }
        const cards = html.match(/class="company"/g);
        if (cards && cards.length > 2) errors.push(`${rel}: ${cards.length} company cards, maximum is one per language`);
        const figs = html.match(/class="fig"/g);
        if (figs && figs.length > 6) errors.push(`${rel}: ${figs.length} diagrams, maximum is 3 per language`);
        if (rel.startsWith("course/") && rel.split("/").length === 4) {
          const kinds = new Set();
          if (/class="code/.test(html)) kinds.add("code");
          if (/class="fig"/.test(html)) kinds.add("diagram");
          if (/class="note /.test(html) || /class="note"/.test(html)) kinds.add("note");
          if (/<table\b/.test(html)) kinds.add("table");
          if (/class="company"/.test(html)) kinds.add("company");
          if (/data-steps|class="diagram"/.test(html)) kinds.add("step-player");
          if (kinds.size > 4) errors.push(`${rel}: ${kinds.size} block kinds (${[...kinds].join(", ")}), maximum is 4`);
        }
        if (rel.endsWith("course/sql/transactions-acid/index.html") && !/dirty read blocked/.test(html)) {
          errors.push(`${rel}: isolation diagram must say READ COMMITTED blocks a dirty read`);
        }
      }
    }
  };
  walk(ROOT);
  return errors;
}

function fileSlug(file) {
  return path.basename(file, ".md").replace(/^\d+-/, "");
}

function loadChapter(section, spec) {
  const dir = path.join(CONTENT, "chapters", section.id);
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((name) => name.endsWith(".md") && !name.endsWith(".en.md"));
  const hits = [];
  for (const name of files) {
    const full = path.join(dir, name);
    let parsed;
    try {
      parsed = parseFrontMatter(fs.readFileSync(full, "utf8"));
    } catch (error) {
      throw new Error(`${path.relative(ROOT, full)}: ${error.message}`);
    }
    const fromName = fileSlug(name);
    const fromMatter = parsed.data.slug || fromName;
    if (fromMatter === spec.slug || fromName === spec.slug) {
      hits.push({ full, name, ...parsed, fromName });
    }
  }
  if (hits.length > 1) {
    throw new Error(`${section.id}/${spec.slug} matches more than one file`);
  }
  return hits[0] || null;
}

function loadPosts() {
  const dir = path.join(CONTENT, "blog");
  if (!fs.existsSync(dir)) return [];
  const posts = [];
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith(".md") || name.endsWith(".en.md") || name.toLowerCase() === "readme.md") continue;
    const full = path.join(dir, name);
    let parsed;
    try {
      parsed = parseFrontMatter(fs.readFileSync(full, "utf8"));
    } catch (error) {
      throw new Error(`${path.relative(ROOT, full)}: ${error.message}`);
    }
    const slug = name.replace(/\.md$/, "");
    const date = String(parsed.data.date || "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
      throw new Error(`${name}: date must be YYYY-MM-DD`);
    }
    const today = new Date().toISOString().slice(0, 10);
    if (date > today) throw new Error(`${name}: dated ${date}, which is after today (${today})`);
    if (!parsed.data.title) throw new Error(`${name}: title is required`);
    if (!parsed.data.description) throw new Error(`${name}: description is required`);
    const blocks = parseBlocks(parsed.body);
    assignIds(blocks);
    let enTitle = "";
    let enDescription = "";
    let enBlocks = null;
    let enWords = 0;
    const enFull = full.replace(/\.md$/, ".en.md");
    if (fs.existsSync(enFull)) {
      const enParsed = parseFrontMatter(fs.readFileSync(enFull, "utf8"));
      enBlocks = parseBlocks(enParsed.body);
      assignIds(enBlocks, "en");
      enTitle = String(enParsed.data.title || "");
      enDescription = String(enParsed.data.description || "");
      enWords = wordCount(plainText(enBlocks.filter((block) => block.type !== "code"), { skipCompanyHi: true }));
      const claim = /\bI ran\b|Maine [^\n.]{0,40}chala/i;
      if (claim.test(parsed.body) || claim.test(enParsed.body || "")) {
        throw new Error(`${name}: blog post claims the author ran something; describe the result without that claim`);
      }
    }
    posts.push({
      slug,
      date,
      title: String(parsed.data.title),
      description: String(parsed.data.description),
      enTitle,
      enDescription,
      tags: parsed.data.tags,
      blocks,
      enBlocks,
      words: wordCount(plainText(blocks.filter((block) => block.type !== "code"))),
      enWords,
      where: path.relative(ROOT, full),
    });
  }
  posts.sort((a, b) => (a.date === b.date ? b.slug.localeCompare(a.slug) : b.date.localeCompare(a.date)));
  return posts;
}

function pager(prev, next) {
  const left = prev
    ? `<a class="pager__prev" href="${esc(prev.href)}"><span>${esc(prev.label)}</span><strong>${esc(prev.title)}</strong></a>`
    : "<span></span>";
  const right = next
    ? `<a class="pager__next" href="${esc(next.href)}"><span>${esc(next.label)}</span><strong>${esc(next.title)}</strong></a>`
    : "<span></span>";
  return `<nav class="pager" aria-label="Adjacent pages">${left}${right}</nav>`;
}

function tagsHtml(tags, depth) {
  return tags
    .map((tag) => `<a class="tag" href="${esc(rel(depth, `search/?tag=${encodeURIComponent(tag)}`))}">${esc(tag)}</a>`)
    .join(" ");
}

const ASSET_VERSION = (() => {
  const map = {};
  for (const file of ["site.css", "site.js"]) {
    const p = path.join(SRC, file);
    if (fs.existsSync(p)) {
      map[file] = crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex").slice(0, 8);
    }
  }
  return map;
})();

function socialTags({ title, description, path, ogType, noindex }) {
  const url = `${SITE_URL}${path}`;
  const ogImage = "https://abhishek2k21.github.io/my-portfolio/og-image.png";
  const robots = noindex ? `\n  <meta name="robots" content="noindex, follow">` : "";
  let ldJson = "";
  if (ogType === "article") {
    ldJson = `\n  <script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description,
      url,
      author: { "@type": "Person", name: "Abhishek Kumar" },
    })}</script>`;
  } else if (path.startsWith("course/")) {
    ldJson = `\n  <script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Course",
      name: title,
      description,
      url,
      provider: { "@type": "Person", name: "Abhishek Kumar" },
    })}</script>`;
  }
  return `<link rel="canonical" href="${esc(url)}">
  <meta name="theme-color" content="#fafafa" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#09090b" media="(prefers-color-scheme: dark)">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:site_name" content="Learn · Abhishek Kumar">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${ogImage}">${robots}${ldJson}${analyticsTags()}`;
}

function layout({ title, description, titleEn, descriptionEn, depth, active, main, extraHead = "", reading = false, path = "", ogType = "website", noindex = false }) {
  const enTitle = titleEn || title;
  const enDescription = descriptionEn || description;
  const home = rel(depth, "");
  const portfolio = "../".repeat(depth + 1);
  const asset = (file) => `${"../".repeat(depth)}assets/${file}${ASSET_VERSION[file] ? `?v=${ASSET_VERSION[file]}` : ""}`;
  const nav = [
    ["home", "Home", ""],
    ["blog", "Blog", "blog/"],
    ["course", "Course", "course/"],
    ["search", "Search", "search/"],
  ];
  const topLinks = nav
    .map(([id, label, href]) => {
      const current = id === active ? ' aria-current="page"' : "";
      return `<a href="${esc(rel(depth, href))}"${current}>${label}</a>`;
    })
    .join("");
  const sideLinks = nav
    .map(([id, label, href]) => {
      const current = id === active ? ' aria-current="page"' : "";
      return `<li><a href="${esc(rel(depth, href))}"${current}>${label}</a></li>`;
    })
    .join("");
  return `<!doctype html>
<html lang="hi-Latn" data-title-hi="${esc(title)}" data-title-en="${esc(enTitle)}" data-desc-hi="${esc(description)}" data-desc-en="${esc(enDescription)}"${reading ? ' data-chapter="true"' : ""}${noindex ? ' data-noindex="true"' : ""}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script>
    (function () {
      var saved = null;
      try { saved = localStorage.getItem("learn-theme"); } catch (error) { saved = null; }
      if (saved === "dark") document.documentElement.setAttribute("data-theme", "dark");
      else if (saved !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        document.documentElement.setAttribute("data-theme", "dark");
      }
      var lang = null;
      try { lang = localStorage.getItem("learn-lang"); } catch (error) { lang = null; }
      var english = lang === "en";
      if (english) document.documentElement.setAttribute("data-lang", "en");
      document.documentElement.lang = english ? "en" : "hi-Latn";
      if (document.documentElement.getAttribute("data-chapter") === "true") {
        var side = null;
        try { side = localStorage.getItem("learn-sidebar"); } catch (error) { side = null; }
        if (side === "hidden") document.documentElement.classList.add("sidebar-hidden");
      }
    })();
  </script>
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${socialTags({ title, description, path, ogType, noindex })}
  <script>
    (function () {
      var english = document.documentElement.getAttribute("data-lang") === "en";
      var title = document.documentElement.getAttribute(english ? "data-title-en" : "data-title-hi");
      if (title) document.title = title;
      var desc = document.querySelector('meta[name="description"]');
      var descText = document.documentElement.getAttribute(english ? "data-desc-en" : "data-desc-hi");
      if (desc && descText) desc.setAttribute("content", descText);
      function setMeta(selector, value) {
        var node = document.querySelector(selector);
        if (node && value) node.setAttribute("content", value);
      }
      setMeta('meta[property="og:title"]', title);
      setMeta('meta[property="og:description"]', descText);
      setMeta('meta[name="twitter:title"]', title);
      setMeta('meta[name="twitter:description"]', descText);
    })();
  </script>
  <link rel="icon" href="${esc(asset("favicon.svg"))}" type="image/svg+xml">
  <link rel="stylesheet" href="${esc(asset("site.css"))}">
  ${extraHead}
</head>
<body>
  <a class="skip" href="#main"><span class="lang-hi">Seedha content pe</span><span class="lang-en">Skip to content</span></a>
  <div class="backdrop" data-backdrop hidden></div>
  <header class="top">
    <div class="top__inner">
      <a class="brand" href="${esc(home)}">
        <span class="brand__mark">AK</span>
        <span>
          <span class="brand__name">Learn</span>
          <span class="brand__sub">Abhishek Kumar</span>
        </span>
      </a>
      <nav class="topnav" aria-label="Learn">${topLinks}</nav>
      <div class="top__tools">
        <form class="header-search" data-header-search data-index="${esc(rel(depth, "search-index.json"))}" data-root="${esc(rel(depth, ""))}" role="search">
          <button type="button" class="header-search__toggle" data-header-search-toggle aria-expanded="false" aria-label="Open search">🔍</button>
          <span class="header-search__field">
            <input type="search" data-header-q aria-label="Search notes" placeholder="Search" autocomplete="off">
            <button type="button" class="header-search__clear" data-header-clear aria-label="Clear search" hidden>×</button>
          </span>
          <div class="header-results" data-header-results hidden></div>
        </form>
        <a class="tool portfolio-link" href="${esc(portfolio)}">Portfolio</a>
        <div class="lang-switch" role="group" aria-label="Language">
          <button type="button" data-lang-set="hi">Hinglish</button>
          <button type="button" data-lang-set="en">English</button>
        </div>
        <button class="tool" type="button" data-theme-toggle data-hi-off="Andhera" data-en-off="Dark mode" data-hi-on="Roshni" data-en-on="Light mode" aria-label="Switch to dark mode">Dark mode</button>
        <button class="menu-btn" type="button" data-nav-toggle aria-expanded="false" aria-controls="sidebar"><span class="lang-hi">Menu</span><span class="lang-en">Menu</span></button>
      </div>
    </div>
  </header>
  <div class="shell">
    <aside class="sidebar" id="sidebar">
      <p class="side-label">Site</p>
      <ul class="side-links">${sideLinks}</ul>
      @@SIDEBAR@@
    </aside>
    <main id="main">
      <noscript><p class="note">JavaScript off hai — Hinglish notes poori tarah padhe ja sakte hain; search, quiz aur language toggle ke liye JS chalu karein.</p></noscript>
      ${main}
    </main>
  </div>
  <footer class="foot">
    <div class="foot__inner">
      <div>
        <p>Abhishek Kumar · Learn</p>
        <p><span class="lang-hi">Roz ka blog aur Java backend notes simple Hinglish mein.</span><span class="lang-en">Daily blog and Java backend notes in plain English.</span></p>
      </div>
      <p><a href="${esc(portfolio)}">Portfolio</a> · <a href="${esc(rel(depth, "blog/feed.xml"))}">RSS</a></p>
    </div>
  </footer>
  <script src="${esc(asset("site.js"))}" defer></script>
</body>
</html>
`.replace("@@SIDEBAR@@", "<!--sidebar-->");
}

function withSidebar(html, sidebar) {
  return html.replace("<!--sidebar-->", sidebar);
}

function writePage(relPath, html) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html.endsWith("\n") ? html : `${html}\n`);
}

function sitemapPaths(sections, posts) {
  const paths = ["", "course/", "blog/"];
  for (const post of posts) paths.push(`blog/${post.slug}/`);
  for (const section of sections) {
    if (courseStatus(section) === "soon") continue;
    paths.push(`course/${section.id}/`);
    for (const chapter of section.chapters) {
      if (!chapterIsReady(chapter)) continue;
      paths.push(`course/${section.id}/${chapter.slug}/`);
    }
  }
  return [...new Set(paths)].sort((a, b) => a.localeCompare(b));
}

function renderSitemap(paths) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = paths
    .map((item) => `  <url><loc>${SITE_URL}${item}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function missingSitemapFiles(paths) {
  const missing = [];
  for (const item of paths) {
    const file = path.join(ROOT, item, "index.html");
    if (!fs.existsSync(file)) missing.push(item || "/");
  }
  return missing;
}

function expectedNoindexFiles(sections) {
  const set = new Set();
  for (const section of sections) {
    const soon = courseStatus(section) === "soon";
    if (soon) set.add(`course/${section.id}/index.html`);
    for (const chapter of section.chapters) {
      if (!chapter.written) continue;
      if (soon || !chapterIsReady(chapter)) set.add(`course/${section.id}/${chapter.slug}/index.html`);
    }
  }
  return set;
}

function walkHtml(dir, files = []) {
  for (const name of fs.readdirSync(dir)) {
    if (name === "node_modules" || name === "content" || name === "src" || name === "tools" || name === "projects" || name === "syllabus" || name === "audits") continue;
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walkHtml(full, files);
    else if (name.endsWith(".html")) files.push(full);
  }
  return files;
}

function seoReport(sections, publicPaths) {
  const errors = [];
  const noindex = expectedNoindexFiles(sections);
  const htmlFiles = walkHtml(ROOT);
  const seen = new Set();
  for (const full of htmlFiles) {
    const rel = path.relative(ROOT, full).split(path.sep).join("/");
    seen.add(rel);
    const html = fs.readFileSync(full, "utf8");
    const canonical = (html.match(/<link rel="canonical" href="([^"]+)">/) || [])[1];
    const ogUrl = (html.match(/<meta property="og:url" content="([^"]+)">/) || [])[1];
    const expected = rel === "index.html" ? SITE_URL : `${SITE_URL}${rel.replace(/index\.html$/, "")}`;
    if (!canonical) errors.push(`${rel}: missing canonical`);
    else if (canonical !== expected) errors.push(`${rel}: canonical is ${canonical}, expected ${expected}`);
    if (!/<meta property="og:title" content="[^"]+">/.test(html)) errors.push(`${rel}: missing og:title`);
    if (!/<meta property="og:description" content="[^"]+">/.test(html)) errors.push(`${rel}: missing og:description`);
    if (!ogUrl) errors.push(`${rel}: missing og:url`);
    else if (ogUrl !== expected) errors.push(`${rel}: og:url is ${ogUrl}, expected ${expected}`);
    const hasNoindex = /<meta name="robots" content="noindex, follow">/.test(html);
    if (noindex.has(rel) && !hasNoindex) errors.push(`${rel}: Coming soon page is missing noindex`);
    if (!noindex.has(rel) && hasNoindex) errors.push(`${rel}: open page has noindex`);
  }
  for (const rel of noindex) {
    if (!seen.has(rel)) errors.push(`${rel}: Coming soon page was not generated`);
  }
  for (const item of publicPaths) {
    const rel = `${item}index.html`;
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) continue;
    const html = fs.readFileSync(full, "utf8");
    if (/<meta name="robots" content="noindex/.test(html)) errors.push(`sitemap URL ${item} has noindex`);
  }
  return { errors, htmlCount: htmlFiles.length, noindexCount: noindex.size };
}

const TRACK_SHORT = {
  sde: "SDE",
  sdet: "SDET",
  frontend: "Frontend",
  devops: "DevOps",
  career: "Career",
};

function trackLabel(track) {
  return TRACK_SHORT[track.id] || track.title;
}

function courseStatus(section) {
  if (section.status === "featured" || section.status === "secondary" || section.status === "soon") return section.status;
  return "soon";
}

function chapterIsReady(chapter) {
  return chapter.status === "ready" && chapter.written;
}

function trackNav(sections, depth) {
  const items = groupByTrack(sections)
    .map((track) => `<li><a href="${esc(`${rel(depth, "")}#track-${track.id}`)}">${esc(trackLabel(track))}</a></li>`)
    .join("");
  return `<p class="side-label">${bi("Path", "Tracks")}</p><ul class="chapter-nav">${items}</ul>`;
}

function oneTrackSidebar(sections, depth, trackId, currentSectionId, currentSlug) {
  const track = groupByTrack(sections).find((item) => item.id === trackId);
  if (!track) return trackNav(sections, depth);
  const courses = track.sections
    .map((section) => {
      const open = section.id === currentSectionId;
      const courseCurrent = open && !currentSlug ? ' aria-current="page"' : "";
      if (courseStatus(section) === "soon") {
        return `<li><span class="soon"><span class="nav-title">${esc(section.title)}</span><span class="badge">${bi("Abhi nahi", "Coming soon")}</span></span></li>`;
      }
      const chapters = open
        ? `<ol class="chapter-nav">${section.chapters
            .map((chapter, index) => {
              const num = String(index + 1).padStart(2, "0");
              const label = `<span class="nav-title">${bi(chapter.title, chapter.enTitle || chapter.title)}</span>`;
              if (!chapter.written) return `<li><span class="soon"><span class="num">${num}</span>${label}<span class="badge">${bi("Abhi nahi", "Coming soon")}</span></span></li>`;
              const here = currentSlug === chapter.slug ? ' aria-current="page"' : "";
              const mark = ` data-chapter-link="${esc(`${section.id}/${chapter.slug}`)}"`;
              const tick = `<span class="tick" aria-hidden="true"></span>`;
              return `<li><a href="${esc(rel(depth, chapter.url))}"${here}${mark}><span class="num">${num}</span>${label}${tick}</a></li>`;
            })
            .join("")}</ol>`
        : "";
      return `<li><a href="${esc(rel(depth, `course/${section.id}/`))}"${courseCurrent}>${esc(section.title)}</a>${chapters}</li>`;
    })
    .join("");
  return `<p class="side-label">${esc(trackLabel(track))}</p><ol class="chapter-nav">${courses}</ol>`;
}

function bi(hi, en) {
  return `<span class="lang-hi">${esc(hi)}</span><span class="lang-en">${esc(en || hi)}</span>`;
}

function chapterSidebar(sections, depth, current) {
  const blocks = sections
    .map((section) => {
      const items = section.chapters
        .map((chapter, index) => {
          const num = String(index + 1).padStart(2, "0");
          const here = current && current.section === section.id && current.slug === chapter.slug;
          const label = `<span class="nav-title">${bi(chapter.title, chapter.enTitle || chapter.title)}</span>`;
          if (!chapter.written) {
            return `<li><span class="soon"><span class="num">${num}</span>${label}<span class="badge">${bi("Abhi nahi", "Coming soon")}</span></span></li>`;
          }
          const currentAttr = here ? ' aria-current="page"' : "";
          return `<li><a href="${esc(rel(depth, chapter.url))}"${currentAttr}><span class="num">${num}</span>${label}</a></li>`;
        })
        .join("");
      return `<p class="side-label">${esc(section.title)}</p><ol class="chapter-nav">${items}</ol>`;
    })
    .join("");
  return blocks;
}

function writtenPath(section, hrefFor) {
  return section.chapters.filter((chapter) => chapter.written).map((chapter) => ({
    id: `${section.id}/${chapter.slug}`,
    href: hrefFor(chapter),
    title: chapter.title,
    titleEn: chapter.enTitle || chapter.title,
  }));
}

function progressWidgets(section, hrefFor) {
  const path = writtenPath(section, hrefFor);
  if (!path.length) return "";
  const ids = path.map((item) => item.id).join(",");
  return `<p class="progress-label" data-course-progress data-chapters="${esc(ids)}">${bi(`0 / ${path.length} ho gaye`, `0 / ${path.length} done`)}</p><div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="${path.length}" aria-valuenow="0" aria-label="Chapters you marked done"><span data-course-meter style="width:0"></span></div><p class="continue-row"><a class="btn btn--ghost" data-continue-course="${esc(section.id)}" href="${esc(path[0].href)}">${bi("Aage", "Continue")}</a></p><script type="application/json" data-course-path="${esc(section.id)}">${JSON.stringify(path)}</script>`;
}

function analyticsTags() {
  const parts = [];
  if (ANALYTICS_CONFIG.cfBeaconToken) {
    parts.push(`<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${esc(JSON.stringify({ token: ANALYTICS_CONFIG.cfBeaconToken }))}'></script>`);
  }
  if (ANALYTICS_CONFIG.gaMeasurementId) {
    const id = esc(ANALYTICS_CONFIG.gaMeasurementId);
    parts.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${id}",{anonymize_ip:true});</script>`);
  }
  return parts.length ? `\n  ${parts.join("\n  ")}` : "";
}

function captureBanner(compact = false) {
  return `<aside class="capture-box${compact ? " capture-box--compact" : ""}" data-capture-box>
      <div class="capture-box__copy">
        <p class="kicker"><span class="lang-hi">Free Study Group & Cheat Sheets</span><span class="lang-en">Free Study Group & Cheat Sheets</span></p>
        <h3><span class="lang-hi">Roz ke Java, System Design, aur Interview notes ek jagah</span><span class="lang-en">Daily Java, System Design, and Interview notes in one place</span></h3>
        <p class="muted"><span class="lang-hi">Doubts poochho, weekly cheat sheets pao, aur peer group ke saath streak banao.</span><span class="lang-en">Ask doubts, grab weekly cheat sheets, and keep your study streak going with peers.</span></p>
      </div>
      <div class="capture-box__actions">
        <a class="btn" href="${esc(COMMUNITY_URL)}" target="_blank" rel="noopener"><span class="lang-hi">Study group join karo</span><span class="lang-en">Join study group</span></a>
      </div>
    </aside>`;
}

function goalPickerBlock() {
  return `<section class="goal-picker" data-goal-picker aria-label="Goal picker">
      <div class="goal-picker__head">
        <h2><span class="lang-hi">Apna goal chuno</span><span class="lang-en">Pick your goal</span></h2>
        <button type="button" class="goal-reset" data-goal-set="all" aria-pressed="true"><span class="lang-hi">Sab dikhao</span><span class="lang-en">Show all</span></button>
      </div>
      <div class="goal-pills" role="group" aria-label="Learning tracks">
        <button type="button" class="goal-pill" data-goal-set="sde" data-goal-href="course/java-core/" data-hi="Java Core → DSA → SQL → Spring Boot → System Design" data-en="Java Core → DSA → SQL → Spring Boot → System Design" aria-pressed="false"><span class="lang-hi">Java Backend / SDE</span><span class="lang-en">Java Backend / SDE</span></button>
        <button type="button" class="goal-pill" data-goal-set="sdet" data-goal-href="course/testing-basics/" data-hi="Testing Basics → UI Automation → API → Test Frameworks → Desk Suite" data-en="Testing Basics → UI Automation → API → Test Frameworks → Desk Suite" aria-pressed="false"><span class="lang-hi">SDET / QA Automation</span><span class="lang-en">SDET / QA Automation</span></button>
        <button type="button" class="goal-pill" data-goal-set="devops" data-goal-href="course/git-devops/" data-hi="Git & Linux → Docker → Kubernetes → CI/CD → AWS" data-en="Git & Linux → Docker → Kubernetes → CI/CD → AWS" aria-pressed="false"><span class="lang-hi">DevOps & Cloud</span><span class="lang-en">DevOps & Cloud</span></button>
        <button type="button" class="goal-pill" data-goal-set="career" data-goal-href="course/agile/" data-hi="Agile → CS Fundamentals → DSA → System Design Cases" data-en="Agile → CS Fundamentals → DSA → System Design Cases" aria-pressed="false"><span class="lang-hi">Placement & Agile</span><span class="lang-en">Placement & Agile</span></button>
      </div>
      <div class="goal-picker__foot" data-goal-foot hidden>
        <p class="muted" data-goal-summary></p>
        <a class="btn" data-goal-start href="course/java-core/"><span class="lang-hi">Is path se shuru karo</span><span class="lang-en">Start this path</span></a>
      </div>
    </section>`;
}

function courseListItem(section, index) {
  const num = `<span class="num">${index + 1}</span>`;
  const name = esc(section.title);
  if (courseStatus(section) === "soon") {
    return `<li><span class="soon-course">${num}${name}<span class="badge">${bi("Abhi nahi", "Coming soon")}</span></span></li>`;
  }
  const note = courseStatus(section) === "featured"
    ? `<span class="badge badge--ready">${bi("Shuru yahin se", "Start here")}</span>`
    : `<span class="badge">${bi("Khola hai", "Also open")}</span>`;
  const progress = progressWidgets(section, (chapter) => `course/${section.id}/${chapter.slug}/`);
  return `<li class="home-course" data-course-id="${esc(section.id)}" data-track="${esc(section.track || "sde")}"><a href="course/${esc(section.id)}/">${num}${name}${note}</a>${progress}</li>`;
}

function renderHome(sections, posts) {
  const tracks = groupByTrack(sections);
  const featured = sections.find((section) => courseStatus(section) === "featured");
  const firstChapter = featured && featured.chapters.find((chapter) => chapter.written);
  const startHref = featured && firstChapter ? `course/${featured.id}/${firstChapter.slug}/` : (featured ? `course/${featured.id}/` : "course/");
  const readyCount = featured ? featured.chapters.filter((chapter) => chapterIsReady(chapter)).length : 0;
  const featuredBlock = featured
    ? `<article class="section-card section-card--featured">
        <p class="kicker">${bi("Ab yahi course", "The course to take")}</p>
        <h2>${esc(featured.title)}</h2>
        <p><span class="lang-hi">${esc(featured.blurb)}</span><span class="lang-en">${esc(featured.blurbEn || featured.blurb)}</span></p>
        <p class="muted">${bi(`${readyCount} / ${featured.chapters.length} chapters poori tayyari ke saath.`, `${readyCount} / ${featured.chapters.length} chapters meet the full standard.`)}</p>
        <div class="actions">
          <a class="btn" href="${esc(startHref)}">${bi("Pehla chapter", "First chapter")}</a>
          <a class="btn btn--ghost" href="course/${esc(featured.id)}/">${bi("Poori list", "Full list")}</a>
        </div>
        ${progressWidgets(featured, (chapter) => `course/${featured.id}/${chapter.slug}/`)}
      </article>`
    : "";
  const openTrackBlocks = tracks
    .map((track) => {
      const open = track.sections.filter((section) => courseStatus(section) !== "soon");
      if (!open.length) return "";
      const cards = open.map((section, index) => courseListItem(section, index)).join("");
      return `<section class="track-block" id="track-${esc(track.id)}" data-track-block="${esc(track.id)}">
        <h2>${esc(trackLabel(track))} <span class="badge">${open.length}</span></h2>
        <ol class="track-courses">${cards}</ol>
      </section>`;
    })
    .join("");
  const roadmap = tracks
    .map((track) => {
      const soon = track.sections.filter((section) => courseStatus(section) === "soon");
      if (!soon.length) return "";
      const hasOpen = track.sections.some((section) => courseStatus(section) !== "soon");
      const idAttr = hasOpen ? "" : ` id="track-${esc(track.id)}"`;
      const items = soon.map((section) => `<li><span class="soon-course">${esc(section.title)}<span class="badge">${bi("Abhi nahi", "Coming soon")}</span></span></li>`).join("");
      return `<section${idAttr}><h3>${esc(trackLabel(track))}</h3><ul class="track-courses">${items}</ul></section>`;
    })
    .join("");
  const latest = posts[0]
    ? `<article class="block"><h2><span class="lang-hi">Blog ka naya post</span><span class="lang-en">Latest from the blog</span></h2>
        <ul class="post-list"><li><a href="blog/${esc(posts[0].slug)}/">
          <time datetime="${esc(posts[0].date)}">${esc(formatDate(posts[0].date))}</time>
          <span><strong><span class="lang-hi">${esc(posts[0].title)}</span><span class="lang-en">${esc(posts[0].enTitle || posts[0].title)}</span></strong><span><span class="lang-hi">${esc(posts[0].description)}</span><span class="lang-en">${esc(posts[0].enDescription || posts[0].description)}</span></span></span>
        </a></li></ul></article>`
    : "";
  const main = `<section class="hero">
      <p class="kicker">Learn</p>
      <h1><span class="lang-hi">Java Core se shuru. Jo khula hai, woh padho.</span><span class="lang-en">Start with Java Core. Read what is open.</span></h1>
      <p class="lede"><span class="lang-hi">Java Core, DSA, SQL, Spring Boot, System Design, aur SDE Projects khule hain. SDET path bhi khula hai: testing basics, UI, API, Test Frameworks, performance, CI, aur Desk suite. DevOps courses bhi khule hain. Jo card Coming soon kahe, use Ready mat samajhna.</span><span class="lang-en">Java Core, DSA, SQL, Spring Boot, System Design, and SDE Projects are open. The SDET path is open too: testing basics, UI, API, Test Frameworks, performance, CI, and the Desk suite. The DevOps courses are open as well. A card that says Coming soon is not Ready.</span></p>
      <div class="actions">
        <a class="btn" href="${esc(startHref)}"><span class="lang-hi">Yahin se shuru</span><span class="lang-en">Start here</span></a>
        <a class="btn btn--ghost" href="blog/"><span class="lang-hi">Blog kholo</span><span class="lang-en">Open the blog</span></a>
      </div>
    </section>
    ${goalPickerBlock()}
    ${featuredBlock}
    <p class="continue-row"><a class="btn btn--ghost" data-continue data-continue-course="${esc(featured ? featured.id : "")}" href="${esc(startHref)}"><span class="lang-hi">Jahan chhoda tha, wahan se</span><span class="lang-en">Continue where you left off</span></a></p>
    ${openTrackBlocks}
    <details class="roadmap">
      <summary><span class="lang-hi">Roadmap: baaki courses</span><span class="lang-en">Roadmap: the other courses</span></summary>
      ${roadmap}
    </details>
    ${latest}
    ${captureBanner(false)}`;
  const sidebar = trackNav(sections, 0);
  return withSidebar(
    layout({
      title: "Learn — Abhishek Kumar",
      description: "Roz ka blog aur Java backend notes, simple Hinglish mein, Abhishek Kumar ke liye.",
      titleEn: "Learn — Abhishek Kumar",
      descriptionEn: "Daily blog and Java backend notes in plain English for Abhishek Kumar.",
      depth: 0,
      active: "home",
      path: "",
      ogType: "website",
      main,
    }),
    sidebar,
  );
}

function renderBlogIndex(posts) {
  const items = posts
    .map((post) => `<li><a href="${esc(post.slug)}/">
        <time datetime="${esc(post.date)}">${esc(formatDate(post.date))}</time>
        <span><strong><span class="lang-hi">${esc(post.title)}</span><span class="lang-en">${esc(post.enTitle || post.title)}</span></strong><span><span class="lang-hi">${esc(post.description)}</span><span class="lang-en">${esc(post.enDescription || post.description)}</span> · ${readingTime(post.enWords || post.words)} min</span></span>
      </a></li>`)
    .join("");
  const main = `<header class="page-head">
      <p class="kicker">Blog</p>
      <h1><span class="lang-hi">Roz ke notes</span><span class="lang-en">Daily notes</span></h1>
      <p class="lede"><span class="lang-hi">Newest post pehle. Har post ek markdown file hai. RSS feed bhi hai.</span><span class="lang-en">Newest post first. Each post is one markdown file. There is an RSS feed too.</span></p>
    </header>
    <ul class="post-list">${items}</ul>`;
  return layout({
    title: "Blog — Learn",
    description: "Abhishek Kumar ke roz ke learning posts.",
    titleEn: "Blog — Learn",
    descriptionEn: "Daily learning posts by Abhishek Kumar.",
    depth: 1,
    active: "blog",
    path: "blog/",
    ogType: "website",
    main,
    extraHead: '<link rel="alternate" type="application/rss+xml" title="Abhishek Kumar — Daily Blog" href="feed.xml">',
  });
}

function renderPost(post, posts, index) {
  const newer = posts[index - 1];
  const older = posts[index + 1];
  const toc = buildToc(post.blocks);
  const main = `<article class="doc">
      <p class="kicker">Blog</p>
      <h1><span class="lang-hi">${esc(post.title)}</span><span class="lang-en">${esc(post.enTitle || post.title)}</span></h1>
      <ul class="meta">
        <li><time datetime="${esc(post.date)}">${esc(formatDate(post.date))}</time></li>
        <li>${readingTime(post.words)} min read</li>
        <li>${tagsHtml(post.tags, 2)}</li>
      </ul>
      ${post.blocks.some((block) => block.type === "heading") ? `<div class="lang-hi">${renderToc(toc, "hi")}</div>` : ""}
      ${post.enBlocks && post.enBlocks.some((block) => block.type === "heading") ? `<div class="lang-en">${renderToc(buildToc(post.enBlocks), "en")}</div>` : ""}
      <div class="prose lang-hi">${renderBlocks(post.blocks, { lang: "hi" })}</div>
      ${post.enBlocks ? `<div class="prose lang-en">${renderBlocks(post.enBlocks, { lang: "en" })}</div>` : ""}
      ${pager(
        newer ? { href: `../${newer.slug}/`, label: "Newer", title: newer.title } : null,
        older ? { href: `../${older.slug}/`, label: "Older", title: older.title } : null,
      )}
    </article>`;
  return layout({
    title: `${post.title} — Blog`,
    description: post.description,
    titleEn: `${post.enTitle || post.title} — Blog`,
    descriptionEn: post.enDescription || post.description,
    depth: 2,
    active: "blog",
    path: `blog/${post.slug}/`,
    ogType: "article",
    main,
    extraHead: '<link rel="alternate" type="application/rss+xml" title="Abhishek Kumar — Daily Blog" href="../feed.xml">',
  });
}

function renderFeed(posts) {
  const last = posts[0] ? new Date(`${posts[0].date}T00:00:00Z`).toUTCString() : new Date("2026-12-05T00:00:00Z").toUTCString();
  const items = posts
    .map((post) => {
      const link = `${SITE_URL}blog/${post.slug}/`;
      const cats = post.tags.map((tag) => `      <category>${esc(tag)}</category>`).join("\n");
      return `    <item>
      <title>${esc(post.title)}</title>
      <link>${esc(link)}</link>
      <guid>${esc(link)}</guid>
      <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${esc(post.description)}</description>
${cats}
    </item>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Abhishek Kumar — Daily Blog</title>
    <link>${SITE_URL}blog/</link>
    <description>Daily learning notes in simple Hinglish.</description>
    <lastBuildDate>${last}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}

function renderCourseIndex(sections) {
  const blocks = groupByTrack(sections)
    .map((track) => {
      const cards = track.sections
        .map((section, index) => {
          const status = courseStatus(section);
          const blurb = `<p><span class="lang-hi">${esc(section.blurb)}</span><span class="lang-en">${esc(section.blurbEn || section.blurb)}</span></p>`;
          if (status === "soon") {
            return `<div class="section-card section-card--soon">
        <p class="kicker">${index + 1}. <span class="badge">${bi("Abhi nahi", "Coming soon")}</span></p>
        <h2>${esc(section.title)}</h2>
        ${blurb}
      </div>`;
          }
          const kicker = status === "featured"
            ? bi("Mukhya course", "Featured course")
            : bi("Khola hai", "Also open");
          return `<a class="section-card${status === "featured" ? " section-card--featured" : ""}" href="${esc(section.id)}/">
        <p class="kicker">${index + 1}. ${kicker}</p>
        <h2>${esc(section.title)}</h2>
        ${blurb}
      </a>`;
        })
        .join("");
      return `<section class="track-block" id="track-${esc(track.id)}"><h2>${esc(track.title)}</h2><p class="muted"><span class="lang-hi">${esc(track.blurb)}</span><span class="lang-en">${esc(track.blurbEn || track.blurb)}</span></p><div class="section-grid">${cards}</div></section>`;
    })
    .join("");
  const main = `<header class="page-head">
      <p class="kicker">Course</p>
      <h1><span class="lang-hi">Role ke hisaab se path</span><span class="lang-en">Paths by role</span></h1>
      <p class="lede"><span class="lang-hi">Java Core featured course hai. SDET path khula hai: testing basics, UI automation, API testing, Test Frameworks, performance, CI, aur Desk suite. SDE aur DevOps ke rewritten courses bhi khule hain. Baaki cards Coming soon hain aur click nahi hote.</span><span class="lang-en">Java Core is the featured course. The SDET path is open: testing basics, UI automation, API testing, Test Frameworks, performance, CI, and the Desk suite. The rewritten SDE and DevOps courses are open too. The other cards say Coming soon and do not open.</span></p>
    </header>
    ${blocks}`;
  return layout({
    title: "Course — Learn",
    description: "Java Core is the featured course. Rewritten courses are open. The rest stay Coming soon.",
    titleEn: "Course — Learn",
    descriptionEn: "Java Core is the featured course. Rewritten courses are open. The rest stay Coming soon.",
    depth: 1,
    active: "course",
    path: "course/",
    ogType: "website",
    main,
  });
}

function renderSection(section, depth = 2) {
  const groups = [];
  section.chapters.forEach((chapter, index) => {
    const name = chapter.group || "";
    let group = groups.find((item) => item.name === name);
    if (!group) {
      group = { name, chapters: [] };
      groups.push(group);
    }
    group.chapters.push({ chapter, index });
  });
  const lists = groups
    .map((group) => {
      const items = group.chapters
        .map(({ chapter, index }) => {
          const num = String(index + 1).padStart(2, "0");
          const summary = `<span class="summary"><span class="lang-hi">${esc(chapter.summary)}</span><span class="lang-en">${esc(chapter.enDescription || chapter.summaryEn || chapter.summary)}</span></span>`;
          const cover = chapter.cover
            ? `<span class="summary"><span class="lang-hi">${esc(chapter.cover)}</span><span class="lang-en">${esc(chapter.coverEn || chapter.cover)}</span></span>`
            : "";
          const title = `<strong>${bi(chapter.title, chapter.enTitle || chapter.title)}</strong>${summary}${cover}`;
          if (!chapter.written) {
            return `<li><div class="row"><span class="num">${num}</span><span>${title}</span><span class="badge">${bi("Abhi nahi", "Coming soon")}</span></div></li>`;
          }
          if (courseStatus(section) === "soon") {
            return `<li><a href="${esc(chapter.slug)}/"><span class="num">${num}</span><span>${title}</span><span class="badge">${bi("Abhi nahi", "Coming soon")}</span></a></li>`;
          }
          const badge = chapterIsReady(chapter)
            ? `<span class="badge badge--ready">${bi("Taiyaar", "Ready")}</span>`
            : `<span class="badge">${bi("Note", "Notes")}</span>`;
          const mark = ` data-chapter-link="${esc(`${section.id}/${chapter.slug}`)}"`;
          const tick = `<span class="tick" aria-hidden="true"></span>`;
          return `<li><a href="${esc(chapter.slug)}/"${mark}><span class="num">${num}</span><span>${title}</span><span class="chapter-meta">${tick}${badge}</span></a></li>`;
        })
        .join("");
      const heading = group.name ? `<h2 class="level-label">${esc(group.name)}</h2>` : "";
      return `${heading}<ol class="chapter-list">${items}</ol>`;
    })
    .join("");
  const status = courseStatus(section);
  const ready = section.chapters.filter((chapter) => chapterIsReady(chapter)).length;
  const total = section.chapters.length;
  const pct = total ? Math.round((ready / total) * 100) : 0;
  const track = section.trackTitle ? `<p class="kicker">${esc(trackLabel({ id: section.trackId, title: section.trackTitle }))}</p>` : `<p class="kicker">Course</p>`;
  const progress = status === "soon"
    ? bi("Yeh course Coming soon hai. Neeche ka text purana draft hai. Ise Ready mat samajhna.", "This course is Coming soon. The text below is an old draft. It is not Ready.")
    : status === "featured"
      ? bi(`${ready} / ${total} chapters poori standard pe hain.`, `${ready} / ${total} chapters meet the full standard.`)
      : ready > 0
        ? bi(`${ready} / ${total} chapters poori standard pe hain.`, `${ready} / ${total} chapters meet the full standard.`)
        : bi("Yeh course khula hai. Ready chapters abhi nahi hain.", "This course is open. It has no Ready chapters yet.");
  const personal = courseStatus(section) === "soon" ? "" : progressWidgets(section, (chapter) => `${chapter.slug}/`);
  const meter = status === "featured"
    ? `<div class="meter" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${pct}%"><span style="width:${pct}%"></span></div>`
    : "";
  const main = `<header class="page-head">
      ${track}
      <h1>${esc(section.title)}</h1>
      <p class="lede"><span class="lang-hi">${esc(section.blurb)}</span><span class="lang-en">${esc(section.blurbEn || section.blurb)}</span></p>
      <p class="progress-label">${progress}</p>
      ${meter}
      ${personal}
    </header>
    ${lists}`;
  return layout({
    title: `${section.title} — Course`,
    description: section.blurb,
    titleEn: `${section.title} — Course`,
    descriptionEn: section.blurbEn || section.blurb,
    depth,
    active: "course",
    path: `course/${section.id}/`,
    ogType: "website",
    noindex: courseStatus(section) === "soon",
    main,
  });
}

function chapterView(section, chapter, index, lang) {
  const blocks = lang === "en" ? chapter.enBlocks : chapter.blocks;
  if (!blocks) return "";
  const title = lang === "en" ? chapter.enTitle : chapter.title;
  const description = lang === "en" ? chapter.enDescription : chapter.description;
  const words = lang === "en" ? chapter.enWords : chapter.words;
  const written = section.chapters.filter((item) => item.written);
  const pos = written.findIndex((item) => item.slug === chapter.slug);
  const prev = written[pos - 1];
  const next = written[pos + 1];
  const prevLabel = lang === "en" ? "Previous" : "Pichla";
  const nextLabel = lang === "en" ? "Next" : "Agla";
  const titleOf = (item) => (lang === "en" ? item.enTitle || item.title : item.title);
  return `<div class="lang-${lang}">
      <p class="kicker"><a href="../">${esc(section.title)}</a> · Chapter ${index + 1} of ${section.chapters.length}</p>
      <p class="lede">${esc(description)}</p>
      <ul class="meta">
        <li>${readingTime(words)} min read</li>
        <li>${tagsHtml(chapter.tags, 3)}</li>
      </ul>
      ${renderToc(buildToc(blocks), lang)}
      <div class="prose">${renderBlocks(blocks, { lang, nextChapter: section.id === "java-core" ? next : null })}</div>
      <div class="read-end" data-read-end aria-hidden="true"></div>
      ${pager(
        prev ? { href: `../${prev.slug}/`, label: prevLabel, title: titleOf(prev) } : null,
        next ? { href: `../${next.slug}/`, label: nextLabel, title: titleOf(next) } : null,
      )}
    </div>`;
}

function doneButton(section, chapter) {
  const id = `${section.id}/${chapter.slug}`;
  return `<p class="done-status" data-done-status data-chapter="${esc(id)}">
      <span class="done-off"><span class="lang-hi">Abhi baaki</span><span class="lang-en">Not done yet</span></span>
      <span class="done-on"><span class="lang-hi">Ho gaya ✓</span><span class="lang-en">Done ✓</span></span>
      <button type="button" class="done-link done-mark" data-done-mark><span class="lang-hi">Ho gaya mark karo</span><span class="lang-en">Mark as done</span></button>
      <button type="button" class="done-link done-undo" data-done-undo><span class="lang-hi">Wapas: ho gaya hatao</span><span class="lang-en">Undo / mark as not done</span></button>
    </p>`;
}

function readingTools(section, chapter) {
  return `<div class="read-tools" role="toolbar" aria-label="Reading tools">
      ${doneButton(section, chapter)}
      <button type="button" class="tool" data-sidebar-toggle aria-controls="sidebar" aria-expanded="true" data-hi-hide="Sidebar chhupao" data-en-hide="Hide sidebar" data-hi-show="Sidebar dikhao" data-en-show="Show sidebar" aria-label="Hide chapter sidebar"><span class="lang-hi">Sidebar chhupao</span><span class="lang-en">Hide sidebar</span></button>
      <button type="button" class="tool" data-focus-toggle aria-pressed="false" data-hi-enter="Focus mein padho" data-en-enter="Focus reading" data-hi-exit="Focus band karo" data-en-exit="Exit focus reading" aria-label="Enter focus reading"><span class="lang-hi">Focus mein padho</span><span class="lang-en">Focus reading</span></button>
    </div>`;
}

function renderChapter(section, chapter, index) {
  const isOpen = courseStatus(section) !== "soon" && chapterIsReady(chapter);
  const quizHtml = isOpen
    ? `<section class="quiz-box" data-chapter-quiz data-chapter-id="${esc(`${section.id}/${chapter.slug}`)}" aria-label="Chapter quick quiz" hidden></section>`
    : "";
  const captureHtml = isOpen ? captureBanner(true) : "";
  const main = `<article class="doc">
      ${readingTools(section, chapter)}
      <h1><span class="lang-hi">${esc(chapter.title)}</span><span class="lang-en">${esc(chapter.enTitle || chapter.title)}</span></h1>
      ${chapterView(section, chapter, index, "hi")}
      ${chapterView(section, chapter, index, "en")}
      ${quizHtml}
      ${captureHtml}
      ${(chapter.blocks || []).some((block) => block.type === "company") ? `<p class="disclaimer"><span class="lang-hi">Company box ek aise system ki kahani hai. Yeh us company ka private number ya andar ka design nahi hai.</span><span class="lang-en">A company box is a story about a system like that company. It is not a private number or an internal design.</span></p>` : ""}
    </article>`;
  return layout({
    title: `${chapter.title} — ${section.title}`,
    description: chapter.description,
    titleEn: `${chapter.enTitle || chapter.title} — ${section.title}`,
    descriptionEn: chapter.enDescription || chapter.description,
    depth: 3,
    active: "course",
    reading: true,
    path: `course/${section.id}/${chapter.slug}/`,
    ogType: "article",
    noindex: courseStatus(section) === "soon" || !chapterIsReady(chapter),
    main,
  });
}

function renderSearch() {
  const main = `<header class="page-head">
      <p class="kicker">Search</p>
      <h1><span class="lang-hi">Note dhoondo</span><span class="lang-en">Find a note</span></h1>
      <p class="lede"><span class="lang-hi">Chapter, blog post, ya tag. Example: <code>HashMap</code> ya <code>tag:jvm</code>.</span><span class="lang-en">Chapter, blog post, or tag. Example: <code>HashMap</code> or <code>tag:jvm</code>.</span></p>
    </header>
    <form class="search-form" data-search data-index="../search-index.json" data-root="../" role="search">
      <input name="q" type="search" placeholder="JVM, ArrayList, blog..." data-placeholder-hi="JVM, ArrayList, blog..." data-placeholder-en="JVM, ArrayList, blog..." aria-label="Search notes">
      <button class="btn" type="submit">${bi("Khojo", "Search")}</button>
    </form>
    <p class="muted" data-status><span class="lang-hi">Notes load ho rahe hain...</span><span class="lang-en">Loading notes...</span></p>
    <ul class="results" data-results></ul>`;
  return layout({
    title: "Search — Learn",
    description: "Abhishek Kumar ke Java notes aur roz ka blog dhoondo.",
    titleEn: "Search — Learn",
    descriptionEn: "Search Abhishek Kumar's Java notes and daily blog.",
    depth: 1,
    active: "search",
    path: "search/",
    ogType: "website",
    main,
  });
}

function cleanGenerated() {
  for (const relPath of ["index.html", "search-index.json", "course", "blog", "search", "assets"]) {
    fs.rmSync(path.join(ROOT, relPath), { recursive: true, force: true });
  }
}

function loadSyllabus() {
  const dir = path.join(ROOT, "syllabus", "sections");
  const tracksPath = path.join(ROOT, "syllabus", "tracks.json");
  if (!fs.existsSync(dir) || !fs.existsSync(tracksPath)) {
    return JSON.parse(fs.readFileSync(path.join(ROOT, "syllabus.json"), "utf8"));
  }
  const tracks = JSON.parse(fs.readFileSync(tracksPath, "utf8")).tracks;
  const trackById = new Map(tracks.map((track, index) => [track.id, { ...track, order: index }]));
  const sections = fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".json"))
    .map((name) => {
      const section = JSON.parse(fs.readFileSync(path.join(dir, name), "utf8"));
      const track = trackById.get(section.track) || { id: section.track || "sde", title: section.track || "SDE", blurb: "", blurbEn: "", order: 99 };
      return {
        ...section,
        trackId: track.id,
        trackTitle: track.title,
        trackBlurb: track.blurb || "",
        trackBlurbEn: track.blurbEn || track.blurb || "",
        trackOrder: track.order,
      };
    })
    .sort((a, b) => a.trackOrder - b.trackOrder || (a.order || 0) - (b.order || 0) || a.id.localeCompare(b.id));
  return { tracks, sections };
}

function groupByTrack(sections) {
  const groups = [];
  for (const section of sections) {
    const id = section.trackId || "sde";
    let group = groups.find((item) => item.id === id);
    if (!group) {
      group = {
        id,
        title: section.trackTitle || "SDE",
        blurb: section.trackBlurb || "",
        blurbEn: section.trackBlurbEn || "",
        sections: [],
      };
      groups.push(group);
    }
    group.sections.push(section);
  }
  return groups;
}

async function main() {
  const syllabus = loadSyllabus();
  const errors = [];
  const sections = syllabus.sections.map((section) => {
    const chapters = section.chapters.map((spec) => {
      if (spec.status === "soon") {
        return {
          ...spec,
          written: false,
          runnable: false,
          enTitle: spec.titleEn || spec.title,
          summaryEn: spec.summaryEn || spec.summary,
          url: `course/${section.id}/${spec.slug}/`,
        };
      }
      let loaded = null;
      try {
        loaded = loadChapter(section, spec);
      } catch (error) {
        errors.push(error.message);
        return { ...spec, written: false, summary: spec.summary };
      }
      if (!loaded) {
        return {
          ...spec,
          written: false,
          enTitle: spec.titleEn || spec.title,
          summaryEn: spec.summaryEn || spec.summary,
          summary: spec.summary,
          url: `course/${section.id}/${spec.slug}/`,
        };
      }
      const where = path.relative(ROOT, loaded.full);
      if (loaded.data.slug && loaded.data.slug !== loaded.fromName) {
        errors.push(`${where}: slug "${loaded.data.slug}" does not match filename`);
      }
      if (loaded.data.section && loaded.data.section !== section.id) {
        errors.push(`${where}: section must be ${section.id}`);
      }
      if (!loaded.data.title || !loaded.data.description) {
        errors.push(`${where}: title and description are required`);
      }
      let blocks = [];
      try {
        blocks = parseBlocks(loaded.body);
        assignIds(blocks);
      } catch (error) {
        errors.push(`${where}: ${error.message}`);
      }
      const codeKind = codeKindOf(loaded.data);
      for (const problem of validateChapter(where, blocks, codeKind, "hi", String(loaded.data.template || ""))) errors.push(`${where}: ${problem}`);
      const enFull = loaded.full.replace(/\.md$/, ".en.md");
      let enTitle = spec.title;
      let enDescription = spec.summaryEn || spec.summary;
      let enBlocks = null;
      let enWords = 0;
      const needsEnglish = !DRAFT;
      if (!fs.existsSync(enFull)) {
        if (needsEnglish && !DRAFT) errors.push(`${where}: missing English file ${path.basename(enFull)}`);
      } else {
        let enParsed;
        try {
          enParsed = parseFrontMatter(fs.readFileSync(enFull, "utf8"));
          enBlocks = parseBlocks(enParsed.body);
          assignIds(enBlocks, "en");
        } catch (error) {
          errors.push(`${path.relative(ROOT, enFull)}: ${error.message}`);
        }
        if (enParsed) {
          if (enParsed.data.slug && enParsed.data.slug !== spec.slug) {
            errors.push(`${path.relative(ROOT, enFull)}: slug must be ${spec.slug}`);
          }
          if (!enParsed.data.title || !enParsed.data.description) {
            errors.push(`${path.relative(ROOT, enFull)}: title and description are required`);
          }
          enTitle = String(enParsed.data.title || spec.title);
          enDescription = String(enParsed.data.description || enDescription);
          if (enBlocks) {
            for (const problem of validateChapter(path.relative(ROOT, enFull), enBlocks, codeKind, "en", String(enParsed.data.template || loaded.data.template || ""))) {
              errors.push(`${path.relative(ROOT, enFull)}: ${problem}`);
            }
            enWords = wordCount(plainText(enBlocks.filter((block) => block.type !== "code"), { skipCompanyHi: true }));
          }
        }
      }
      assignIds(blocks, "hi");
      return {
        ...spec,
        written: true,
        runnable: hasRunnableCode(blocks),
        title: String(loaded.data.title || spec.title),
        description: String(loaded.data.description || spec.summary),
        enTitle,
        enDescription,
        tags: loaded.data.tags,
        blocks,
        enBlocks,
        words: wordCount(plainText(blocks.filter((block) => block.type !== "code"))),
        enWords,
        where,
        url: `course/${section.id}/${spec.slug}/`,
        slug: spec.slug,
        codeKind,
      };
    });
    return { ...section, chapters };
  });

  let posts = [];
  try {
    posts = loadPosts();
  } catch (error) {
    errors.push(error.message);
  }

  const javaCore = sections.find((section) => section.id === "java-core");
  if (!DRAFT && javaCore) {
    for (const chapter of javaCore.chapters) {
      if (chapter.status === "soon") continue;
      if (!chapter.written) errors.push(`java-core/${chapter.slug}.md is missing`);
    }
  }

  const jobs = [];
  for (const section of sections) {
    for (const chapter of section.chapters) {
      if (!chapter.written || chapter.codeKind !== "java") continue;
      const seenJob = new Set();
      for (const source of [chapter.blocks, chapter.enBlocks]) {
        if (!source) continue;
        for (const job of javaJobsFrom(source)) {
          const key = `${job.filename}\0${job.code}\0${job.run}\0${job.expected || ""}\0${job.stdin || ""}\0${(job.args || []).join("\0")}`;
          if (seenJob.has(key)) continue;
          seenJob.add(key);
          jobs.push({ ...job, where: chapter.where });
        }
      }
    }
  }

  const sqlJobs = [];
  for (const section of sections) {
    for (const chapter of section.chapters) {
      if (!chapter.written) continue;
      const seenSql = new Set();
      for (const source of [chapter.blocks, chapter.enBlocks]) {
        if (!source) continue;
        for (const job of sqlJobsFrom(source)) {
          const key = `${job.code}\0${job.expected}`;
          if (seenSql.has(key)) continue;
          seenSql.add(key);
          sqlJobs.push({ ...job, where: chapter.where });
        }
      }
    }
  }

  const scriptJobs = [];
  const syntaxJobs = [];
  for (const section of sections) {
    for (const chapter of section.chapters) {
      if (!chapter.written) continue;
      const seenJs = new Set();
      const seenSyntax = new Set();
      for (const source of [chapter.blocks, chapter.enBlocks]) {
        if (!source) continue;
        if (chapter.codeKind === "js") {
          for (const job of jsJobsFrom(source)) {
            const key = `${job.filename}\0${job.code}\0${job.run}\0${job.expected || ""}`;
            if (seenJs.has(key)) continue;
            seenJs.add(key);
            scriptJobs.push({ ...job, where: chapter.where });
          }
        }
        for (const job of syntaxJobsFrom(source)) {
          const key = `${job.kind}\0${job.text}`;
          if (seenSyntax.has(key)) continue;
          seenSyntax.add(key);
          syntaxJobs.push({ ...job, where: chapter.where });
        }
      }
    }
  }

  if (!errors.length && !SKIP_JAVA) {
    await ensureH2();
    await ensureSlf4j();
    const needsSpring = jobs.some((job) => /org\.springframework/.test(job.code) && !needsJpaCode(job.code) && !needsTestCode(job.code) && !needsSecurityCode(job.code) && !needsActuatorCode(job.code));
    const needsJpa = jobs.some((job) => needsJpaCode(job.code));
    const needsTest = jobs.some((job) => needsTestCode(job.code) && !needsSecurityCode(job.code));
    const needsSecurity = jobs.some((job) => needsSecurityCode(job.code) && !needsActuatorCode(job.code));
    const needsActuator = jobs.some((job) => needsActuatorCode(job.code) && !needsSecurityCode(job.code));
    const needsService = jobs.some((job) => needsSecurityCode(job.code) && needsActuatorCode(job.code));
    let springCp = "";
    let jpaCp = "";
    let testCp = "";
    let securityCp = "";
    let actuatorCp = "";
    let serviceCp = "";
    if (needsSpring) {
      try {
        springCp = await springLibraryClasspath();
      } catch (error) {
        errors.push(error.message);
      }
    }
    if (needsJpa || needsTest) {
      try {
        jpaCp = await springJpaClasspath();
      } catch (error) {
        errors.push(error.message);
      }
    }
    if (needsTest && jpaCp) {
      try {
        testCp = await springTestClasspath();
      } catch (error) {
        errors.push(error.message);
      }
    }
    if (needsSecurity) {
      try {
        securityCp = await springProfileClasspath(["security"], "JwtGateTest");
      } catch (error) {
        errors.push(error.message);
      }
    }
    if (needsActuator) {
      try {
        actuatorCp = await springProfileClasspath(["actuator"], "HealthUpTest");
      } catch (error) {
        errors.push(error.message);
      }
    }
    if (needsService) {
      try {
        serviceCp = await springProfileClasspath(["security", "actuator"], "LibraryWallTest");
      } catch (error) {
        errors.push(error.message);
      }
    }
    const javaReady = (springCp || !needsSpring) && (jpaCp || !needsJpa) && (testCp || !needsTest)
      && (securityCp || !needsSecurity) && (actuatorCp || !needsActuator) && (serviceCp || !needsService);
    const javaErrors = javaReady
      ? await checkJava(jobs, springCp, jpaCp, testCp, securityCp, actuatorCp, serviceCp)
      : [];
    errors.push(...await checkFoodOrder());
    errors.push(...javaErrors);
    const sqlErrors = await checkSql(sqlJobs);
    errors.push(...sqlErrors);
    const jsErrors = await checkJs(scriptJobs);
    errors.push(...jsErrors);
    errors.push(...checkSyntax(syntaxJobs));
  }

  errors.push(...duplicateCompanyCards(sections));

  if (errors.length) {
    console.error(`Learn site build failed (${errors.length}):\n`);
    for (const error of errors) console.error(`- ${error}\n`);
    process.exit(1);
  }

  if (process.argv.includes("--validate-only")) {
    console.log("Validation passed (no files written).");
    process.exit(0);
  }

  cleanGenerated();
  fs.cpSync(SRC, path.join(ROOT, "assets"), { recursive: true });

  writePage("index.html", renderHome(sections, posts));
  writePage("blog/index.html", withSidebar(renderBlogIndex(posts), trackNav(sections, 1)));
  posts.forEach((post, index) => {
    writePage(`blog/${post.slug}/index.html`, withSidebar(renderPost(post, posts, index), trackNav(sections, 2)));
  });
  writePage("blog/feed.xml", renderFeed(posts));
  writePage("course/index.html", withSidebar(renderCourseIndex(sections), trackNav(sections, 1)));
  writePage("search/index.html", withSidebar(renderSearch(), trackNav(sections, 1)));

  for (const section of sections) {
    const page = withSidebar(renderSection(section), oneTrackSidebar(sections, 2, section.trackId, section.id, ""));
    writePage(`course/${section.id}/index.html`, page);
    section.chapters.forEach((chapter, index) => {
      if (!chapter.written) return;
      const html = withSidebar(
        renderChapter(section, chapter, index),
        oneTrackSidebar(sections, 3, section.trackId, section.id, chapter.slug),
      );
      writePage(`course/${section.id}/${chapter.slug}/index.html`, html);
    });
  }

  const clip = (value, max = 180) => String(value || "").replace(/\s+/g, " ").trim().slice(0, max);
  const searchIndex = [];
  for (const post of posts) {
    searchIndex.push({
      title: post.title,
      url: `blog/${post.slug}/`,
      kind: "Blog",
      section: "",
      tags: post.tags,
      summary: clip(post.description),
      summaryEn: clip(post.enDescription || post.description),
      titleEn: post.enTitle || post.title,
      headings: "",
      headingsEn: "",
    });
  }
  for (const section of sections) {
    if (courseStatus(section) === "soon") continue;
    searchIndex.push({
      title: section.title,
      titleEn: section.title,
      url: `course/${section.id}/`,
      kind: "Section",
      section: section.title,
      tags: [],
      summary: clip(section.blurb),
      summaryEn: clip(section.blurbEn || section.blurb),
      headings: "",
      headingsEn: "",
    });
    for (const chapter of section.chapters) {
      if (!chapter.written) continue;
      searchIndex.push({
        title: chapter.title,
        url: chapter.url,
        kind: "Chapter",
        section: section.title,
        tags: chapter.tags || [],
        summary: clip(chapter.description),
        summaryEn: clip(chapter.enDescription || chapter.description),
        titleEn: chapter.enTitle || chapter.title,
        headings: clip(headingsOf(chapter.blocks), 400),
        headingsEn: clip(headingsOf(chapter.enBlocks || chapter.blocks), 400),
      });
    }
  }
  const searchJson = `${JSON.stringify(searchIndex)}\n`;
  if (Buffer.byteLength(searchJson) > 900000) {
    errors.push(`search index is ${Buffer.byteLength(searchJson)} bytes; keep it under 900000`);
  }
  fs.writeFileSync(path.join(ROOT, "search-index.json"), searchJson);
  const searchErrors = checkSearchRanking(searchIndex);
  if (searchErrors.length) {
    console.error(`Learn site build failed (${searchErrors.length} search checks):\n`);
    for (const error of searchErrors) console.error(`- ${error}\n`);
    process.exit(1);
  }

  const linkErrors = localLinkErrors();
  if (linkErrors.length) {
    console.error(`Learn site build failed (${linkErrors.length} broken links):\n`);
    for (const error of linkErrors) console.error(`- ${error}\n`);
    process.exit(1);
  }

  const visualErrors = generatedVisualErrors();
  if (visualErrors.length) {
    console.error(`Learn site build failed (${visualErrors.length} visual policy):\n`);
    for (const error of visualErrors) console.error(`- ${error}\n`);
    process.exit(1);
  }

  const sitemap = sitemapPaths(sections, posts);
  const seo = seoReport(sections, sitemap);
  if (seo.errors.length) {
    console.error(`Learn site build failed (${seo.errors.length} SEO checks):\n`);
    for (const error of seo.errors.slice(0, 40)) console.error(`- ${error}\n`);
    process.exit(1);
  }
  const sitemapMissing = missingSitemapFiles(sitemap);
  if (sitemapMissing.length) {
    console.error(`Learn site build failed (${sitemapMissing.length} sitemap URLs without a page):\n`);
    for (const item of sitemapMissing) console.error(`- ${item}\n`);
    process.exit(1);
  }
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), renderSitemap(sitemap));

  const ready = sections.reduce((sum, section) => sum + section.chapters.filter((chapter) => chapter.written).length, 0);
  const runnableChapters = sections.reduce((sum, section) => sum + section.chapters.filter((chapter) => chapter.runnable).length, 0);
  const total = sections.reduce((sum, section) => sum + section.chapters.length, 0);
  const concept = (code) => /\/\/\s*concept-model\b/.test(code);
  const conceptJobs = jobs.filter((job) => concept(job.code));
  const verifiedJobs = jobs.filter((job) => job.run && !concept(job.code));
  const ran = jobs.filter((job) => job.run).length;
  const jsConcept = scriptJobs.filter((job) => concept(job.code));
  const jsVerified = scriptJobs.filter((job) => job.run && !concept(job.code));
  const yamlCount = syntaxJobs.filter((job) => job.kind === "yaml").length;
  const jsonCount = syntaxJobs.filter((job) => job.kind === "json").length;
  console.log(`Built learn site: ${posts.length} post(s), ${ready}/${total} chapters, ${runnableChapters} with runnable code, ${jobs.length} Java files (${ran} ran), ${verifiedJobs.length} verified, ${conceptJobs.length} concept-model, ${sqlJobs.length} SQL scripts, ${scriptJobs.length} JS files (${jsVerified.length} verified, ${jsConcept.length} concept-model), ${yamlCount} YAML, ${jsonCount} JSON, ${sitemap.length} sitemap URLs, ${seo.htmlCount} HTML pages, ${seo.noindexCount} noindex.`);
}

const invokedDirectly = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (invokedDirectly) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}

export {
  parseBlocks,
  parseFrontMatter,
  validateChapter,
  codeKindOf,
  wordCount,
  plainText,
  parseSimpleYaml,
};
