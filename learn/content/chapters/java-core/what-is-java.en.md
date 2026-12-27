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

If you tell a teammate "check the order before shipping," they know what you mean. Tell a computer the same thing, and it just stares back—every single rule has to be spelled out in a strict **programming language** with zero room for guessing.

That strictness is exactly why banking, payments, and e-commerce backends lean on Java LTS releases. When a service handles thousands of requests a minute, you cannot afford code that behaves one way on your laptop and another way on a Linux box in production.

## Definition

A **programming language** is a formal set of grammar and type rules for writing instructions a computer can execute deterministically.

**Java** is a statically typed, object-oriented language built around a simple promise: you write plain text in a `.java` file, the **compiler** (`javac`) checks every rule before anything is allowed to run, and the **JVM** executes the compiled output so the same program works on any machine with a compatible runtime.

## How it works

### Language, program, and run

People mix these three words up all the time, especially in early interviews, so keep them separate in your head:

- The **language** is Java itself—the grammar, keywords, and type rules.
- The **program** is the `.java` source file you actually write.
- A **run** is the machine executing that compiled program step by step.

Java is also unapologetically picky. It is case-sensitive (`marks` and `Marks` are two completely different names), and forgetting a semicolon `;` or a closing brace `}` stops the whole build.

### From Oak in 1991 to JDK 21 today

Java didn't appear overnight. James Gosling led the original team at Sun Microsystems alongside Mike Sheridan and Patrick Naughton. They started in **1991** under the name **Oak**, Sun publicly announced Java on **23 May 1995**, and **JDK 1.0** shipped on **23 January 1996**. Later, Oracle acquired Sun on **27 January 2010** and still stewards Java today with the Java Community Process (JCP).

You've probably heard the phrase **"Write Once, Run Anywhere."** In practice, it means you compile your code once instead of rewriting separate versions for Windows, macOS, and Linux. Here's the catch: every target machine still needs a compatible Java runtime installed.

These days Java ships a new version every six months, but real backend teams don't chase every release. Production services standardize on **LTS (Long-Term Support)** versions: **Java 8** (2014), **Java 11** (2018), **Java 17** (2021), **Java 21** (19 September 2023), and **Java 25** (16 September 2025). We'll use **JDK 21** throughout this course. Everything fundamental—classes, variables, loops, collections—works the same across all of them; you just avoid newer syntax if a legacy service is pinned to Java 8 or 17.

### Java vs C++ vs Python

| | Java | C++ | Python |
| --- | --- | --- | --- |
| Execution | Compiles to bytecode, run by JVM | Compiles to native OS machine code | Compiled to bytecode, interpreted |
| Typing & Memory | Static types; garbage collected | Static types; manual memory control | Dynamic types; garbage collected |
| Best fit | Long-running backend services | Game engines, OS/hardware code | Quick scripts, data tasks, prototypes |
| Trade-off | JVM startup cost; fast long-term | Native code, no VM (still links a runtime library); leak risk | Fast to write; slower tight loops |
| Common pitfall | Assuming "run anywhere" needs no runtime | Memory leaks or dangling pointers | Shipping a quick script as a service |

In practice, reach for **Java** when you are building long-running backend APIs or prepping for backend SDE interviews, **C++** when you need bare-metal control for engines or systems code, and **Python** when you want a quick automation script or data prototype.

## Example

Think about an API gateway rule: a request should only pass if the auth token is valid **and** the user hasn't hit their rate limit.

A human reviewer might let a VIP user slide once in a while, but a program enforces the exact rule every single time. Trace what happens when the token is valid, but the rate limit *is* exceeded:

```text
if (tokenValid && !rateLimitExceeded) -> allow request
else -> reject with 429 / 401
```

Because both conditions have to be `true`, an exceeded rate limit still rejects the request even with a valid token. Writing that rule in Java guarantees every server instance behaves identically.

### Try it yourself

Write an order-dispatch rule in three crisp steps with zero vague words like "usually" or "check manually."

:::answer
1. Verify payment status equals `PAID`.
2. Verify inventory count for every item is `>= 1`.
3. Dispatch the order only when both checks are `true`; otherwise mark it `REJECTED`.
:::

## Common mistakes

- Mixing up **language**, **program**, and **run**—Java is the language, your `.java` file is the program, and the JVM executing it is the run.
- Claiming Java launched in 1991. Work started in 1991 as Oak, Sun announced Java on **23 May 1995**, and **JDK 1.0** shipped on **23 January 1996**.
- Treating "Write Once, Run Anywhere" like magic. It gives you portable bytecode across OSes, not zero-setup servers—a compatible Java runtime still has to be installed.
- Ignoring LTS versions while memorizing 1995 trivia. Knowing whether a team runs Java 8, 11, 17, 21, or 25 matters far more on the job.

## Summary

- A programming language is a strict set of rules so the computer executes steps deterministically without guessing.
- Keep **language** (Java rules), **program** (`.java` file), and **run** (JVM execution) distinct.
- Sun started Oak in 1991, announced Java on **23 May 1995**, shipped **JDK 1.0** on **23 January 1996**, and Oracle acquired Sun in **2010**.
- Backend teams standardize on LTS releases (**8, 11, 17, 21, 25**); this course uses **JDK 21**.
- Choose Java for reliable, long-running backend services and backend SDE interviews.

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
Target an LTS release—**JDK 21** (or 17 in many existing production services, with 25 as the newer LTS). Core fundamentals such as classes, variables, loops, and collections work the same across Java 8, 11, 17, 21, and 25, though newer features like `var`, records, text blocks, sealed classes, and virtual threads do not exist in Java 8.
:::

### Say this in the interview:

- "Java compiles `.java` source code into platform-neutral `.class` bytecode, and each OS's JVM executes that bytecode."
- "Java is statically typed, so `javac` catches type mismatches at compile time before the application starts."
- "For new production services, teams pick LTS releases like Java 17 or Java 21 for multi-year security and stability support."
