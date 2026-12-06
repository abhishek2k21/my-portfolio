#!/usr/bin/env node
/**
 * Turn a course module into chapter markdown and a syllabus section file.
 *
 *   node learn/tools/gen/emit.mjs learn/tools/gen/data/spring.mjs
 *
 * The module exports `meta` and `chapters`. Java fences are copied unchanged
 * into the English file. This script does not run the full site build.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseBlocks, validateChapter, wordCount, plainText } from "../../build.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const HI_MARKERS = /\b(hai|hain|mein|hum|yeh|isliye|kyunki|nahi|nahin|matlab|jaise|chahiye|dekho|yaad|samajh|karo|hota|hoti|hote)\b/gi;
const EN_FORBIDDEN = /\b(hai|hain|mein|hum|yeh|isliye|kyunki|nahi|nahin|matlab|jaise|chahiye|dekho|yaad|samajh|karo|hota|hoti|hote)\b/gi;

function yamlQuote(value) {
  const text = String(value);
  if (/[:#\[\]{}&*!|>'"%@`,]|\s/.test(text) || text === "") return JSON.stringify(text);
  return text;
}

function frontMatter(data) {
  const tags = (data.tags || []).map((tag) => yamlQuote(tag)).join(", ");
  const lines = ["---", `title: ${yamlQuote(data.title)}`, `slug: ${data.slug}`, `section: ${data.section}`];
  if (data.code && data.code !== "java") lines.push(`code: ${data.code}`);
  lines.push(`description: ${yamlQuote(data.description)}`);
  lines.push(`tags: [${tags}]`, "---", "");
  return lines.join("\n");
}

function fence(lang, meta, body) {
  const info = [lang, meta].filter(Boolean).join(" ");
  return `\`\`\`${info}\n${body.replace(/\n$/, "")}\n\`\`\``;
}

function stepsBlock(title, subtitle, sub) {
  const nodes = sub.nodes || ["Start", "Work", "Result"];
  const captions = sub.captions || nodes.map(() => "");
  const steps = sub.steps || nodes.map((node, index) => [`${index + 1}. ${node}`, `${node} is the focus of this step.`, `${node} is the focus of this step.`, index]);
  const lines = [
    ":::steps",
    `title: ${title}`,
    `subtitle: ${subtitle}`,
    `nodes: ${nodes.join(" | ")}`,
    `captions: ${captions.join(" | ")}`,
    "pill: ok | focus",
  ];
  for (const step of steps) {
    lines.push(`step: ${step[0]} | ${step[3] === undefined ? step[1] : step[langStep(step)]} | focus: ${step[3]}`);
  }
  lines.push(":::");
  return lines.join("\n");
}

function langStep(step) {
  return step.__lang === "en" ? step[2] : step[1];
}

function renderSteps(lang, title, subtitle, sub) {
  const nodes = sub.nodes || ["Start", "Work", "Result"];
  const captions = sub.captions || nodes.map(() => "");
  const raw = sub.steps && sub.steps.length ? sub.steps : nodes.map((node, index) => [`${index + 1}. ${node}`, `Is node pe dhyan do: ${node}.`, `Look at this node: ${node}.`, index]);
  const seen = new Set(raw.map((step) => step[3]));
  nodes.forEach((_, index) => {
    if (!seen.has(index)) raw.push([`${index + 1}. Extra`, `Node ${index} bhi is flow mein hai.`, `Node ${index} is also in this flow.`, index]);
  });
  const lines = [
    ":::steps",
    `title: ${title}`,
    `subtitle: ${subtitle}`,
    `nodes: ${nodes.join(" | ")}`,
    `captions: ${captions.join(" | ")}`,
    "pill: ok | focus",
  ];
  for (const step of raw) {
    const detail = lang === "en" ? step[2] : step[1];
    lines.push(`step: ${step[0]} | ${detail} | focus: ${step[3]}`);
  }
  lines.push(":::");
  return lines.join("\n");
}

function companyBlock(spec) {
  return [
    ":::company",
    `name: ${spec.company}`,
    `url: ${spec.url}`,
    `hi: ${spec.companyHi}`,
    `en: ${spec.companyEn}`,
    ":::",
  ].join("\n");
}

function speakBlock(lines, lang) {
  const body = [":::speak", "voice: en-US"];
  for (const row of lines) {
    const say = typeof row === "string" ? row : row.say;
    const gloss = typeof row === "string" ? "" : lang === "en" ? row.glossEn || row.gloss || "" : row.glossHi || row.gloss || "";
    body.push(gloss ? `line: ${say} | ${gloss}` : `line: ${say}`);
  }
  body.push(":::");
  return body.join("\n");
}

function paras(pairs, lang) {
  return pairs.map((pair) => (lang === "en" ? pair[1] : pair[0])).join("\n\n");
}

function programBlock(program) {
  const lang = program.lang || "java";
  const meta = `${program.file}${program.run === false ? "" : " run"}`.trim();
  const chunks = [fence(lang, meta, program.code)];
  if (program.noteHi || program.noteEn) {
    /* note is added by the caller per language */
  }
  if (program.out != null && program.run !== false) {
    chunks.push("", "**Expected output**", "", fence("output", "", program.out));
  }
  return chunks.join("\n");
}

function renderChapter(spec, lang) {
  const title = lang === "en" ? spec.titleEn || spec.title : spec.title;
  const description = lang === "en" ? spec.descriptionEn : spec.description;
  const parts = [];
  parts.push(frontMatter({ ...spec, title, description }));
  parts.push("## Introduction", "", paras(spec.intro, lang));
  spec.sections.forEach((section, index) => {
    const heading = lang === "en" ? section.titleEn : section.title;
    parts.push("", `## ${index + 1}. ${heading}`, "");
    parts.push(companyBlock(spec), "");
    const story = lang === "en"
      ? `Like ${spec.company} showing ${section.storyEn || heading}`
      : `Jaise ${spec.company} ${section.storyHi || heading} dikhaye`;
    const lead = section.subs[0];
    parts.push(renderSteps(lang, lang === "en" ? section.titleEn : section.title, story, lead), "");
    if (section.paras) parts.push(paras(section.paras, lang), "");
    section.subs.forEach((sub, subIndex) => {
      const subTitle = lang === "en" ? sub.titleEn : sub.title;
      parts.push(`### ${index + 1}.${subIndex + 1} ${subTitle}`, "");
      parts.push(renderSteps(lang, subTitle, lang === "en" ? `Like ${spec.company} and ${subTitle}` : `Jaise ${spec.company} aur ${subTitle}`, sub), "");
      parts.push(paras(sub.paras, lang), "");
      if (sub.program) {
        if (sub.program.noteHi || sub.program.noteEn) {
          parts.push(lang === "en" ? sub.program.noteEn : sub.program.noteHi, "");
        }
        parts.push(programBlock(sub.program), "");
      }
    });
  });

  let next = spec.sections.length + 1;
  if (spec.mistakes && spec.mistakes.length) {
    parts.push("", `## ${next}. ${lang === "en" ? "Mistakes to drop" : "Galtiyan jo chhodni hain"}`, "");
    parts.push(companyBlock(spec), "");
    parts.push(renderSteps(lang, lang === "en" ? "Wrong then right" : "Galat phir sahi", lang === "en" ? `Like ${spec.company} catching a wrong phrase` : `Jaise ${spec.company} galat line pakde`, {
      nodes: ["Wrong", "Why", "Right"],
      captions: ["slip", "reason", "fix"],
      steps: [
        ["1. Wrong", "Pehli line woh hai jo log bol dete hain.", "The first line is the one people say by habit.", 0],
        ["2. Why", "Beech wali line batati hai translator kahan atak gaya.", "The middle line shows where a word-for-word translation stuck.", 1],
        ["3. Right", "Aakhri line woh hai jo sunne wala seedha samajhta hai.", "The last line is the one a listener understands at once.", 2],
      ],
    }), "");
    parts.push(lang === "en"
      ? "Read the wrong line out loud once, then the right line twice. The second time is the one you want in your mouth. The reason in the middle is there so you do not slide back to the old line tomorrow."
      : "Galat line ek baar zor se padho, phir sahi line do baar. Doosri baar woh line hai jo muh mein rukni chahiye. Beech ka reason isliye hai taaki kal phir purani line pe na laut jao.", "");
    parts.push("### " + next + ".1 " + (lang === "en" ? "The slip and the fix" : "Slip aur fix"), "");
    parts.push(renderSteps(lang, "Slip", lang === "en" ? `Like ${spec.company} marking a slip` : `Jaise ${spec.company} slip mark kare`, {
      nodes: ["Slip", "Fix"],
      captions: ["old", "new"],
      steps: [
        ["1. Slip", "Purani line yahan hai.", "The old line is here.", 0],
        ["2. Fix", "Nayi line yahan hai.", "The new line is here.", 1],
      ],
    }), "");
    for (const mistake of spec.mistakes) {
      parts.push(lang === "en"
        ? `People say "${mistake.bad}". Say "${mistake.good}" instead. ${mistake.whyEn}`
        : `Log "${mistake.bad}" bol dete hain. Aap "${mistake.good}" bolo. ${mistake.whyHi}`);
      parts.push("");
    }
    parts.push("### " + next + ".2 " + (lang === "en" ? "Say the right line" : "Sahi line bolo"), "");
    parts.push(renderSteps(lang, "Say it", lang === "en" ? `Like ${spec.company} hearing the right line` : `Jaise ${spec.company} sahi line sun le`, {
      nodes: ["Hear", "Repeat"],
      captions: ["ear", "mouth"],
      steps: [
        ["1. Hear", "Pehle sahi line suno.", "Hear the right line first.", 0],
        ["2. Repeat", "Phir wahi line khud bolo.", "Then say that same line yourself.", 1],
      ],
    }), "");
    const speakMistakes = spec.mistakes.slice(0, 8).map((mistake) => ({
      say: mistake.good,
      glossHi: mistake.whyHi,
      glossEn: mistake.whyEn,
    }));
    parts.push(speakBlock(speakMistakes, lang), "");
    parts.push(lang === "en"
      ? "Press the speaker, wait, and repeat in the gap. Do not read ahead. One line, then your voice, then the next line."
      : "Speaker dabao, ruko, aur gap mein repeat karo. Aage mat padho. Ek line, phir aawaz, phir agali line.");
    next += 1;
  }

  if (spec.dialogue && spec.dialogue.length) {
    parts.push("", `## ${next}. ${lang === "en" ? "A real dialogue" : "Ek asli dialogue"}`, "");
    parts.push(companyBlock(spec), "");
    parts.push(renderSteps(lang, lang === "en" ? "Two people" : "Do log", lang === "en" ? `Like ${spec.company} and a short talk` : `Jaise ${spec.company} aur ek chhoti baat`, {
      nodes: ["You", "Them", "Next"],
      captions: ["start", "reply", "follow"],
      steps: [
        ["1. You", "Aap pehli line bolte ho.", "You say the first line.", 0],
        ["2. Them", "Doosra insaan jawab deta hai.", "The other person answers.", 1],
        ["3. Next", "Aap ek follow-up poochte ho.", "You ask one follow-up.", 2],
      ],
    }), "");
    parts.push(lang === "en"
      ? "This is a conversation you can have today. Names are ordinary. Nothing here is a private script from a company. Read both parts, then cover one side and answer from memory."
      : "Yeh woh baat hai jo aap aaj kar sakte ho. Naam ordinary hain. Yeh kisi company ka private script nahi hai. Dono side padho, phir ek side dhak kar yaad se jawab do.", "");
    parts.push(`### ${next}.1 ${lang === "en" ? "Listen, then speak" : "Suno, phir bolo"}`, "");
    parts.push(renderSteps(lang, "Dialogue", lang === "en" ? `Like ${spec.company} hearing both sides` : `Jaise ${spec.company} dono side sun le`, {
      nodes: ["Line", "Reply"],
      captions: ["say", "answer"],
      steps: [
        ["1. Line", "Pehli line bolo.", "Say the first line.", 0],
        ["2. Reply", "Jawab usi topic pe rakho.", "Keep the answer on the same topic.", 1],
      ],
    }), "");
    parts.push(speakBlock(spec.dialogue.map((row) => ({
      say: `${row.speaker}: ${row.line}`,
      glossHi: row.glossHi || "",
      glossEn: row.glossEn || "",
    })), lang), "");
    parts.push(`### ${next}.2 ${lang === "en" ? "What each line is doing" : "Har line kya kar rahi hai"}`, "");
    parts.push(renderSteps(lang, "Job of the line", lang === "en" ? `Like ${spec.company} keeping the talk moving` : `Jaise ${spec.company} baat ko aage le jaye`, {
      nodes: ["Open", "Detail", "Question"],
      captions: ["hello", "fact", "ask"],
      steps: [
        ["1. Open", "Shuruaat chhoti hai.", "The opening is short.", 0],
        ["2. Detail", "Beech mein ek fact hai.", "The middle has one fact.", 1],
        ["3. Question", "Aakhir mein ek sawal hai.", "The end has one question.", 2],
      ],
    }), "");
    spec.dialogue.forEach((row, i) => {
      parts.push(lang === "en"
        ? `${i + 1}. ${row.speaker} says "${row.line}". ${row.glossEn || "Say it as one breath."}`
        : `${i + 1}. ${row.speaker} kehta hai "${row.line}". ${row.glossHi || "Ise ek saans mein bolo."}`);
    });
    parts.push("");
    next += 1;
  }

  if (spec.traps && spec.traps.length) {
    parts.push("", `## ${next}. ${lang === "en" ? "Hindi-to-English traps" : "Hindi se English ke traps"}`, "");
    parts.push(companyBlock(spec), "");
    parts.push(renderSteps(lang, "Trap", lang === "en" ? `Like ${spec.company} hearing a translated line` : `Jaise ${spec.company} translated line sun le`, {
      nodes: ["Hindi", "Trap", "English"],
      captions: ["thought", "literal", "spoken"],
      steps: [
        ["1. Hindi", "Dimagh mein Hindi line aati hai.", "The Hindi line shows up in your head.", 0],
        ["2. Trap", "Literal translation atak jaati hai.", "The literal translation gets stuck.", 1],
        ["3. English", "Boli jaane wali line alag hai.", "The line you should say is different.", 2],
      ],
    }), "");
    parts.push(lang === "en"
      ? "A trap is a line that is grammatical in your head because each English word replaced a Hindi word. Listeners still stumble. Say the right column, not the left."
      : "Trap woh line hai jo dimagh mein sahi lagti hai kyunki har Hindi shabd ki jagah ek English shabd aa gaya. Sunne wala phir bhi atakta hai. Left column nahi, right column bolo.", "");
    parts.push(`### ${next}.1 ${lang === "en" ? "Do not say the left line" : "Left line mat bolo"}`, "");
    parts.push(renderSteps(lang, "Left line", lang === "en" ? `Like ${spec.company} rejecting a literal line` : `Jaise ${spec.company} literal line ko na maane`, {
      nodes: ["Literal", "Natural"],
      captions: ["trap", "say"],
      steps: [
        ["1. Literal", "Yeh word-for-word hai.", "This is word for word.", 0],
        ["2. Natural", "Yeh spoken English hai.", "This is spoken English.", 1],
      ],
    }), "");
    for (const trap of spec.traps) {
      parts.push(lang === "en"
        ? `Do not say "${trap.wrong}". Say "${trap.right}". ${trap.whyEn}`
        : `"${trap.wrong}" mat bolo. "${trap.right}" bolo. ${trap.whyHi}`);
      parts.push("");
    }
    parts.push(`### ${next}.2 ${lang === "en" ? "Hear the natural line" : "Natural line suno"}`, "");
    parts.push(renderSteps(lang, "Natural", lang === "en" ? `Like ${spec.company} repeating the natural line` : `Jaise ${spec.company} natural line dohraaye`, {
      nodes: ["Play", "Shadow"],
      captions: ["listen", "copy"],
      steps: [
        ["1. Play", "Button dabao aur suno.", "Press the button and listen.", 0],
        ["2. Shadow", "Saath mein bolo, peeche nahi.", "Speak along, not after a long pause.", 1],
      ],
    }), "");
    parts.push(speakBlock(spec.traps.map((trap) => ({ say: trap.right, glossHi: trap.whyHi, glossEn: trap.whyEn })), lang));
    next += 1;
  }

  if (spec.roleplay) {
    parts.push("", `## ${next}. ${lang === "en" ? "Role-play both sides" : "Dono side ka role-play"}`, "");
    parts.push(companyBlock(spec), "");
    parts.push(renderSteps(lang, "Roles", lang === "en" ? `Like ${spec.company} switching speakers` : `Jaise ${spec.company} speaker badle`, {
      nodes: ["A", "B", "Swap"],
      captions: ["you", "them", "again"],
      steps: [
        ["1. A", "Pehle side A bolo.", "Say side A first.", 0],
        ["2. B", "Phir side B bolo.", "Then say side B.", 1],
        ["3. Swap", "Kal side badal dena.", "Swap sides the next day.", 2],
      ],
    }), "");
    parts.push(lang === "en" ? spec.roleplay.sceneEn : spec.roleplay.sceneHi, "");
    parts.push(`### ${next}.1 ${lang === "en" ? "Side by side" : "Dono side"}`, "");
    parts.push(renderSteps(lang, "Both sides", lang === "en" ? `Like ${spec.company} in a two-person scene` : `Jaise ${spec.company} do logon ke scene mein`, {
      nodes: ["Side A", "Side B"],
      captions: ["first", "second"],
      steps: [
        ["1. Side A", "A ki lines ek saath bolo.", "Say A's lines as one turn.", 0],
        ["2. Side B", "B ki lines jawab hain.", "B's lines are the answer.", 1],
      ],
    }), "");
    parts.push(speakBlock(spec.roleplay.lines.map((row) => ({
      say: `${row.speaker}: ${row.line}`,
      glossHi: row.glossHi || "",
      glossEn: row.glossEn || "",
    })), lang), "");
    parts.push(`### ${next}.2 ${lang === "en" ? "Swap tomorrow" : "Kal side badlo"}`, "");
    parts.push(renderSteps(lang, "Swap", lang === "en" ? `Like ${spec.company} giving you the other chair` : `Jaise ${spec.company} doosri kursi de`, {
      nodes: ["Today", "Tomorrow"],
      captions: ["A", "B"],
      steps: [
        ["1. Today", "Aaj ek side pakdo.", "Hold one side today.", 0],
        ["2. Tomorrow", "Kal doosri side bolo.", "Say the other side tomorrow.", 1],
      ],
    }), "");
    parts.push(lang === "en"
      ? "Record yourself on the phone voice memo. Play it once. Mark one rushed word and one missing pause. Do not re-record ten times. One clean second take is enough."
      : "Phone ke voice memo pe record karo. Ek baar suno. Ek jaldi word aur ek missing pause mark karo. Dus baar dubara record mat karo. Ek saaf doosra take kaafi hai.");
    next += 1;
  }

  if (spec.threeWays && spec.threeWays.length) {
    parts.push("", `## ${next}. ${lang === "en" ? "Say it in three ways" : "Ise teen tarah bolo"}`, "");
    parts.push(companyBlock(spec), "");
    parts.push(renderSteps(lang, "Three ways", lang === "en" ? `Like ${spec.company} picking a tone` : `Jaise ${spec.company} tone chune`, {
      nodes: ["Casual", "Neutral", "Polite"],
      captions: ["friend", "daily", "careful"],
      steps: [
        ["1. Casual", "Dost ke saath chhoti line.", "A short line with a friend.", 0],
        ["2. Neutral", "Roz ki safe line.", "The safe everyday line.", 1],
        ["3. Polite", "Jab respect chahiye.", "When you need to show respect.", 2],
      ],
    }), "");
    parts.push(lang === "en"
      ? "The fact stays the same. The tone changes. Casual is for a friend. Neutral is the line you can use with a neighbour or a colleague. Polite is for a stranger, a doctor, a bank, or a client."
      : "Fact wahi rehta hai. Tone badalti hai. Casual dost ke liye hai. Neutral padosi ya colleague ke liye safe line hai. Polite stranger, doctor, bank, ya client ke liye hai.", "");
    parts.push(`### ${next}.1 ${lang === "en" ? "Same fact, three tones" : "Wahi fact, teen tone"}`, "");
    parts.push(renderSteps(lang, "Tone", lang === "en" ? `Like ${spec.company} matching the room` : `Jaise ${spec.company} room ke hisaab se bole`, {
      nodes: ["Fact", "Tone"],
      captions: ["same", "changes"],
      steps: [
        ["1. Fact", "Matlab mat badlo.", "Do not change the meaning.", 0],
        ["2. Tone", "Sirf tone badlo.", "Change only the tone.", 1],
      ],
    }), "");
    for (const row of spec.threeWays) {
      parts.push(lang === "en" ? row.meaningEn : row.meaningHi, "");
      parts.push(speakBlock([
        { say: row.casual, glossHi: "Casual, dost ke saath.", glossEn: "Casual, with a friend." },
        { say: row.neutral, glossHi: "Neutral, roz ki line.", glossEn: "Neutral, the everyday line." },
        { say: row.polite, glossHi: "Polite, jab respect chahiye.", glossEn: "Polite, when you need respect." },
      ], lang), "");
    }
    parts.push(`### ${next}.2 ${lang === "en" ? "Pick before you speak" : "Bolne se pehle chuno"}`, "");
    parts.push(renderSteps(lang, "Pick", lang === "en" ? `Like ${spec.company} choosing before the sentence` : `Jaise ${spec.company} sentence se pehle chune`, {
      nodes: ["Who", "Line"],
      captions: ["listener", "choice"],
      steps: [
        ["1. Who", "Pehle socho kaun sun raha hai.", "First think who is listening.", 0],
        ["2. Line", "Phir ek hi line chuno.", "Then pick one line.", 1],
      ],
    }), "");
    parts.push(lang === "en"
      ? "Before you speak, name the listener in your head: friend, colleague, or stranger. Then pick one of the three lines. Do not mix a casual opener with a polite request in the same breath."
      : "Bolne se pehle dimagh mein sunne wale ka naam lo: dost, colleague, ya stranger. Phir teen mein se ek line chuno. Ek hi saans mein casual opener aur polite request mat milao.");
    next += 1;
  }

  if (spec.configs && spec.configs.length) {
    parts.push("", `## ${next}. ${lang === "en" ? "Commands and config" : "Commands aur config"}`, "");
    parts.push(companyBlock(spec), "");
    parts.push(renderSteps(lang, "Config", lang === "en" ? `Like ${spec.company} reading a config file` : `Jaise ${spec.company} config file padhe`, {
      nodes: ["File", "Check", "Run"],
      captions: ["text", "syntax", "example"],
      steps: [
        ["1. File", "File text hai, abhi server nahi.", "The file is text, not a live server yet.", 0],
        ["2. Check", "Build syntax check karti hai.", "The build checks the syntax.", 1],
        ["3. Run", "Output example hai, CI mein nahi chalta.", "The output is an example. CI does not run it.", 2],
      ],
    }), "");
    parts.push(lang === "en"
      ? "These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds."
      : "Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.", "");
    parts.push(`### ${next}.1 ${lang === "en" ? "The file" : "File"}`, "");
    parts.push(renderSteps(lang, "File", lang === "en" ? `Like ${spec.company} keeping config in git` : `Jaise ${spec.company} config git mein rakhe`, {
      nodes: ["Write", "Commit"],
      captions: ["local", "git"],
      steps: [
        ["1. Write", "Pehle file local likho.", "Write the file locally first.", 0],
        ["2. Commit", "Phir git mein rakho.", "Then keep it in git.", 1],
      ],
    }), "");
    for (const config of spec.configs) {
      if (config.noteHi || config.noteEn) parts.push(lang === "en" ? config.noteEn : config.noteHi, "");
      parts.push(fence(config.lang, config.meta || "", config.code), "");
      if (config.out) {
        parts.push(lang === "en" ? "Example output, not run in CI:" : "Example output, CI mein nahi chalta:", "");
        parts.push(fence("output", "", config.out), "");
      }
    }
    parts.push(`### ${next}.2 ${lang === "en" ? "What you type next" : "Aap agla kya type karte ho"}`, "");
    parts.push(renderSteps(lang, "Next command", lang === "en" ? `Like ${spec.company} running one command` : `Jaise ${spec.company} ek command chalaye`, {
      nodes: ["Command", "Result"],
      captions: ["type", "see"],
      steps: [
        ["1. Command", "Ek command type karo.", "Type one command.", 0],
        ["2. Result", "Example result se milao.", "Match it with the example result.", 1],
      ],
    }), "");
    parts.push(lang === "en"
      ? "When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file."
      : "Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.");
    next += 1;
  }

  const speakLines = spec.speak || [];
  parts.push("", `## ${lang === "en" ? "Speak it" : "Speak it"}`, "");
  parts.push(lang === "en"
    ? "Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×."
    : "Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.");
  if (speakLines.length) parts.push("", speakBlock(speakLines, lang));
  else {
    parts.push("", speakBlock([
      { say: "Let me think for a second.", glossHi: "Time lene ki line, khamoshi nahi.", glossEn: "A line that buys time, not silence." },
      { say: "How do I put this?", glossHi: "Jab word nahi milta.", glossEn: "When the word does not come." },
      { say: "Could you say that again, slowly?", glossHi: "Dobara, dheere.", glossEn: "Again, more slowly." },
      { say: "So you mean this, right?", glossHi: "Confirm karne ki line.", glossEn: "A line that checks you understood." },
      { say: "I made a small mistake. Let me start that sentence again.", glossHi: "Galti ke baad recover.", glossEn: "Recover after a mistake." },
    ], lang));
  }
  parts.push("", lang === "en"
    ? "Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop."
    : "Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.");

  parts.push("", "## Summary", "");
  spec.sections.forEach((section, index) => {
    const heading = lang === "en" ? section.titleEn : section.title;
    const beat = section.subs[0].paras[0];
    const line = lang === "en" ? beat[1] : beat[0];
    parts.push(`- **${index + 1}. ${heading}.** ${line}`);
  });

  parts.push("", "## Practice Questions", "");
  spec.practice.forEach((item, index) => {
    parts.push(`${index + 1}. ${lang === "en" ? item.q[1] : item.q[0]}`, "");
    const answer = [":::answer", lang === "en" ? `**Answer:** ${item.lead[1]}` : `**Jawab:** ${item.lead[0]}`, ""];
    item.steps.forEach((step, stepIndex) => {
      answer.push(`${stepIndex + 1}. ${lang === "en" ? step[1] : step[0]}`);
    });
    answer.push("");
    if (item.program) {
      if (item.program.noteHi || item.program.noteEn) answer.push(lang === "en" ? item.program.noteEn : item.program.noteHi, "");
      answer.push(programBlock(item.program), "");
    }
    answer.push(lang === "en" ? `**Edges:** ${item.edges[1]}` : `**Edges:** ${item.edges[0]}`);
    answer.push(":::");
    parts.push(answer.join("\n"), "");
  });

  parts.push("## Assignment", "", lang === "en" ? spec.assignment[1] : spec.assignment[0]);
  parts.push("", "## Q&A", "");
  for (const qa of spec.qa) {
    const question = lang === "en" ? qa.q[1] : qa.q[0];
    const answer = lang === "en" ? qa.a[1] : qa.a[0];
    parts.push(":::qa", question, "---", answer, ":::", "");
  }
  return `${parts.join("\n").replace(/\n{3,}/g, "\n\n")}\n`;
}

function countMarkers(text) {
  const found = text.match(HI_MARKERS);
  return found ? found.length : 0;
}

function assertChapter(spec, lang, markdown) {
  const blocks = parseBlocks(markdown.replace(/^---[\s\S]*?---\n/, ""));
  const problems = validateChapter(`${spec.slug}.${lang}.md`, blocks, spec.code || "java", lang);
  const prose = plainText(blocks.filter((block) => block.type !== "code"), { skipCompanyHi: lang === "en" });
  if (lang === "en") {
    const hits = prose.match(EN_FORBIDDEN);
    if (hits && hits.length > 8) problems.push(`English prose has Hinglish markers: ${hits.slice(0, 8).join(", ")}`);
  } else if (countMarkers(prose) < 20) {
    problems.push(`Hinglish markers ${countMarkers(prose)} < 20`);
  }
  if (wordCount(prose) < 700) problems.push(`words ${wordCount(prose)} < 700`);
  if (problems.length) {
    const error = new Error(`${spec.slug} (${lang})\n- ${problems.join("\n- ")}`);
    throw error;
  }
}

function writeCourse(mod) {
  const { meta, chapters } = mod;
  if (!meta?.id || !chapters?.length) throw new Error("module needs meta.id and chapters");
  const dir = path.join(ROOT, "content", "chapters", meta.id);
  fs.mkdirSync(dir, { recursive: true });
  const syllabusChapters = [];
  for (const spec of chapters) {
    spec.section = meta.id;
    spec.companyHi = spec.companyHi || `Ek system jaise ${spec.company} is idea ko roz use kar sakta hai. Yeh ${spec.company} ka private number ya andar ka design nahi hai.`;
    spec.companyEn = spec.companyEn || `A system like ${spec.company} could use this idea every day. This is not a private number or an internal design from ${spec.company}.`;
    if (!spec.url || !spec.url.startsWith("https://")) throw new Error(`${spec.slug} needs an https url`);
    if ((spec.companyHi || "").length < 40 || (spec.companyEn || "").length < 40) throw new Error(`${spec.slug} company lines are short`);
    const hi = renderChapter(spec, "hi");
    const en = renderChapter(spec, "en");
    assertChapter(spec, "hi", hi);
    assertChapter(spec, "en", en);
    fs.writeFileSync(path.join(dir, `${spec.slug}.md`), hi);
    fs.writeFileSync(path.join(dir, `${spec.slug}.en.md`), en);
    syllabusChapters.push({
      slug: spec.slug,
      title: spec.title,
      summary: spec.summary,
      summaryEn: spec.summaryEn,
      ...(spec.group ? { group: spec.group } : {}),
    });
    process.stdout.write(`ok ${meta.id}/${spec.slug}\n`);
  }
  const section = {
    id: meta.id,
    track: meta.track,
    order: meta.order,
    title: meta.title,
    blurb: meta.blurb,
    blurbEn: meta.blurbEn,
    chapters: syllabusChapters,
  };
  const syllabusDir = path.join(ROOT, "syllabus", "sections");
  fs.mkdirSync(syllabusDir, { recursive: true });
  fs.writeFileSync(path.join(syllabusDir, `${meta.id}.json`), `${JSON.stringify(section, null, 2)}\n`);
}

const target = process.argv[2];
if (!target) {
  console.error("usage: node learn/tools/gen/emit.mjs <module.mjs>");
  process.exit(1);
}
const loaded = await import(pathToFileURL(path.resolve(target)).href);
writeCourse(loaded);
