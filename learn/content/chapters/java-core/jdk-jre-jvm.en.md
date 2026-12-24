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

Guess the output before looking: this program prints two lines describing the pipeline, not the source code itself.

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

Those lines appear only after `javac` has written `RunNote.class` and `java RunNote` has started the JVM. If you delete the `.class` file and run `java` again, the JVM has nothing to load even though the `.java` source is still sitting in the folder.

A second program names the three stages in order—guess which word prints last.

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

Here the numbers are just text, but the order matches the real pipeline: you write source, `javac` produces bytecode, and the JVM runs it. All three lines print together at stage 3 once the JVM executes `main`.

### Try it yourself

After a successful `javac RunNote.java`, rename `RunNote.java` to `notes.txt` and run `java RunNote` without recompiling. What still works?

:::answer
`java RunNote` still runs as long as `RunNote.class` is in the folder, because the JVM reads the `.class` bytecode file rather than the `.java` source file. However, recompiling will fail until the source file is named `RunNote.java` again, because `javac` needs the `.java` source.
:::

## Common mistakes

- Calling `javac` the JVM: `javac` is the compiler that creates `.class` files, while `java` launches the JVM to execute them.
- Copying only the `.java` file to a server that has a runtime but no compiler, then expecting `java HelloCampus` to compile it—it will fail because the JVM only runs `.class` files.
- Adding `.class` to the run command: `java RunNote.class` fails because `java` expects a class name (`RunNote`), not a file extension.
- Telling an interviewer that the CPU understands Java source directly: the CPU runs native machine code, which the JVM produces or executes from bytecode.

## Summary

- **Flow:** `javac` compiles `.java` source into a `.class` bytecode file, and the JVM executes that bytecode.
- **JVM:** The engine that executes bytecode on an operating system—it is not the Java language itself.
- **JRE:** The runtime bundle containing the JVM and standard libraries needed to run built programs, without a compiler.
- **JDK:** The full developer toolkit you install to write, compile (`javac`), and run (`java`) Java programs.
- **Portability:** The same `.class` bytecode file can run on any OS that has a compatible JVM installed.

Next, you will open a `.java` file and name each piece of its structure—the class, `main`, and `System.out.println`—building on this pipeline.

## Practice

1. A lab PC runs `java RunNote` and prints the two lines, even though `javac` is not installed. Which file must be in the folder?

:::answer
`RunNote.class` must be present in the folder because the JVM loads compiled bytecode. The `.java` source file is optional on a runtime-only machine, though you cannot edit and rebuild the program until a JDK with `javac` is installed.
:::

2. You compile on your laptop and copy `HelloCampus.class` to a Linux machine that has a JVM installed. Do you need to rewrite the source for Linux?

:::answer
No. The `.class` bytecode file is portable across operating systems—as long as the Linux machine has a compatible JVM, `java HelloCampus` will run it. You only rewrite source code when the program's logic needs to change, not when the OS changes.
:::

## Interview Q&A

:::qa
What is the difference between the JDK, the JRE, and the JVM?
---
The **JVM** is the engine that executes bytecode. The **JRE** is the runtime bundle containing the JVM plus standard libraries so compiled programs can run. The **JDK** includes the runtime plus developer tools like `javac` so you can also compile source files—use a JDK on your dev machine and a runtime on production servers.
:::

:::qa
Why does Java compile to bytecode instead of straight to a Windows executable?
---
Bytecode is a portable intermediate format: each operating system has its own JVM implementation that can run the exact same `.class` file, avoiding separate source rewrites per OS. The trade-off is that a compatible JVM must be installed on the target machine.
:::

:::qa
What does the java command actually start?
---
It starts the JVM and tells it which class to load—for example, `java RunNote` loads `RunNote.class` and invokes `main`. It never reads `RunNote.java`, so if the `.class` file is missing or outdated, the JVM cannot reflect your latest source edits.
:::

:::qa
Can the same class file run on Windows and on Linux?
---
Yes, as long as both machines have a compatible JVM installed. The `.class` file contains portable bytecode rather than OS-specific machine code, while the JVM on each OS handles the platform differences.
:::

:::qa
If javac fails, did the JVM crash?
---
No. `javac` failed during compilation because of a syntax or type error, so it never produced a `.class` file and the JVM never started the program. Read the compiler error, fix the source file, and compile again.
:::
