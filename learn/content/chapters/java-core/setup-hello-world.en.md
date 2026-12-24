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

Imagine you are in the lab with an empty screen and just want to see one sentence proving that the JDK can compile and run your file.

Guess the output before looking: the program prints one greeting and nothing else.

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

Read it line by line. `public class HelloCampus` names the program, and that name must match the file (`HelloCampus.java`). `main` is the entry-point method the launcher looks for, and the text inside the quotes is printed verbatim without any extra calculation.

If you edit the text inside the quotes and forget to recompile, the old `.class` file will keep printing the old sentence—always compile after every edit before running.

This second file checks that two `println` statements both appear in order. Guess which sentence prints on top.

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

The first `println` finishes its line, and then the second starts—the order on screen matches the order of statements in the file.

### Try it yourself

Change `Hello, campus` to your own city, recompile, and run it. What must you do if the old greeting still prints?

:::answer
Save the file, run `javac HelloCampus.java` again, and then run `java HelloCampus`. Because `java` executes the compiled `.class` file, editing the source without recompiling leaves the previous `.class` file in place and keeps printing the old greeting.
:::

## Common mistakes

- Assuming `java HelloCampus.java` is an error: since Java 11, launching a single source file directly is legal as a quick shortcut, though `javac` followed by `java` remains the standard workflow because real programs span multiple files.
- Saving `public class Hello` in `hello.java`: Java is case-sensitive, so capitalization is part of the name and the file name must match exactly.
- Trusting an IDE's Run button when `javac` is missing from the terminal: if the terminal cannot compile, the IDE is just masking a broken `PATH` or JDK setup.
- Editing the source file and running `java` without recompiling: the old `.class` file still holds the previous version of your code.

## Summary

- **Proof:** Hello World prints one line to prove that JDK 21 can compile and run a file end-to-end on your machine.
- **Kit:** Install one JDK 21 distribution, then verify in a new terminal that both `java -version` and `javac -version` report 21.
- **Editor:** An IDE simply calls `javac` and `java` for you, so the terminal is your ground-truth check whenever the Run button fails.
- **Names:** The `public class` name and the `.java` file name must match character for character, including capital letters.
- **Commands:** `javac HelloCampus.java` creates the `.class` file, and `java HelloCampus` runs it.

Next, you will see what those two commands hand off to each other: your `.java` source becomes intermediate **bytecode**, and the **JVM** is the program that executes it.

## Practice

1. `java -version` prints 21, but `javac` is not found. What is broken, and what will not help?

:::answer
Either the JDK's `bin` folder is missing from your `PATH`, or you only have a runtime (not a full JDK) installed—so Hello World cannot be compiled. Reinstalling your code editor will not add `javac`; instead, install JDK 21, add its `bin` folder to `PATH`, open a new terminal, and confirm both commands report 21.
:::

2. Your file is `HelloCampus.java`, the class inside is `public class Hellocampus`, and `javac` reports an error. What do you rename?

:::answer
Make the class name and file name match exactly, including capitalization—either rename the class to `HelloCampus` or rename the file to `Hellocampus.java`. Java treats different capitalizations as completely different names, so once they match, recompile.
:::

## Interview Q&A

:::qa
What is the smallest proof that a JDK is installed correctly?
---
A program that compiles and prints one line: `javac FileName.java` must succeed and `java FileName` must print your text. Checking `-version` shows version 21 is installed, while the printed line proves both compilation and execution actually work.
:::

:::qa
Why must the file name match the public class name?
---
The compiler uses the `public class` name to locate and validate the source file it expects—so `public class HelloCampus` must live in `HelloCampus.java` with exact capitalization. Keeping one public class per file makes that mapping clear and predictable.
:::

:::qa
What is the difference between javac and java at the command line?
---
`javac` reads your `.java` source file and writes a `.class` file if there are no errors, while `java` launches the JVM to run that compiled class. You pass the file name (with `.java`) to `javac` and only the class name (without `.class`) to `java`—the same pair an IDE's Run button calls under the hood.
:::

:::qa
The IDE shows an error while the terminal compiles cleanly. Which one do you trust?
---
Trust the terminal. The IDE might be pointing to an older JDK, holding onto an unsaved buffer, or using a stale cache, whereas `javac` on the saved file is the ground truth. Once the terminal compiles cleanly, point the IDE to that same JDK 21.
:::

:::qa
You changed the string inside println, but the old text still prints. Why?
---
Your `.java` source changed, but the `.class` file did not—`java` runs the `.class` file from the last successful compile. Save the file, run `javac` again to regenerate the `.class` file, and then run `java`.
:::
