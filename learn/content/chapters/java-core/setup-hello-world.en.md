---
title: Setup and Hello World
slug: setup-hello-world
section: java-core
description: Install JDK 21, open an editor, and run a program that prints one line. That line is the proof the tools work.
tags: [jdk, hello-world, setup]
template: concept
---

## Why it matters

If `javac` is not found, you cannot turn `HelloCampus.java` into a class file, so every later chapter is stuck. The usual cause is that the JDK's `bin` folder is not on PATH, or the terminal was opened before the install. Interviewers expect a JDK 21, a public class whose file name matches, and the two-step `javac` then `java` flow. The printed line is the proof. The version string alone is not.

## Definition

Hello World is the smallest Java program that prints one line, so you can prove the JDK on your machine works. You install a JDK 21, write a file whose name matches its class, compile it, and run it. The line you see is the whole victory.

Picture the first bulb in a new hostel room. You are not decorating yet. You flip the switch. If the bulb lights, the wiring is live. If it stays dark, you fix the wiring before you buy a fan. Hello World is that bulb.

Tiny example: a file `HelloCampus.java` contains a class `HelloCampus` and prints `Hello, campus`. After the tools run, that sentence is the only output.

## How it works

### What you install

You need a JDK, a Java Development Kit, at version 21. A JDK includes the compiler and the program that runs your class. Two honest places to get one are Eclipse Temurin 21 from Adoptium, and Oracle's own JDK 21 builds. Pick one. Do not install three and hope the terminal guesses.

After the installer finishes, open a new terminal. Old windows keep the old path. Type `java -version` and `javac -version`. Both should mention 21. If `java` works and `javac` says it cannot be found, the compiler is not on your path. Fix that before you write code. The next chapter names the pieces inside the kit. Today you only need both commands to answer.

An IDE is an editor that can call those same commands for you. IntelliJ IDEA Community is free and enough. Visual Studio Code with the Extension Pack for Java is enough too. The buttons are not a different language. If a button fails, the terminal commands below are the ground truth. Use them once by hand even if the IDE is pretty.

### The file and the two commands

Create a folder, for example `java-practice`, and put one file in it. The public class name and the file name must match, including capitals. `HelloCampus` lives in `HelloCampus.java`. Save the file. Then, in that folder:

```bash
javac HelloCampus.java
java HelloCampus
```

`javac` reads the source and writes `HelloCampus.class` beside it when the text is legal. `java HelloCampus` runs that class. Do not type `.java` or `.class` on the second command. The tool wants the class name.

If `javac` prints a line number, read that line. A missing semicolon, a lowercase `string`, or a file name that does not match the class are the usual first faults. Java is case-sensitive. `Main` is not `main`.

### What the IDE is doing when you press Run

The green arrow saves the file, runs `javac`, then runs `java`, and shows the same text the terminal would show. When the arrow fails, open the terminal panel and read the compiler line. Do not reinstall the JDK for a typo. Where you'll see this in a real job: a service will not start, and the first question is still "does this project compile," not "which button is green."

### When javac is not found

Install one JDK 21 first. Then fix PATH. Open a new terminal after every change. Old windows keep the old path.

On Windows, the usual install folder is `C:\Program Files\Eclipse Adoptium\jdk-21...` or `C:\Program Files\Java\jdk-21`. That folder must contain a `bin` directory with `javac.exe`.

1. Press the Windows key, search for "Environment Variables", and open "Edit environment variables for your account".
2. Under User variables, click New. Name: `JAVA_HOME`. Value: the JDK folder, not the `bin` folder.
3. Edit `Path`. New entry: `%JAVA_HOME%\bin`.
4. Close every Command Prompt and open a new one.
5. Run `javac -version` and `java -version`. Both lines should mention 21.

On macOS, the install is often under `/Library/Java/JavaVirtualMachines`. In Terminal:

```bash
/usr/libexec/java_home -v 21
```

If that prints a folder, add these two lines to `~/.zshrc`, then open a new Terminal:

```bash
export JAVA_HOME=$(/usr/libexec/java_home -v 21)
export PATH="$JAVA_HOME/bin:$PATH"
```

On Linux, the folder is often `/usr/lib/jvm/java-21-openjdk-amd64` or a Temurin directory under `/usr/lib/jvm`. Add the same two `export` lines to `~/.bashrc`, with that folder as `JAVA_HOME`, then open a new terminal. Verify with both `-version` commands. If `java` works and `javac` does not, `JAVA_HOME/bin` is still missing from `PATH`.

### javac and java

You installed both. They are not two ways to do one job.

| | javac | java |
| --- | --- | --- |
| What it is | The compiler | The launcher that starts the JVM |
| Syntax | `javac HelloCampus.java` | `java HelloCampus` |
| When to use | After every saved edit of the source | After `javac` has written a class file |
| Performance or memory | Writes a small class file and stops | Loads that file and runs `main` |
| Common pitfall | A typo, so no new class file | Passing `.java`, or running yesterday's class file |

Which one should I pick? You do not pick. Compile, then run. The IDE button calls this pair. If the button fails, these two commands are the check.

## Example

You are in the lab. The screen is empty. You want one sentence that proves the kit heard you.

Guess the output before you look. The program prints a single greeting and nothing else.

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

Line by line. `public class HelloCampus` names the program and must match the file. `main` is the method the runtime looks for. The line inside the quotes is the text that appears. Nothing else is calculated. If you change the quotes and forget to compile again, the old class file still prints the old sentence. Compile, then run, every time you edit.

A second file checks that two lines both appear. Guess again: which sentence is on top?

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

The first `println` finishes its line before the second starts. Order on the screen is order in the file. That is the whole lesson of this second program.

### Try it yourself

Change `Hello, campus` to your own city, compile again, and run. What must you do if the old greeting is still there?

:::answer
Save the file, run `javac HelloCampus.java` again, then `java HelloCampus`. The class file is the thing that runs. Editing the source without compiling leaves the previous class file in place, so the old greeting stays.
:::

## Common mistakes

- Treating `java HelloCampus.java` as an error. Since Java 11 that single-file launch is legal. It is a shortcut for one file. The main path is still `javac`, then `java HelloCampus`, because a real program has more than one file.
- A public class `Hello` saved as `hello.java`. Capitals are part of the name, and the file must match.
- Trusting an IDE arrow while `javac` is missing from the terminal. If the terminal cannot compile, the arrow is hiding a setup bug.
- Editing the source and running without compiling. The old `.class` file still has the old text.

## Summary

- **Proof.** Hello World is one printed line that shows JDK 21 can compile and run a file on your machine.
- **Kit.** Install one JDK 21, then check `java -version` and `javac -version` in a new terminal. Both should say 21.
- **Editor.** An IDE calls the same tools. The terminal is the check when a button fails.
- **Names.** The public class name and the file name match, capitals included.
- **Commands.** `javac HelloCampus.java` writes the class file. `java HelloCampus` runs it.

Next you will see what those two commands actually hand to each other: source, bytecode, and the JVM. The greeting can stay. The pipeline is the new idea.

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
Trust the terminal for the first week. The IDE may be pointed at an older JDK, or it may not have saved the file. `javac` on the saved file is the ground truth. After that works, point the IDE at the same JDK 21 and use the arrow as a shortcut, not as a second language.
:::

:::qa
You changed the string and the old text still prints. Why?
---
The source changed and the class file did not. `java` runs the class file from the last successful compile. Save, run `javac` again, then run `java`. If you skip the compile, you are looking at yesterday's program.
:::
