---
title: JDK, JRE, aur JVM
slug: jdk-jre-jvm
section: java-core
description: javac source ko bytecode banata hai, aur JVM us bytecode ko chalati hai. JDK aur JRE us flow ke bundles hain.
tags: [jdk, jre, jvm, bytecode]
template: concept
---

## Why it matters

Sirf `HelloCampus.java` us machine pe le jao jo class chala sake aur compile na kar sake. `java HelloCampus` fail hota hai. JVM source nahi padhti. JVM woh program hai jo class file chalata hai.

Deploy pipeline JDK se compile karti hai. Server class files runtime se chalata hai. Server woh machine hai jo logon ke liye bana hua program chalati hai. Runtime woh installed program hai jo class file chala sake.

Interviewer JDK, JRE, aur JVM ko teen alag cheezein maanta hai. Woh yeh bhi sunna chahta hai ki CPU `.java` text nahi chalata. CPU processor hai, machine ka hisaab karne wala hissa. Naam mix hue to baaki design jawab shor hai.

## Definition

Java program do steps mein chalta hai. `javac` aapka source text bytecode mein badalta hai. Bytecode ek `.class` file hai. Yeh na aapka Java text hai, na us machine ka apna code.

JVM, Java Virtual Machine, us bytecode ko padhti hai. Phir woh aapke operating system pe `main` chalati hai. Operating system woh software hai jo machine chalata hai, jaise Windows ya Linux. Aap `.java` text processor ko nahi dete.

Chhota example: `javac HelloCampus.java` file `HelloCampus.class` banata hai. `java HelloCampus` JVM se `main` shuru karwata hai. Screen pe pichle chapter wala sentence aata hai. Screen source file khud nahi dikhati.

## How it works

### Source, bytecode, aur JVM

Source file text hai. Aap use kisi editor mein khol sakte ho. Laptop ka processor us text ko execute nahi karta.

`javac` grammar check karta hai. File theek ho to woh bytecode ki class file likhta hai. Bytecode beech ka form hai. JVM isi form ko samajhti hai.

JVM ek program hai jo machine pe install hota hai. `java HelloCampus` us program se kehta hai: `HelloCampus.class` load karo, aur `main` bulao.

Windows ki JVM aur Linux ki JVM alag programs hain. Class file same ho sakti hai. Pehle chapter wala "write once, run anywhere" yahi hai. Same bytecode. Aur operating system se milti hui JVM.

JVM memory bhi rakhti hai. Objects heap pe rahenge. Method calls stack use karenge. Heap aur stack baad ke chapter ke naam hain. Aaj itna yaad rakho: JVM bytecode chalati hai. Woh compiler nahi hai.

:::diagram
title: Source se chalte main tak
caption: javac source file se HelloCampus.class likhta hai. java command JVM se main shuru karwati hai. Processor .java text nahi padhta.
lane: Hello.java | javac | Hello.class bytecode | JVM interpreter and JIT | OS and CPU
:::

### JRE runtime ka bundle hai

JRE, Java Runtime Environment, woh bundle hai jo pehle se compiled program ko chalane ke liye chahiye. Usme JVM hai. Usme standard libraries bhi hain jinhe aapka program bulata hai, jaise `System.out.println` ke peeche ka code.

JRE se aap class file chala sakte ho. `javac` us bundle ka maqsad nahi hai. Seekhne wale laptop pe aaj kal JDK install karo. JRE shabd interview aur purane docs mein aata hai. Iska matlab runtime side ka naam hai.

### JDK woh kit hai jisse aap banate ho

JDK, Java Development Kit, mein compiler `javac` hai. Usme runtime ke hisse bhi hain, taaki aap jo abhi compile kiya use chala sako. Debugger aur `jar` tool isi parivar mein hain.

Jab `java -version` aur `javac -version` dono 21 kahen, aap JDK 21 dekh rahe ho. Jab sirf `java` ho, aap bani hui cheez chala sakte ho. Hello World compile nahi kar sakte.

Production ki service machine aksar bana hua artifact chalati hai. Woh aapke laptop ka source compile nahi karti. Developer ke laptop ko compiler chahiye. Dono naam isi split ki wajah se hain.

Asli job mein yeh yahan dikhega. Pipeline JDK se compile karti hai. Jo server artifact leta hai, use aisa runtime chahiye jo class files chala sake.

### Jo claim mat karna

Mat kehna ki CPU `.java` files chalata hai. Mat kehna ki JVM "Java language" hai. Language rules hain. JVM woh program hai jo bytecode chalata hai.

Mat kehna ki har company ek secret JVM layout bhejti hai. Yeh keh sakte ho ki class file un operating systems pe portable hai jinpe compatible JVM ho.

### JDK, JRE, aur JVM

| | JDK | JRE | JVM |
| --- | --- | --- | --- |
| Kya hai | Likhne aur chalane ki kit | Bani hui program chalane ka bundle | Bytecode execute karne wala program |
| Syntax | `javac` aur `java` dono | `java` class file chala sake | `java` command ise start karti hai |
| Kab use karo | Laptop, aur CI ka compile step | Sirf artifact chalaane wali machine | Jahan class file chalni ho |
| Speed ya memory | Sabse badi install; compiler hai | Chhoti; compiler iska kaam nahi | Process jo heap aur CPU use karti hai |
| Common pitfall | Teen JDK aur PATH ka guess | Runtime image se `javac` ki ummeed | JVM ko "language" kehna |

Kaun sa chunoon? Seekhne ke liye JDK 21. Jo server sirf chalata hai, use runtime. Bytecode chalne ki baat ho to JVM ka naam lo.

### Compiled aur interpreted

C++ chalne se pehle native code mein compile hota hai. Native code us machine ka apna code hai. Aam Python program interpreter ke saath chalta hai. Interpreter program ko chalte waqt padhta hai.

Java dono hai, ek order mein. `javac` source ko bytecode banata hai. Phir JVM us bytecode ko interpret karti hai. Garam methods ko JIT se native code banati hai. JIT ka matlab hai: JVM chalte program mein aksar chalne wale method ko machine ke apne code mein badal deti hai. Is chapter mein itna kaafi hai.

"Java interpreted hai" class file ko chhod deta hai. "Java sirf compiled hai" JVM ko chhod deta hai. Interviewer yahi order chahta hai.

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
