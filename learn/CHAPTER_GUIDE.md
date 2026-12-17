# Chapter style guide

Use this for every Java Core chapter, including the ones still marked Coming soon. DSA keeps its own template (brute, then better, then optimal). Concept chapters do not.

## Golden rule

A chapter may use only syntax taught in that chapter or earlier. If a later idea is unavoidable, write one line, "you will learn this in chapter N," and do not show the code. Two to four runnable programs are enough. When you warn about a mistake, show the fix as a program with output, not only the warning. After about every ten teaching chapters, add a short project that uses only what came before. The Marks Report after arrays is the first. Later projects stay Coming soon until they are written.

## One concept

Each chapter teaches one idea. The definition is that idea only. Do not stack JDK, JRE, variables, and `main` in one definition. Split the chapter instead.

Do not put five SOLID principles, four design patterns, six Oracle topics, or the whole of Java 8 through 21 on one page. If the idea needs more than one chapter, split it and point the previous page at the next piece. A pair is fine when the two pieces are one idea, such as SRP with OCP. A list of unrelated tools is not one idea.

## Real tool code

A chapter about a tool shows that tool. Selenium, Playwright, REST Assured, Postman, JUnit 5, Mockito, TestNG, Cucumber, Maven, Gradle, JMeter, k6, Cassandra, RabbitMQ, ActiveMQ, a profiler, and Spring Boot, Spring MVC, or microservices all count. The main example is real, idiomatic code or a real command the reader can copy. That includes a `pom.xml` or a Gradle dependency when the tool is a library.

Do not replace the tool with a plain Java stand-in that prints a fixed word, checks `startsWith("css ")`, or pretends `whenGet` opened a socket. The build runs a fence only when it is marked `run` and the chapter says `code: java`. For a tool the build cannot launch, set `code: none` and put the real code in a normal fence: `java`, `xml`, `yaml`, `sql`, `cql`, `groovy`, `js`, or `sh`. Put one realistic sample result in an output fence, and say once, in the sentence above it, that the result is a sample. Do not mark that fence `run`.

Use a `run` Java program only when the chapter is actually teaching core Java that JDK 21 can compile. A fake program is not a substitute for Selenium or REST Assured.

## What the site does not run

One short sentence in a chapter may say that this page does not start the browser, the broker, or the GUI. That sentence is a limit, not the lesson. Do not make the limit the theme. Do not write a practice question or an interview question about the limit. "Yeh chapter Chrome kyun nahi kholta?" and "Yeh sample company ka bug kyun nahi hai?" are not questions. Ask about the tool.

## Plain language

Write so a fresher who thinks in Hindi understands the sentence the first time. Hinglish in `chapter.md` is spoken Hinglish, the way a mentor or a YouTube teacher actually talks: Hindi sentence shape, English technical nouns. English in `chapter.en.md` stays English, in the same short sentences. One language per file.

### Spoken Hinglish

Hindi sentence order. The verb comes at the end. Technical nouns stay in English: `variable`, `method`, `array`, `loop`, `class`, `object`, `database`, `server`, `API`. Do not invent Hindi for those words.

Read the sentence out loud. If a college student would not say it, rewrite it. Every sentence has its verb. "Reference badlo, method mat badlo" is a choppy fragment. Say "Reference badal do, method mat badlo." "Session banata" is missing the verb ending. Say "session banata hai." Use the real Hindi word: the partition key machine ko **chunti** hai, not "choosti".

Do not repeat a stock line. "Neeche ka text example output hai, live server nahi" belongs at most once in the whole chapter, and only when a sample really needs that label. Do not paste it above every fence. Do not write in the writer's first person about the page. "Main use invent nahi karunga" is a note to yourself. Say "Is sample mein security group id nahi hai, kyunki woh id account ke andar banti hai."

Good: "Variable ek dabbe jaisa hota hai jisme aap koi value store karte ho, jaise kisi student ka naam ya marks. Baad mein jab chaho us dabbe ki value padh ya badal sakte ho."

Bad, because it is English translated word for word: "gap bhar lega", "rule machine ko nahi de sakte", "same result nahi paa sakte", "alag sunna chahta hai", "computer ke paas gap nahi hota". Say the plain thing in speech. "Computer beech ka step khud nahi sochta. Aapne jo likha, wahi chalega." "Interview mein language, program, aur run alag-alag poochte hain."

### Definition

Start with one to three short sentences in everyday words that a fresher can picture. In the same breath, name the English term, so they learn the interview word without getting lost. Then one tiny example. That is enough.

An analogy is optional. Use one only when it is natural and exact. A variable as a labelled box is fine, because the box really does hold one value of one shape. A programming language as a human language of clear steps is fine. A mess menu card, a canteen calculator, a gate clerk, or a hostel register is not fine when the reader has to decode the costume before they see the idea.

If two plain sentences are clearer than a metaphor, write the two sentences and skip the analogy. Never force an Indian-life or campus hook. A fee, a mark, or a gate is welcome when the program itself is about that fee, mark, or gate. It is not a costume you paste on every definition.

Do not write literal calques. "Gap bhar lega" and "computer ke paas gap nahi hota" are not how a teacher speaks. Say the thing: the computer does not guess the missing step. You have to write every step.

### Sentences

One idea per sentence. Do not pack a definition, a job story, an interview tip, and a correction into one paragraph. The page already has sections for those. Use them.

### Words the reader has not met

Do not drop server, runtime, bytecode, serialization, idempotent, or a job phrase such as "backend order service" until this chapter has said what the word means in plain language. In an early chapter, say the plain thing and leave the later word out. If the later word is this chapter's topic, define it in the definition before any story uses it. When a later chapter's idea is unavoidable, one line is enough: you will learn this in chapter N. Do not teach it here.

### Why it matters

Three to five short sentences. Say what the reader cannot do without this idea, in words they already have. One real situation is enough, after its words are clear. What an interviewer wants is its own sentence, not a clause glued onto the definition.

## Shape of the page

Level-2 headings, in order:

1. **Why it matters.** Three to five short sentences, as in Plain language. No filler. If there is nothing concrete to say, fold it into the opening instead of padding.
2. **Definition.** The one concept in plain words, the English term, and a tiny example. An analogy only when it is exact.
3. **How it works.** The reason behind every rule: ranges, caches, defaults, why a signature looks that way. Not only the rule.
4. **Example.** Complete beginner programs, exact output, a guess before the output, a line-by-line reading, and a Try it yourself with a collapsible answer.
5. **Common mistakes.** Three to six real ones.
6. **Summary.** Five distinct points, then one sentence that teases the next chapter.
7. **Practice.** One or two problems, each with an answer.
8. **Interview Q&A.** Three to five questions with answers.

Also include one line, "Where you'll see this in a real job" in English pages and "Asli job mein" in Hinglish pages.

## Comparisons

Wherever two or more similar tools exist, add a table. Rows are: what it is, syntax, when to use, performance or memory, common pitfall. Columns are the things being compared. After the table, one line: which one should I pick, and why.

Already required in chapters 1–10: JDK vs JRE vs JVM; compiled vs interpreted; Java vs C++ vs Python; `javac` vs `java`; `print` vs `println` vs `printf`; `int` vs `long` vs `double` vs `float`; primitive vs reference; `=` vs `==`; `/` vs `%`; `&&` vs `&`; `i++` vs `++i`; `nextInt` vs `nextLine`; `if` / `else if` vs `switch`; `for` vs `while` vs `do-while` vs enhanced `for`; array vs `ArrayList`; `Arrays.equals` vs `==`.

Planned for later chapters, and listed on those Coming soon rows: `String` vs `StringBuilder` vs `StringBuffer`; `==` vs `equals`; abstract class vs interface; overloading vs overriding; checked vs unchecked; `ArrayList` vs `LinkedList`; `HashMap` vs `TreeMap` vs `LinkedHashMap` vs `Hashtable` vs `ConcurrentHashMap`; `HashSet` vs `TreeSet`; `Comparable` vs `Comparator`; `Runnable` vs `Callable`; `synchronized` vs `Lock`; stack vs heap; `final` vs `finally` vs `finalize`.

## Methods and utilities

Cover the methods a fresher is asked to use, not a dump of the whole class. For arrays that means `java.util.Arrays`: `toString`, `sort`, `binarySearch` only on a sorted array, `fill`, `copyOf` / `copyOfRange`, `equals` versus `==`, `asList` and its fixed size, and a small `stream` use. Also `length` as a field, default values, two-dimensional arrays, `ArrayIndexOutOfBoundsException`, and why `println` on an `int[]` prints `[I@` plus an identity that changes every run.

## Code

Every runnable fence is a complete `public` type whose name matches the file, with a comment, marked `run`, and followed by the output the program actually prints. JDK 21 is the check. `Scanner` input goes in the fence meta as `stdin:Meera` or `stdin:Meera|84` for a second line. Do not print a value that changes every run, such as a raw identity hash. Do not use brute / better / optimal on these chapters.

## Language, claims, pictures

One language per file, as in Plain language. Talk to the reader as "you" or "aap". Do not open with "socho" or "imagine" unless the picture is the real mechanism. Never claim a company uses a structure internally.

Diagrams: zero to three, box and arrow, only when the picture teaches. No decorative diagrams and no circles nested in boxes.

## Length

The build accepts 1200 to 2600 words of prose, tables included, code excluded. Aim at the low end. A comparison table or a method catalogue is why the ceiling is above 1800. Do not add sentences to hit a number.

## Coming soon rows

A chapter that is not rewritten stays `status: "soon"` in `learn/syllabus/sections/java-core.json`. Put the must-cover points in `cover` and `coverEn` so the next pass does not drop the pool, the cache, the buckets, or the comparison table.
