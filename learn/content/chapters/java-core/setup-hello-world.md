---
title: Setup aur Hello World
slug: setup-hello-world
section: java-core
description: JDK 21 install karo, PATH set karo, aur terminal se apna pehla Java program compile aur run karo.
tags: [jdk, hello-world, setup]
template: concept
---

## Why it matters

Day one pe lagbhag sabko ek hi issue aata hai: aap Java install karte ho, terminal kholte ho, `javac` type karte ho, aur saamne aata hai "command not found." Jab `javac` `PATH` mein na ho to kuch bhi compile nahi hota—na aapke practice programs aur na hi koi CI build.

Kisi IDE ya framework pe jaane se pehle terminal mein `java -version`, `javac -version`, aur ek chhota program chala kar dekh lena sabse fast tareeka hai confirm karne ka ki setup bilkul theek hai. Is course ke saare rules **JDK 21** maan kar chalte hain (**Java 25** baad mein `super()` ko first constructor statement rakhne aur `static main` / compact source files wale rules ko relax karta hai).

## Definition

**Hello World** sabse chhota runnable Java program hai—ek class, ek `main` method, aur ek printed line—jo prove karta hai ki aapka **JDK (Java Development Kit)** end-to-end kaam kar raha hai.

JDK mein aap roz do commands use karoge: **`javac`** (compiler jo `.java` source check karke `.class` file banata hai) aur **`java`** (launcher jo JVM start karke us `.class` file ko chalata hai).

## How it works

### JDK 21 ko PATH mein set karna

Kisi ek reliable source se **JDK 21** install karo—**Eclipse Temurin 21** (Adoptium) ya **Oracle JDK 21**. Install hone ke baad ek **naya terminal** kholo (purane terminal mein purana `PATH` atka rehta hai) aur dono commands chalao:

```bash
java -version
javac -version
```

Dono `21` dikhane chahiye. Ab dekho hota kya hai: kabhi-kabhi `java` chal jaata hai par `javac` "command not found" bolta hai. Iska matlab ya to sirf runtime installed hai, ya JDK ka `bin` folder `PATH` mein nahi hai:

- **Windows** pe `JAVA_HOME` mein JDK ka root folder set karo (`bin` nahi), Environment Variables ke `Path` mein `%JAVA_HOME%\bin` add karo, aur naya Command Prompt kholo.
- **macOS** pe `~/.zshrc` mein `export JAVA_HOME=$(/usr/libexec/java_home -v 21)` aur `export PATH="$JAVA_HOME/bin:$PATH"` add karke naya Terminal kholo.
- **Linux** pe wahi do `export` lines `~/.bashrc` mein daalo, jahan `JAVA_HOME` aapke `/usr/lib/jvm/...` JDK 21 folder ko point kare.

### Filename rule aur do-step run

Java mein `public class` ka naam aur `.java` file ka naam **har letter aur capital/small case ke saath exact match** hona chahiye. Agar `public class HelloCampus` likha hai, to file `HelloCampus.java` hi honi chahiye—`hellocampus.java` nahi chalegi.

Save karne ke baad standard workflow do steps ka hai (Java 11+ mein single-file shortcut bhi hai, neeche dekho):

```bash
javac HelloCampus.java
java HelloCampus
```

Agar code mein koi error nahi hai, to `javac` chupchaap `HelloCampus.class` bana dega. Phir `java HelloCampus` use chalata hai—dhyaan rahe `java` ke saath `.class` kabhi nahi lagana (`java HelloCampus.class` error deta hai). **Java 11** se single-file program ke liye `java HelloCampus.java` likhna bhi bilkul valid hai: `java` source ko seedha memory mein compile karke bina disk par `.class` likhe run kar deta hai. Phir bhi hum `javac` + `java` wala do-step workflow seekhte hain kyunki multi-file projects aur build tools hamesha pehle `.class` bytecode banate hain.

### `javac` vs `java`

| | javac | java |
| --- | --- | --- |
| Kya hai | Java compiler | Launcher jo JVM start karta hai |
| Command | `javac HelloCampus.java` | `java HelloCampus` |
| Kab use karo | `.java` save karne ke baad | `javac` se `.class` banne ke baad |
| Kaam | `.class` bytecode likh ke rukta hai | `.class` load karke `main` chalata hai |
| Common pitfall | Typo ki wajah se `.class` na banna | `.class` lagana ya purani `.class` chalana |

## Example

Pehle ek single-line health check program compile aur run karo.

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

`public class HelloCampus` `HelloCampus.java` se match karta hai, aur `main` entry point hai.

Ab do `println` statements ke saath sequential execution check karo.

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

Statements upar se neeche chalte hain, aur har `println` apni line end karta hai.

### Khud try karo

Aap `"Hello, campus"` ko `"Hello, Pune"` karte ho, file save karte ho, aur bina `javac` chalaye seedha `java HelloCampus` run karte ho. Kya print hoga?

:::answer
Ab bhi `Hello, campus` hi print hoga, kyunki `java` pichhle compile se bani `HelloCampus.class` file chalata hai. Save karke pehle `javac HelloCampus.java` chalao, phir `java HelloCampus`.
:::

## Common mistakes

- `public class Hello` ko `hello.java` mein save karne par compile error aata hai kyunki Java case-sensitive hai.
- `.java` edit karke bina recompile kiye seedha `java` chalane par purani `.class` file hi chalti rehti hai.
- Terminal mein `javac` fail ho raha ho aur aap IDE ke Run button pe bharosa karo, to `PATH` ya `JAVA_HOME` ka asli issue chhup jaata hai.
- `java HelloCampus.class` chalana fail hota hai; `java` ko sirf class name `HelloCampus` pass karo.

## Summary

- Hello World prove karta hai ki **JDK 21** aapki machine pe code compile aur run kar sakta hai.
- `JAVA_HOME` aur `PATH` set karne ke baad naye terminal mein `java -version` aur `javac -version` dono check karo.
- `public class` aur `.java` filename **character for character (case ke saath)** match hone chahiye.
- Standard workflow: pehle `javac FileName.java` se `.class` banao, phir `java FileName` se chalao (Java 11+ single-file shortcut: `java FileName.java`).
- Har edit ke baad `javac` dubara chalao taaki purani `.class` file na chale.

## Practice

1. `java -version` `21` dikhata hai, par `javac` "command not found" bolta hai. Kya toota hai, aur kya VS Code reinstall karne se yeh theek hoga?

:::answer
Ya to JDK ka `bin` folder `PATH` mein nahi hai, ya sirf runtime (poora JDK nahi) installed hai. VS Code reinstall karne se `javac` nahi aayega—JDK 21 install karo, `bin` ko `PATH` mein add karo, aur naya terminal khol kar verify karo.
:::

## Interview Q&A

:::qa
JDK sahi se install hai iska sabse chhota proof kya hai?
---
Ek `.java` file ko `javac FileName.java` se compile karna aur `java FileName` se ek line print karwana. `-version` install dikhata hai, jabki program run hona compilation aur execution dono prove karta hai.
:::

:::qa
File name aur public class name match hona kyun zaroori hai?
---
Compiler `public class Name` ko seedha `Name.java` se map karta hai (exact capitalization ke saath) taaki multi-file projects mein public types aasani se mil sakein.
:::

:::qa
javac aur java command mein kya farak hai?
---
`javac` `.java` source ko `.class` bytecode mein compile karta hai, jabki `java` JVM start karke class chalata hai. Standard two-step workflow mein `javac` ko `.java` file aur `java` ko sirf class name (kabhi `.class` nahi) dete hain—halanki Java 11 ke baad single-file program ko `java FileName.java` se seedha memory mein compile aur run bhi kar sakte hain.
:::

:::qa
println ka text badalne ke baad bhi purana output kyun aa raha hai?
---
Kyunki aapne recompile nahi kiya. `java` pichhle successful `javac` se bani `.class` file chalata hai, isliye edit save karke `javac` dubara chalao.
:::

### Interview me ye bolo:

- "`javac HelloCampus.java` source file se `.class` bytecode banata hai, aur `java HelloCampus` bina `.class` likhe class name se JVM start karta hai."
- "Agar class `public` hai, to class ka naam aur `.java` file ka naam case-sensitive exact match hona zaroori hai."
- "Java 11 ke baad single-file program ko `java HelloCampus.java` se seedha memory mein compile aur run bhi kiya ja sakta hai."
