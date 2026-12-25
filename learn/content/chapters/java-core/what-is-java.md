---
title: Java kya hai
slug: what-is-java
section: java-core
description: Java ek strict, bytecode-compiled programming language hai jo reliable backend services banane ke liye use hoti hai.
tags: [java, history, programming, gosling]
template: concept
code: none
---

## Why it matters

Computer aapki normal boli nahi samajhta—har rule ek strict **programming language** mein likhna padta hai. Bina ek shared language ke, jo code aapke laptop pe chalta hai woh production server pe same result nahi dega.

Asli job mein yeh yahan dikhega: banking, e-commerce, aur payments ki backend services Java LTS releases pe chalti hain, aur interviews mein aapse **language**, **program**, aur **run** ko alag-alag rakhne ki ummeed hoti hai.

## Definition

**Programming language** woh strict grammar aur type rules hain jinmein aap computer ke liye step-by-step instructions likhte ho taaki machine kuch guess na kare.

**Java** ek statically typed, object-oriented language hai:
- Aap instructions `.java` text file mein likhte ho.
- **Compiler** (`javac`) run hone se pehle har rule check karta hai; ek bhi galti hui to build ruk jaati hai.
- **JVM** compiled output chalati hai taaki wahi program kisi bhi compatible runtime wali machine pe chal sake.

## How it works

### 1. Language, Program, aur Run

In teeno terms ko hamesha alag rakho:
- **Language:** Grammar, keywords, aur type rules (Java khud).
- **Program:** Woh `.java` source file jo aap un rules se likhte ho.
- **Run:** Machine ka us compiled program ko step by step execute karna.

Java case-sensitive hai (`marks` aur `Marks` alag hain) aur semicolon `;` ya braces `{ }` bhoolne par code compile nahi hota.

### 2. History aur "Write Once, Run Anywhere"

- **Shuruat:** Sun Microsystems mein **James Gosling** ne Java team lead ki (Mike Sheridan aur Patrick Naughton ke saath). Kaam **1991** mein **Oak** naam se shuru hua, public announcement **23 May 1995** ko hui, aur **JDK 1.0** **23 January 1996** ko aaya.
- **Stewardship:** Oracle ne **27 January 2010** ko Sun ki kharid poori ki aur aaj Java Community Process (JCP) ke saath Java sambhalta hai.
- **Portability:** **"Write Once, Run Anywhere"** ka matlab hai program ek baar likho aur Windows, macOS, ya Linux pe chalao—bas har machine pe compatible Java runtime installed hona chahiye.

### 3. LTS Versions aur Backend Fit

Java har 6 mahine mein release hoti hai, lekin production teams stability ke liye **LTS (Long-Term Support)** versions chunti hain: **Java 8** (2014), **Java 11** (2018), **Java 17** (2021), **Java 21** (19 September 2023), aur **Java 25** (16 September 2025).

Yeh course **JDK 21** use karta hai. Core basics (classes, variables, loops, collections) sabhi LTS versions mein same rehte hain—bas purane service codebase mein naye syntax features avoid karne hote hain.

### 4. Java vs C++ vs Python

| | Java | C++ | Python |
| --- | --- | --- | --- |
| Execution | Bytecode banta hai, JVM chalati hai | Native OS machine code banta hai | Bytecode, phir interpreter chalata hai |
| Typing & Memory | Static types; garbage collected | Static types; manual memory control | Dynamic types; garbage collected |
| Best fit | Long-running backend services | Game engines, OS/hardware code | Quick scripts, data tasks, prototypes |
| Trade-off | JVM startup cost; lamba run tez | Alag runtime nahi; leak risk | Likhna tez; tight loops slow |
| Common pitfall | "Run anywhere" ko zero-setup samajhna | Memory leaks ya dangling pointers | Prototype script ko service maan lena |

Kaun si chunein? Backend SDE roles aur high-throughput APIs ke liye **Java**, low-level systems ke liye **C++**, aur quick automation scripts ke liye **Python** chuno.

## Example

Ek API gateway rule socho: request tabhi allow hogi jab auth token valid ho **aur** user ka rate limit cross na hua ho.

Insaan shayad exception de de, lekin program har baar exact rule chalata hai. Guess karo jab token valid ho aur rate limit exceed ho chuki ho:

```text
if (tokenValid && !rateLimitExceeded) -> allow request
else -> reject with 429 / 401
```

- Dono conditions `true` honi zaroori hain, isliye rate limit cross hone par valid token ke bawajood request reject hogi.
- Java mein yeh rule likhne se har server instance par bilkul ek jaisa behavior milta hai.

### Khud try karo

Ek order-dispatch rule ko teen crisp steps mein likho—bina "usually" ya "khud dekh lena" jaise vague words ke.

:::answer
1. Check karo ki payment status `PAID` hai.
2. Check karo ki har item ka inventory count `>= 1` hai.
3. Dono checks `true` hone par hi order dispatch karo; warna `REJECTED` mark karo.
:::

## Common mistakes

- **Language, program, aur run ko mix karna:** Java language hai, `.java` file program hai, aur JVM execution run hai.
- **Java 1991 mein release hui kehna:** Kaam 1991 (Oak) mein shuru hua, announcement **23 May 1995** ko hui, aur **JDK 1.0** **23 January 1996** ko aaya.
- **"Write Once, Run Anywhere" ko jaadu samajhna:** Iska matlab portable bytecode hai—har target OS pe Java runtime installed hona zaroori hai.
- **LTS versions ignore karna:** 1995 ki trivia ke bajaye yeh jaanna zaroori hai ki backend teams 8, 11, 17, 21, ya 25 LTS chalati hain.

## Summary

- Programming language strict rules ka set hai taaki computer bina guess kiye deterministic steps chalaye.
- **Language** (Java rules), **program** (`.java` file), aur **run** (JVM execution) ko alag rakho.
- Sun ne 1991 mein Oak shuru kiya, **23 May 1995** ko Java announce ki, **23 January 1996** ko **JDK 1.0** diya, aur **2010** mein Oracle ne Sun acquire kiya.
- Backend teams LTS releases (**8, 11, 17, 21, 25**) use karti hain; yeh course **JDK 21** use karta hai.
- Reliable backend services aur backend SDE interviews ke liye Java ek seedha raasta hai.

Aage aap **JDK 21** install karoge aur terminal se apna pehla Java program compile aur run karoge.

## Practice

1. Ek teammate kehta hai, "Java 1991 mein aayi thi, aur Write Once, Run Anywhere ka matlab meri file bina kisi setup ke har server pe chal jayegi." Aap kya do baatein theek karoge?

:::answer
1. Kaam 1991 mein shuru hua tha, lekin public announcement **23 May 1995** ko hui aur **JDK 1.0** **23 January 1996** ko release hua.
2. "Write Once, Run Anywhere" ke liye bhi har target server pe compatible **Java runtime** installed hona zaroori hai.
:::

## Interview Q&A

:::qa
Language, program, aur run mein kya farak hai?
---
**Language** grammar aur type rules hain (Java). **Program** woh `.java` source file hai jo aap likhte ho. **Run** us compiled program ka machine pe step-by-step execute hona hai.
:::

:::qa
Java kisne banayi aur kab release hui?
---
James Gosling ne Sun Microsystems mein team lead ki (Mike Sheridan aur Patrick Naughton ke saath). Kaam 1991 mein Oak naam se shuru hua, Sun ne 23 May 1995 ko announce kiya, aur JDK 1.0 23 January 1996 ko aaya. Oracle ne 27 January 2010 ko Sun acquire kiya.
:::

:::qa
"Write Once, Run Anywhere" sach mein kya promise karta hai?
---
Aap Java program ek baar likhte aur compile karte ho, aur woh har us OS (Windows, macOS, Linux) pe chal sakta hai jahan compatible Java runtime installed ho—har OS ke liye alag source nahi likhna padta.
:::

:::qa
Backend development ke liye kaun sa Java version target karna chahiye?
---
Koi LTS release target karo—**JDK 21** (ya kai existing services mein 17, aur naya LTS 25). Core language fundamentals Java 8, 11, 17, 21, aur 25 sab mein same rehte hain.
:::
