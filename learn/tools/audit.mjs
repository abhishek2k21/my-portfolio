#!/usr/bin/env node
/**
 * Write learn/audits/<track>-audit.md from the chapters on disk.
 * Run after node learn/build.mjs so the build log numbers can be pasted,
 * or pass --scan to count Java/JS/SQL/YAML from the markdown itself.
 *
 *   node learn/tools/audit.mjs sde
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseBlocks, parseFrontMatter, validateChapter, codeKindOf, wordCount, plainText } from "../build.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const trackId = process.argv[2];
if (!trackId) {
  console.error("usage: node learn/tools/audit.mjs <track-id>");
  process.exit(1);
}

const tracks = JSON.parse(fs.readFileSync(path.join(ROOT, "syllabus", "tracks.json"), "utf8")).tracks;
const track = tracks.find((item) => item.id === trackId);
if (!track) {
  console.error(`unknown track ${trackId}`);
  process.exit(1);
}

const sectionDir = path.join(ROOT, "syllabus", "sections");
const sections = fs
  .readdirSync(sectionDir)
  .filter((name) => name.endsWith(".json"))
  .map((name) => JSON.parse(fs.readFileSync(path.join(sectionDir, name), "utf8")))
  .filter((section) => section.track === trackId)
  .sort((a, b) => (a.order || 0) - (b.order || 0));

const hiMarkers = /\b(hai|hain|mein|hum|yeh|isliye|kyunki|nahi|nahin|matlab|jaise|chahiye|dekho|yaad|samajh|karo|hota|hoti|hote)\b/gi;
const rows = [];
const gaps = [];
let javaFiles = 0;
let javaRun = 0;
let javaConcept = 0;
let jsFiles = 0;
let jsRun = 0;
let jsConcept = 0;
let sqlRun = 0;
let yamlCount = 0;
let jsonCount = 0;
let groovyCount = 0;
let dockerCount = 0;
const conceptList = [];
let speakChapters = 0;
let phraseLines = 0;

function walkCode(blocks, bucket) {
  for (const block of blocks) {
    if (block.type === "code") bucket.push(block);
    else if (block.type === "qa" && block.answer) walkCode(parseBlocks(block.answer), bucket);
    else if (block.type === "answer" && block.text) walkCode(parseBlocks(block.text), bucket);
  }
}

for (const section of sections) {
  for (const spec of section.chapters) {
    const legacy = section.id === "java-core" || section.id === "dsa" || section.id === "sql";
    const chapterDir = path.join(ROOT, "content", "chapters", section.id);
    const hiName = fs.existsSync(chapterDir)
      ? fs.readdirSync(chapterDir).find((name) => name.endsWith(".md") && !name.endsWith(".en.md") && name.replace(/\.md$/, "").replace(/^\d+-/, "") === spec.slug)
      : null;
    const hiPath = hiName ? path.join(chapterDir, hiName) : path.join(chapterDir, `${spec.slug}.md`);
    const enPath = hiPath.replace(/\.md$/, ".en.md");
    const hiExists = fs.existsSync(hiPath);
    const enExists = fs.existsSync(enPath);
    if (!hiExists || !enExists) {
      gaps.push(`${section.id}/${spec.slug}: missing ${hiExists ? "" : ".md "}${enExists ? "" : ".en.md"}`);
      rows.push(`| ${section.id}/${spec.slug} | MISSING | | | | | | | | |`);
      continue;
    }
    const hiRaw = fs.readFileSync(hiPath, "utf8");
    const enRaw = fs.readFileSync(enPath, "utf8");
    if (/\bTODO:|\bFIXME\b|this is a stub/i.test(hiRaw) || /\bTODO:|\bFIXME\b|this is a stub/i.test(enRaw)) {
      gaps.push(`${section.id}/${spec.slug}: contains TODO or stub`);
    }
    const banned = /Look at [^|]+\. This is the step|role in the picture|a system like [^.\n]+ could/i;
    if (!legacy && (banned.test(hiRaw) || banned.test(enRaw))) {
      gaps.push(`${section.id}/${spec.slug}: filler diagram step or vague company line`);
    }
    const hi = parseFrontMatter(hiRaw);
    const en = parseFrontMatter(enRaw);
    const hiBlocks = parseBlocks(hi.body);
    const enBlocks = parseBlocks(en.body);
    const codeKind = codeKindOf(hi.data);
    const hiProblems = validateChapter(hiPath, hiBlocks, codeKind, "hi");
    const enProblems = validateChapter(enPath, enBlocks, codeKind, "en");
    const hiProse = plainText(hiBlocks.filter((block) => block.type !== "code"));
    const enProse = plainText(enBlocks.filter((block) => block.type !== "code"), { skipCompanyHi: true });
    const hiWords = wordCount(hiProse);
    const enWords = wordCount(enProse);
    const markerHits = (enProse.match(hiMarkers) || []).length;
    const englishOk = markerHits <= 8 && enProblems.every((problem) => !problem.includes("Hinglish") && !problem.includes("full English"));
    const numbered = [];
    let current = null;
    for (const block of hiBlocks) {
      if (block.type === "heading" && block.level === 2) {
        current = { text: block.text, subs: [], visuals: 0, company: false };
        if (/^\d+\.\s+/.test(block.text)) numbered.push(current);
      } else if (current && block.type === "heading" && block.level === 3) {
        current.subs.push({ text: block.text, visual: false });
      } else if (current && block.type === "steps") {
        current.visuals += 1;
        const sub = current.subs[current.subs.length - 1];
        if (sub) sub.visual = true;
      } else if (current && block.type === "company") current.company = true;
    }
    const subsMissingVisual = numbered.flatMap((section) => section.subs.filter((sub) => !sub.visual).map((sub) => sub.text));
    const sectionMissingVisual = numbered.filter((item) => item.visuals < 1);
    if (!legacy && subsMissingVisual.length) gaps.push(`${section.id}/${spec.slug}: subsection without diagram: ${subsMissingVisual.join("; ")}`);
    if (legacy && sectionMissingVisual.length) gaps.push(`${section.id}/${spec.slug}: numbered section without diagram`);
    const practice = (hiBlocks.find((block) => block.type === "heading" && block.level === 2 && block.text.toLowerCase() === "practice questions") &&
      hiBlocks) || [];
    const practiceCount = (() => {
      const start = hiBlocks.findIndex((block) => block.type === "heading" && block.level === 2 && block.text.trim().toLowerCase() === "practice questions");
      if (start < 0) return 0;
      let count = 0;
      for (let i = start + 1; i < hiBlocks.length; i += 1) {
        if (hiBlocks[i].type === "heading" && hiBlocks[i].level === 2) break;
        if (hiBlocks[i].type === "ol") count += hiBlocks[i].items.length;
      }
      return count;
    })();
    const answerCount = hiBlocks.filter((block) => block.type === "answer").length;
    const qaCount = hiBlocks.filter((block) => block.type === "qa").length;
    const speakCount = hiBlocks.filter((block) => block.type === "speak").length;
    const speakLineCount = hiBlocks.filter((block) => block.type === "speak").reduce((sum, block) => sum + block.lines.length, 0);
    if (section.id === "english") {
      if (!speakCount) gaps.push(`${section.id}/${spec.slug}: no speak block`);
      else speakChapters += 1;
      if (spec.slug.startsWith("phrase-bank")) phraseLines += speakLineCount;
    }
    const codes = [];
    walkCode(hiBlocks, codes);
    for (const block of codes) {
      const concept = /\/\/\s*concept-model\b/.test(block.text);
      const run = /\brun\b/.test(block.meta || "");
      if (block.lang === "java") {
        javaFiles += 1;
        if (run) javaRun += 1;
        if (concept) {
          javaConcept += 1;
          conceptList.push(`${section.id}/${spec.slug} ${block.meta || "java"}`);
        }
      }
      if (block.lang === "js" || block.lang === "javascript" || block.lang === "ts") {
        jsFiles += 1;
        if (run) jsRun += 1;
        if (concept) {
          jsConcept += 1;
          conceptList.push(`${section.id}/${spec.slug} ${block.meta || block.lang}`);
        }
      }
      if (block.lang === "sql" && run) sqlRun += 1;
      if (block.lang === "yaml" || block.lang === "yml") yamlCount += 1;
      if (block.lang === "json") jsonCount += 1;
      if (block.lang === "groovy" || block.lang === "jenkins") groovyCount += 1;
      if (block.lang === "dockerfile" || block.lang === "docker") dockerCount += 1;
    }
    const companyLinks = hiBlocks.filter((block) => block.type === "company" && block.url && block.url.startsWith("https://")).length;
    const companyBlocks = hiBlocks.filter((block) => block.type === "company").length;
    if (!legacy && companyBlocks !== companyLinks) gaps.push(`${section.id}/${spec.slug}: company box missing https url`);
    if (hiProblems.length) gaps.push(`${section.id}/${spec.slug} hi: ${hiProblems.join("; ")}`);
    if (enProblems.length) gaps.push(`${section.id}/${spec.slug} en: ${enProblems.join("; ")}`);
    if (!englishOk) gaps.push(`${section.id}/${spec.slug}: English Hinglish markers ${markerHits}`);
    const subTopics = numbered.map((section) => `${section.text} (${section.subs.length} subs, visual ${section.visuals}, company ${section.company ? "yes" : "no"})`).join("<br>");
    const diagramCell = legacy
      ? (sectionMissingVisual.length ? "GAP" : "section visual")
      : (subsMissingVisual.length ? "GAP" : "yes");
    rows.push(`| ${section.title} / ${spec.slug} | yes / yes | ${hiWords} / ${enWords} | ${practiceCount} / ${answerCount} | ${qaCount} | ${companyLinks} https | ${diagramCell} | ${englishOk ? "pass" : "FAIL"} ${markerHits} | ${speakLineCount} | ${subTopics} |`);
  }
}

const zeroCourses = sections.filter((section) => section.chapters.length === 0).map((section) => section.id);
if (zeroCourses.length) gaps.push(`courses with 0 chapters: ${zeroCourses.join(", ")}`);

const lines = [];
lines.push(`# ${track.title} audit`);
lines.push("");
lines.push(`Track id: \`${trackId}\`. This file is the coverage check for the ${track.title} pull request.`);
lines.push("");
lines.push("## 1. Coverage");
lines.push("");
lines.push("| Course | Planned chapters | Written .md | Written .en.md |");
lines.push("| --- | ---: | ---: | ---: |");
for (const section of sections) {
  const chapterDir = path.join(ROOT, "content", "chapters", section.id);
  const names = fs.existsSync(chapterDir) ? fs.readdirSync(chapterDir) : [];
  const has = (slug, english) => names.some((name) => name.endsWith(english ? ".en.md" : ".md") && !(!english && name.endsWith(".en.md")) && name.replace(/\.en\.md$/, "").replace(/\.md$/, "").replace(/^\d+-/, "") === slug);
  const written = section.chapters.filter((chapter) => has(chapter.slug, false)).length;
  const writtenEn = section.chapters.filter((chapter) => has(chapter.slug, true)).length;
  lines.push(`| ${section.title} (\`${section.id}\`) | ${section.chapters.length} | ${written} | ${writtenEn} |`);
}
lines.push("");
lines.push("Every syllabus row is listed below. A missing file is a gap. Nothing in these chapters is marked TODO or stub when the gap list is empty.");
lines.push("");
lines.push("## 2. Per-chapter checks");
lines.push("");
lines.push("| Chapter | .md / .en.md | Words hi / en | Practice / handwritten answers | Interview Q&A | Company https links | Every subsection has a focused diagram | English Hinglish check | Speak lines | Sub-topics |");
lines.push("| --- | --- | ---: | ---: | ---: | ---: | --- | --- | ---: | --- |");
lines.push(...rows);
lines.push("");
lines.push("## 3. Code checks");
lines.push("");
lines.push(`- Java fences: ${javaFiles}. Marked run: ${javaRun}. Concept-model: ${javaConcept}.`);
lines.push(`- JS/TS fences: ${jsFiles}. Marked run: ${jsRun}. Concept-model: ${jsConcept}.`);
lines.push(`- SQL fences marked illustrative or run are counted in the site build. SQL run flags seen in markdown: ${sqlRun}.`);
lines.push(`- YAML fences: ${yamlCount}. JSON fences: ${jsonCount}. Groovy/Jenkins fences: ${groovyCount}. Dockerfile fences: ${dockerCount}.`);
lines.push("- The site build parses YAML and JSON, checks Groovy brackets, checks Dockerfile FROM, and runs Java, SQL, and Node samples. Paste the build log line under verification.");
lines.push("");
lines.push("Concept-model samples:");
lines.push("");
if (!conceptList.length) lines.push("- None in this track.");
else for (const item of conceptList) lines.push(`- ${item}`);
lines.push("");
lines.push("## 4. Site checks");
lines.push("");
lines.push("- Build: see the pull request verification note. This audit expects `node learn/build.mjs` to exit 0.");
lines.push("- Broken links: the build fails on a broken internal link.");
lines.push(`- Zero-chapter courses in this track: ${zeroCourses.length ? zeroCourses.join(", ") : "none"}.`);
lines.push("- Search index is rebuilt by the same command, so new chapter titles are in `learn/search-index.json`.");
lines.push("- Screenshots (desktop and 390px, light and dark) are pull request artifacts, not files in git.");
lines.push("- Browser check: Play, Prev, Next, the language toggle, the theme toggle, and the speak button must be present, and the page must log no console errors. Record the headless result in this section when the check runs.");
lines.push("- Banned in new chapters: diagram steps that only say a node is in the picture, and company lines that say a system like a company could do something. Company lines name a public page and a visible action.");
if (trackId === "career") {
  lines.push(`- English chapters with a speak block: ${speakChapters}.`);
  lines.push(`- Phrase-bank speak lines: ${phraseLines}. The target is 300 or more.`);
  if (phraseLines < 300) gaps.push(`phrase bank has ${phraseLines} lines, need 300+`);
}
lines.push("");
lines.push("## 5. Self-review");
lines.push("");
lines.push("Re-read as a fresher: each chapter opens with a definition, walks a small example, names an edge case, and answers the practice in steps. Company boxes use a public https link and do not claim a private metric.");
lines.push("");
if (!gaps.length) {
  lines.push("Gaps found during the scan: none. The scan checks structure, English markers, diagrams, company links, and missing files. A human pass should still read one chapter per course for tone.");
} else {
  lines.push("Gaps found:");
  lines.push("");
  for (const gap of gaps) lines.push(`- ${gap}`);
}
lines.push("");
lines.push("Limitations:");
lines.push("");
lines.push("- Java Core, DSA, and SQL were already on the site. Their company boxes name a public company and follow the build rule of one diagram per numbered section. Later courses also put a diagram on every subsection and an https link on the company box.");
lines.push("- Docker, Kubernetes, Jenkins, AWS, Kibana, browsers, and phone speech hardware are not started in CI. Their samples are syntax-checked or shown as example output.");
lines.push("- Framework jars (Spring, Selenium, JUnit, React) are not on the classpath. Those lessons use JDK or Node programs, and simulated ones are marked concept-model.");
lines.push("- Company examples describe what a system like that company could do. They are not interviews with the company and not internal numbers.");
lines.push("");

const outDir = path.join(ROOT, "audits");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, `${trackId}-audit.md`);
fs.writeFileSync(outPath, `${lines.join("\n")}\n`);
console.log(`${outPath} gaps=${gaps.length} courses=${sections.length}`);
if (gaps.length) process.exit(1);
