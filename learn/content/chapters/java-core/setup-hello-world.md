---
title: Setup aur Hello World
slug: setup-hello-world
section: java-core
description: JDK 21 install karke ek program chalao jo ek line print kare, taaki pata chale ki tools sahi hain.
tags: [jdk, hello-world, setup]
template: concept
---

## Why it matters

Agar `javac` nahi milta, to `HelloCampus.java` se class file nahi banti. Class file ke bina aage ka koi chapter nahi chalega.

Aksar wajah yeh hoti hai ki JDK ka `bin` folder PATH pe nahi hota. PATH woh list hai jisme computer program dhoondhta hai. Kabhi terminal install se pehle khul chuka hota hai. Purani window nayi list nahi dekhti.

Interview mein teen cheezein poochte hain. JDK 21. Public class ka naam file ke naam jaisa, capital letters ke saath. Pehle `javac`, phir `java`.

Jo line screen pe chhapti hai, wahi proof hai. Sirf version number kaafi nahi.

## Definition

Hello World sabse chhota Java program hai. Woh ek line print karta hai. Us line se aap dekhte ho ki is machine pe JDK kaam karta hai. JDK ka matlab Java Development Kit hai. Usme compiler hota hai, jo aapki file check karke class file likhta hai. Usme woh program bhi hota hai jo class chalata hai.

Aap JDK 21 install karte ho. Phir ek file likhte ho. File ka naam class ke naam jaisa hota hai. Phir aap compile karte ho. Phir aap program chalate ho. Screen pe jo line aati hai, wahi kaam ho gaya.

Chhota example: file `HelloCampus.java` mein class `HelloCampus` hai. Woh `Hello, campus` print karti hai. Tools ke baad screen pe sirf yahi sentence hota hai.

## How it works

### Kya install karna hai

Aapko JDK chahiye, version 21. Do seedhi jagah hain. Adoptium pe Eclipse Temurin 21. Oracle ka JDK 21. Ek chuno. Teen install mat karo. Terminal khud sahi wala nahi chunega.

Installer ke baad naya terminal kholo. Purani window purana path pakde rehti hai.

`java -version` likho. `javac -version` likho. Dono ke jawab mein 21 aana chahiye.

Agar `java` chale aur `javac` na mile, to compiler path pe nahi hai. Code likhne se pehle yeh theek karo.

Agle chapter mein kit ke hisse ka naam hai. Aaj dono commands ka 21 kaafi hai.

IDE ek editor hai. Woh yahi commands aapke liye chala sakti hai. IntelliJ IDEA Community free hai aur kaafi hai. Visual Studio Code ke saath Extension Pack for Java bhi kaafi hai.

Button alag language nahi hai. Button fail ho to neeche wali terminal commands sach hain. IDE sundar ho, tab bhi ek baar haath se chalao.

### File aur do commands

Ek folder banao, jaise `java-practice`. Usme ek file rakho.

Public class ka naam aur file ka naam same hona chahiye. Capital letters bhi same hone chahiye. `HelloCampus` file `HelloCampus.java` mein rahegi. File save karo. Phir usi folder mein yeh do commands chalao.

```bash
javac HelloCampus.java
java HelloCampus
```

`javac` source padhta hai. Source aapki text file hai. Text theek ho to woh bagal mein `HelloCampus.class` likhta hai. `java HelloCampus` us class ko chalata hai.

Doosri command pe `.java` mat likho. `.class` bhi mat likho. Tool ko class ka naam chahiye.

Agar `javac` line number de, usi line pe jao. Semicolon bhoolna aam pehli galti hai. `string` ko chhote akshar mein likhna bhi aam hai. File ka naam class se alag hona bhi aam hai.

Java case-sensitive hai. `Main` aur `main` alag naam hain. Computer inhe ek nahi maanta.

### Run dabane pe IDE kya karti hai

Hara teer pehle file save karta hai. Phir `javac` chalata hai. Phir `java` chalata hai. Terminal jo text dikhati, teer wahi dikhata hai.

Teer fail ho to terminal panel padho. Typo ke liye JDK dobara mat utaro.

Asli job mein yeh yahan dikhega. Naya program start nahi hota. Pehla sawal yeh hota hai ki project compile hota hai ya nahi. Kaun sa button hara hai, yeh sawal nahi hai.

### Jab javac na mile

Pehle ek JDK 21 install karo. Phir PATH theek karo. Har change ke baad naya terminal kholo. Purani window purana path pakde rehti hai.

Windows pe aam folder `C:\Program Files\Eclipse Adoptium\jdk-21...` hota hai. Kabhi `C:\Program Files\Java\jdk-21` hota hai. Us folder ke andar `bin` hona chahiye. `bin` ke andar `javac.exe` hona chahiye.

1. Windows key dabao. "Environment Variables" dhoondo. "Edit environment variables for your account" kholo.
2. User variables mein New dabao. Naam: `JAVA_HOME`. Value: JDK folder. `bin` folder nahi.
3. `Path` edit karo. Nayi entry: `%JAVA_HOME%\bin`.
4. Har Command Prompt band karo. Naya kholo.
5. `javac -version` chalao. `java -version` chalao. Dono lines mein 21 hona chahiye.

macOS pe install aksar `/Library/Java/JavaVirtualMachines` ke andar hota hai. Terminal mein yeh chalao.

```bash
/usr/libexec/java_home -v 21
```

Agar yeh folder print kare, to `~/.zshrc` mein yeh do lines daalo. Phir naya Terminal kholo.

```bash
export JAVA_HOME=$(/usr/libexec/java_home -v 21)
export PATH="$JAVA_HOME/bin:$PATH"
```

Linux pe folder aksar `/usr/lib/jvm/java-21-openjdk-amd64` hota hai. Temurin ka directory `/usr/lib/jvm` ke andar bhi ho sakta hai. Wahi do `export` lines `~/.bashrc` mein daalo. `JAVA_HOME` us folder pe point kare. Phir naya terminal kholo. Dono `-version` commands se check karo.

Agar `java` chale aur `javac` na chale, to `JAVA_HOME/bin` ab bhi `PATH` mein nahi hai.

### javac aur java

Aapne dono install kiye. Yeh ek kaam ke do tarike nahi hain. `javac` class file banata hai. `java` use chalata hai.

JVM woh program hai jo class file chalata hai. Agle chapter mein iska poora kaam hai. Table mein wahi naam hai.

| | javac | java |
| --- | --- | --- |
| Kya hai | Compiler | Launcher jo JVM start karta hai |
| Syntax | `javac HelloCampus.java` | `java HelloCampus` |
| Kab use karo | Source ki har save ke baad | Jab class file ban chuki ho |
| Speed ya memory | Chhoti class file likh kar rukta hai | File load karke `main` chalata hai |
| Common pitfall | Typo, isliye nayi class file nahi | `.java` pass karna, ya kal ki class file |

Kaun sa chunoon? Ek nahi chunte. Pehle compile karo. Phir run karo. IDE ka button isi jodi ko bulata hai. Button fail ho to yeh do commands check hain.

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
