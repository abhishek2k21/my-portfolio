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

Aap lab mein ho. Screen khali hai. Aap ek sentence chahte ho. Woh sentence dikhaye ki kit ne aapki file sun li.

Output guess karo. Program ek greeting print karta hai. Aur kuch nahi.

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

Line se line padho. `public class HelloCampus` program ka naam hai. Yeh naam file se milna chahiye. `main` woh method hai jise chalane wala program dhundhta hai. Quotes ke andar ka text wahi hai jo dikhta hai. Koi hisaab nahi hota.

Quotes badal kar compile bhool gaye to purani class file purana sentence print karti rahegi. Har edit ke baad compile karo. Phir run karo.

Doosri file check karti hai ki do lines dono aati hain. Phir guess karo. Upar kaun sa sentence hai?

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

Pehla `println` apni line khatam karta hai. Phir doosra shuru hota hai. Screen pe order file ka order hai. Doosre program ka poora sabak yahi hai.

### Khud try karo

`Hello, campus` ko apne sheher se badlo. Phir se compile karo. Phir chalao. Purani greeting ab bhi dikhe to kya karna hai?

:::answer
File save karo. `javac HelloCampus.java` phir se chalao. Phir `java HelloCampus` chalao. Jo cheez chalti hai woh class file hai. Source edit karke compile na karo to purani class file wahi rehti hai. Isliye purani greeting rukti hai.
:::

## Common mistakes

- `java HelloCampus.java` ko galti samajhna. Java 11 se yeh single-file launch legal hai. Yeh ek file ka shortcut hai. Asli path ab bhi `javac` hai, phir `java HelloCampus`. Asal program mein ek se zyada file hoti hai.
- Public class `Hello` ko `hello.java` mein save karna. Capital naam ka hissa hai. File match karni chahiye.
- IDE ke teer pe bharosa karna jab terminal mein `javac` hi nahi. Terminal compile na kare to button setup ki galti chhupa raha hai.
- Source edit karke bina compile run karna. Purani `.class` file mein purana text hai.

## Summary

- **Proof.** Hello World ek printed line hai. Woh dikhati hai ki JDK 21 aapki file compile aur run kar sakta hai.
- **Kit.** Ek JDK 21 install karo. Naye terminal mein `java -version` aur `javac -version` dekho. Dono 21 kahen.
- **Editor.** IDE wahi tools bulati hai. Button fail ho to terminal check hai.
- **Naam.** Public class ka naam aur file ka naam milte hain. Capital letters bhi milte hain.
- **Commands.** `javac HelloCampus.java` class file banati hai. `java HelloCampus` use chalati hai.

Aage aap dekho ge ki yeh do commands ek doosre ko kya deti hain. Source aapki file hai. Bytecode beech ki file hai jo compiler likhta hai. JVM woh program hai jo use chalata hai. Greeting reh sakti hai. Agle chapter mein yahi flow hai.

## Practice

1. `java -version` 21 dikhata hai, aur `javac` nahi milta. Kya toota hai, aur kya madad nahi karega?

:::answer
Compiler path pe nahi hai, ya install mein woh aaya hi nahi. Hello World compile nahi hoga. Editor dobara utarne se `javac` nahi aata. JDK 21 install karo. Naya terminal kholo. Dono commands mein 21 dekho. Uske baad class likho.
:::

2. File `HelloCampus.java` hai, andar `public class Hellocampus` hai, aur `javac` complaint karta hai. Kya rename karoge?

:::answer
Class aur file ko same banao, capital letters ke saath. Ya class ko `HelloCampus` karo. Ya file ko `Hellocampus` se milao. Java in spellings ko alag naam maanti hai. Naam mil jaayein to phir se compile karo.
:::

## Interview Q&A

:::qa
JDK sahi install hai, iska sabse chhota proof kya hai?
---
Ek program jo ek line print kare. `javac FileName.java` safal ho. Phir `java FileName` wahi line dikhaye jo aapne likhi. Version number mein 21 hona kahani ko sahara deta hai. Printed line proof hai ki compile aur run dono hue.
:::

:::qa
File ka naam public class se kyun milna chahiye?
---
Compiler public class ke naam se faisla karta hai ki use kaun si file chahiye. `public class HelloCampus` file `HelloCampus.java` mein rahegi. Alag capital alag naam hai. Seekhte waqt ek file mein ek public class rakho, taaki match saaf dikhe.
:::

:::qa
Command line pe javac aur java mein farak kya hai?
---
`javac` source padhta hai. Rules poore hon to woh `.class` file likhta hai. `java` us class ko chalata hai. `javac` ko file ka naam dete ho. `java` ko class ka naam dete ho, `.class` ke bina. IDE ka Run isi jodi ko bulata hai.
:::

:::qa
IDE error dikhaye aur terminal compile kar de. Kis pe bharosa?
---
Pehle hafte terminal pe bharosa karo. IDE purane JDK pe point kar rahi ho sakti hai. Ya file save nahi hui. Saved file pe `javac` sach hai. Woh chal jaaye to IDE ko wahi JDK 21 dikhao. Teer shortcut hai. Doosri language nahi.
:::

:::qa
String badli aur purana text ab bhi print ho raha hai. Kyun?
---
Source badla. Class file nahi badli. `java` aakhri safal compile ki class file chalata hai. Save karo. `javac` phir se chalao. Phir `java` chalao. Compile chhodo to aap kal ka program dekh rahe ho.
:::
