# Learn site

Daily blog and Java backend notes for Abhishek Kumar. This folder is its own static site. It does not share the portfolio layout.

GitHub Pages serves the repo as static files, so this site will be at:

https://abhishek2k21.github.io/my-portfolio/learn/

The same folder is also available on the Vercel deploy at `/learn/`.

## How the pages are made

- You write markdown in `learn/content/`.
- `node learn/build.mjs` turns that markdown into HTML.
- The HTML is committed. Pages and Vercel publish those files. They do not run the builder.

Do not hand-edit `learn/index.html`, `learn/blog/`, `learn/course/`, `learn/search/`, `learn/assets/`, or `learn/search-index.json`. The next build overwrites them.

A `.nojekyll` file in the repo root tells GitHub Pages to copy files as they are. Without it, Jekyll would try to treat these notes as Jekyll pages and could break the portfolio deploy.

## Add a blog post

Create **one** new file:

`learn/content/blog/YYYY-MM-DD-short-slug.md`

Example: `learn/content/blog/2026-12-06-arrays-practice.md`

```markdown
---
title: Arrays practice
date: 2026-12-06
tags: [arrays, practice]
description: Aaj maine array index aur length ko confuse kiya, aur fix likha.
---

Aaj ka note yahan likho.

## Kya seekha

Short sections are fine.
```

Rules:

- `date` is `YYYY-MM-DD`.
- `title` and `description` are required.
- The file name without `.md` becomes the URL: `blog/2026-12-06-arrays-practice/`.
- Newest date shows first.

From the repo root:

```bash
node learn/build.mjs
```

Commit the new markdown file **and** the generated pages (blog index, the new post page, `learn/blog/feed.xml`, and `learn/search-index.json`).

The RSS feed is `blog/feed.xml`.

## Languages

Written Java Core, DSA, and SQL chapters have two files and one URL.

- Hinglish: `learn/content/chapters/<section>/<file>.md` (this is the default)
- English: the same name with `.en.md` before the extension, for example `01-time-space-complexity.md` and `01-time-space-complexity.en.md`

The page URL does not change. A Hinglish / English switch sits in the header. The choice is saved in `localStorage` under `learn-lang` and defaults to Hinglish.

Copy the Java fences into the English file unchanged, including comments, so the program still compiles and prints the same output. Copy SQL fences unchanged too, so the SQLite check still matches. Translate the prose, practice questions, assignment, and Q&A into full English.

A chapter has 0 to 3 static diagrams, and only where a picture shows a shape the paragraph cannot: an array and its indexes, a linked list, a tree, a graph, a stack or queue, hash buckets, a request flow, a transaction timeline, Kafka or Redis, or a system-design architecture. Do not draw a generic `start | check | result | edge` row. The old `:::steps` player, with numbered circles and a Play button, is rejected.

```markdown
:::diagram
title: Three nodes, then null
caption: head names the first node, which stores 10. Each next field names the following node. The last next is null, so the walk stops there.
lane: head | 10 | 20 | 30 | null
:::
```

`lane` is one row of boxes. `node: id | label | parentId` plus optional `link: from | to | label` draws a tree or a graph. The caption has to say something the boxes add, at least 40 characters. Put the same picture in both language files, with the caption translated. Technical labels such as `head`, `READ COMMITTED`, and `partition 0` stay in English.

A company card is optional, at most one per chapter, and only with an `https` link to a public engineering post. Do not state a company's internal implementation as fact. A marketing homepage is not a source. With no such post, explain the idea with a generic example and no company name.

`node learn/build.mjs` rejects `:::steps`, more than three diagrams, a diagram on a chapter that does not need one, more than one company card, a card without an engineering-post link, and a card that claims an internal design. It also checks that the English file reads as English.

The **Ready** badge, and the counts on the home page, include only chapters whose Java, JavaScript, or SQL the build actually runs. A file marked `// concept-model` stays out of that count and shows **Notes**.

## LinkedIn visuals

These files live in `learn/src/linkedin/` and are published at `learn/assets/linkedin/`.

SQL chapters use two of them:

- `n-plus-one-indexing.png` in Indexes, Query Optimization, and JDBC
- `redis-cache-aside.png` in Redis

The rest are still waiting for the System Design chapters:

- `kafka-order-events.png` for messaging
- `idempotent-payments.png`, `circuit-breaker.png`, and `saga-pattern.png` for microservices and APIs

`rate-limiting.gif` and `saga-demo.mp4` stay in `learn/src/linkedin/` only. The published `learn/assets/linkedin/` copies are not committed, so the large files are not stored twice.

## Add a chapter

Chapters that are not written yet already have a row in that section's file under `learn/syllabus/sections/`. They show as **Coming soon**.

To fill one, create **one** new file:

`learn/content/chapters/<section-id>/<slug>.md`

Section files live in `learn/syllabus/sections/<id>.json`. Each section has a `track` of `sde`, `sdet`, `frontend`, `devops`, or `career`. Track blurbs live in `learn/syllabus/tracks.json`. The old single `syllabus.json` is not read when those files exist.

Section ids already on the site: `java-core`, `dsa`, `sql`. New courses add a new section file. Keep `english` as the id for English: Zero to Expert so `/learn/course/english/` stays the course URL.

The `slug` in the file name and in the front matter must match the syllabus row. Example for the DSA arrays chapter:

`learn/content/chapters/dsa/arrays.md`

```markdown
---
title: Arrays
slug: arrays
section: dsa
description: One sentence about this chapter.
tags: [arrays, dsa]
---
```

DSA, Java Core, Spring Boot, SQL, Java Concurrency, System Design, System Design Case Studies, and Low Level Design use a fixed shape. The case studies use requirements, estimates, high-level design, deep dive, and trade-offs in place of the definition and example headings. The other courses use, in this order: `## Why it matters`, `## Definition`, `## Example`, `## Dry run`, `## Common mistakes`, `## Summary`, `## Practice`, `## Interview Q&A`, `## Problems`. The example names the brute version, the better version, and the optimal version. Practice has 3 to 5 numbered questions, each with an `:::answer`. Interview Q&A has 5 to 8 `:::qa` blocks. `interview-patterns`, `junit-mockito`, `service-calls`, `redis`, `virtual-threads-and-futures`, `estimation`, `file-storage`, and `vending-machine` have 15 to 20, because each one closes its course. DSA problems are 5 to 8 working LeetCode or GeeksforGeeks links, each tagged Easy, Medium, or Hard. Java Core, Java Concurrency, and Low Level Design problems are 5 to 8 links to official docs (Oracle, SLF4J, JUnit, Mockito, Maven, or Gradle). Spring Boot problems are 5 to 8 links to Spring, Jakarta, or Flyway docs. SQL problems are 5 to 8 links to the PostgreSQL, MySQL, or SQLite docs. System Design and System Design Case Studies problems are 5 to 8 links to AWS, PostgreSQL, RFC, MDN, or Redis docs. Case studies walk requirements, lesson estimates, a box-and-arrow design, a deep dive, and trade-offs. They do not use a toy Java loop. Every System Design number that is not a definition is a lesson assumption. Every runnable SQL query is preceded by a markdown input table, and the build runs the script on SQLite and checks the output fence. The chapter also names MySQL and Postgres where those engines differ. The Spring chapters show files from `learn/projects/food-order`. The build fails if a fence differs from that file, and `learn/projects/food-order/mvnw test` runs as part of the site build. Count the words outside code fences and keep the chapter between 1200 and 1800. A Java file that imports `org.slf4j` is compiled and run with `slf4j-api` and `slf4j-simple` on the classpath. The build downloads those jars next to the H2 jar. They are not committed.

Every other course still uses the Java Core shape:

1. `## Introduction`
2. Numbered sections: `## 1. Title`, each with at least two `###` subsections
3. Runnable Java programs in fenced blocks (see below)
4. `## Practice Questions` with at least five numbered questions
5. `## Assignment`
6. `## Q&A` with interview questions

Set `code: java` (the default) when the chapter has runnable Java. Set `code: js` for Node samples (` ```js File.js run ` or ` ```ts File.ts run `). Set `code: none` for English, career, and chapters whose commands cannot run in CI. Docker, Kubernetes, Jenkins, GitHub Actions, and AWS samples use `yaml`, `json`, `groovy`, or `dockerfile` fences. The build checks YAML and JSON syntax, Groovy brackets, and that a Dockerfile has `FROM`. Put the expected screen text in an `output` fence and say in the paragraph above it that it is example output.

A spoken line uses a speak block. The page shows a 🔊 button and 0.75× / 1× speed. The browser Web Speech API speaks `en-US` or `en-GB`. If the browser has no voice, the button is disabled and a short note stays on the page.

```markdown
:::speak
voice: en-US
line: I fixed the login bug. | Say this when the standup reaches you.
:::
```

The text before `|` is the full sentence the reader says. The text after `|` is a short note in the same language, and it must not repeat that sentence. A cut-off line, or the same line twice, fails the build. The English file's speak lines stay in English. A Hinglish chapter speaks Hinglish.

`## Summary` is exactly five bullets. Each bullet is its own point. Do not paste the same sentence into every bullet, and do not reuse the filler pair "order 12 and amount 100".

A brand new topic that is not on the syllabus yet also needs one object in that section's `chapters` array in `learn/syllabus/sections/<id>.json`:

```json
{"slug": "my-topic", "title": "My Topic", "summary": "One short line."}
```

Then run:

```bash
node learn/build.mjs
```

Commit the markdown, any syllabus edit, and the generated chapter pages.

## Chapter markdown the builder understands

- `#` to `####` headings. The page title comes from front matter, so start the body at `##`.
- Paragraphs, `**bold**`, `*italic*`, `` `code` ``, links, lists, tables, and `>` quotes.
- Fenced code. A Java example that must compile:

````markdown
```java HelloJava.java run
public class HelloJava {
    public static void main(String[] args) {
        // comment required
        System.out.println("Hello");
    }
}
```

**Expected output**

```output
Hello
```
````

Rules for `java` fences:

- The file name and the public class, interface, enum, or record name must match.
- The fence must be one complete file. It is compiled alone, so it cannot call a class from another fence.
- Put a `//` or `/* */` comment in the file.
- Add `run` only when the program finishes by itself and the next output fence is the exact stdout.
- One short paragraph may sit between the Java fence and the output fence.
- Do not read `System.in`. Avoid `Scanner`.
- `junit` fences are shown as Java but are not compiled. Use them for test code that needs JUnit jars.

Q&A blocks:

```markdown
:::qa
Question text?
---
Answer in simple Hinglish. Two short paragraphs is enough.
:::
```

The line with only `---` splits the question and the answer. The answer is collapsed on the page until the reader opens it.

## Checks

`node learn/build.mjs` fails when a Java Core chapter is missing, when a course other than DSA, Java Core, Spring Boot, SQL, Java Concurrency, System Design, System Design Case Studies, or Low Level Design skips Introduction / Practice Questions / Assignment / Q&A, when one of those courses skips its template headings or falls outside 1200 to 1800 words, when a case study includes a Java program, when a SQL chapter has fewer input tables than queries or never names MySQL and Postgres, when a food-order fence does not match the Maven project, when that project's tests fail, when a Java example does not compile or does not match its output, or when a checked SQL script does not match its output.

A `sql` fence followed by an output fence runs on SQLite through `learn/tools/run_sql.py`. Mark a fence `sql illustrative` when it is MySQL, MongoDB shell, or Redis CLI and must not run. JDBC programs that contain `jdbc:h2` compile and run with `learn/tools/h2-2.3.232.jar` on the classpath. The build downloads that jar when it is missing. It is not committed. A Java file with a `// concept-model` comment still runs, and the page labels the sample Concept model. It is not counted as verified, and the chapter does not get the Ready badge.

`node learn/build.mjs --draft` allows missing Java Core chapters while you are still writing.

`node learn/build.mjs --no-java` skips `javac` and the SQLite checker.

Java Core chapters are the ones under `learn/content/chapters/java-core/`. Read `basics.md` if you want a full example of the voice and the shape.
