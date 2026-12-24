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

These three show up together in fresher interviews. The facts are small. Do not invent a winner for every job. The table names bytecode and the JVM. Both open in later chapters. For now, Java turns a program into a middle file and then runs it. C++ goes straight to that machine's code. Python usually runs by another route.

| | Java | C++ | Python |
| --- | --- | --- | --- |
| What it is | Compiles to bytecode, then a JVM runs it | Compiles to native machine code for one OS | Usually compiled to its own bytecode and interpreted |
| Syntax | Braces, a class, and a declared type on each slot | Braces, types, and memory you manage | Indentation, and types checked mostly at run time |
| When to use | Backend services that stay up for months | Engines, games, and code next to the hardware | Scripts, data work, and a short prototype |
| Performance or memory | The JVM costs startup; a long-running process is fast | No runtime you must install; you free memory | Fast to write; tight loops are slower |
| Common pitfall | Hearing "run anywhere" and skipping the runtime | A leak, because nothing collects garbage for you | Shipping a prototype as if it were a service |

Which one should I pick? For a backend SDE role, pick Java and finish this course. Pick C++ when the posting says systems. Pick Python for a one-evening script, not instead of learning how a service runs.

## Example

A fest rule is plain. A student may enter only when the fee is paid and the ID photo matches. A person can bend that rule for a friend. A program cannot. A program does what was written.

Guess the outcome before you read on. The fee is unpaid and the photo matches. Does the student enter?

The clear step is: enter only when the fee is paid and the photo matches. Unpaid means no entry, even with a good photo. Paid with the wrong photo is also no entry. A programming language exists so that rule can run on every ID, not only in the head of a friend at the gate.

You will not type Java for this rule today. The next chapter installs the tools and runs a program that prints one line. The chapter after that shows how the line travels from your file to the machine.

### Try it yourself

Write the fest rule as three short lines a stranger could follow. Do not use the word "usually."

:::answer
One honest version: read the fee flag, read whether the photo matches, and allow entry only when both are yes. Anything else is no entry. If your lines still say "decide for yourself," a computer cannot run them.
:::

## Common mistakes

- Calling Java "the computer" or "the software." Java is a language. A program is what you write. A run is what the machine does.
- Saying Java was released in 1991. The project started in 1991. The public announcement was 23 May 1995. JDK 1.0 was 23 January 1996.
- Treating "write once, run anywhere" as a promise that one file is a phone app, a Windows app, and a website. The promise is that the same Java program runs where a Java runtime is installed. A runtime is the installed program that runs Java.
- Memorising company names instead of writing programs. Listings show that Java is hired for. Your own small programs show that you can write it.

## Summary

- **Language.** A programming language is a strict way to write steps so the computer does not invent a missing one.
- **Java.** Java is one such language. The same program runs wherever a matching runtime is installed.
- **Dates.** Work started in 1991 at Sun, the announcement was 23 May 1995, and JDK 1.0 shipped on 23 January 1996. Oracle has stewarded it since 2010.
- **Versions.** Listings name the LTS lines 8, 11, 17, 21, and now 25. This course stays on 21.
- **Why you.** Backend roles in India often ask for Java. A phone screen and the program behind it are different programs.

Next you install JDK 21 and run a program that prints one line. The history stays here. The keyboard work starts there.

## Practice

1. A friend says "Java came out in 1991, and write once, run anywhere means my file is already an Android app." What do you correct?

:::answer
Leave standing that the work began in 1991 at Sun. Correct the release: Sun announced Java on 23 May 1995, and JDK 1.0 shipped on 23 January 1996. Correct the slogan: a Java program runs on machines that have a Java runtime. It is not automatically a phone app. New Android app code is often Kotlin. A phone screen is not the same program as the backend program.
:::

2. Your cousin wants a weekend script to rename photos. The placement cell wants Java on the resume for backend roles. Which tool fits which goal?

:::answer
The rename script does not need Java's long setup. A smaller scripting language fits a one-evening file task. Java fits the placement goal because backend listings ask for it and because the strict rules train you for larger programs. Java can rename photos, and it is a slow way to start. A script alone leaves a hole in a backend interview.
:::

## Interview Q&A

:::qa
What is a programming language, in one breath?
---
A programming language is the set of rules you use to write steps. The computer does not invent a missing step. Java is one language. A program is a text file that uses the language. A run is the machine carrying out that file. Mixing those three words makes the rest of the interview muddy.
:::

:::qa
Who created Java, and when did the public see it?
---
James Gosling led the language work at Sun Microsystems, with Mike Sheridan and Patrick Naughton on the early team. The project started in 1991, first named Oak, then Java. Sun announced it on 23 May 1995. JDK 1.0 was released on 23 January 1996. Oracle completed the purchase of Sun on 27 January 2010 and stewards the platform now.
:::

:::qa
What does write once, run anywhere actually promise?
---
You write the program once and run it on operating systems that have a Java runtime, instead of writing a new program for each system. A runtime is the installed program that runs your Java program. It does not mean one source file becomes a website, a desktop installer, and a phone app. The runtime on each machine is what makes the shared program possible. The JDK chapter splits those tools apart.
:::

:::qa
Which Java version should a fresher install?
---
Install JDK 21 for this course. Java 21 is an LTS release from 19 September 2023. LTS means a long-support line. Teams still run 8, 11, and 17, and Java 25 from 16 September 2025 is a newer LTS. The core you learn on 21 is still the core on 17. Avoid newer-only forms until the codebase allows them.
:::

:::qa
Why learn Java for a backend job instead of only for Android?
---
A backend program takes a request, applies rules, and stores a result. Backend means the part behind the screen. Many of those programs in Indian job listings are Java. Android app code is a different path, and Google recommends Kotlin for new Android screen code. If the role says "Java, Spring, SQL," start with Java itself, on the side behind the screen, not with a phone layout.
:::
