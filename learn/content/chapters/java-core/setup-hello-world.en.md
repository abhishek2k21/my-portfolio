---
title: Setup and Hello World
slug: setup-hello-world
section: java-core
description: Install JDK 21 and run a program that prints one line, so you can see that the tools work.
tags: [jdk, hello-world, setup]
template: concept
---

## Why it matters

If `javac` is not found in your terminal, `HelloCampus.java` will never compile into a `.class` file—and without that step, every chapter after this gets stuck.

Most of the time, this happens because the JDK's `bin` folder isn't on your `PATH` (the list of folders your terminal searches when you type a command), or because you kept an old terminal window open from before the installation.

In interviews, people check three basics separately: having **JDK 21** ready, matching a `public class` name to its exact file name (case-sensitive), and running `javac` before `java`. Printing one clean line on the screen is the real proof that your setup works—checking `-version` alone isn't enough.

## Definition

**Hello World** is the smallest working Java program: it prints one line of text to prove that your **JDK (Java Development Kit)** works end-to-end. The JDK includes the **compiler** (`javac`, which checks your code and produces a `.class` file) and the **launcher** (`java`, which runs that class).

You install JDK 21, save a `.java` file whose name matches its `public class`, compile it, and run it. Seeing that single line printed on your screen means your tools are wired up properly.

Tiny example: `HelloCampus.java` contains `public class HelloCampus` and prints `Hello, campus`. Once compiled and run, that sentence is the only output.

## How it works

### What you install

Install **JDK 21** from one reliable source—either **Eclipse Temurin 21** (from Adoptium) or **Oracle JDK 21**. Pick just one so you don't end up with multiple versions confusing your terminal.

After installing, open a **brand-new terminal** (existing windows keep the old `PATH`) and run `java -version` and `javac -version`. Both should report version 21. If `java` works but `javac` says "command not found," the JDK `bin` folder is missing from your `PATH`—fix that before writing code.

You can also use an IDE (an editor that runs these commands for you), such as **IntelliJ IDEA Community** or **VS Code** with the *Extension Pack for Java*. Remember that an IDE's Run button isn't magic—it just calls `javac` and `java` under the hood, so running them once by hand in the terminal is the best sanity check.

### The file and the two commands

Create a practice folder (for example, `java-practice`) and put your `.java` file inside it. The `public class` name and the file name must match **character for character, including capital letters**: `public class HelloCampus` must live in `HelloCampus.java`.

Save the file, then run these two commands inside that folder:

```bash
javac HelloCampus.java
java HelloCampus
```

`javac` reads your source file and, if there are no syntax or type errors, creates `HelloCampus.class` right next to it. Then `java HelloCampus` runs that compiled class. Notice you do **not** pass `.java` or `.class` to the `java` command—it expects only the class name.

If `javac` prints an error with a line number, check that exact line for common first-day typos: a missing semicolon `;`, writing `string` instead of `String`, or a mismatch between the file name and class name. Java is strictly case-sensitive, so `Main` and `main` are treated as completely different names.

### What the IDE is doing when you press Run

When you click the green Run arrow in an IDE, it simply saves your file, runs `javac`, and then runs `java`, displaying the same output you would see in a terminal. If the Run button fails, check the console/terminal error message instead of reinstalling the JDK for a simple typo.

Where you'll see this in a real job: a new service fails to start, and the very first question is always whether the project compiles cleanly—never what colour the IDE button is.

### When javac is not found

Make sure JDK 21 is installed, then add its `bin` folder to `PATH` and open a fresh terminal after every edit.

On **Windows**, the JDK is usually under `C:\Program Files\Eclipse Adoptium\jdk-21...` or `C:\Program Files\Java\jdk-21`, and that folder must contain a `bin` directory with `javac.exe` inside:

1. Press the Windows key, search for **Environment Variables**, and open **Edit environment variables for your account**.
2. Under **User variables**, click **New**: set Name to `JAVA_HOME` and Value to the JDK folder (not the `bin` folder).
3. Edit `Path` and add `%JAVA_HOME%\bin` as a new entry.
4. Close all Command Prompt windows, open a new one, and verify both `javac -version` and `java -version` show 21.

On **macOS**, JDKs live under `/Library/Java/JavaVirtualMachines`. Run `/usr/libexec/java_home -v 21` in Terminal; if it prints a folder path, add these two lines to `~/.zshrc` and open a new Terminal:

```bash
export JAVA_HOME=$(/usr/libexec/java_home -v 21)
export PATH="$JAVA_HOME/bin:$PATH"
```

On **Linux**, the JDK folder is typically `/usr/lib/jvm/java-21-openjdk-amd64` (or a Temurin folder under `/usr/lib/jvm`). Add the same two `export` lines to `~/.bashrc` pointing `JAVA_HOME` to that folder, open a new terminal, and verify both `-version` commands.

### javac and java

Although you install both together, `javac` and `java` do two distinct jobs: `javac` compiles your source code into a `.class` file, and `java` launches the **JVM** (the runtime that executes that `.class` file, which we cover in the next chapter).

| | javac | java |
| --- | --- | --- |
| What it is | The compiler | The launcher that starts the JVM |
| Syntax | `javac HelloCampus.java` | `java HelloCampus` |
| When to use | After every saved edit of the source | After `javac` has written a class file |
| Performance or memory | Writes a small class file and stops | Loads that file and runs `main` |
| Common pitfall | A typo, so no new class file | Passing `.java`, or running yesterday's class file |

Which one should I pick? You don't pick one over the other—you always **compile first, then run**. The IDE's Run button calls this exact pair, and running them in the terminal is your ground-truth check whenever the IDE acts up.

## Example

You are in the lab. The screen is empty. You want one sentence that shows the kit heard your file.

Guess the output before you look. The program prints one greeting and nothing else.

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

Read it line by line. `public class HelloCampus` names the program. That name must match the file. `main` is the method the program that runs your class looks for. The text inside the quotes is the text that appears. Nothing else is calculated.

If you change the quotes and forget to compile again, the old class file still prints the old sentence. Compile after every edit. Then run.

A second file checks that two lines both appear. Guess again. Which sentence is on top?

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

The first `println` finishes its line. Then the second starts. The order on the screen is the order in the file. That is the whole lesson of this second program.

### Try it yourself

Change `Hello, campus` to your own city, compile again, and run. What must you do if the old greeting is still there?

:::answer
Save the file. Run `javac HelloCampus.java` again. Then run `java HelloCampus`. The class file is the thing that runs. Editing the source without compiling leaves the previous class file in place, so the old greeting stays.
:::

## Common mistakes

- Treating `java HelloCampus.java` as an error. Since Java 11 that single-file launch is legal. It is a shortcut for one file. The main path is still `javac`, then `java HelloCampus`, because a real program has more than one file.
- Saving a public class `Hello` as `hello.java`. Capitals are part of the name, and the file must match.
- Trusting an IDE arrow while `javac` is missing from the terminal. If the terminal cannot compile, the arrow is hiding a setup bug.
- Editing the source and running without compiling. The old `.class` file still has the old text.

## Summary

- **Proof.** Hello World is one printed line. It shows that JDK 21 can compile and run a file on your machine.
- **Kit.** Install one JDK 21. Then check `java -version` and `javac -version` in a new terminal. Both should say 21.
- **Editor.** An IDE calls the same tools. The terminal is the check when a button fails.
- **Names.** The public class name and the file name match, capitals included.
- **Commands.** `javac HelloCampus.java` writes the class file. `java HelloCampus` runs it.

Next you will see what those two commands hand to each other. The source is your file. Bytecode is the middle file the compiler writes. The JVM is the program that runs it. The greeting can stay. The next chapter is that flow.

## Practice

1. `java -version` prints 21, and `javac` is not found. What is broken, and what will not help?

:::answer
The compiler is missing from the path, or the install did not include it. Hello World cannot be compiled. Reinstalling an editor does not add `javac`. Install a JDK 21, open a new terminal, and confirm both commands mention 21 before you write a class.
:::

2. The file is `HelloCampus.java`, the class inside is `public class Hellocampus`, and `javac` complains. What do you rename?

:::answer
Make the class and the file the same, capitals included. Either rename the class to `HelloCampus` or rename the file to match `Hellocampus`. Java treats those spellings as different names. After the names agree, compile again.
:::

## Interview Q&A

:::qa
What is the smallest proof that a JDK is installed correctly?
---
A program that prints one line. `javac FileName.java` must succeed, then `java FileName` must print the line you wrote. Version numbers that mention 21 support the story. The printed line is the proof that compile and run both happened.
:::

:::qa
Why must the file name match the public class?
---
The compiler uses the public class name to decide the file it expects. `public class HelloCampus` belongs in `HelloCampus.java`. A different capital is a different name. One public class per file keeps that match obvious while you are learning.
:::

:::qa
What is the difference between javac and java at the command line?
---
`javac` reads your source and writes a `.class` file when the text follows the rules. `java` runs that class. You pass the file name to `javac` and the class name, without `.class`, to `java`. Pressing Run in an IDE calls this pair for you.
:::

:::qa
The IDE shows an error and the terminal compiles. What do you trust?
---
Trust the terminal for the first week. The IDE may be pointed at an older JDK, or it may not have saved the file. `javac` on the saved file is the ground truth. After that works, point the IDE at the same JDK 21. The arrow is a shortcut, not a second language.
:::

:::qa
You changed the string and the old text still prints. Why?
---
The source changed and the class file did not. `java` runs the class file from the last successful compile. Save, run `javac` again, then run `java`. If you skip the compile, you are looking at yesterday's program.
:::
