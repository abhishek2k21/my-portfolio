---
title: Setup aur Hello World
slug: setup-hello-world
section: java-core
description: JDK 21 install karo, PATH set karo, aur terminal se apna pehla Java program compile aur run karo.
tags: [jdk, hello-world, setup]
template: concept
---

## Why it matters

Agar terminal mein `javac` nahi mil raha, to kuch bhi compile nahi hoga—aur aage ka har chapter atak jayega. Aksar iski wajah hoti hai ki JDK ka `bin` folder `PATH` mein nahi hai, ya install ke baad purana terminal hi khula hua hai.

Asli job mein yeh yahan dikhega: jab naye laptop ya CI build pe project fail hota hai, to `javac -version`, `java -version`, aur class-filename match check karna hamesha pehla step hota hai.

## Definition

**Hello World** sabse chhota runnable Java program hai: yeh ek line print karke prove karta hai ki aapka **JDK (Java Development Kit)** end-to-end kaam kar raha hai.

JDK do main commands deta hai:
- **`javac`** — compiler jo `.java` source check karke `.class` file banata hai.
- **`java`** — launcher jo JVM start karke us `.class` file ko run karta hai.

## How it works

### 1. JDK 21 Install aur Verify Karna

Ek reliable source se **JDK 21** install karo—**Eclipse Temurin 21** (Adoptium) ya **Oracle JDK 21**. Phir ek **naya terminal** kholo (purane terminal mein purana `PATH` rehta hai) aur chalao:

```bash
java -version
javac -version
```

Dono `21` dikhane chahiye. Agar `java` chale par `javac` "command not found" bole, to JDK ka `bin` folder `PATH` mein add karo:
- **Windows:** `JAVA_HOME` mein JDK ka root folder set karo (`bin` nahi), `Path` mein `%JAVA_HOME%\bin` add karo, aur naya Command Prompt kholo.
- **macOS:** `~/.zshrc` mein `export JAVA_HOME=$(/usr/libexec/java_home -v 21)` aur `export PATH="$JAVA_HOME/bin:$PATH"` add karke naya Terminal kholo.
- **Linux:** `~/.bashrc` mein wahi do `export` lines `/usr/lib/jvm/...` JDK 21 folder ke saath add karo.

### 2. Filename Rule aur Do Commands

`public class` ka naam aur `.java` file ka naam **har letter aur capital/small case ke saath exact match** hona chahiye: `public class HelloCampus` sirf `HelloCampus.java` mein hi chalega.

```bash
javac HelloCampus.java
java HelloCampus
```

Galti na hone par `javac` `HelloCampus.class` banata hai, aur `java HelloCampus` use chalata hai—`java` ko sirf class name do, `.class` nahi. (IDEs jaise IntelliJ ya VS Code bhi Run dabane par yahi do commands chalate hain.)

### 3. `javac` vs `java`

| | javac | java |
| --- | --- | --- |
| Kya hai | Java compiler | Launcher jo JVM start karta hai |
| Command | `javac HelloCampus.java` | `java HelloCampus` |
| Kab use karo | `.java` save karne ke baad | `javac` se `.class` banne ke baad |
| Kaam | `.class` bytecode likh ke rukta hai | `.class` load karke `main` chalata hai |
| Common pitfall | Typo ki wajah se `.class` na banna | `.java` pass karna ya purani `.class` chalana |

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

- `public class HelloCampus` `HelloCampus.java` se match karta hai, aur `main` entry point hai.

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

- Statements upar se neeche chalte hain, aur har `println` apni line end karta hai.

### Khud try karo

Aap `"Hello, campus"` ko `"Hello, Pune"` karte ho, file save karte ho, aur bina `javac` chalaye seedha `java HelloCampus` run karte ho. Kya print hoga?

:::answer
Ab bhi `Hello, campus` hi print hoga, kyunki `java` pichhle compile se bani `HelloCampus.class` file chalata hai. Save karke pehle `javac HelloCampus.java` chalao, phir `java HelloCampus`.
:::

## Common mistakes

- **Case mismatch:** `public class Hello` ko `hello.java` mein save karne par compile error aata hai kyunki Java case-sensitive hai.
- **Bina recompile kiye run karna:** `.java` edit karke seedha `java` chalane par purani `.class` file hi chalti hai.
- **IDE pe blind bharosa:** Agar terminal mein `javac` fail ho raha hai, to IDE ki jagah apna `PATH` ya `JAVA_HOME` theek karo.
- **`java` ko `.class` dena:** `java HelloCampus.class` fail hota hai; sirf class name `HelloCampus` pass karo.

## Summary

- Hello World prove karta hai ki **JDK 21** aapki machine pe code compile aur run kar sakta hai.
- `JAVA_HOME` aur `PATH` set karne ke baad naye terminal mein `java -version` aur `javac -version` dono check karo.
- `public class` aur `.java` filename **character for character (case ke saath)** match hone chahiye.
- Pehle `javac FileName.java` se `.class` banao, phir `java FileName` se chalao.
- Har edit ke baad `javac` dubara chalao taaki purani `.class` file na chale.

Aage aap dekhoge ki `javac` asal mein kya banata hai (**bytecode**) aur **JVM** use kaise chalati hai.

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
`javac` `.java` source ko `.class` bytecode mein compile karta hai, jabki `java` JVM start karke us compiled class ko chalata hai. `javac` ko `.java` file dete hain aur `java` ko sirf class name.
:::

:::qa
println ka text badalne ke baad bhi purana output kyun aa raha hai?
---
Kyunki aapne recompile nahi kiya. `java` pichhle successful `javac` se bani `.class` file chalata hai, isliye edit save karke `javac` dubara chalao.
:::
