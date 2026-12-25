---
title: What Java Is
slug: what-is-java
section: java-core
description: James Gosling's Java is a strict, compiled-to-bytecode programming language built for reliable backend services that run across platforms.
tags: [java, history, programming, gosling]
template: concept
code: none
---

## Why it matters

Computers don't understand ambiguous human instructions—every rule must be spelled out in a strict **programming language**. Without a shared, deterministic language, code that works on your laptop won't behave identically on a production server.

Where you'll see this in a real job: backend services for banking, e-commerce, and payments run on Java LTS releases, and interviewers expect you to separate **language**, **program**, and **run** cleanly.

## Definition

A **programming language** is a strict set of grammar and type rules for writing step-by-step instructions a computer can execute without guessing.

**Java** is a statically typed, object-oriented language:
- You write instructions as plain text in a `.java` file.
- The **compiler** (`javac`) checks every rule before anything runs; one broken rule stops the build.
- The **JVM** executes the compiled output so the same program runs on any machine with a compatible runtime.

## How it works

### 1. Language, Program, and Run

Keep these three terms strictly separated:
- **Language:** The grammar, keywords, and type rules (Java itself).
- **Program:** The `.java` source file you write using those rules.
- **Run:** The machine executing the compiled program step by step.

Java is case-sensitive (`marks` and `Marks` are different identifiers) and requires explicit punctuation like semicolons `;` and braces `{ }`.

### 2. History & "Write Once, Run Anywhere"

- **Origins:** James Gosling led the Java team at Sun Microsystems (with Mike Sheridan and Patrick Naughton). Work began in **1991** as **Oak**, Sun announced Java publicly on **23 May 1995**, and **JDK 1.0** shipped on **23 January 1996**.
- **Stewardship:** Oracle acquired Sun on **27 January 2010** and stewards Java today alongside the Java Community Process (JCP).
- **Portability:** **"Write Once, Run Anywhere"** means you compile once instead of rewriting for Windows, macOS, and Linux—provided each target machine has a compatible Java runtime installed.

### 3. LTS Versions & Backend Fit

Java releases every six months, but production teams standardize on **LTS (Long-Term Support)** releases: **Java 8** (2014), **Java 11** (2018), **Java 17** (2021), **Java 21** (19 September 2023), and **Java 25** (16 September 2025).

This course standardizes on **JDK 21**. Core fundamentals (classes, variables, loops, collections) apply across all LTS versions—just avoid newer syntax if a legacy service is pinned to Java 8 or 17.

### 4. Java vs C++ vs Python

| | Java | C++ | Python |
| --- | --- | --- | --- |
| Execution | Compiles to bytecode, run by JVM | Compiles to native OS machine code | Compiled to bytecode, interpreted |
| Typing & Memory | Static types; garbage collected | Static types; manual memory control | Dynamic types; garbage collected |
| Best fit | Long-running backend services | Game engines, OS/hardware code | Quick scripts, data tasks, prototypes |
| Trade-off | JVM startup cost; fast long-term | No runtime needed; leak risk | Fast to write; slower tight loops |
| Common pitfall | Assuming "run anywhere" needs no runtime | Memory leaks or dangling pointers | Shipping a quick script as a service |

Which one should you pick? Pick **Java** for backend SDE roles and high-throughput APIs, **C++** for low-level systems/engines, and **Python** for one-off automation scripts or data exploration.

## Example

Consider an API gateway rule: a request is allowed only when the auth token is valid **and** the user's rate limit is not exceeded.

A human reviewer might make an exception, but a program executes the exact rule every time. Guess the outcome when the token is valid and the rate limit *is* exceeded:

```text
if (tokenValid && !rateLimitExceeded) -> allow request
else -> reject with 429 / 401
```

- Because both conditions must be `true`, an exceeded rate limit rejects the request even with a valid token.
- Writing this rule in Java guarantees identical enforcement across every server instance.

### Try it yourself

Write an order-dispatch rule in three crisp steps with zero vague words like "usually" or "check manually."

:::answer
1. Verify payment status equals `PAID`.
2. Verify inventory count for every item is `>= 1`.
3. Dispatch the order only when both checks are `true`; otherwise mark it `REJECTED`.
:::

## Common mistakes

- **Confusing language, program, and run:** Java is the language, your `.java` file is the program, and the JVM execution is the run.
- **Saying Java launched in 1991:** Work started in 1991 (Oak), public announcement was **23 May 1995**, and **JDK 1.0** shipped on **23 January 1996**.
- **Misreading "Write Once, Run Anywhere":** It means portable bytecode across OSes with a Java runtime—not that one `.java` file automatically becomes a website and a mobile app.
- **Ignoring LTS versions:** Memorizing 1995 trivia doesn't replace knowing which LTS version (8, 11, 17, 21, 25) a backend team runs.

## Summary

- A programming language is a strict set of rules so the computer executes steps deterministically without guessing.
- Keep **language** (Java rules), **program** (`.java` file), and **run** (JVM execution) distinct.
- Sun started Oak in 1991, announced Java on **23 May 1995**, shipped **JDK 1.0** on **23 January 1996**, and Oracle acquired Sun in **2010**.
- Backend teams standardize on LTS releases (**8, 11, 17, 21, 25**); this course uses **JDK 21**.
- Choose Java for reliable, long-running backend services and backend SDE interviews.

Next, you will install **JDK 21** and compile and run your first Java program from the terminal.

## Practice

1. A teammate says, "Java came out in 1991, and Write Once, Run Anywhere means one file runs on any server with zero setup." What two facts do you correct?

:::answer
1. Work began at Sun in 1991, but Java was publicly announced on **23 May 1995** and **JDK 1.0** shipped on **23 January 1996**.
2. "Write Once, Run Anywhere" still requires a compatible **Java runtime** installed on each target server—zero setup is a myth.
:::

## Interview Q&A

:::qa
What is the difference between a language, a program, and a run?
---
The **language** is the grammar and type system (Java). The **program** is the `.java` source file written in that language. A **run** is the machine executing that compiled program step by step.
:::

:::qa
Who created Java and when was it released?
---
James Gosling led the team at Sun Microsystems (with Mike Sheridan and Patrick Naughton). Work began in 1991 as Oak, Sun announced Java on 23 May 1995, and JDK 1.0 shipped on 23 January 1996. Oracle acquired Sun on 27 January 2010.
:::

:::qa
What does "Write Once, Run Anywhere" actually mean?
---
You write and compile a Java program once, and it runs on any OS (Windows, macOS, Linux) that has a compatible Java runtime installed—without rewriting the source per OS.
:::

:::qa
Which Java version should you target for backend development?
---
Target an LTS release—**JDK 21** (or 17 in many existing production services, with 25 as the newer LTS). Core language fundamentals remain identical across Java 8, 11, 17, 21, and 25.
:::
