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

JVM aapke program ki memory bhi manage karti hai—objects **heap** pe rehte hain aur method calls **stack** use karte hain (inhe hum aage ke chapter mein padhenge). Aaj bas itna yaad rakho: JVM **bytecode chalati hai**, woh code compile nahi karti.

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

Pehle output guess karo: yeh program source code nahi, balki pipeline ke baare mein do lines print karta hai.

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

Yeh lines tabhi dikhti hain jab `javac` ne `RunNote.class` bana di ho aur `java RunNote` ne JVM start kar di ho. Agar aap `.class` file delete karke `java` dobara chalao, to JVM ke paas load karne ke liye kuch nahi hoga—bhale hi `.java` source file folder mein padi rahe.

Doosra program teenon stages ko order mein print karta hai—guess karo aakhri line kya hogi.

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

Yahan numbers sirf text hain, lekin order asli pipeline ko dikhata hai: aap source likhte ho, `javac` bytecode banata hai, aur JVM use chalati hai. Teeno lines stage 3 pe ek saath tabhi print hoti hain jab JVM `main` ko execute karti hai.

### Khud try karo

`javac RunNote.java` safal hone ke baad `RunNote.java` ka naam `notes.txt` kar do aur bina dobara compile kiye `java RunNote` chalao. Kya ab bhi chalta hai?

:::answer
`java RunNote` tab bhi chalta hai jab tak `RunNote.class` folder mein maujood ho, kyunki JVM `.class` bytecode file padhti hai, `.java` source file nahi. Haan, dobara compile tab tak fail hoga jab tak source file ka naam phir se `RunNote.java` na rakho, kyunki `javac` ko `.java` source chahiye.
:::

## Common mistakes

- `javac` ko JVM keh dena: `javac` compiler hai jo `.class` file banata hai, jabki `java` command JVM ko start karke use chalati hai.
- Sirf `.java` file kisi aisi machine pe le jaana jahan runtime hai par compiler nahi, aur expect karna ki `java HelloCampus` use khud compile kar dega—aisa nahi hota, kyunki JVM sirf `.class` files chalati hai.
- Run command mein `.class` lagana: `java RunNote.class` fail ho jaata hai kyunki `java` ko file extension nahi, sirf class ka naam (`RunNote`) chahiye hota hai.
- Interviewer se yeh kehna ki CPU seedha Java source samajhta hai: CPU native machine code chalata hai, jise JVM bytecode se execute ya compile karti hai.

## Summary

- **Flow:** `javac` `.java` source ko `.class` bytecode file mein badalta hai, aur JVM us bytecode ko chalati hai.
- **JVM:** JVM woh engine hai jo kisi operating system pe bytecode execute karta hai—yeh Java language nahi hai.
- **JRE:** JRE runtime bundle hai jisme JVM aur standard libraries hoti hain taaki built program chal sake, bina compiler ke.
- **JDK:** JDK poora developer toolkit hai jise aap code likhne, compile (`javac`), aur run (`java`) karne ke liye install karte ho.
- **Portability:** Wahi `.class` bytecode file kisi bhi OS pe chal sakti hai jahan compatible JVM installed ho.

Agle chapter mein aap `.java` file kholkar uske har hisse—class, `main`, aur `System.out.println`—ko samjhoge, jo isi pipeline ke upar build hota hai.

## Practice

1. Ek lab PC `java RunNote` chala kar do lines print karta hai, jabki wahan `javac` installed nahi hai. Folder mein kaun si file honi zaroori hai?

:::answer
Folder mein `RunNote.class` honi zaroori hai kyunki JVM compiled bytecode load karti hai. Sirf program chalane wali machine pe `.java` source optional hai, lekin code badal kar rebuild karne ke liye JDK aur `javac` chahiye hoga.
:::

2. Aap laptop pe compile karke `HelloCampus.class` ko ek Linux machine pe copy karte ho jahan JVM installed hai. Kya Linux ke liye source dobara likhna padega?

:::answer
Nahi. `.class` bytecode file OS ke hisaab se portable hoti hai—jab tak Linux machine pe compatible JVM hai, `java HelloCampus` use chala dega. Source tabhi badalna padta hai jab program ka logic badalna ho, OS badalne par nahi.
:::

## Interview Q&A

:::qa
JDK, JRE, aur JVM mein kya farak hai?
---
**JVM** woh engine hai jo bytecode execute karta hai. **JRE** runtime bundle hai jisme JVM aur standard libraries hoti hain taaki compiled program chal sake. **JDK** mein runtime ke saath `javac` jaise developer tools bhi hote hain taaki aap code compile kar sako—dev machine pe JDK rakho aur production server pe runtime.
:::

:::qa
Java seedha Windows executable ki jagah bytecode mein kyun compile hota hai?
---
Bytecode ek portable intermediate format hai: har operating system apni JVM deta hai jo bilkul same `.class` file chala sakti hai, isliye har OS ke liye alag source nahi likhna padta. Iski shart bas itni hai ki target machine pe compatible JVM installed honi chahiye.
:::

:::qa
java command asal mein kya start karti hai?
---
Yeh JVM ko start karti hai aur batati hai kaun si class load karni hai—jaise `java RunNote` file `RunNote.class` ko load karke `main` ko call karta hai. Yeh `RunNote.java` ko nahi padhta, isliye agar `.class` file missing ya purani hai to aapke naye edits nahi dikhenge.
:::

:::qa
Kya same class file Windows aur Linux dono pe chal sakti hai?
---
Haan, jab tak dono machines pe compatible JVM installed ho. `.class` file mein OS-specific machine code nahi balki portable bytecode hota hai, aur har OS ki apni JVM platform ke farak ko sambhal leti hai.
:::

:::qa
Agar javac fail ho jaye, to kya JVM crash hui hai?
---
Nahi. `javac` compile karte waqt syntax ya type error ki wajah se fail hua hai, isliye usne koi `.class` file banayi hi nahi aur JVM ne program start hi nahi kiya. Compiler ka error padho, source fix karo, aur dobara compile karo.
:::
