---
title: What Java Is
slug: what-is-java
section: java-core
description: James Gosling's Java is a strict way to write steps. This chapter is only about that language.
tags: [java, history, programming]
template: concept
code: none
---

## Why it matters

A computer does not understand everyday human speech—you have to spell out every single step in a strict format called a **programming language**. Without a shared language, you cannot hand a set of rules to a teammate's laptop or a cloud server and expect the exact same result.

This first chapter focuses purely on **what the Java language is** (we will cover writing your first program and running it in the next two chapters). In interviews, keeping these three ideas separate—**language**, **program**, and **run**—along with knowing Java's key release dates makes your fundamentals sound crisp from the very first question.

## Definition

A **programming language** is a strict set of rules for writing step-by-step instructions a computer can follow. A computer never guesses or fills in a missing step—it only executes what you explicitly wrote.

**Java** is one such language. You write your instructions as plain text in a `.java` file. First, a checker tool (the **compiler**, which we will unpack soon) verifies that your code follows Java's rules; if even one rule is broken, it stops and nothing runs. Next, a runner tool (the **JVM**) carries out those checked steps.

Tiny example: *"If marks are below 33, leave this student off the pass list."* That is one clear rule. Java lets you write rules like this once so they produce the exact same result on your laptop and on any other machine.

## How it works

### The language, the program, and the run

Deep down, your laptop's processor only understands electrical signals—ones and zeros. Nobody writes those raw signals by hand. Instead, a programming language sits in front of the hardware so you can write readable words and symbols. Its grammar is much stricter than English: `marks` and `Marks` are treated as two completely different names, and forgetting a semicolon `;` at the end of a line breaks the code rather than being ignored.

Keep three terms clearly separated:
- **Language:** The grammar and rules (Java itself).
- **Program:** The text file you write using those rules.
- **Run:** The computer actually executing that program step by step.

This chapter covers only the **language**. Writing your first program and running it come in the next two chapters.

### How Java arrived

James Gosling led the original Java team at Sun Microsystems, alongside Mike Sheridan and Patrick Naughton. Work began in **1991** under the name **Oak**, and the language was later renamed **Java**. Sun announced it publicly on **23 May 1995**, and shipped the first development kit (**JDK 1.0**—the toolkit used to write and run Java) on **23 January 1996**.

Java's famous promise was **"Write Once, Run Anywhere."** The idea is that you write a program once instead of rewriting it separately for Windows, macOS, and Linux. For that to work, each machine needs a **Java runtime** installed (an environment that knows how to execute Java's intermediate format—we will unpack how that works in the next chapters). It is a practical engineering goal, not magic: without a Java runtime installed, a Java file won't run, and one file doesn't automatically turn into both a mobile app and a website on its own.

Later, Oracle announced the acquisition of Sun in **April 2009** and closed the deal on **27 January 2010**. Today, Oracle stewards Java alongside the Java Community Process (JCP), which reviews changes to the platform.

### The versions a job post names

A new Java version is released roughly every six months, but most engineering teams stick to **LTS (Long-Term Support)** releases for stability. The LTS versions you will see most often in job descriptions are **Java 8** (March 2014), **Java 11** (September 2018), **Java 17** (September 2021), **Java 21** (19 September 2023), and **Java 25** (16 September 2025).

This course uses **JDK 21**, and every runnable program in later chapters is tested on it. If a job post mentions Java 8 or Java 17, don't worry—core concepts like classes, variables, and loops work the same way across all of them. You just avoid newer syntax features if the project is pinned to an older LTS version.

### Where you will meet it

Think of a food-delivery app: the screen on your phone is one program, while the **backend** program running on a remote server—taking the order, checking inventory, and saving the bill—is a completely separate program. In India, a huge share of those backend services (across e-commerce, banking, insurance, and government portals) are written in Java.

Android apps also started in Java, though Google now recommends Kotlin for new Android UI code (older Android codebases still have plenty of Java). If your goal is building mobile screens quickly, Kotlin or web frameworks are a shorter path; if your goal is **backend Software Engineer (SDE)** roles, Java is one of the most direct paths.

### When to pick something else

Don't reach for Java just to rename 50 photos on your laptop tonight—a quick script is much faster for one-off tasks. Choose Java when you are building reliable backend services, preparing for backend SDE interviews, and want strict rules that catch mistakes early.

Where you'll see this in a real job: a Jira ticket says *"the order service runs on Java 17"*—you are expected to read and reason about that codebase, not recite 1995 trivia.

### Java, C++, and Python

Fresher interviews often ask you to compare Java, C++, and Python. Keep the trade-offs clear instead of declaring one language the universal winner. (The table mentions **bytecode** and the **JVM**, which we will unpack in the next chapters—for now, just know that Java compiles to an intermediate file before running, C++ compiles directly to native machine code, and Python usually runs through an interpreter.)

| | Java | C++ | Python |
| --- | --- | --- | --- |
| What it is | Compiles to bytecode, then a JVM runs it | Compiles to native machine code for one OS | Usually compiled to its own bytecode and interpreted |
| Syntax | Braces, a class, and a declared type on each slot | Braces, types, and memory you manage | Indentation, and types checked mostly at run time |
| When to use | Backend services that stay up for months | Engines, games, and code next to the hardware | Scripts, data work, and a short prototype |
| Performance or memory | The JVM costs startup; a long-running process is fast | No runtime you must install; you free memory | Fast to write; tight loops are slower |
| Common pitfall | Hearing "run anywhere" and skipping the runtime | A leak, because nothing collects garbage for you | Shipping a prototype as if it were a service |

Which one should you pick? For a backend SDE role, pick Java and finish this course. Choose C++ when the job posting specifically asks for systems programming, and use Python for quick one-off scripts rather than skipping how backend services run.

## Example

Consider a simple college fest gate rule: a student may enter only when the fee is paid and the ID photo matches. A human volunteer at the gate might bend that rule for a friend, but a program cannot—it executes only what was written.

Guess the outcome before reading on: the fee is unpaid, and the ID photo matches. Does the student get in?

The rule requires both conditions to be true: fee paid **and** photo matching. An unpaid fee means no entry even with a valid photo, and a paid fee with the wrong photo also means no entry. Programming languages exist so rules like this run consistently on every single ID, rather than living only in a volunteer's head at the gate.

You won't write Java code for this rule today. In the next chapter, you will install the tools and run a program that prints a single line, and the chapter after that shows how your file travels to the machine.

### Try it yourself

Write the fest rule in three short steps that a stranger could follow, without using vague words like "usually."

:::answer
One clear version: check whether the fee is paid, check whether the ID photo matches, and allow entry only when both are true—otherwise deny entry. If your steps still say "use your judgment," a computer cannot execute them.
:::

## Common mistakes

- Calling Java "the computer" or "the software." Java is the language, a program is the file you write, and a run is the machine executing that file.
- Saying Java was released in 1991. Work on the project started in 1991, Sun announced it publicly on 23 May 1995, and JDK 1.0 shipped on 23 January 1996.
- Treating "write once, run anywhere" as a promise that one file automatically becomes a phone app, a Windows app, and a website. It means the same Java program can run wherever a compatible Java runtime is installed.
- Memorising company trivia instead of writing code. Job listings show where Java is hired, while your own small programs prove you can actually write it.

## Summary

- **Language:** A programming language is a strict set of rules for writing steps so the computer never has to guess.
- **Java:** Java is one such language, designed so the same program runs wherever a matching runtime is installed.
- **Dates:** Work began at Sun in 1991, the public announcement was on 23 May 1995, and JDK 1.0 shipped on 23 January 1996; Oracle has stewarded Java since 2010.
- **Versions:** Job listings commonly name the LTS releases 8, 11, 17, 21, and now 25, while this course standardises on JDK 21.
- **Why backend:** Many backend services in India run on Java, and the mobile screen you tap is a completely separate program from the backend service behind it.

Next, you will install JDK 21 and run your first one-line program—leaving the history behind and starting hands-on at the keyboard.

## Practice

1. A friend says, "Java came out in 1991, and write once, run anywhere means my file is already an Android app." What do you correct?

:::answer
Keep the 1991 detail accurate: work began at Sun in 1991, while Sun publicly announced Java on 23 May 1995 and shipped JDK 1.0 on 23 January 1996. For the slogan, clarify that a Java program runs on any machine that has a Java runtime installed—it does not automatically become a mobile app, and new Android UI code is usually written in Kotlin, separate from the backend service.
:::

2. Your cousin wants a weekend script to rename photos, while the placement cell wants Java on your resume for backend roles. Which tool fits which goal?

:::answer
A photo-renaming script does not need Java's full setup—a lightweight scripting language fits a one-evening file task much better. Java fits your placement goal because backend job listings ask for it and its strict rules prepare you for larger production services. While Java *can* rename photos, starting there is unnecessarily heavy, and knowing only a scripting language leaves a gap in a backend interview.
:::

## Interview Q&A

:::qa
What is a programming language, in simple terms?
---
A programming language is the strict set of rules you use to write step-by-step instructions so the computer never has to guess a missing step. Java is one such language, a program is the text file written in that language, and a run is the machine executing that file—keeping those three terms separate keeps your fundamentals clear.
:::

:::qa
Who created Java, and when was it released?
---
James Gosling led the language team at Sun Microsystems alongside Mike Sheridan and Patrick Naughton. Work began in 1991 under the name Oak before being renamed Java, Sun announced it publicly on 23 May 1995, and JDK 1.0 shipped on 23 January 1996. Oracle completed its acquisition of Sun on 27 January 2010 and stewards the platform today.
:::

:::qa
What does "write once, run anywhere" actually promise?
---
It means you write a Java program once and run it on any operating system that has a Java runtime installed, instead of rewriting it separately for Windows, macOS, and Linux. It does not mean one source file magically turns into a website, a desktop installer, and a phone app—each machine still needs its own runtime, which we will unpack in the JDK chapter.
:::

:::qa
Which Java version should a fresher install?
---
Install JDK 21 for this course—it is an LTS (Long-Term Support) release from 19 September 2023. Many production teams still run Java 8, 11, or 17, and Java 25 (16 September 2025) is the newer LTS, but the core concepts you learn on 21 apply across all of them; just avoid newer syntax features when working on an older codebase.
:::

:::qa
Why learn Java for a backend job instead of only for Android?
---
A backend service receives requests, applies business rules, and stores results—the part behind the screen—and a large share of those services in India are written in Java. Android app development is a separate track where Google now recommends Kotlin for new UI code. If a role asks for "Java, Spring, SQL," focus on server-side Java rather than mobile layouts.
:::
