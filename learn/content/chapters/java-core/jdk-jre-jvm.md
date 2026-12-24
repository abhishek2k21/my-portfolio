---
title: JDK, JRE, aur JVM
slug: jdk-jre-jvm
section: java-core
description: javac source ko bytecode banata hai, aur JVM us bytecode ko chalati hai. JDK aur JRE us flow ke bundles hain.
tags: [jdk, jre, jvm, bytecode]
template: concept
---

## Why it matters

Agar aap sirf `HelloCampus.java` kisi aise server pe copy karo jahan program chal sakta hai par compiler nahi hai, to `java HelloCampus` fail ho jayega—kyunki **JVM kabhi `.java` source file nahi padhti**, woh sirf compiled `.class` file chalati hai.

Real deployment pipeline mein CI server **JDK** se code compile karta hai, aur production server sirf **runtime** ke saath un compiled class files ko chalata hai.

Interview mein **JDK**, **JRE**, aur **JVM** ko teen alag cheezein maana jaata hai—aur yeh bhi clear rakhna hota hai ki CPU seedha `.java` text nahi chalata. Agar yeh teen naam mix hue, to baaki design answer bhi weak lagta hai.

## Definition

Java program do steps mein chalta hai. Pehle `javac` (compiler) aapke `.java` source code ko **bytecode** mein badalta hai—ek `.class` file jo na aapka readable Java text hai, na kisi ek machine ka native code.

Uske baad **JVM (Java Virtual Machine)** us bytecode ko padhti hai aur aapke operating system (Windows, Mac, ya Linux) pe `main` chalati hai. Aapka CPU kabhi `.java` file directly nahi padhta.

Chhota example: `javac HelloCampus.java` se `HelloCampus.class` banti hai, aur `java HelloCampus` JVM se kehta hai ki us class ko load karke `main` start kare.

## How it works

### Source, bytecode, aur JVM

Aapki `.java` source file ek plain text file hai jise aap kisi bhi editor mein khol sakte ho, lekin laptop ka processor us text ko seedha execute nahi kar sakta.

`javac` pehle grammar aur types check karta hai; sab sahi ho to woh **bytecode** wali `.class` file likhta hai, jo ek beech ka format hai jise JVM samajhti hai. Phir `java HelloCampus` machine pe installed JVM ko start karta hai, `HelloCampus.class` load karta hai, aur `main` call karta hai.

Windows ki JVM aur Linux ki JVM alag programs hoti hain, lekin **`.class` bytecode file bilkul same rehti hai**. Pehle chapter wale *"Write Once, Run Anywhere"* ka asli matlab yahi hai: ek portable bytecode file, aur har OS ke liye apni compatible JVM.

JVM aapke program ki memory bhi manage karti hai—objects **heap** pe rehte hain aur method calls **stack** use karte hain (inhe hum aage ke chapter mein padhenge). Aaj bas itna yaad rakho: JVM **bytecode chalati hai**, woh code compile nahi करती.

:::diagram
title: Source se chalte main tak
caption: javac source file se HelloCampus.class likhta hai. java command JVM se main shuru karwati hai. Processor .java text nahi padhta.
lane: Hello.java | javac | Hello.class bytecode | JVM interpreter and JIT | OS and CPU
:::

### JRE runtime ka bundle hai

**JRE (Java Runtime Environment)** woh bundle hai jo kisi pehle se compiled Java program ko *chalane* ke liye chahiye hota hai. Ismein **JVM** aur standard libraries (jaise `System.out.println` ke peeche ka code) shaamil hoti hain.

Sirf JRE ke saath aap `.class` files chala sakte ho, lekin naya code compile karne ke liye `javac` nahi milta. Seekhne wale laptop pe hamesha JDK install karo; JRE naam interviews aur purane deployment docs mein runtime side ko dikhane ke liye ab bhi aata hai.

### JDK woh kit hai jisse aap banate ho

**JDK (Java Development Kit)** poora developer toolkit hai: ismein compiler (`javac`), compiled code chalane ke liye runtime (JVM + libraries), aur `jar` ya debugger jaise tools hote hain.

Jab `java -version` aur `javac -version` dono 21 dikhayein, to aapke paas **JDK 21** hai. Agar sirf `java` chale, to sirf runtime hai—bani hui app chal sakti hai, par naya code compile nahi hoga.

Yeh split real projects mein kaam aata hai: developer ke laptop aur CI build step ko code compile karne ke liye JDK chahiye, jabki production server sirf bana hua artifact chalata hai aur wahan compiler ki zaroorat nahi hoti.

Asli job mein yeh yahan dikhega: CI/CD pipeline JDK se service compile karti hai, aur phir compiled artifact ko aise container image mein bhejti hai jisme sirf Java runtime hota hai.

### Jo claim mat karna

Kabhi mat kehna ki CPU `.java` files seedha chalata hai, ya JVM "Java language" hai. Language rules ka set hai, aur JVM woh engine hai jo bytecode execute karta hai. Yeh bhi mat kehna ki companies koi secret JVM layout bhejti hain—bas itna kaho ki `.class` bytecode har compatible JVM wale OS pe portable hai.

### JDK, JRE, aur JVM

| | JDK | JRE | JVM |
| --- | --- | --- | --- |
| Kya hai | Likhne aur chalane ki kit | Bani hui program chalane ka bundle | Bytecode execute karne wala program |
| Syntax | `javac` aur `java` dono | `java` class file chala sake | `java` command ise start karti hai |
| Kab use karo | Laptop, aur CI ka compile step | Sirf artifact chalaane wali machine | Jahan class file chalni ho |
| Speed ya memory | Sabse badi install; compiler hai | Chhoti; compiler iska kaam nahi | Process jo heap aur CPU use karti hai |
| Common pitfall | Teen JDK aur PATH ka guess | Runtime image se `javac` ki ummeed | JVM ko "language" kehna |

Kaun sa chunoon? Seekhne aur build karne ke liye **JDK 21** install karo, sirf artifact chalane wale server pe **runtime** rakho, aur bytecode execution ki baat karte waqt **JVM** ka naam lo.

### Compiled aur interpreted

C++ chalne se pehle seedha OS ke native machine code mein compile hota hai, jabki aam Python program ko ek **interpreter** chalte waqt line-by-line execute karta hai.

Java **dono** use karta hai, ek fixed order mein:
1. `javac` aapke `.java` source ko `.class` bytecode mein **compile** karta hai.
2. JVM ke andar **interpreter** us bytecode ko chalata hai, aur **JIT (Just-In-Time) compiler** baar-baar chalne wale ("hot") methods ko runtime pe fast native machine code mein badal deta hai.

*"Java sirf interpreted hai"* kehna `javac` aur bytecode ko bhool jaata hai, aur *"Java sirf compiled hai"* JVM ko bhool jaata hai—interviewer yahi do-step flow sunna chahta hai.

## Example

Output guess karo. Program pipeline ke baare mein do lines print karta hai. Source code nahi print karta.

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

Yeh lines tab dikhti hain jab `javac` ne `RunNote.class` likh di ho aur `java RunNote` ne JVM shuru kar di ho. Class file hata kar `java` dobara chalao to JVM ke paas load karne ko kuch nahi. Source folder mein pada reh sakta hai, bina kaam ke.

Doosra program teen stages ko order mein naam deta hai. Guess karo aakhri word kya hai.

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

Numbers sirf text hain. Order asli pipeline jaisa hai. Aap source likhte ho. `javac` bytecode banata hai. JVM chalati hai. Print stage 3 pe hota hai. Isliye teen lines saath dikhti hain.

### Khud try karo

`javac RunNote.java` safal hone ke baad `RunNote.java` ka naam `notes.txt` kar do. Bina compile `java RunNote` chalao. Kya ab bhi chalta hai?

:::answer
`java RunNote` tab bhi chalta hai jab `RunNote.class` folder mein ho. JVM class file padhti hai, source ka naam nahi. Dubara compile tab tak fail hoga jab tak source ka naam phir se `RunNote.java` na ho, kyunki `javac` ko source chahiye.
:::

## Common mistakes

- `javac` ko JVM kehna. `javac` compile karta hai. JVM class file chalati hai. `java` command us JVM ko start karti hai.
- Sirf `.java` file us machine pe le jaana jahan runtime hai aur compiler nahi, phir ummeed rakhna ki `java HelloCampus` compile kar dega. Woh nahi karega.
- Run command pe `.class` lagana. `java RunNote.class` toote hue naam ki class dhoondhta hai.
- Interviewer ko kehna ki CPU Java source samajhta hai. CPU native code chalata hai. JVM bytecode se woh code banati hai, ya bytecode ko interpret karti hai.

## Summary

- **Flow.** `javac` source ko bytecode ki class file banata hai. JVM us file ko chalati hai.
- **JVM.** JVM woh program hai jo ek operating system pe bytecode execute karta hai. Yeh language nahi hai.
- **JRE.** JRE runtime bundle ka naam hai: JVM aur libraries. Compiler uska maqsad nahi.
- **JDK.** Seekhne ke liye JDK install karo. Woh compile aur run dono kar sakta hai. Dono version commands 21 kahen.
- **Portability.** Same class file doosre OS pe chal sakti hai jab compatible JVM ho.

Aage aap file khologe aur program ke har hisse ka naam loge: class, `main`, aur `System.out.println`. Pipeline rehti hai. Text ka shape naya idea hai.

## Practice

1. Lab PC `java RunNote` chala kar do lines print karta hai. `javac` installed nahi hai. Folder mein kaun si file honi chahiye?

:::answer
`RunNote.class` honi chahiye. JVM bytecode load karti hai. Sirf chalaane wali machine pe source optional hai. Text badal kar rebuild tabhi hoga jab JDK ho, aur isliye `javac` ho.
:::

2. Aap laptop pe compile karte ho aur `HelloCampus.class` Linux lab machine pe le jaate ho jahan JVM hai. Kya source Linux ke liye dobara likhna hai?

:::answer
Nahi. Class file portable form hai. Linux machine ko compatible JVM chahiye, phir `java HelloCampus`. Source tab likho jab program khud badalna ho. Tab nahi jab sirf OS badla ho aur JVM pehle se ho.
:::

## Interview Q&A

:::qa
JDK, JRE, aur JVM mein farak kya hai?
---
JVM bytecode execute karti hai. JRE us JVM aur standard libraries ka runtime bundle hai, taaki compiled program chale. JDK compiler `javac` jodta hai, taaki aap class files bana sako. Seekhne wala laptop JDK maangta hai. Jo machine sirf build chalati hai use runtime chahiye.
:::

:::qa
Java seedha Windows executable ki jagah bytecode kyun banata hai?
---
Bytecode ek stable beech ka form hai. Har operating system apni JVM deti hai, aur woh JVM same class file chalati hai. Har OS ke liye alag source rewrite nahi karni padti. Keemat yeh hai ki JVM maujood honi chahiye. Aisi koi magic file nahi jo bina kuch install kiye chale.
:::

:::qa
java command asal mein kya start karti hai?
---
Woh JVM start karti hai aur batati hai kaun si class load karni hai. `java RunNote` file `RunNote.class` load karti hai aur `main` bulati hai. Woh `RunNote.java` nahi kholti. Class file gayab ya purani ho to JVM aapka naya edit nahi dikha sakti.
:::

:::qa
Kya same class file Windows aur Linux pe chal sakti hai?
---
Haan, jab dono machines pe compatible JVM ho. Class file mein Windows-only machine code nahi hota. Har OS ki JVM alag hoti hai. `.class` file copy karo. Yeh ummeed mat rakho ki source doosri side pe khud compile ho jayega.
:::

:::qa
javac fail ho jaye to kya JVM crash hui?
---
Nahi. `javac` source check ya translate karte waqt fail hua, isliye nayi class file nahi likhi. JVM ne woh program start nahi kiya. Compiler ka message padho, source theek karo, phir compile karo. Sirf safal class file woh cheez hai jo JVM chala sake.
:::
