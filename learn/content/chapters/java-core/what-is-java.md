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

Agar aap kisi teammate ko bolo "ship karne se pehle order check kar lena," to woh samajh jayega. Par computer ko yeh bolo to woh kuch nahi karega—use har ek rule bilkul seedhe aur strict **programming language** mein batana padta hai, jahan guess karne ki koi jagah na ho.

Yahi strictness banking, payments, aur e-commerce ke backends mein Java LTS ko itna popular banati hai. Jab ek service har minute hazaaron requests handle karti hai, to aap yeh risk nahi le sakte ki laptop pe kuch aur chale aur production server pe kuch aur.

## Definition

**Programming language** grammar aur type rules ka ek strict set hai jismein aap computer ke liye instructions likhte ho taaki woh har baar wahi kaam kare, bina kuch guess kiye.

**Java** ek statically typed, object-oriented language hai: aap `.java` text file mein code likhte ho, **compiler** (`javac`) run hone se pehle har rule check karta hai, aur **JVM** compiled output ko kisi bhi compatible runtime wali machine pe chala deti hai.

## How it works

### Language, program, aur run

Interviews mein log in teeno words ko aksar mix kar dete hain, isliye inhe dimaag mein alag rakho:

- **Language** matlab Java khud—uski grammar, keywords, aur type rules.
- **Program** woh `.java` source file hai jo aap likhte ho.
- **Run** ka matlab hai machine us compiled program ko step by step execute kar rahi hai.

Java kaafi picky bhi hai. Yeh case-sensitive hai (`marks` aur `Marks` do bilkul alag naam hain), aur ek semicolon `;` ya brace `{ }` chhoot gaya to poori build ruk jaati hai.

### 1991 ke Oak se aaj ke JDK 21 tak

Java ek raat mein nahi bani. Sun Microsystems mein **James Gosling** ne team lead ki (Mike Sheridan aur Patrick Naughton ke saath). Kaam **1991** mein **Oak** naam se shuru hua, Sun ne Java ko publicly **23 May 1995** ko announce kiya, aur **JDK 1.0** **23 January 1996** ko ship hua. Baad mein Oracle ne **27 January 2010** ko Sun acquire kiya aur aaj Java Community Process (JCP) ke saath Java sambhalta hai.

Aapne **"Write Once, Run Anywhere"** zaroor suna hoga. Asal mein iska matlab bas itna hai ki aapko Windows, macOS, aur Linux ke liye alag-alag code nahi likhna padta—ek baar compile karo aur chalao. Bas ek catch hai: har target machine pe compatible Java runtime installed hona zaroori hai.

Java har 6 mahine mein naya version nikalti hai, lekin production teams har release ke peeche nahi bhaagti. Real projects **LTS (Long-Term Support)** versions pe chalte hain: **Java 8** (2014), **Java 11** (2018), **Java 17** (2021), **Java 21** (19 September 2023), aur **Java 25** (16 September 2025). Is course mein hum **JDK 21** use karenge. Core basics—classes, variables, loops, collections—sabhi LTS versions mein same rehte hain; bas agar koi purani service Java 8 ya 17 pe hai to naya syntax avoid karna hota hai.

### Java vs C++ vs Python

| | Java | C++ | Python |
| --- | --- | --- | --- |
| Execution | Bytecode banta hai, JVM chalati hai | Native OS machine code banta hai | Bytecode, phir interpreter chalata hai |
| Typing & Memory | Static types; garbage collected | Static types; manual memory control | Dynamic types; garbage collected |
| Best fit | Long-running backend services | Game engines, OS/hardware code | Quick scripts, data tasks, prototypes |
| Trade-off | JVM startup cost; lamba run tez | Native code, VM nahi chahiye (runtime library phir bhi link hoti hai); leak risk | Likhna tez; tight loops slow |
| Common pitfall | "Run anywhere" ko zero-setup samajhna | Memory leaks ya dangling pointers | Prototype script ko service maan lena |

Practically dekho to high-throughput backend APIs aur SDE interviews ke liye **Java** best fit hai, game engines ya low-level OS code ke liye **C++**, aur quick automation scripts ya data tasks ke liye **Python**.

## Example

Ek API gateway rule socho: request sirf tab allow hogi jab auth token valid ho **aur** user ne apna rate limit cross na kiya ho.

Insaan shayad kisi VIP user ko ek baar chhod de, lekin program har baar exact rule chalata hai. Socho jab token valid ho, par rate limit exceed ho chuki ho to kya hoga:

```text
if (tokenValid && !rateLimitExceeded) -> allow request
else -> reject with 429 / 401
```

Kyunki dono conditions `true` honi zaroori hain, valid token ke bawajood rate limit cross hone par request reject hogi. Java mein yeh rule likhne se har server instance bilkul ek jaisa behave karta hai.

### Khud try karo

Ek order-dispatch rule ko teen crisp steps mein likho—bina "usually" ya "khud dekh lena" jaise vague words ke.

:::answer
1. Check karo ki payment status `PAID` hai.
2. Check karo ki har item ka inventory count `>= 1` hai.
3. Dono checks `true` hone par hi order dispatch karo; warna `REJECTED` mark karo.
:::

## Common mistakes

- **Language, program, aur run** ko ek hi samajhna—Java language hai, `.java` file program hai, aur JVM execution run hai.
- Yeh bolna ki Java 1991 mein launch hui thi. Kaam 1991 mein Oak ke naam se shuru hua tha; public announcement **23 May 1995** ko hui aur **JDK 1.0** **23 January 1996** ko aaya.
- "Write Once, Run Anywhere" ko zero-setup samajhna. Portable bytecode ka matlab yeh nahi ki bina Java runtime install kiye server pe code chal jayega.
- 1995 ki trivia yaad rakhna par LTS versions ignore karna. Job par yeh jaanna zaroori hai ki team Java 8, 11, 17, 21, ya 25 mein se kaun sa chala rahi hai.

## Summary

- Programming language strict rules ka set hai taaki computer bina guess kiye deterministic steps chalaye.
- **Language** (Java rules), **program** (`.java` file), aur **run** (JVM execution) ko alag rakho.
- Sun ne 1991 mein Oak shuru kiya, **23 May 1995** ko Java announce ki, **23 January 1996** ko **JDK 1.0** diya, aur **2010** mein Oracle ne Sun acquire kiya.
- Backend teams LTS releases (**8, 11, 17, 21, 25**) use karti hain; yeh course **JDK 21** use karta hai.
- Reliable backend services aur backend SDE interviews ke liye Java ek seedha raasta hai.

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
Koi LTS release target karo—**JDK 21** (ya kai existing services mein 17, aur naya LTS 25). Core fundamentals jaise classes, variables, loops, aur collections Java 8, 11, 17, 21, aur 25 mein same rehte hain, lekin `var`, records, text blocks, sealed classes, aur virtual threads jaise naye features Java 8 mein nahi hote.
:::

### Interview me ye bolo:

- "Java `.java` source ko platform-independent `.class` bytecode mein compile karta hai, jise har OS ka apna JVM run karta hai."
- "Java statically typed language hai, isliye type mismatch ki galtiyan runtime se pehle `javac` compile time par hi pakad leta hai."
- "Production backend services ke liye teams long-term support wale LTS versions jaise Java 17 ya Java 21 use karti hain."
