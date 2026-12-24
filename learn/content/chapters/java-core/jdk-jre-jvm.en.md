---
title: JDK, JRE, and the JVM
slug: jdk-jre-jvm
section: java-core
description: javac turns source into bytecode, and the JVM runs that bytecode. The JDK and the JRE are bundles around that flow.
tags: [jdk, jre, jvm, bytecode]
template: concept
---

## Why it matters

If you copy only `HelloCampus.java` onto a server that can run Java but doesn't have a compiler, `java HelloCampus` will fail—because the **JVM never reads `.java` source files**; it only executes compiled `.class` files.

In a real deployment pipeline, your CI server uses the **JDK** to compile the code, while the production server only needs a **runtime** to execute those compiled class files.

In interviews, you are expected to keep **JDK**, **JRE**, and **JVM** cleanly separated—and never say that the CPU directly executes `.java` text. Mixing up these three terms makes the rest of a system or backend answer sound shaky.

## Definition

A Java program moves through two distinct stages. First, `javac` (the compiler) translates your `.java` source text into **bytecode**—a `.class` file that is neither human-readable Java nor OS-specific machine code.

Next, the **JVM (Java Virtual Machine)** reads that bytecode and runs `main` on your operating system (Windows, macOS, or Linux). Your CPU never reads the `.java` file directly.

Tiny example: `javac HelloCampus.java` produces `HelloCampus.class`, and `java HelloCampus` tells the JVM to load that class and run `main`.

## How it works

### Source, bytecode, and the JVM

Your `.java` source file is plain text that you can open in any editor, and your laptop's processor cannot execute that text directly.

When you run `javac`, it checks your syntax and types; if everything is valid, it writes a `.class` file containing **bytecode**—the intermediate format the JVM understands. Then `java HelloCampus` starts the JVM, loads `HelloCampus.class`, and calls `main`.

Even though the JVM for Windows and the JVM for Linux are different native programs, **the `.class` bytecode file is the exact same**. That is what *"Write Once, Run Anywhere"* actually means: one portable bytecode file running on any OS that has a matching JVM.

The JVM also manages memory for your program—objects live on the **heap** and method calls use a **stack** (we'll unpack both in a later chapter). For now, remember one rule: the JVM **executes bytecode**; it does **not** compile source code.

:::diagram
title: From source to a running main
caption: javac writes HelloCampus.class from the source file. The java command asks the JVM to start main. The processor never reads the .java text.
lane: Hello.java | javac | Hello.class bytecode | JVM interpreter and JIT | OS and CPU
:::

### The JRE is the runtime bundle

The **JRE (Java Runtime Environment)** is the bundle required to *run* an already-compiled Java program. It includes the **JVM** plus the standard class libraries your code calls (like the implementation behind `System.out.println`).

With only a JRE, you can run `.class` files, but you don't get `javac` to compile new code. On your development laptop, you should always install a JDK; you'll still hear "JRE" in interviews and older deployment docs when people refer to the runtime-only side.

### The JDK is the kit you develop with

The **JDK (Java Development Kit)** is the full developer toolkit: it contains the compiler (`javac`), the runtime pieces (JVM + standard libraries) to run what you compiled, and tools like debuggers and `jar`.

If both `java -version` and `javac -version` report 21, you have **JDK 21**. If only `java` works, you only have a runtime—you can run existing builds, but you cannot compile `HelloCampus.java`.

This split exists for a practical reason: developers and CI pipelines need the JDK to build code, whereas production servers only run the already-built artifact and don't need a compiler sitting on them.

Where you'll see this in a real job: a CI/CD pipeline compiles your service with a JDK, then packages the compiled artifact into a container image that only has a Java runtime to run it.

### What you should not claim

Never say the CPU runs `.java` files directly, and never call the JVM "Java the language." The language is the set of rules; the JVM is the engine that executes bytecode. Also avoid claiming companies ship some secret custom JVM layout—simply state that `.class` bytecode is portable across any OS with a compatible JVM.

### JDK, JRE, and JVM

| | JDK | JRE | JVM |
| --- | --- | --- | --- |
| What it is | Kit for writing and running | Bundle for running a built program | The program that executes bytecode |
| Syntax | `javac` and `java` both present | `java` can run a class file | Started by the `java` command |
| When to use | Your laptop, and the CI compile step | A machine that only runs an artifact | Wherever a class file must execute |
| Performance or memory | Largest install; includes a compiler | Smaller; no compiler as its job | The process that uses heap and CPU |
| Common pitfall | Installing three JDKs and guessing PATH | Expecting `javac` from a runtime-only image | Calling the JVM "the language" |

Which one should I pick? Install **JDK 21** on your laptop to learn and build, ship a **runtime** to production servers that only run artifacts, and name the **JVM** specifically when talking about bytecode execution.

### Compiled and interpreted

C++ compiles straight to **native machine code** for a specific OS before it runs, while a typical Python program is executed line-by-line by an **interpreter** at runtime.

Java uses **both** in a specific order:
1. `javac` **compiles** your `.java` source into `.class` bytecode.
2. Inside the JVM, the **interpreter** executes that bytecode, while the **JIT (Just-In-Time) compiler** spots frequently executed ("hot") methods at runtime and compiles them into fast native machine code.

Saying *"Java is just interpreted"* ignores `javac` and bytecode; saying *"Java is only compiled"* ignores the JVM. Interviewers want to hear that exact two-step flow.

## Example

Guess the output. The program prints two lines about the pipeline. It does not print the source code.

```java RunNote.java run
public class RunNote {
    public static void main(String[] args) {
        // Printed by the JVM after javac made the class file
        System.out.println("Source compiled");
        System.out.println("JVM is running this class");
    }
}
```

**Expected output**

```output
Source compiled
JVM is running this class
```

Those lines appear only after `javac` has written `RunNote.class` and `java RunNote` has started the JVM. If you delete the class file and run `java` again, the JVM has nothing to load. The source can still sit in the folder, unused.

A second program names the three stages in order. Guess which word is last.

```java ClassSteps.java run
public class ClassSteps {
    public static void main(String[] args) {
        // Three stages, printed only after the JVM starts
        System.out.println("1 source");
        System.out.println("2 bytecode");
        System.out.println("3 run");
    }
}
```

**Expected output**

```output
1 source
2 bytecode
3 run
```

The numbers are just text. The order matches the real pipeline. You write source. `javac` makes bytecode. The JVM runs it. The print happens at stage 3, which is why you see all three lines together.

### Try it yourself

After a successful `javac RunNote.java`, rename `RunNote.java` to `notes.txt` and run `java RunNote` without compiling again. What still works?

:::answer
`java RunNote` still runs if `RunNote.class` is in the folder. The JVM reads the class file, not the source name. Compiling again will fail until the source file is named `RunNote.java` once more, because `javac` needs the source.
:::

## Common mistakes

- Calling `javac` the JVM. `javac` compiles. The JVM runs the class file. The `java` command starts that JVM.
- Copying only the `.java` file to a machine that has a runtime and no compiler, then expecting `java HelloCampus` to compile it for you. It will not.
- Adding `.class` on the run command. `java RunNote.class` looks for a class with a broken name.
- Telling an interviewer the CPU understands Java source. The CPU runs native code. The JVM builds that code from bytecode, or interprets the bytecode.

## Summary

- **Flow.** `javac` turns source into a class file of bytecode. The JVM runs that file.
- **JVM.** The JVM is the program that executes bytecode on one operating system. It is not the language.
- **JRE.** The JRE names the runtime bundle: a JVM and the libraries, without the compiler as its purpose.
- **JDK.** The JDK is what you install to learn. It can compile and run. Both version commands should say 21.
- **Portability.** The same class file can run on another OS when a compatible JVM is there.

Next you open the file and name each piece of the program: the class, `main`, and `System.out.println`. The pipeline stays. The shape of the text is the new idea.

## Practice

1. A lab PC runs `java RunNote` and prints the two lines. `javac` is not installed. Which file must be in the folder?

:::answer
`RunNote.class` must be there. The JVM loads bytecode. The source file is optional on a machine that only runs. You cannot change the text and rebuild until a JDK, and therefore `javac`, is available.
:::

2. You compile on your laptop and copy `HelloCampus.class` to a Linux lab machine that has a JVM. Do you need to rewrite the source for Linux?

:::answer
No. The class file is the portable form. The Linux machine needs a compatible JVM, then `java HelloCampus`. You rewrite source when the program itself must change, not when the operating system changes and a JVM is already installed.
:::

## Interview Q&A

:::qa
What is the difference between the JDK, the JRE, and the JVM?
---
The JVM executes bytecode. The JRE is the runtime bundle around a JVM and the standard libraries, so a compiled program can run. The JDK adds the compiler, `javac`, so you can create those class files. A learning laptop wants a JDK. A machine that only runs a build needs a runtime.
:::

:::qa
Why does Java compile to bytecode instead of straight to a Windows executable?
---
Bytecode is a stable middle form. Each operating system supplies its own JVM, and that JVM runs the same class file. You avoid a separate source rewrite for each OS. The cost is that a JVM must be present. There is no magic file that runs on a machine with nothing installed.
:::

:::qa
What does the java command actually start?
---
It starts the JVM and tells it which class to load. `java RunNote` loads `RunNote.class` and calls `main`. It does not open `RunNote.java`. If the class file is missing or stale, the JVM cannot show your latest edit.
:::

:::qa
Can the same class file run on Windows and on Linux?
---
Yes, when both machines have a compatible JVM. The class file does not contain Windows-only machine code. The JVM on each OS is the part that differs. Copy the `.class` file. Do not expect the source to compile itself on the other side.
:::

:::qa
If javac fails, did the JVM crash?
---
No. `javac` failed while checking or translating source, so it did not write a new class file. The JVM has not started that program. Read the compiler message, fix the source, and compile again. Only a successful class file is something the JVM can run.
:::
