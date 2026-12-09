---
title: JDK, JRE, and the JVM
slug: jdk-jre-jvm
section: java-core
description: javac turns source into bytecode, and the JVM runs that bytecode. The JDK and the JRE are bundles around that flow.
tags: [jdk, jre, jvm, bytecode]
template: concept
---

## Why it matters

Copy only `HelloCampus.java` onto a machine that can run a class and cannot compile. `java HelloCampus` fails. The JVM never reads source. The JVM is the program that runs a class file.

A deploy pipeline compiles with a JDK. The server runs the class files with a runtime. A server is the machine that runs the finished program for other people. A runtime is the installed program that can run a class file.

An interviewer treats the JDK, the JRE, and the JVM as three different things. They also want you to say the CPU does not execute `.java` text. The CPU is the processor, the part of the machine that carries out instructions. Mix those names and the rest of a design answer is noise.

## Definition

A Java program runs in two steps. `javac` translates your source text into bytecode. Bytecode is a `.class` file. It is not your Java text, and it is not that machine's own code.

The JVM, the Java Virtual Machine, reads that bytecode. Then it carries out `main` on your operating system. An operating system is the software that runs the machine, such as Windows or Linux. You do not hand the `.java` text to the processor.

Tiny example: `javac HelloCampus.java` creates `HelloCampus.class`. `java HelloCampus` asks the JVM to start `main`. The screen shows the sentence from the last chapter. The screen never shows the source file itself.

## How it works

### Source, bytecode, and the JVM

The source file is text. You can open it in any editor. The processor in your laptop does not execute that text.

`javac` checks the grammar. When the file is legal, it writes a class file of bytecode. Bytecode is the middle form. The JVM understands that form.

The JVM is a program installed on the machine. `java HelloCampus` tells that program to load `HelloCampus.class` and call `main`.

The JVM on Windows and the JVM on Linux are different programs. The class file can be the same. That is the real meaning of "write once, run anywhere" from the first chapter. Same bytecode. A JVM that matches the operating system.

The JVM also lays out memory. Objects will live on a heap, and method calls will use a stack. Heap and stack are names for a later chapter. Today, remember only that the JVM runs bytecode. It is not the compiler.

:::diagram
title: From source to a running main
caption: javac writes HelloCampus.class from the source file. The java command asks the JVM to start main. The processor never reads the .java text.
lane: Hello.java | javac | Hello.class bytecode | JVM interpreter and JIT | OS and CPU
:::

### The JRE is the runtime bundle

The JRE, the Java Runtime Environment, is the bundle you need to run a program that is already compiled. It holds a JVM and the standard libraries your program calls, such as the code behind `System.out.println`.

With a JRE you can run a class file. `javac` is not the point of that bundle. On a learning laptop, install a JDK. The word JRE still shows up in interviews and in old deployment docs. It names the runtime side.

### The JDK is the kit you develop with

The JDK, the Java Development Kit, includes the compiler, `javac`, plus the runtime pieces you need to run what you just compiled. Debuggers and the `jar` tool sit in the same family.

When both `java -version` and `javac -version` mention 21, you are looking at a JDK 21. When only `java` exists, you can run something already built. You cannot compile Hello World.

A service machine in production often runs a built artifact. It does not compile the source from your laptop. A developer's laptop needs the compiler. That split is why the two names exist.

Where you'll see this in a real job: a pipeline compiles with a JDK. The server that receives the artifact needs a runtime that can execute the class files.

### What you should not claim

Do not say the CPU runs `.java` files. Do not say the JVM is "Java the language." The language is the rules. The JVM is the program that executes bytecode.

Do not say every company ships one secret JVM layout. You can say the class file is portable across operating systems that have a compatible JVM.

### JDK, JRE, and JVM

| | JDK | JRE | JVM |
| --- | --- | --- | --- |
| What it is | Kit for writing and running | Bundle for running a built program | The program that executes bytecode |
| Syntax | `javac` and `java` both present | `java` can run a class file | Started by the `java` command |
| When to use | Your laptop, and the CI compile step | A machine that only runs an artifact | Wherever a class file must execute |
| Performance or memory | Largest install; includes a compiler | Smaller; no compiler as its job | The process that uses heap and CPU |
| Common pitfall | Installing three JDKs and guessing PATH | Expecting `javac` from a runtime-only image | Calling the JVM "the language" |

Which one should I pick? Install a JDK 21 to learn. Ship a runtime to a server that only runs. Name the JVM when you mean the thing that executes bytecode.

### Compiled and interpreted

C++ is compiled to native code before it runs. Native code is that machine's own code. A typical Python program is executed by an interpreter as it goes. An interpreter reads the program while it runs.

Java is both, in a precise order. `javac` compiles source to bytecode. Then the JVM interprets that bytecode. It also JIT-compiles hot methods to native code. JIT means this: while the program runs, the JVM turns a method that runs often into the machine's own code. That is enough for this chapter.

"Java is interpreted" skips the class file. "Java is only compiled" skips the JVM. Interviewers want that order.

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
