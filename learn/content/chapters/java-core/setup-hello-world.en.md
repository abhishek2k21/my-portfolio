---
title: Setup and Hello World
slug: setup-hello-world
section: java-core
description: Install JDK 21, configure PATH, and compile and run your first Java program from the terminal.
tags: [jdk, hello-world, setup]
template: concept
---

## Why it matters

If `javac` is not found in your terminal, nothing compiles—and every service or chapter after this is blocked. Usually, this means the JDK's `bin` folder is missing from `PATH`, or you kept an old terminal open after installing.

Where you'll see this in a real job: when a CI build or new laptop fails on day one, verifying `javac -version`, `java -version`, and exact class-to-filename matching is always the first sanity check.

## Definition

**Hello World** is the smallest runnable Java program: it prints one line to verify that your **JDK (Java Development Kit)** works end-to-end.

The JDK provides two core commands:
- **`javac`** — the compiler that validates your `.java` source and writes a `.class` file.
- **`java`** — the launcher that starts the JVM to execute that `.class` file.

## How it works

### 1. Install JDK 21 & Verify

Install **JDK 21** from one source—**Eclipse Temurin 21** (Adoptium) or **Oracle JDK 21**. Open a **brand-new terminal** (old windows keep the stale `PATH`) and run:

```bash
java -version
javac -version
```

Both must report version `21`. If `java` works but `javac` says "command not found," add the JDK's `bin` folder to `PATH`:
- **Windows:** Set `JAVA_HOME` to the JDK root folder (not `bin`), add `%JAVA_HOME%\bin` to `Path` in Environment Variables, and open a new Command Prompt.
- **macOS:** Add `export JAVA_HOME=$(/usr/libexec/java_home -v 21)` and `export PATH="$JAVA_HOME/bin:$PATH"` to `~/.zshrc`, then open a new Terminal.
- **Linux:** Add the same two `export` lines to `~/.bashrc` pointing `JAVA_HOME` to your `/usr/lib/jvm/...` JDK 21 folder.

### 2. Filename Rule & Two-Step Run

The `public class` name and the `.java` filename must match **character for character, including case**: `public class HelloCampus` must live in `HelloCampus.java`.

```bash
javac HelloCampus.java
java HelloCampus
```

`javac` creates `HelloCampus.class` if there are no errors. Then `java HelloCampus` runs it—pass only the class name, never `.class`. (IDEs like IntelliJ IDEA or VS Code simply run these same two commands when you click Run.)

### 3. `javac` vs `java`

| | javac | java |
| --- | --- | --- |
| What it is | The Java compiler | The launcher that starts the JVM |
| Command | `javac HelloCampus.java` | `java HelloCampus` |
| When to use | After every saved edit to `.java` | After `javac` produces a `.class` file |
| Output/Action | Writes `.class` bytecode and exits | Loads `.class` and runs `main` |
| Common pitfall | Typo blocks `.class` creation | Passing `.java` or running a stale `.class` |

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

- `public class HelloCampus` matches `HelloCampus.java`, and `main` is the entry point the launcher calls.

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

- Statements execute top-to-bottom, each `println` ending its own line.

### Try it yourself

You change `"Hello, campus"` to `"Hello, Pune"`, save the file, and immediately run `java HelloCampus` without running `javac`. What prints?

:::answer
`Hello, campus` still prints, because `java` executes the existing `HelloCampus.class` file from the previous compile. Save, run `javac HelloCampus.java`, and then run `java HelloCampus` to see the updated output.
:::

## Common mistakes

- **Mismatched casing:** Saving `public class Hello` in `hello.java` fails because Java is case-sensitive.
- **Running without recompiling:** Editing `.java` and running `java` directly executes the stale `.class` file.
- **Trusting the IDE blindly:** If `javac` fails in the terminal, fix your `PATH` or `JAVA_HOME` rather than relying on an IDE's cached Run button.
- **Passing `.class` to `java`:** `java HelloCampus.class` fails; pass only the class name `HelloCampus`.

## Summary

- Hello World proves **JDK 21** can compile and execute a program end-to-end on your machine.
- Verify both `java -version` and `javac -version` in a fresh terminal after setting `JAVA_HOME` and `PATH`.
- The `public class` name must match the `.java` filename **character for character, including case**.
- Run `javac FileName.java` to compile into `.class`, then `java FileName` to execute it.
- Always recompile with `javac` after editing `.java` so you don't run a stale `.class` file.

Next, you will see what `javac` actually produces (**bytecode**) and how the **JVM** executes it.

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
`javac` compiles `.java` source files into `.class` bytecode files, whereas `java` starts the JVM to execute a compiled class. You pass `.java` to `javac` and only the class name to `java`.
:::

:::qa
You edited println text, ran java, and saw the old output. Why?
---
You didn't recompile. `java` runs the `.class` file from the last successful `javac` run, so save the `.java` file and run `javac` again before `java`.
:::
