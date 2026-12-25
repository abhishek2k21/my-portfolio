---
title: JDK, JRE, and the JVM
slug: jdk-jre-jvm
section: java-core
description: javac compiles .java source into portable bytecode, and the JVM executes that bytecode inside the JRE/JDK.
tags: [jdk, jre, jvm, bytecode]
template: concept
---

## Why it matters

If you copy only `HelloCampus.java` onto a server that has a Java runtime but no compiler, `java HelloCampus` fails—because the **JVM never reads `.java` source files**; it only executes compiled `.class` bytecode.

Where you'll see this in a real job: CI/CD pipelines use the **JDK** to compile your service, while production containers ship only a **runtime** to execute the compiled artifact.

## Definition

Java runs in two stages:
1. **`javac`** compiles `.java` source text into **bytecode** (`.class`), a portable intermediate format.
2. The **JVM (Java Virtual Machine)** reads that `.class` bytecode and executes `main` on your OS.

The **JRE** bundles the JVM plus standard libraries to *run* programs; the **JDK** adds developer tools like `javac` and debuggers to *build* them.

## How it works

### 1. Source, Bytecode, and the JVM

Your CPU only executes native machine code, never `.java` text. `javac` checks syntax and types, then emits a `.class` bytecode file. That exact same `.class` file runs on Windows, macOS, or Linux as long as each OS has its own compatible **JVM**.

:::diagram
title: From source to a running main
caption: javac writes HelloCampus.class from the source file. The java command asks the JVM to start main. The processor never reads the .java text.
lane: Hello.java | javac | Hello.class bytecode | JVM interpreter and JIT | OS and CPU
:::

### 2. Compiled and Interpreted (Interpreter + JIT)

Java is **both** compiled and interpreted:
- **Step 1 (Compile-time):** `javac` compiles `.java` into `.class` bytecode.
- **Step 2 (Run-time):** Inside the JVM, the **interpreter** executes bytecode, while the **JIT (Just-In-Time) compiler** spots frequently run ("hot") methods and compiles them into fast native machine code.

### 3. JDK vs JRE vs JVM

| | JDK | JRE | JVM |
| --- | --- | --- | --- |
| What it is | Full developer toolkit | Runtime bundle (JVM + libraries) | Engine that executes bytecode |
| Commands | `javac` and `java` | `java` (runs `.class` / `.jar`) | Launched by `java` |
| Where used | Dev laptops and CI build steps | Servers running built artifacts | Every running Java process |
| Memory/Size | Largest; includes compiler | Smaller; no compiler | Uses heap and stack at runtime |
| Common pitfall | Multiple JDKs breaking `PATH` | Expecting `javac` in a runtime image | Calling the JVM "the language" |

Which one should you pick? Install **JDK 21** on your laptop and CI runners; ship a **runtime-only** image to production servers.

## Example

First, compile and run `RunNote.java`—the output only appears after `javac` creates `RunNote.class` and the JVM runs it.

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

- Deleting `RunNote.class` makes `java RunNote` fail even if `RunNote.java` is still in the folder.

Next, print the three pipeline stages in order.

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

- All three lines execute together at stage 3 once the JVM invokes `main`.

### Try it yourself

After `javac RunNote.java` succeeds, you rename `RunNote.java` to `notes.txt` and run `java RunNote`. Does it still work?

:::answer
Yes—`java RunNote` still runs as long as `RunNote.class` is present, because the JVM reads `.class` bytecode, not `.java` source. You only need `RunNote.java` again when you want to recompile with `javac`.
:::

## Common mistakes

- **Calling `javac` the JVM:** `javac` is the compiler; `java` launches the JVM.
- **Deploying `.java` files without compiling:** A runtime-only server cannot run `.java` source directly.
- **Passing `.class` to `java`:** `java RunNote.class` fails—pass only `RunNote`.
- **Saying "Java is only interpreted" or "CPU runs `.java`":** `javac` compiles to bytecode first, and the JVM (interpreter + JIT) runs it on the CPU.

## Summary

- `javac` compiles `.java` source into portable `.class` **bytecode**, and the **JVM** executes that bytecode.
- The **JVM** is the execution engine (with an interpreter and JIT compiler), not the Java language itself.
- The **JRE** bundles the JVM plus standard class libraries needed to run compiled programs.
- The **JDK** includes the runtime plus developer tools like `javac` for building code.
- The same `.class` bytecode runs on any OS with a compatible JVM.

Next, you will inspect the anatomy of a `.java` file—the class wrapper, `main`, and `System.out.println`.

## Practice

1. A server has no `javac` installed, yet `java RunNote` prints both lines. Which file must exist in that folder?

:::answer
`RunNote.class` must exist in the folder because the JVM executes compiled bytecode. The `.java` source file is not needed at runtime.
:::

## Interview Q&A

:::qa
What is the difference between JDK, JRE, and JVM?
---
The **JVM** executes bytecode. The **JRE** bundles the JVM plus standard libraries to run compiled programs. The **JDK** includes the runtime plus developer tools like `javac` to compile and debug code.
:::

:::qa
Why does Java compile to bytecode instead of direct OS executables?
---
Bytecode is a portable intermediate format: one `.class` file runs on Windows, macOS, or Linux as long as each OS has a compatible JVM, avoiding per-OS source rewrites.
:::

:::qa
Is Java compiled or interpreted?
---
Both. `javac` compiles `.java` source into `.class` bytecode, and the JVM executes that bytecode using an interpreter alongside a **JIT (Just-In-Time)** compiler that optimizes hot methods into native machine code.
:::

:::qa
If javac fails, did the JVM crash?
---
No. `javac` stopped during compilation due to a syntax or type error, so no `.class` file was produced and the JVM never started.
:::
