---
title: JDK, JRE, aur JVM
slug: jdk-jre-jvm
section: java-core
description: javac .java source ko portable bytecode mein compile karta hai, aur JVM us bytecode ko JRE/JDK ke andar chalati hai.
tags: [jdk, jre, jvm, bytecode]
template: concept
---

## Why it matters

Maan lo aapne sirf `HelloCampus.java` kisi runtime-only production server pe copy ki aur `java HelloCampus` chalaya—to woh seedha fail ho jayega. Kyun? Kyunki wahan `HelloCampus.class` bani hi nahi hai, aur **JVM engine `.class` bytecode execute karti hai, raw `.java` text nahi**.

Yahi ek baat samajh aate hi production setup clear ho jaata hai: CI/CD pipelines code build karne ke liye **JDK** use karti hain, jabki production containers mein sirf lightweight **runtime** hota hai jo compiled `.class` ya `.jar` chalata hai.

## Definition

Java aapke code ko do stages mein chalati hai: pehle **`javac`** aapke `.java` source text ko **bytecode** (`.class`) mein compile karta hai, jo ek portable intermediate format hai; phir **JVM (Java Virtual Machine)** us `.class` bytecode ko padh kar aapke OS pe `main` execute karti hai.

Is engine ke aas-paas do packages hain: **JRE** mein JVM aur standard libraries hoti hain programs *run* karne ke liye, jabki **JDK** mein iske saath `javac` aur debuggers jaise tools hote hain taaki aap code *build* kar sako.

## How it works

### Java seedha `.exe` kyun nahi banati?

Ek second ruko—Java ko beech mein yeh bytecode rakhne ki zaroorat hi kya hai? C++ ki tarah seedha Windows ya macOS ka machine code kyun nahi bana deti?

Step by step trace karte hain. Aapka CPU sirf native machine instructions samajhta hai, aur Windows, macOS, aur Linux teeno ka binary format alag hota hai. Agar `javac` seedha native machine code banati, to aapko har OS ke liye alag build nikalni padti. Iske bajaye `javac` syntax aur types check karke `.class` file mein **bytecode** likhti hai. Yeh `.class` file platform-independent hoti hai—Mac laptop pe compile karo aur wahi file Linux server pe chala do, bas har machine pe apna compatible **JVM** hona chahiye.

:::diagram
title: From source to a running main
caption: javac writes HelloCampus.class from the source file. The java command asks the JVM to start main. The processor never reads the .java text.
lane: Hello.java | javac | Hello.class bytecode | JVM interpreter and JIT | OS and CPU
:::

### Compiled *aur* interpreted: JVM speed kaise laati hai

Interviews mein aksar poochha jaata hai: "Java compiled hai ya interpreted?" Seedha jawab hai **dono**, aur iske peeche ek smart reason hai.

Compile time par `javac` `.java` ko `.class` bytecode mein badalta hai. Run time par JVM ke andar **interpreter** turant line by line bytecode chalana shuru karta hai taaki startup slow na ho. Saath hi, **JIT (Just-In-Time) compiler** dekhta rehta hai ki kaun se methods baar-baar chal rahe hain ("hot" code), aur unhe fast native machine code mein compile kar deta hai. Is tarah aapko portability bhi milti hai aur long-running backend services mein zabardast speed bhi.

### JDK vs JRE vs JVM

| | JDK | JRE | JVM |
| --- | --- | --- | --- |
| Kya hai | Poora developer toolkit | Runtime bundle (JVM + libraries) | Engine jo bytecode chalata hai |
| Commands | `javac` aur `java` | `java` (`.class` / `.jar` chalata hai) | `java` command se start hota hai |
| Kahan use hota | Dev laptops aur CI build steps | Servers jo built artifacts chalate hain | Har running Java process |
| Memory/Size | Sabse bada; compiler included | Chhota; compiler nahi hota | Runtime pe heap aur stack use karta hai |
| Common pitfall | Multiple JDKs se `PATH` tootna | Runtime image mein `javac` dhoondhna | JVM ko "language" bol dena |

Practically dekho to apne laptop aur CI runners pe **JDK 21** rakho kyunki wahan `javac` chahiye, aur production servers pe sirf **runtime-only** image deploy karo. (JDK par ek kaam ka shortcut: **Java 11** ke baad single-file program ke liye `java HelloCampus.java` likhna bilkul valid hai—launcher source ko disk par `.class` likhe bina seedha memory mein bytecode mein compile karke JVM ko de deta hai.)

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

Ab teeno pipeline stages order mein print karke dekho.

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

Teeno lines stage 3 pe ek saath print hoti hain jab JVM `main` ko call karti hai.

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
- **JRE** mein JVM aur standard libraries hoti hain compiled programs chalane ke liye.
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

### Interview me ye bolo:

- "JVM bytecode run karta hai, JRE usmein core libraries jodta hai, aur JDK mein `javac` jaise development tools milte hain."
- "Java ka `.class` bytecode platform-independent hota hai, lekin JVM har OS ke liye alag native binary hota hai."
- "JVM shuruat mein bytecode interpret karta hai aur baar-baar chalne wale hot code ko JIT compiler se fast native code bana deta hai."
