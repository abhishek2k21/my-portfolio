---
title: JDK, JRE, aur JVM
slug: jdk-jre-jvm
section: java-core
description: javac .java source ko portable bytecode mein compile karta hai, aur JVM us bytecode ko JRE/JDK ke andar chalati hai.
tags: [jdk, jre, jvm, bytecode]
template: concept
---

## Why it matters

Agar aap sirf `HelloCampus.java` ko kisi aise server pe copy karo jahan Java runtime hai par compiler nahi, to `java HelloCampus` fail ho jayega—kyunki **JVM kabhi `.java` source nahi padhti**, woh sirf compiled `.class` bytecode chalati hai.

Asli job mein yeh yahan dikhega: CI/CD pipelines code build karne ke liye **JDK** use karti hain, jabki production containers mein sirf **runtime** hota hai jo compiled artifact chalata hai.

## Definition

Java do stages mein chalti hai:
1. **`javac`** `.java` source text ko **bytecode** (`.class`) mein compile karta hai, jo ek portable intermediate format hai.
2. **JVM (Java Virtual Machine)** us `.class` bytecode ko padh kar aapke OS pe `main` execute karti hai.

**JRE** mein JVM aur standard libraries hoti hain programs *run* karne ke liye; **JDK** mein iske saath `javac` aur debuggers jaise tools hote hain code *build* karne ke liye.

## How it works

### 1. Source, Bytecode, aur JVM

Aapka CPU sirf native machine code samajhta hai, `.java` text nahi. `javac` syntax aur types check karke `.class` bytecode file banata hai. Wahi `.class` file Windows, macOS, ya Linux pe chal sakti hai—bas har OS pe apna compatible **JVM** hona chahiye.

:::diagram
title: From source to a running main
caption: javac writes HelloCampus.class from the source file. The java command asks the JVM to start main. The processor never reads the .java text.
lane: Hello.java | javac | Hello.class bytecode | JVM interpreter and JIT | OS and CPU
:::

### 2. Compiled aur Interpreted (Interpreter + JIT)

Java **dono** hai—compiled bhi aur interpreted bhi:
- **Step 1 (Compile-time):** `javac` `.java` ko `.class` bytecode mein compile karta hai.
- **Step 2 (Run-time):** JVM ke andar **interpreter** bytecode chalata hai, aur **JIT (Just-In-Time) compiler** baar-baar chalne wale ("hot") methods ko fast native machine code mein compile kar deta hai.

### 3. JDK vs JRE vs JVM

| | JDK | JRE | JVM |
| --- | --- | --- | --- |
| Kya hai | Poora developer toolkit | Runtime bundle (JVM + libraries) | Engine jo bytecode chalata hai |
| Commands | `javac` aur `java` | `java` (`.class` / `.jar` chalata hai) | `java` command se start hota hai |
| Kahan use hota | Dev laptops aur CI build steps | Servers jo built artifacts chalate hain | Har running Java process |
| Memory/Size | Sabse bada; compiler included | Chhota; compiler nahi hota | Runtime pe heap aur stack use karta hai |
| Common pitfall | Multiple JDKs se `PATH` tootna | Runtime image mein `javac` dhoondhna | JVM ko "language" bol dena |

Kaun sa chunein? Apne laptop aur CI runners pe **JDK 21** rakho; production servers pe sirf **runtime-only** image deploy karo.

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

- `RunNote.class` delete kar doge to `RunNote.java` hone ke bawajood `java RunNote` fail ho jayega.

Ab teeno pipeline stages order mein print karo.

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

- Teeno lines stage 3 pe ek saath print hoti hain jab JVM `main` ko call karti hai.

### Khud try karo

`javac RunNote.java` chalne ke baad aap `RunNote.java` ko `notes.txt` rename kar dete ho aur `java RunNote` chalate ho. Kya yeh ab bhi chalega?

:::answer
Haan—jab tak `RunNote.class` folder mein hai, `java RunNote` chalega kyunki JVM `.class` bytecode padhti hai, `.java` source nahi. `RunNote.java` sirf dubara `javac` se compile karne ke liye chahiye.
:::

## Common mistakes

- **`javac` ko JVM bol dena:** `javac` compiler hai; `java` JVM launch karta hai.
- **Bina compile kiye `.java` deploy karna:** Runtime-only server `.java` file seedha nahi chala sakta.
- **`java` ko `.class` dena:** `java RunNote.class` fail hota hai—sirf `RunNote` pass karo.
- **"Java sirf interpreted hai" ya "CPU `.java` chalata hai" kehna:** Pehle `javac` bytecode banata hai, phir JVM (interpreter + JIT) use CPU pe chalati hai.

## Summary

- `javac` `.java` source ko portable `.class` **bytecode** mein compile karta hai, aur **JVM** us bytecode ko chalati hai.
- **JVM** execution engine hai (interpreter + JIT compiler ke saath), Java language khud nahi.
- **JRE** mein JVM aur standard libraries hoti hain compiled programs chalane ke liye.
- **JDK** mein runtime ke saath `javac` jaise developer tools hote hain code build karne ke liye.
- Ek hi `.class` bytecode har us OS pe chal sakta hai jahan compatible JVM installed ho.

Aage aap ek `.java` file ka structure—class wrapper, `main`, aur `System.out.println`—samjhoge.

## Practice

1. Ek server pe `javac` installed nahi hai, phir bhi `java RunNote` dono lines print karta hai. Folder mein kaun si file zaroor hogi?

:::answer
Folder mein `RunNote.class` zaroor hogi kyunki JVM compiled bytecode chalati hai. Runtime par `.java` source file ki zaroorat nahi hoti.
:::

## Interview Q&A

:::qa
JDK, JRE, aur JVM mein kya farak hai?
---
**JVM** bytecode execute karta hai. **JRE** mein JVM aur standard libraries hoti hain compiled programs chalane ke liye. **JDK** mein runtime ke saath `javac` jaise tools hote hain code compile aur debug karne ke liye.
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
