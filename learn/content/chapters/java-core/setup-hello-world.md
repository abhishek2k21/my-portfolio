---
title: Setup aur Hello World
slug: setup-hello-world
section: java-core
description: JDK 21 install karo, editor kholo, aur ek line print karne wala program chalao. Woh line proof hai ki tools chal rahe hain.
tags: [jdk, hello-world, setup]
template: concept
---

## Why it matters

Agar `javac` nahi milta, to `HelloCampus.java` class file nahi banegi, aur aage ka har chapter atak jayega. Aam wajah yeh hai ki JDK ka `bin` folder PATH pe nahi hai, ya terminal install se pehle khula tha. Interviewer JDK 21, public class ka file naam, aur do-step `javac` phir `java` sunta hai. Printed line proof hai. Sirf version string proof nahi hai.

## Definition

Hello World sabse chhota Java program hai jo ek line print karta hai, taaki aap prove kar sako ki is machine pe JDK kaam karta hai. Aap JDK 21 install karte ho, ek file likhte ho jiska naam class se milta hai, compile karte ho, aur chalate ho. Jo line dikhti hai, wahi jeet hai.

Naye hostel room ka pehla bulb socho. Abhi sajaawat nahi. Aap switch dabate ho. Bulb jala to wiring zinda hai. Andhera raha to pehle wiring theek karo, pankha baad mein. Hello World wahi bulb hai.

Chhota example: file `HelloCampus.java` mein class `HelloCampus` hai aur woh `Hello, campus` print karti hai. Tools ke baad wahi sentence output hai.

## How it works

### Kya install karna hai

Aapko JDK chahiye, Java Development Kit, version 21. JDK ke andar compiler hai aur woh program hai jo class chalata hai. Do seedhi jagah hain: Adoptium se Eclipse Temurin 21, aur Oracle ka JDK 21. Ek chuno. Teen install karke ummeed mat rakho ki terminal khud guess kare.

Installer ke baad naya terminal kholo. Purani window purana path pakde rehti hai. `java -version` aur `javac -version` likho. Dono mein 21 aana chahiye. Agar `java` chale aur `javac` na mile, compiler path pe nahi hai. Code se pehle yeh theek karo. Agle chapter mein kit ke hisse ka naam hai. Aaj dono commands ka jawab kaafi hai.

IDE ek editor hai jo yahi commands aapke liye chala sakta hai. IntelliJ IDEA Community free hai aur kaafi hai. Visual Studio Code aur Extension Pack for Java bhi kaafi hai. Buttons alag language nahi hain. Button fail ho to neeche wali terminal commands sach hain. Ek baar haath se chalao, chahe IDE sundar ho.

### File aur do commands

Ek folder banao, jaise `java-practice`, aur usme ek file rakho. Public class ka naam aur file ka naam same hona chahiye, capitals ke saath. `HelloCampus` file `HelloCampus.java` mein rahegi. Save karo. Phir usi folder mein:

```bash
javac HelloCampus.java
java HelloCampus
```

`javac` source padhta hai aur text theek ho to bagal mein `HelloCampus.class` likhta hai. `java HelloCampus` us class ko chalata hai. Doosri command pe `.java` ya `.class` mat likho. Tool ko class ka naam chahiye.

Agar `javac` line number de, usi line pe jao. Semicolon bhoolna, `string` ko chhote akshar mein likhna, ya file ka naam class se alag hona, yeh pehli galti hoti hai. Java case-sensitive hai. `Main` aur `main` alag hain.

### Run dabane pe IDE kya karti hai

Hara teer file save karta hai, `javac` chalata hai, phir `java`, aur wahi text dikhata hai jo terminal dikhati. Teer fail ho to terminal panel padho. Typo ke liye JDK dobara mat utaro. Asli job mein yeh yahan dikhega: service start nahi hoti, aur pehla sawal yeh hota hai ki project compile hota hai ya nahi, yeh nahi ki kaun sa button hara hai.

### Jab javac na mile

Pehle ek JDK 21 install karo. Phir PATH theek karo. Har change ke baad naya terminal kholo. Purani window purana path pakde rehti hai.

Windows pe aam folder `C:\Program Files\Eclipse Adoptium\jdk-21...` ya `C:\Program Files\Java\jdk-21` hota hai. Us folder ke andar `bin` hona chahiye, aur usme `javac.exe`.

1. Windows key dabao, "Environment Variables" dhoondo, aur "Edit environment variables for your account" kholo.
2. User variables mein New. Naam: `JAVA_HOME`. Value: JDK folder, `bin` nahi.
3. `Path` edit karo. Nayi entry: `%JAVA_HOME%\bin`.
4. Har Command Prompt band karke naya kholo.
5. `javac -version` aur `java -version` chalao. Dono lines mein 21 hona chahiye.

macOS pe install aksar `/Library/Java/JavaVirtualMachines` ke andar hota hai. Terminal mein:

```bash
/usr/libexec/java_home -v 21
```

Agar yeh folder print kare, to `~/.zshrc` mein yeh do lines daalo, phir naya Terminal kholo:

```bash
export JAVA_HOME=$(/usr/libexec/java_home -v 21)
export PATH="$JAVA_HOME/bin:$PATH"
```

Linux pe folder aksar `/usr/lib/jvm/java-21-openjdk-amd64` hota hai, ya Temurin ka directory `/usr/lib/jvm` ke andar. Wahi do `export` lines `~/.bashrc` mein daalo, `JAVA_HOME` us folder pe, phir naya terminal. Dono `-version` commands se check karo. Agar `java` chale aur `javac` na chale, to `JAVA_HOME/bin` ab bhi `PATH` mein nahi hai.

### javac aur java

Aapne dono install kiye. Yeh ek kaam ke do tarike nahi hain.

| | javac | java |
| --- | --- | --- |
| Kya hai | Compiler | Launcher jo JVM start karta hai |
| Syntax | `javac HelloCampus.java` | `java HelloCampus` |
| Kab use karo | Source ki har save ke baad | Jab class file ban chuki ho |
| Speed ya memory | Chhoti class file likh kar rukta hai | File load karke `main` chalata hai |
| Common pitfall | Typo, isliye nayi class file nahi | `.java` pass karna, ya kal ki class file |

Kaun sa chunoon? Ek nahi chunte. Pehle compile, phir run. IDE ka button isi jodi ko bulata hai. Button fail ho to yeh do commands check hain.

## Example

Aap lab mein ho. Screen khali hai. Aap ek sentence chahte ho jo prove kare ki kit ne sun liya.

Output guess karo. Program ek greeting print karta hai, aur kuch nahi.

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

Line se line. `public class HelloCampus` program ka naam hai aur file se milna chahiye. `main` woh method hai jise runtime dhundhti hai. Quotes ke andar ka text wahi hai jo dikhta hai. Koi hisaab nahi. Quotes badal kar compile bhool gaye to purani class file purana sentence print karti rahegi. Har edit ke baad compile, phir run.

Doosri file check karti hai ki do lines dono aati hain. Phir guess karo: upar kaun sa sentence hai?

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

Pehla `println` apni line khatam karta hai, phir doosra shuru hota hai. Screen pe order file ka order hai. Doosre program ka poora sabak yahi hai.

### Khud try karo

`Hello, campus` ko apne sheher se badlo, phir se compile karo, aur chalao. Purani greeting ab bhi dikhe to kya karna hai?

:::answer
File save karo, `javac HelloCampus.java` phir se chalao, phir `java HelloCampus`. Jo cheez chalti hai woh class file hai. Source edit karke compile na karo to purani class file wahi rehti hai, isliye purani greeting rukti hai.
:::

## Common mistakes

- `java HelloCampus.java` ko galti samajhna. Java 11 se yeh single-file launch legal hai. Yeh ek file ka shortcut hai. Asli path ab bhi `javac`, phir `java HelloCampus` hai, kyunki asal program mein ek se zyada file hoti hai.
- Public class `Hello` ko `hello.java` mein save karna. Capital naam ka hissa hai, aur file match karni chahiye.
- IDE ke teer pe bharosa jab terminal mein `javac` hi nahi. Terminal compile na kare to button setup ki galti chhupa raha hai.
- Source edit karke bina compile run karna. Purani `.class` file mein purana text hai.

## Summary

- **Proof.** Hello World ek printed line hai jo dikhati hai ki JDK 21 aapki file compile aur run kar sakta hai.
- **Kit.** Ek JDK 21 install karo, phir naye terminal mein `java -version` aur `javac -version` dekho. Dono 21 kahen.
- **Editor.** IDE wahi tools bulati hai. Button fail ho to terminal check hai.
- **Naam.** Public class ka naam aur file ka naam milte hain, capitals ke saath.
- **Commands.** `javac HelloCampus.java` class file banati hai. `java HelloCampus` use chalati hai.

Aage aap dekho ge ki yeh do commands ek doosre ko kya deti hain: source, bytecode, aur JVM. Greeting reh sakti hai. Naya idea pipeline hai.

## Practice

1. `java -version` 21 dikhata hai, aur `javac` nahi milta. Kya toota hai, aur kya madad nahi karega?

:::answer
Compiler path pe nahi hai, ya install mein woh aaya hi nahi. Hello World compile nahi hoga. Editor dobara utarne se `javac` nahi aata. JDK 21 install karo, naya terminal kholo, aur dono commands mein 21 dekho, uske baad class likho.
:::

2. File `HelloCampus.java` hai, andar `public class Hellocampus` hai, aur `javac` complaint karta hai. Kya rename karoge?

:::answer
Class aur file ko same banao, capitals ke saath. Ya class ko `HelloCampus` karo, ya file ko `Hellocampus` se milao. Java in spellings ko alag naam maanti hai. Naam mil jaayein to phir se compile karo.
:::

## Interview Q&A

:::qa
JDK sahi install hai, iska sabse chhota proof kya hai?
---
Ek program jo ek line print kare. `javac FileName.java` safal ho, phir `java FileName` wahi line dikhaye jo aapne likhi. Version number mein 21 hona kahani ko sahara deta hai. Printed line proof hai ki compile aur run dono hue.
:::

:::qa
File ka naam public class se kyun milna chahiye?
---
Compiler public class ke naam se faisla karta hai ki use kaun si file chahiye. `public class HelloCampus` file `HelloCampus.java` mein rahegi. Alag capital alag naam hai. Seekhte waqt ek file mein ek public class rakho, taaki match saaf dikhe.
:::

:::qa
Command line pe javac aur java mein farak kya hai?
---
`javac` source padhta hai aur rules poore hon to `.class` file likhta hai. `java` us class ko chalata hai. `javac` ko file ka naam dete ho. `java` ko class ka naam dete ho, `.class` ke bina. IDE ka Run isi jodi ko bulata hai.
:::

:::qa
IDE error dikhaye aur terminal compile kar de. Kis pe bharosa?
---
Pehle hafte terminal pe bharosa karo. IDE purane JDK pe point kar rahi ho sakti hai, ya file save nahi hui. Saved file pe `javac` sach hai. Woh chal jaaye to IDE ko wahi JDK 21 dikhao. Teer shortcut hai, doosri language nahi.
:::

:::qa
String badli aur purana text ab bhi print ho raha hai. Kyun?
---
Source badla, class file nahi badli. `java` aakhri safal compile ki class file chalata hai. Save karo, `javac` phir se chalao, phir `java`. Compile chhodo to aap kal ka program dekh rahe ho.
:::
