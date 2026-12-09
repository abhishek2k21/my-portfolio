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

A computer does not follow everyday speech. You have to write each step. That way of writing is a programming language. Without it, you cannot hand a rule over and get the same result on your laptop and on another machine. The other machine is a computer that runs your program away from your laptop. This chapter is only the language. A program, and running it, come next. An interviewer wants those three words kept apart, and wants Java's real dates.

## Definition

A programming language is the set of rules you use to write steps a computer can follow. The computer does not invent a missing step. It does the step you wrote. Java is one programming language. You write the steps as text. One tool checks that the steps follow Java's rules. Another tool carries the steps out. If a rule is broken, the check fails and nothing runs.

Tiny example: "If marks are below 33, leave this student off the pass list." That is one step. Java is how you will write a step like it, so the result stays the same on your laptop and on another machine.

## How it works

### The language, the program, and the run

Your laptop already follows steps, as electrical patterns the processor understands. You do not write those patterns by hand. A programming language sits in front of them. You write words and symbols. The grammar is stricter than English. `marks` and `Marks` are different names. A missing mark at the end of a line is a broken step, not a style choice.

Keep three words apart. The language is the rules. A program is one text that uses the rules. A run is the machine carrying out that text. This chapter is only the language. The program and the run are the next two chapters.

### How Java arrived

James Gosling led the language work at Sun Microsystems. Mike Sheridan and Patrick Naughton were on the early team. The project started in 1991. The language was first called Oak, then renamed Java. Sun announced it on 23 May 1995. JDK 1.0, the first development kit, shipped on 23 January 1996. A development kit is the bundle you use to write and run Java. Its full name comes in a later chapter.

The public promise was "write once, run anywhere." You write the program once. You do not write a new program for each operating system. An operating system is the software that runs the machine, such as Windows or Linux. Each computer needs a Java runtime. A runtime is the installed program that agrees to run the Java program you wrote. That runtime is a later chapter. The promise is a design goal, not magic. It fails on a machine with no runtime. One file does not become a phone app and a website by itself.

Oracle announced the purchase of Sun in April 2009. The deal closed on 27 January 2010. Oracle stewards Java, with the Java Community Process reviewing platform changes. You need the dates so an interview answer stays true.

### The versions a job post names

A new Java release ships about every six months. Most teams stay on a long-support line, called LTS, long-term support. The line you meet in listings is Java 8 (March 2014), Java 11 (September 2018), Java 17 (September 2021), and Java 21 (19 September 2023). Java 25, released on 16 September 2025, is a newer LTS. This course uses JDK 21, and later programs were checked there. Twenty-one is not the last Java. It is a stable line many teams still hire for.

A post that says "Java 8" still contains the basics you will meet here. Classes, variables, and loops are already in Java 8. A few newer forms are not. Do not drop those forms into an older codebase until the line allows them. Classes, variables, and loops are later chapters. For now, the old line already has these basics.

### Where you will meet it

The screen on a phone is one program. The program that takes an order, checks the shop, and stores the bill is another program. In many Indian backend roles, that second program is written in Java. Backend means the part behind the screen: it takes a request and stores a result. Banks, insurers, and public portals also run large Java programs. You can see that in job listings. It is not a claim about one company's private design.

Android apps began in Java. Google now recommends Kotlin for new Android app code. Older Android codebases still contain Java. The machine behind the app is a separate choice. That machine, a server, is the remote computer that takes the app's request. If you only want a phone screen this month, Kotlin or a web course may be shorter. If you want a backend SDE role, Java is a direct path.

### When to pick something else

Do not pick Java to rename photos tonight. A short script is enough. A script is a small file that does one job right away. Do pick Java when placements and backend teams recognise it, and when you want the strict rules before the shortcuts.

Where you'll see this in a real job: a ticket says "the order program is Java 17," and you are expected to read that program, not to recite 1995.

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
