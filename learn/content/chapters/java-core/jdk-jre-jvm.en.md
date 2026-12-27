---
title: JDK, JRE, and the JVM
slug: jdk-jre-jvm
section: java-core
description: javac compiles .java source into portable bytecode, and the JVM executes that bytecode inside a Java runtime (a JDK or a runtime image).
tags: [jdk, jre, jvm, bytecode]
template: concept
---

## Why it matters

Suppose you copy `HelloCampus.java` onto a production server with a runtime-only image, type `java HelloCampus`, and it blows up. Why? Because no `HelloCampus.class` exists there, and the **JVM engine executes `.class` bytecode, not raw `.java` source files**.

That single distinction explains how real teams ship Java: CI/CD build pipelines use the **JDK** to compile your code, while production containers ship only a lightweight **runtime** to execute the compiled `.class` or `.jar` artifact.

## Definition

Java runs your code in two stages. First, **`javac`** compiles your `.java` source into portable **bytecode** (`.class`). Second, the **JVM (Java Virtual Machine)** reads that bytecode and runs `main` on your OS.

Two layers wrap that engine. The **JRE** (the runtime layer) adds the standard libraries needed to *run* programs; since Java 11 Oracle no longer ships it as a separate download, so you get it as a `jlink`-built or vendor runtime image. The **JDK** adds developer tools like `javac` and debuggers so you can *build* programs.

## How it works

### Why Java doesn't compile straight to `.exe`

Wait—why does Java even need bytecode in the middle? Why not compile `.java` directly into Windows or macOS machine code like C++ does?

Let's trace what happens step by step. Your CPU only understands native machine instructions, and Windows, macOS, and Linux each expect a different binary format. If `javac` compiled straight to native machine code, you would have to recompile a separate binary for every OS. Instead, `javac` checks your syntax and types and outputs **bytecode** inside a `.class` file. That `.class` file is platform-independent: you can move the exact same bytecode from a Mac laptop to a Linux server, and each machine's own **JVM** translates it for the local CPU.

:::diagram
title: From source to a running main
caption: javac writes Hello.class from Hello.java. The java command asks the JVM to start main. The processor never reads the .java text.
lane: Hello.java | javac | Hello.class bytecode | JVM interpreter and JIT | OS and CPU
:::

### Compiled *and* interpreted: how the JVM makes bytecode fast

People often ask in interviews, "Is Java compiled or interpreted?" The honest answer is **both**, and there's a smart reason why.

At compile time, `javac` turns `.java` into `.class` bytecode. At runtime, inside the JVM, the **interpreter** starts executing that bytecode instruction by instruction (opcode by opcode) right away so your program doesn't stall. Meanwhile, the **JIT (Just-In-Time) compiler** watches which methods get called over and over ("hot" paths) and compiles those hot methods directly into fast native machine code. You get portability from bytecode *and* near-native speed on long-running backend services.

### JDK vs JRE vs JVM (what sits inside what)

The easiest way to remember the relationship is three nested boxes: **JDK ⊃ JRE ⊃ JVM**.

```text
+------------------------------------------------------------+
| JDK  (Development Kit: javac, jar, javadoc, javap, jcmd)   |
|  +------------------------------------------------------+  |
|  | JRE  (Runtime: core class libraries + JVM)           |  |
|  |  +------------------------------------------------+  |  |
|  |  | JVM  (ClassLoader, Heap/Stack/Metaspace,       |  |  |
|  |  |       Interpreter, JIT Compiler, GC)           |  |  |
|  |  +------------------------------------------------+  |  |
|  +------------------------------------------------------+  |
+------------------------------------------------------------+
```

- **JVM (Java Virtual Machine):** The execution engine with three main parts:
  - **ClassLoader:** Loads, verifies, links, and initializes `.class` files (Bootstrap → Platform → Application classloaders).
  - **Runtime Memory:** Heap (objects), Stack (per-thread frames), Metaspace (class metadata), and PC Register.
  - **Execution Engine:** Interpreter + JIT compiler + Garbage Collector (GC).
- **JRE (Java Runtime Environment):** Bundles the JVM plus standard Java class libraries (`java.lang`, `java.util`, `java.io`, etc.) so compiled apps can *run*. Note: since **Java 11**, Oracle no longer ships a standalone JRE download—teams use `jlink` to generate trimmed custom runtimes (or use vendor runtime images like `eclipse-temurin:21-jre` in Docker).
- **JDK (Java Development Kit):** Everything in the runtime plus developer tools: `javac` (compiler), `java` (launcher), `jar` (packager), `javap` (bytecode disassembler), `jshell` (REPL), `jdb` (debugger), `javadoc` (docs), and `jps`/`jcmd` (diagnostics).

| | JDK | JRE | JVM |
| --- | --- | --- | --- |
| What it is | Full developer toolkit | Runtime bundle (JVM + libraries) | Engine that executes bytecode |
| Contains | Runtime + `javac`, `jar`, `javap`, `jcmd` | JVM + standard libraries | ClassLoader, memory, interpreter, JIT, GC |
| Commands | `javac`, `java`, `jar`, `jshell` | `java` (runs `.class` / `.jar`) | Launched by `java` |
| Where used | Dev laptops and CI build steps | Servers running built artifacts | Every running Java process |
| Platform dependency | OS-specific install | OS-specific install | OS-specific binary (runs portable bytecode) |
| Common pitfall | Multiple JDKs breaking `PATH` | Expecting `javac` or standalone Oracle JRE 11+ | Calling the JVM "the language" |

In practice, keep **JDK 21** on your laptop and CI runners because you need `javac` to build. Ship a **runtime-only** image (or a `jlink` custom runtime) to production so you skip compiler bloat. On a JDK, since **Java 11**, `java HelloCampus.java` also works for a single file—it compiles in memory and passes the bytecode straight to the JVM.

## Example

First, compile and run `RunNote.java`—the output only appears after `javac` creates `RunNote.class` and the JVM executes it.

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

If you delete `RunNote.class`, `java RunNote` immediately fails—even though `RunNote.java` is still sitting right there in the folder (running uncompiled source directly requires the Java 11+ single-file form `java RunNote.java` on a JDK).

Next, verify at runtime that the JVM's **Application ClassLoader** loaded this compiled class into memory and that the standard runtime library (`String`) is loaded by the bootstrap classloader (`null` in Java).

```java ClassSteps.java run
public class ClassSteps {
    public static void main(String[] args) {
        // Your class is loaded by the Application ClassLoader
        System.out.println("class=" + ClassSteps.class.getName());
        System.out.println("appLoaderPresent=" + (ClassSteps.class.getClassLoader() != null));
        // Core JDK class String comes from the bootstrap loader (represented as null)
        System.out.println("stringBootstrap=" + (String.class.getClassLoader() == null));
        System.out.println("vmNamePresent=" + (System.getProperty("java.vm.name") != null));
    }
}
```

**Expected output**

```output
class=ClassSteps
appLoaderPresent=true
stringBootstrap=true
vmNamePresent=true
```

This proves both layers are alive at runtime: `ClassSteps` was loaded from bytecode by the JVM's application classloader, while `String` came from the core runtime library.

### Try it yourself

After `javac RunNote.java` succeeds, you rename `RunNote.java` to `notes.txt` and run `java RunNote`. Does it still work?

:::answer
Yes—`java RunNote` still runs as long as `RunNote.class` is present, because the JVM reads `.class` bytecode, not `.java` source. You only need `RunNote.java` again when you want to recompile with `javac`.
:::

## Common mistakes

- Calling `javac` the JVM—`javac` is the compiler that writes `.class`, while `java` is the launcher that starts the JVM.
- Shipping uncompiled `.java` files to a runtime-only server and running `java ClassName` without building `.class` / `.jar` artifacts first (note that on a JDK, `java FileName.java` is valid since Java 11 for launching a single-file source program in memory).
- Running `java RunNote.class` instead of `java RunNote`—pass the class name, never the `.class` extension.
- Claiming "Java is only interpreted" or "the CPU runs `.java`." `javac` compiles to bytecode first, and then the JVM (interpreter + JIT) executes it on the CPU.

## Summary

- `javac` compiles `.java` source into portable `.class` **bytecode**, and the **JVM** executes that bytecode.
- The **JVM** is the execution engine (with an interpreter and JIT compiler), not the Java language itself.
- The **JRE** bundles the JVM plus standard class libraries needed to run compiled programs (since Java 11, teams use `jlink` or vendor runtime images instead of a standalone Oracle JRE).
- The **JDK** includes the runtime plus developer tools like `javac` for building code.
- The same `.class` bytecode runs on any OS with a compatible JVM.

## Practice

1. A server has no `javac` installed, yet `java RunNote` prints both lines. Which file must exist in that folder?

:::answer
`RunNote.class` must exist in the folder because the JVM executes compiled bytecode. The `.java` source file is not needed at runtime.
:::

## Interview Q&A

:::qa
What is the difference between JDK, JRE, and JVM?
---
The **JVM** executes bytecode. The **JRE** bundles the JVM plus standard libraries to run compiled programs (since Java 11 it is not a standalone Oracle download; teams build it with `jlink` or use a vendor runtime image). The **JDK** includes the runtime plus developer tools like `javac` to compile and debug code.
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

### Say this in the interview:

- "The JVM executes bytecode and manages memory, the JRE (today a `jlink` or vendor runtime image, not a standalone Oracle download) adds the standard class libraries, and the JDK adds developer tools like `javac`."
- "Bytecode is portable across operating systems, whereas the JVM binary itself is OS-specific."
- "Modern JVMs interpret bytecode first and use the JIT compiler to compile hot methods into native machine code."
