---
title: Setup and Hello World
slug: setup-hello-world
section: java-core
description: Install JDK 21, configure PATH, and compile and run your first Java program from the terminal.
tags: [jdk, hello-world, setup]
template: concept
---

## Why it matters

Almost everyone hits the same wall on day one: you install Java, open your terminal, type `javac`, and get "command not found." When `javac` isn't on your `PATH`, nothing compiles—not your practice files, not a new laptop setup, and not a CI build.

Before touching any framework or IDE magic, checking `java -version`, `javac -version`, and running a single class from the terminal is the quickest way to prove your environment actually works. All rules in this course assume **JDK 21** (note that **Java 25** later relaxes rules like `super()` needing to be the first constructor statement and introduces compact source files without `static main`).

## Definition

**Hello World** is the smallest runnable Java program—one class, one `main` method, and one printed line—used to verify that your **JDK (Java Development Kit)** is wired up end-to-end.

Inside the JDK, you'll use two commands constantly: **`javac`**, the compiler that checks your `.java` source and writes a `.class` file, and **`java`**, the launcher that starts the JVM to run that `.class` file.

## How it works

### Getting JDK 21 onto your PATH

Grab **JDK 21** from one clean source—**Eclipse Temurin 21** (Adoptium) or **Oracle JDK 21**. Once the installer finishes, open a **brand-new terminal** (an already-open window still holds your old `PATH`) and check both tools:

```bash
java -version
javac -version
```

You want both commands to print version `21`. Here's the catch: sometimes `java` works while `javac` says "command not found," which means either only a runtime was installed or the JDK's `bin` folder isn't on `PATH` yet:

- On **Windows**, set `JAVA_HOME` to the JDK root folder (not `bin`), add `%JAVA_HOME%\bin` to `Path` in Environment Variables, and open a fresh Command Prompt.
- On **macOS**, add `export JAVA_HOME=$(/usr/libexec/java_home -v 21)` and `export PATH="$JAVA_HOME/bin:$PATH"` to `~/.zshrc`, then open a new Terminal.
- On **Linux**, add those same two `export` lines to `~/.bashrc`, pointing `JAVA_HOME` at your `/usr/lib/jvm/...` JDK 21 folder.

### The filename rule and the two-step run

Java expects the `public class` name and the `.java` filename to match **character for character, including case**. If you declare `public class HelloCampus`, the file has to be `HelloCampus.java`—not `hellocampus.java` or `hello.java`.

Once saved, the standard workflow is two steps (Java 11+ also has a single-file shortcut, covered just below):

```bash
javac HelloCampus.java
java HelloCampus
```

If there are no syntax or type errors, `javac` quietly creates `HelloCampus.class`. Then `java HelloCampus` runs it—notice you pass only the class name to `java`, never `.class` (`java HelloCampus.class` fails). Since **Java 11**, `java HelloCampus.java` is also completely valid for a single-file program: `java` compiles the source directly in memory and launches it without writing a `.class` file to disk. Even so, we practice the two-step `javac` + `java` workflow because multi-file projects and build tools always compile `.class` bytecode ahead of time.

### `javac` vs `java`

| | javac | java |
| --- | --- | --- |
| What it is | The Java compiler | The launcher that starts the JVM |
| Command | `javac HelloCampus.java` | `java HelloCampus` |
| When to use | After every saved edit to `.java` | After `javac` produces a `.class` file |
| Output/Action | Writes `.class` bytecode and exits | Loads `.class` and runs `main` |
| Common pitfall | Typo blocks `.class` creation | Passing `.class` or running a stale `.class` |

## Example

First, compile and run a single-line health check program.

```java HelloCampus.java run
public class HelloCampus {
    public static void main(String[] args) {
        // The first line a new JDK should print
        System.out.println("Hello, campus");
    }
}
```

**Expected output**

```output
Hello, campus
```

`public class HelloCampus` matches `HelloCampus.java`, and `main` is the entry point the launcher calls.

Next, verify sequential execution with two `println` statements.

```java ReadyCheck.java run
public class ReadyCheck {
    public static void main(String[] args) {
        // Two lines mean the tools ran the whole file
        System.out.println("JDK is on this machine");
        System.out.println("First program ran");
    }
}
```

**Expected output**

```output
JDK is on this machine
First program ran
```

Statements execute top-to-bottom, each `println` ending its own line.

### Try it yourself

You change `"Hello, campus"` to `"Hello, Pune"`, save the file, and immediately run `java HelloCampus` without running `javac`. What prints?

:::answer
`Hello, campus` still prints, because `java` executes the existing `HelloCampus.class` file from the previous compile. Save, run `javac HelloCampus.java`, and then run `java HelloCampus` to see the updated output.
:::

## Common mistakes

- Saving `public class Hello` in `hello.java` fails right away because Java is case-sensitive.
- Editing your `.java` file and running `java` without recompiling executes the stale `.class` file from last time.
- Relying on an IDE's cached Run button when `javac` is broken in the terminal hides `PATH` or `JAVA_HOME` issues that will bite you later.
- Running `java HelloCampus.class` instead of `java HelloCampus` fails—the launcher expects the class name, not a filename.

## Summary

- Hello World proves **JDK 21** can compile and execute a program end-to-end on your machine.
- Verify both `java -version` and `javac -version` in a fresh terminal after setting `JAVA_HOME` and `PATH`.
- The `public class` name must match the `.java` filename **character for character, including case**.
- Standard workflow: run `javac FileName.java` to compile into `.class`, then `java FileName` to execute it (Java 11+ single-file shortcut: `java FileName.java`).
- Always recompile with `javac` after editing `.java` so you don't run a stale `.class` file.

## Practice

1. `java -version` prints `21`, but `javac` says "command not found." What is broken, and will reinstalling VS Code fix it?

:::answer
Either the JDK's `bin` folder is missing from `PATH`, or only a runtime (not a full JDK) is installed. Reinstalling VS Code won't add `javac`—install JDK 21, add its `bin` folder to `PATH`, open a fresh terminal, and verify both `-version` commands.
:::

## Interview Q&A

:::qa
What is the smallest proof that a JDK is configured properly?
---
Compiling a `.java` file with `javac FileName.java` and running it with `java FileName` to print one line. `-version` confirms the install, while running a class proves both compilation and execution work.
:::

:::qa
Why must the file name match the public class name?
---
The compiler maps `public class Name` directly to `Name.java` with exact capitalization so it can locate and validate public types predictably across multi-file projects.
:::

:::qa
What is the difference between javac and java?
---
`javac` compiles `.java` source files into `.class` bytecode files, whereas `java` starts the JVM to execute a class. In the standard two-step workflow you pass `.java` to `javac` and the class name (never `.class`) to `java`—and since Java 11, `java FileName.java` can also compile and launch a single-file source program directly in memory.
:::

:::qa
You edited println text, ran java, and saw the old output. Why?
---
You didn't recompile. `java` runs the `.class` file from the last successful `javac` run, so save the `.java` file and run `javac` again before `java`.
:::

### Say this in the interview:

- "`javac HelloCampus.java` compiles source text into `HelloCampus.class`, and `java HelloCampus` launches the JVM by class name without `.class`."
- "A `public` top-level class name must match its `.java` filename character for character, including case."
- "Since Java 11, `java HelloCampus.java` can directly compile and launch a single-file source program in memory."
