# Chapter style guide

Use this for every Java Core chapter, including the ones still marked Coming soon. DSA keeps its own template (brute, then better, then optimal). Concept chapters do not.

## Golden rule

A chapter may use only syntax taught in that chapter or earlier. If a later idea is unavoidable, write one line, "you will learn this in chapter N," and do not show the code. Two to four runnable programs are enough. When you warn about a mistake, show the fix as a program with output, not only the warning. After about every ten teaching chapters, add a short project that uses only what came before. The Marks Report after arrays is the first. Later projects stay Coming soon until they are written.

## One concept

Each chapter teaches one idea. The definition is that idea only: two to four sentences, then an everyday analogy, then a tiny example. Do not stack JDK, JRE, variables, and `main` in one definition. Split the chapter instead.

## Shape of the page

Level-2 headings, in order:

1. **Why it matters.** Three to five sentences. Say what breaks or what you cannot build without this idea, one backend or job situation as an illustration, and what an interviewer expects. No filler. If there is nothing concrete to say, fold it into the opening hook instead of padding.
2. **Definition.** The one concept, the analogy, the tiny example.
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

One language per file. Hinglish in `chapter.md`, English in `chapter.en.md`. Talk to the reader as "you" or "aap". Open from a fresher's day: a fee, a train, a score, an order, attendance. Say "imagine an app like…" Never claim a company uses a structure internally.

Diagrams: zero to three, box and arrow, only when the picture teaches. No decorative diagrams and no circles nested in boxes.

## Length

The build accepts 1200 to 2600 words of prose, tables included, code excluded. Aim at the low end. A comparison table or a method catalogue is why the ceiling is above 1800. Do not add sentences to hit a number.

## Coming soon rows

A chapter that is not rewritten stays `status: "soon"` in `learn/syllabus/sections/java-core.json`. Put the must-cover points in `cover` and `coverEn` so the next pass does not drop the pool, the cache, the buckets, or the comparison table.
