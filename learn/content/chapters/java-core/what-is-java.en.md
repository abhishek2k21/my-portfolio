---
title: What Java Is
slug: what-is-java
section: java-core
description: A programming language is a strict way to write instructions. Java is one of those languages, and this chapter is only about that.
tags: [java, history, programming]
template: concept
code: none
---

## Why it matters

Without a language you cannot hand a rule to a machine and get the same result on your laptop and on a server. A backend order service is that kind of rule: if the fee is paid and the item is in stock, store the order. Interviewers expect you to separate the language, a program, and a run, and to give Java's real dates. They also expect "write once, run anywhere" to mean a runtime is installed, not that one file is already a phone app.

## Definition

A programming language is a set of rules for writing instructions a computer can follow without guessing. Java is one programming language. You write the instructions as text. A tool that knows Java's rules checks them. Another tool carries the steps out. If a rule is broken, the check fails and nothing runs.

Think of a mess menu card. You can tell a friend "make it tasty." The friend fills the gaps. A computer has no gaps to fill. The card has to name the dish, the count, and what happens when the count is wrong. Java is that kind of card for a machine.

Tiny example: "If marks are below 33, leave this student off the pass list." That sentence is one instruction. Java is how you will write instructions like it so the result does not change between your laptop and a server.

## How it works

### The language, the program, and the run

Your laptop already follows instructions, as electrical patterns the processor understands. You do not write those patterns by hand. A programming language sits in front of them. You write words and symbols. The grammar is stricter than English. `marks` and `Marks` are different names. A missing mark at the end of a line is a broken instruction, not a style choice.

Keep three words apart. The language is the rules. A program is one text that uses the rules. A run is the machine carrying out that text. This chapter is only the language. The program and the run are the next two chapters.

### How Java arrived

James Gosling led the language work at Sun Microsystems. Mike Sheridan and Patrick Naughton were on the early team. The project started in 1991. The language was first called Oak, then renamed Java. Sun announced it on 23 May 1995. JDK 1.0, the first development kit, shipped on 23 January 1996.

The public promise was "write once, run anywhere." You write the program once. You do not rewrite it for each operating system. Each computer needs a Java runtime that agrees to run that program. That runtime is a later chapter. The promise is a design goal, not magic. It fails on a machine with no runtime. It does not turn one file into a phone app and a website by itself.

Oracle announced the purchase of Sun in April 2009. The deal closed on 27 January 2010. Oracle stewards Java, with the Java Community Process reviewing platform changes. You need the dates so an interview answer stays true.

### The versions a job post names

A new Java release ships about every six months. Most teams stay on a long-term support release, an LTS. The line you meet in listings is Java 8 (March 2014), Java 11 (September 2018), Java 17 (September 2021), and Java 21 (19 September 2023). Java 25, released on 16 September 2025, is a newer LTS. This course uses JDK 21, and later programs were checked there. Twenty-one is not the last Java. It is a stable line many teams still hire for.

A post that says "Java 8" does not throw away this course. Classes, variables, and loops are already in Java 8. A few newer forms are not. Do not drop those forms into an older codebase until you know the line allows them.

### Where you will meet it

Imagine an app like a food-delivery service. The phone screen is one program. The server that takes the order, checks the restaurant, and stores the bill is another. In many Indian backend roles, that server is written in Java. Banks, insurers, and public portals also run large Java services. You can see that in job listings. It is not a claim about one company's private design.

Android apps began in Java. Google now recommends Kotlin for new Android app code. Older Android codebases still contain Java, and the server behind an app is a separate choice. If you only want a phone screen this month, Kotlin or a web course may be shorter. If you want a backend SDE role, Java is a direct path.

### When to pick something else

Do not pick Java to rename photos tonight. A short script is smaller. Do pick Java when placements and backend teams all recognise it, and when you will learn the strict rules before the shortcuts.

Where you'll see this in a real job: a ticket says "the order service is Java 17," and you are expected to read the service, not to recite 1995.

### Java, C++, and Python

These three show up together in fresher interviews. The facts are small. Do not invent a winner for every job.

| | Java | C++ | Python |
| --- | --- | --- | --- |
| What it is | Compiles to bytecode, then a JVM runs it | Compiles to native machine code for one OS | Usually compiled to its own bytecode and interpreted |
| Syntax | Braces, a class, and a declared type on each slot | Braces, types, and memory you manage | Indentation, and types checked mostly at run time |
| When to use | Backend services that stay up for months | Engines, games, and code next to the hardware | Scripts, data work, and a short prototype |
| Performance or memory | The JVM costs startup; a long-running process is fast | No runtime you must install; you free memory | Fast to write; tight loops are slower |
| Common pitfall | Hearing "run anywhere" and skipping the runtime | A leak, because nothing collects garbage for you | Shipping a prototype as if it were a service |

Which one should I pick? For a backend SDE role, pick Java and finish this course. Pick C++ when the posting says systems. Pick Python for a one-evening script, not instead of learning how a service runs.

## Example

The cultural club has a gate rule. A student may enter the fest only when the fee is paid and the ID photo matches. A volunteer can bend that for a friend. A program must not.

Guess the outcome before you read on. The fee is unpaid and the photo matches. Does the student enter?

The instruction with no gaps is: enter only when the fee is paid and the photo matches. Unpaid means no entry, even with a good photo. Paid with the wrong photo is also no entry. A programming language exists so you can store that rule and run it on every ID.

You will not type Java for this rule today. The next chapter installs the tools and runs a program that prints one line. The chapter after that shows how the line travels from your file to the machine.

### Try it yourself

Write the fest rule as three short lines a stranger could follow. Do not use the word "usually."

:::answer
One honest version: read the fee flag, read whether the photo matches, and allow entry only when both are yes. Anything else is no entry. If your lines still say "use judgement," a computer cannot run them.
:::

## Common mistakes

- Calling Java "the computer" or "the software." Java is a language. A program is what you write. A run is what the machine does.
- Saying Java was released in 1991. The project started in 1991. The public announcement was 23 May 1995. JDK 1.0 was 23 January 1996.
- Treating "write once, run anywhere" as a promise that one file is a phone app, a Windows app, and a website. The promise is about running the same Java program where a Java runtime is installed.
- Memorising company names instead of writing programs. Listings show that Java is hired for. Your own small programs show that you can write it.

## Summary

- **Language.** A programming language is a strict way to write instructions a computer can follow without guessing.
- **Java.** Java is one such language. The same program can run wherever a matching runtime is installed.
- **Dates.** Work started in 1991 at Sun, the announcement was 23 May 1995, and JDK 1.0 shipped on 23 January 1996. Oracle has stewarded it since 2010.
- **Versions.** Listings name the LTS lines 8, 11, 17, 21, and now 25. This course stays on 21.
- **Why you.** Backend roles in India often ask for Java. A phone screen and a server are different programs.

Next you install JDK 21 and run a program that prints one line. The history stays here. The keyboard work starts there.

## Practice

1. A friend says "Java came out in 1991, and write once, run anywhere means my file is already an Android app." What do you correct?

:::answer
Leave standing that the work began in 1991 at Sun. Correct the release: Sun announced Java on 23 May 1995, and JDK 1.0 shipped on 23 January 1996. Correct the slogan: a Java program runs on machines that have a Java runtime. It is not automatically a phone app. New Android app code is often Kotlin, and a phone screen is not the same program as a backend service.
:::

2. Your cousin wants a weekend script to rename photos. The placement cell wants Java on the resume for backend roles. Which tool fits which goal?

:::answer
The rename script does not need Java's ceremony. A smaller scripting language fits a one-evening file task. Java fits the placement goal because backend listings ask for it and because the strict rules train you for larger services. Java can rename photos, and it is a slow way to start. A script alone leaves a hole in a backend interview.
:::

## Interview Q&A

:::qa
What is a programming language, in one breath?
---
A programming language is a set of rules for writing instructions a computer can follow without filling gaps. Java is one language. A program is a text file that uses the language. A run is the machine carrying out that file. Mixing those three words makes the rest of the interview muddy.
:::

:::qa
Who created Java, and when did the public see it?
---
James Gosling led the language work at Sun Microsystems, with Mike Sheridan and Patrick Naughton on the early team. The project started in 1991, first named Oak, then Java. Sun announced it on 23 May 1995. JDK 1.0 was released on 23 January 1996. Oracle completed the purchase of Sun on 27 January 2010 and stewards the platform now.
:::

:::qa
What does write once, run anywhere actually promise?
---
You write the program once and run it on different operating systems that have a Java runtime, instead of rewriting it for each system. It does not mean one source file is a website, a desktop installer, and a phone app. The runtime on each machine is what makes the shared program possible. The JDK chapter splits those tools apart.
:::

:::qa
Which Java version should a fresher install?
---
Install a JDK 21 for this course. Java 21 is an LTS release from 19 September 2023. Teams still run 8, 11, and 17, and Java 25 from 16 September 2025 is a newer LTS. The core you learn on 21 is still the core on 17. Avoid newer-only forms until the codebase allows them.
:::

:::qa
Why learn Java for a backend job instead of only for Android?
---
A backend service takes a request, applies rules, and stores a result. Many of those services in Indian job listings are Java. Android app code is a different path, and Google recommends Kotlin for new Android UI code. If the role says "Java, Spring, SQL," start with Java itself, on the server side, not with a phone layout.
:::
