---
title: Setup aur Hello World
slug: setup-hello-world
section: java-core
description: JDK 21 install karke ek program chalao jo ek line print kare, taaki pata chale ki tools sahi hain.
tags: [jdk, hello-world, setup]
template: concept
---

## Why it matters

Agar aapke terminal mein `javac` nahi milta, to `HelloCampus.java` se `.class` file nahi banegi—aur uske bina aage ka koi bhi chapter nahi chalega.

Aksar iski wajah yeh hoti hai ki JDK ka `bin` folder aapke `PATH` (woh list jahan computer commands dhoondhta hai) mein nahi hota, ya aapne install karne se pehle se khula purana terminal use kiya hota hai.

Interview mein teen cheezein alag se poochte hain: **JDK 21** ready hona, `public class` ka naam file ke naam se exact match hona (capital letters ke saath), aur pehle `javac` phir `java` chalana. Screen pe ek line print hona hi asli proof hai—sirf version number dekh lena kaafi nahi hai.

## Definition

**Hello World** sabse chhota working Java program hai jo sirf ek line print karta hai, taaki verify ho sake ki aapke system pe **JDK (Java Development Kit)** sahi kaam kar raha hai. JDK mein **compiler** (`javac`, jo code check karke `.class` file banata hai) aur **launcher** (`java`, jo us class ko chalata hai) dono hote hain.

Aap JDK 21 install karte ho, ek `.java` file banate ho jiska naam uski `public class` se match karta ho, use compile karte ho, aur run karte ho. Screen pe output aane ka matlab hai ki aapka setup ready hai.

Chhota example: `HelloCampus.java` mein `public class HelloCampus` hai jo `Hello, campus` print karti hai. Compile aur run ke baad screen pe sirf yahi sentence aata hai.

## How it works

### Kya install karna hai

**JDK 21** kisi ek trusted jagah se install karo—chahe **Eclipse Temurin 21** (Adoptium se) ya **Oracle JDK 21**. Sirf ek hi install karo, taaki multiple versions terminal ko confuse na karein.

Install ke baad ek **bilkul naya terminal** kholo (purani window purana `PATH` rakhti hai) aur `java -version` wa `javac -version` chalao. Dono mein 21 dikhna chahiye. Agar `java` chale aur `javac` na mile, to JDK ka `bin` folder `PATH` mein missing hai—code likhne se pehle use theek karo.

Aap ek IDE (code editor jo yahi commands chalata hai) bhi use kar sakte ho, jaise **IntelliJ IDEA Community** ya **VS Code** (*Extension Pack for Java* ke saath). Yaad rakho ki IDE ka Run button koi alag jaadu nahi hai—woh peeche `javac` aur `java` hi chalata hai, isliye ek baar terminal mein haath se chalana zaroori hai.

### File aur do commands

Ek folder banao (jaise `java-practice`) aur usmein apni `.java` file rakho. `public class` ka naam aur file ka naam **exact match** hona chahiye, capital letters ke saath: `public class HelloCampus` sirf `HelloCampus.java` mein hi rahegi.

File save karke usi folder mein yeh do commands chalao:

```bash
javac HelloCampus.java
java HelloCampus
```

`javac` aapki source file padhta hai aur agar koi syntax ya type error nahi hai, to bagal mein `HelloCampus.class` bana deta hai. Uske baad `java HelloCampus` us compiled class ko chalata hai. Dhyaan rahe: doosri command mein `.java` ya `.class` mat likhna—`java` ko sirf class ka naam chahiye.

Agar `javac` kisi line number pe error dikhaye, to usi line pe common galtiyan check karo: missing semicolon `;`, `String` ki jagah lowercase `string`, ya file aur class ka naam alag hona. Java case-sensitive hai, isliye `Main` aur `main` do bilkul alag naam hain.

### Run dabane pe IDE kya karti hai

Jab aap IDE mein green Run button dabate ho, to woh pehle file save karta hai, phir `javac` aur phir `java` chalata hai—aur wahi output dikhata hai jo terminal mein aata. Agar Run button fail ho, to ek chhoti typo ke liye JDK dobara install karne ke bajaye terminal error line padho.

Asli job mein yeh yahan dikhega: jab koi nayi service start nahi hoti, to pehla sawaal hamesha yeh hota hai ki project compile ho raha hai ya nahi—button ka colour nahi.

### Jab javac na mile

JDK 21 install karne ke baad `bin` folder ko `PATH` mein jodo, aur har change ke baad naya terminal kholo.

**Windows** pe JDK aksar `C:\Program Files\Eclipse Adoptium\jdk-21...` ya `C:\Program Files\Java\jdk-21` mein hota hai, aur uske andar `bin` folder mein `javac.exe` hona chahiye:

1. Windows key dabakar **"Environment Variables"** search karo aur **"Edit environment variables for your account"** kholo.
2. **User variables** mein **New** dabao: Name `JAVA_HOME` rakho aur Value mein JDK folder do (`bin` folder nahi).
3. `Path` ko edit karke `%JAVA_HOME%\bin` add karo.
4. Saare Command Prompt band karke naya kholo aur `javac -version` wa `java -version` check karo—dono mein 21 aana chahiye.

**macOS** pe JDK `/Library/Java/JavaVirtualMachines` mein rehta hai. Terminal mein `/usr/libexec/java_home -v 21` chalao; agar path print ho, to `~/.zshrc` mein yeh do lines daalkar naya Terminal kholo:

```bash
export JAVA_HOME=$(/usr/libexec/java_home -v 21)
export PATH="$JAVA_HOME/bin:$PATH"
```

**Linux** pe folder aksar `/usr/lib/jvm/java-21-openjdk-amd64` (ya `/usr/lib/jvm` ke andar Temurin folder) hota hai. Yahi do `export` lines `~/.bashrc` mein daalo jahan `JAVA_HOME` us folder pe point kare, phir naya terminal kholkar dono `-version` commands check karo.

### javac aur java

Bhale hi dono ek saath install hote hain, `javac` aur `java` alag-alag kaam karte hain: `javac` aapke source code ko `.class` file mein compile karta hai, aur `java` **JVM** (runtime jo `.class` file chalata hai, agle chapter mein detail hai) ko start karta hai.

| | javac | java |
| --- | --- | --- |
| Kya hai | Compiler | Launcher jo JVM start karta hai |
| Syntax | `javac HelloCampus.java` | `java HelloCampus` |
| Kab use karo | Source ki har save ke baad | Jab class file ban chuki ho |
| Speed ya memory | Chhoti class file likh kar rukta hai | File load karke `main` chalata hai |
| Common pitfall | Typo, isliye nayi class file nahi | `.java` pass karna, ya kal ki class file |

Kaun sa chunoon? Dono mein se ek nahi chunte—hamesha **pehle compile, phir run**. IDE ka Run button bhi yahi pair chalata hai, aur jab IDE atak jaaye to terminal ke yeh do commands hi asli check hain.

## Example

Maan lo aap lab mein ho, screen khali hai, aur aap bas ek sentence print karke dekhna chahte ho ki JDK aapki file ko compile aur run kar paa raha hai.

Pehle output guess karo: yeh program sirf ek greeting print karta hai aur kuch nahi.

```java HelloCampus.java run
public class HelloCampus {
    public static void main(String[] args) {
        // The first line a new JDK should print
        System.out.println("Hello, campus");
    }
}
```

**Expected output**

```output
Hello, campus
```

Line by line dekho: `public class HelloCampus` program ka naam hai, jo file ke naam (`HelloCampus.java`) se bilkul match hona chahiye. `main` woh entry-point method hai jise launcher dhoondhta hai, aur quotes ke andar likha text bina kisi extra calculation ke screen pe print ho jaata hai.

Agar aap quotes ke andar ka text badal kar dobara compile karna bhool jaate ho, to purani `.class` file purana hi sentence print karti rahegi—isliye har edit ke baad pehle compile karo, phir run karo.

Doosri file check karti hai ki do `println` statements order mein print hoti hain ya nahi. Guess karo upar kaun si line aayegi.

```java ReadyCheck.java run
public class ReadyCheck {
    public static void main(String[] args) {
        // Two lines mean the tools ran the whole file
        System.out.println("JDK is on this machine");
        System.out.println("First program ran");
    }
}
```

**Expected output**

```output
JDK is on this machine
First program ran
```

Pehla `println` apni line khatam karta hai aur phir doosra shuru hota hai—screen pe lines ka order file mein likhe order ke bilkul barabar hota hai.

### Khud try karo

`Hello, campus` ko apne sheher ke naam se badlo, dobara compile karo, aur run karo. Agar purani greeting ab bhi dikhe to kya karna hoga?

:::answer
File save karo, `javac HelloCampus.java` dobara chalao, aur phir `java HelloCampus` chalao. Kyunki `java` compiled `.class` file ko chalata hai, source edit karke compile na karne par purani `.class` file hi chalti rehti hai.
:::

## Common mistakes

- `java HelloCampus.java` ko error samajh lena: Java 11 ke baad se ek single file ko seedha chalana legal hai, lekin yeh sirf ek shortcut hai; asli workflow `javac` ke baad `java` hi rehta hai kyunki real projects mein kai files hoti hain.
- `public class Hello` ko `hello.java` naam se save karna: Java case-sensitive hai, isliye capital letters naam ka hissa hain aur file ka naam exact match hona chahiye.
- Terminal mein `javac` na hone par bhi IDE ke Run button pe bharosa karna: agar terminal compile nahi kar paa raha, to IDE sirf aapke broken `PATH` ya JDK setup ko chhupa raha hai.
- Source edit karke bina recompile kiye `java` chalana: purani `.class` file mein abhi bhi purana code hi hota hai.

## Summary

- **Proof:** Hello World ek printed line hai jo prove karti hai ki JDK 21 aapki machine pe file ko compile aur run kar sakta hai.
- **Kit:** Ek JDK 21 install karo aur naye terminal mein `java -version` wa `javac -version` dono check karo—dono 21 dikhane chahiye.
- **Editor:** IDE peeche wahi tools chalata hai, isliye jab Run button fail ho to terminal hi aapka ground-truth check hai.
- **Names:** `public class` ka naam aur `.java` file ka naam capital letters samet exact match hone chahiye.
- **Commands:** `javac HelloCampus.java` `.class` file banata hai, aur `java HelloCampus` use chalata hai.

Agle chapter mein aap dekhoge ki yeh dono commands ek doosre ko kya pass karti hain: aapka `.java` source beech ke **bytecode** mein badalta hai, aur **JVM** us bytecode ko chalata hai.

## Practice

1. `java -version` 21 dikhata hai, lekin `javac` nahi mil raha. Kya toota hai, aur kya karne se madad nahi milegi?

:::answer
Ya to JDK ka `bin` folder aapke `PATH` mein nahi hai, ya sirf runtime installed hai (poora JDK nahi)—isliye Hello World compile nahi ho sakta. Code editor dobara install karne se `javac` nahi aayega; JDK 21 install karo, `bin` folder ko `PATH` mein jodo, naya terminal kholo, aur dono commands mein 21 verify karo.
:::

2. File ka naam `HelloCampus.java` hai, andar `public class Hellocampus` likha hai, aur `javac` error de raha hai. Kya rename karoge?

:::answer
Class aur file ke naam ko capital letters samet exact match karo—ya to class ko `HelloCampus` kar do, ya file ko `Hellocampus.java` naam de do. Java alag capitalization ko bilkul alag naam maanti hai, isliye dono match hone ke baad dobara compile karo.
:::

## Interview Q&A

:::qa
JDK sahi install hai, iska sabse chhota proof kya hai?
---
Ek program jo compile ho kar ek line print kare: `javac FileName.java` safal hona chahiye aur `java FileName` aapka likha text print kare. `-version` sirf 21 installed hona dikhata hai, jabki printed line prove karti hai ki compile aur run dono kaam kar rahe hain.
:::

:::qa
File ka naam public class se kyun match hona chahiye?
---
Compiler `public class` ke naam se hi decide karta hai ki use kaun si `.java` file chahiye, isliye `public class HelloCampus` exact capitalization ke saath `HelloCampus.java` mein hi honi chahiye. Seekhte waqt ek file mein ek `public class` rakhna is match ko saaf rakhta hai.
:::

:::qa
Command line pe javac aur java mein kya farak hai?
---
`javac` aapka `.java` source padh kar errors na hone par `.class` file banata hai, jabki `java` JVM start karke us compiled class ko chalata hai. `javac` ko `.java` file ka naam dete hain aur `java` ko sirf class ka naam (bina `.class` ke)—IDE ka Run button bhi yahi pair chalata hai.
:::

:::qa
IDE error dikhaye aur terminal compile kar de, to kis pe bharosa karein?
---
Terminal pe bharosa karo. IDE kisi purane JDK pe point kar raha ho sakta hai ya file save na hui ho, jabki saved file pe `javac` chalana hi ground truth hai. Terminal mein compile hone ke baad IDE ko usi JDK 21 pe point kar do.
:::

:::qa
String badli aur purana text ab bhi print ho raha hai—kyun?
---
Aapki `.java` source file badli hai, `.class` file nahi—`java` hamesha aakhri successful compile wali `.class` file chalata hai. File save karo, `javac` dobara chalao taaki nayi `.class` file bane, aur phir `java` chalao.
:::
