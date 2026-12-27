---
title: JDK, JRE, aur JVM
slug: jdk-jre-jvm
section: java-core
description: javac .java source ko portable bytecode mein compile karta hai, aur JVM us bytecode ko ek Java runtime (JDK ya runtime image) ke andar chalati hai.
tags: [jdk, jre, jvm, bytecode]
template: concept
---

## Why it matters

Maan lo aapne sirf `HelloCampus.java` kisi runtime-only production server pe copy ki aur `java HelloCampus` chalaya—to woh seedha fail ho jayega. Kyun? Kyunki wahan `HelloCampus.class` bani hi nahi hai, aur **JVM engine `.class` bytecode execute karti hai, raw `.java` text nahi**.

Yahi ek baat samajh aate hi production setup clear ho jaata hai: CI/CD pipelines code build karne ke liye **JDK** use karti hain, jabki production containers mein sirf lightweight **runtime** hota hai jo compiled `.class` ya `.jar` chalata hai.

## Definition

Java aapke code ko do stages mein chalati hai: pehle **`javac`** aapke `.java` source text ko **bytecode** (`.class`) mein compile karta hai, jo ek portable intermediate format hai; phir **JVM (Java Virtual Machine)** us `.class` bytecode ko padh kar aapke OS pe `main` execute karti hai.

Is engine ke aas-paas do layers hain: **JRE** (runtime layer) mein JVM aur standard libraries hoti hain programs *run* karne ke liye (Java 11 se Oracle ise alag download nahi deta, ye `jlink` ya vendor runtime image ke roop mein milta hai), jabki **JDK** mein iske saath `javac` aur debuggers jaise tools hote hain taaki aap code *build* kar sako.

## How it works

### Java seedha `.exe` kyun nahi banati?

Ek second ruko—Java ko beech mein yeh bytecode rakhne ki zaroorat hi kya hai? C++ ki tarah seedha Windows ya macOS ka machine code kyun nahi bana deti?

Step by step trace karte hain. Aapka CPU sirf native machine instructions samajhta hai, aur Windows, macOS, aur Linux teeno ka binary format alag hota hai. Agar `javac` seedha native machine code banati, to aapko har OS ke liye alag build nikalni padti. Iske bajaye `javac` syntax aur types check karke `.class` file mein **bytecode** likhti hai. Yeh `.class` file platform-independent hoti hai—Mac laptop pe compile karo aur wahi file Linux server pe chala do, bas har machine pe apna compatible **JVM** hona chahiye.

:::diagram
title: Source se chalte hue main tak
caption: javac source file se Hello.class banata hai. java command JVM ko main start karne ko bolti hai. Processor kabhi .java text nahi padhta.
lane: Hello.java | javac | Hello.class bytecode | JVM interpreter and JIT | OS and CPU
:::

### Compiled *aur* interpreted: JVM speed kaise laati hai

Interviews mein aksar poochha jaata hai: "Java compiled hai ya interpreted?" Seedha jawab hai **dono**, aur iske peeche ek smart reason hai.

Compile time par `javac` `.java` ko `.class` bytecode mein badalta hai. Run time par JVM ke andar **interpreter** turant ek-ek bytecode instruction (opcode) chalana shuru karta hai taaki startup slow na ho. Saath hi, **JIT (Just-In-Time) compiler** dekhta rehta hai ki kaun se methods baar-baar chal rahe hain ("hot" code), aur unhe fast native machine code mein compile kar deta hai. Is tarah aapko portability bhi milti hai aur long-running backend services mein zabardast speed bhi.

### JDK vs JRE vs JVM (kaun kiske andar hai)

Ise yaad rakhne ka sabse simple tareeka hai teen nested boxes: **JDK ⊃ JRE ⊃ JVM**.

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

- **JVM (Java Virtual Machine):** Execution engine jiske teen main hisse hain:
  - **ClassLoader:** `.class` files load, verify, link, aur initialize karta hai (Bootstrap → Platform → Application classloaders).
  - **Runtime Memory:** Heap (objects), Stack (per-thread frames), Metaspace (class metadata), aur PC Register.
  - **Execution Engine:** Interpreter + JIT compiler + Garbage Collector (GC).
- **JRE (Java Runtime Environment):** JVM aur standard class libraries (`java.lang`, `java.util`, `java.io`, etc.) ka bundle jo compiled apps *run* karta hai. Note: **Java 11** ke baad Oracle alag se standalone JRE download nahi deta—teams `jlink` se chhota custom runtime banati hain (ya Docker mein `eclipse-temurin:21-jre` jaisi vendor runtime image use karti hain).
- **JDK (Java Development Kit):** Poora runtime plus developer tools: `javac` (compiler), `java` (launcher), `jar` (packager), `javap` (bytecode dekhne ke liye), `jshell` (REPL), `jdb` (debugger), `javadoc` (docs), aur `jps`/`jcmd` (diagnostics).

| | JDK | JRE | JVM |
| --- | --- | --- | --- |
| Kya hai | Poora developer toolkit | Runtime bundle (JVM + libraries) | Engine jo bytecode chalata hai |
| Andar kya hai | Runtime + `javac`, `jar`, `javap`, `jcmd` | JVM + standard libraries | ClassLoader, memory, interpreter, JIT, GC |
| Commands | `javac`, `java`, `jar`, `jshell` | `java` (`.class` / `.jar` chalata hai) | `java` command se start hota hai |
| Kahan use hota | Dev laptops aur CI build steps | Servers jo built artifacts chalate hain | Har running Java process |
| Platform dependency | OS-specific install | OS-specific install | OS-specific binary (portable bytecode chalata hai) |
| Common pitfall | Multiple JDKs se `PATH` tootna | `javac` ya standalone Oracle JRE 11+ dhoondhna | JVM ko "language" bol dena |

Practically dekho to apne laptop aur CI runners pe **JDK 21** rakho kyunki wahan `javac` chahiye, aur production servers pe sirf **runtime-only** image (ya `jlink` custom runtime) deploy karo. (JDK par ek kaam ka shortcut: **Java 11** ke baad single-file program ke liye `java HelloCampus.java` likhna bilkul valid hai—launcher source ko disk par `.class` likhe bina seedha memory mein bytecode mein compile karke JVM ko de deta hai.)

## Example

Pehle `RunNote.java` compile aur run karo—output tabhi aata hai jab `javac` `RunNote.class` bana de aur JVM use chalaye.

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

Agar aap `RunNote.class` delete kar do, to folder mein `RunNote.java` hone ke bawajood `java RunNote` fail ho jayega (bina `.class` banaye single file seedha chalane ke liye JDK par Java 11+ ka `java RunNote.java` syntax lagta hai).

Ab runtime par prove karo ki JVM ke **Application ClassLoader** ne aapki compiled class load ki aur core library (`String`) bootstrap loader (`null`) se aayi.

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

Yeh saaf dikhata hai ki dono layers live hain: `ClassSteps` ko JVM ke application classloader ne bytecode se load kiya, jabki `String` core runtime library se aayi.

### Khud try karo

`javac RunNote.java` chalne ke baad aap `RunNote.java` ko `notes.txt` rename kar dete ho aur `java RunNote` chalate ho. Kya yeh ab bhi chalega?

:::answer
Haan—jab tak `RunNote.class` folder mein hai, `java RunNote` chalega kyunki JVM `.class` bytecode padhti hai, `.java` source nahi. `RunNote.java` sirf dubara `javac` se compile karne ke liye chahiye.
:::

## Common mistakes

- `javac` ko JVM bol dena—`javac` compiler hai jo `.class` likhta hai, jabki `java` JVM launch karta hai.
- Runtime-only server par bina `.class` / `.jar` build kiye `.java` files daal kar `java ClassName` chalana (dhyaan rahe ki JDK par single-file program ke liye Java 11 se `java FileName.java` bilkul valid hai aur memory mein compile karke chalta hai).
- `java RunNote.class` chalana—hamesha sirf class name `RunNote` pass karo, `.class` extension nahi.
- "Java sirf interpreted hai" ya "CPU `.java` chalata hai" kehna. Pehle `javac` bytecode banata hai, phir JVM (interpreter + JIT) use CPU pe chalati hai.

## Summary

- `javac` `.java` source ko portable `.class` **bytecode** mein compile karta hai, aur **JVM** us bytecode ko chalati hai.
- **JVM** execution engine hai (interpreter + JIT compiler ke saath), Java language khud nahi.
- **JRE** mein JVM aur standard libraries hoti hain compiled programs chalane ke liye (Java 11+ ke baad teams standalone Oracle JRE ke bajay `jlink` ya vendor runtime images use karti hain).
- **JDK** mein runtime ke saath `javac` jaise developer tools hote hain code build karne ke liye.
- Ek hi `.class` bytecode har us OS pe chal sakta hai jahan compatible JVM installed ho.

## Practice

1. Ek server pe `javac` installed nahi hai, phir bhi `java RunNote` dono lines print karta hai. Folder mein kaun si file zaroor hogi?

:::answer
Folder mein `RunNote.class` zaroor hogi kyunki JVM compiled bytecode chalati hai. Runtime par `.java` source file ki zaroorat nahi hoti.
:::

## Interview Q&A

:::qa
JDK, JRE, aur JVM mein kya farak hai?
---
**JVM** bytecode execute karta hai. **JRE** mein JVM aur standard libraries hoti hain compiled programs chalane ke liye (Java 11 se ye standalone Oracle download nahi hai; teams `jlink` ya vendor runtime image use karti hain). **JDK** mein runtime ke saath `javac` jaise tools hote hain code compile aur debug karne ke liye.
:::

:::qa
Java seedha OS executable ki jagah bytecode mein kyun compile hoti hai?
---
Bytecode ek portable intermediate format hai: ek hi `.class` file Windows, macOS, ya Linux pe chal sakti hai bas har OS pe compatible JVM honi chahiye, isliye har OS ke liye source dubara nahi likhna padta.
:::

:::qa
Java compiled language hai ya interpreted?
---
Dono. `javac` `.java` ko `.class` bytecode mein compile karta hai, aur JVM us bytecode ko interpreter aur **JIT (Just-In-Time)** compiler ke saath chalati hai jo hot methods ko native machine code bana deta hai.
:::

:::qa
Agar javac fail ho jaaye, to kya JVM crash hui?
---
Nahi. `javac` compilation ke dauran syntax ya type error ki wajah se ruka, isliye `.class` file bani hi nahi aur JVM kabhi start hi nahi hui.
:::

### Interview me ye bolo:

- "JVM bytecode run karta hai, JRE (aaj kal `jlink` ya vendor runtime image, standalone Oracle download nahi) usmein core libraries jodta hai, aur JDK mein `javac` jaise development tools milte hain."
- "Java ka `.class` bytecode platform-independent hota hai, lekin JVM har OS ke liye alag native binary hota hai."
- "JVM shuruat mein bytecode interpret karta hai aur baar-baar chalne wale hot code ko JIT compiler se fast native code bana deta hai."
