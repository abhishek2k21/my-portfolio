---
title: Java kya hai
slug: what-is-java
section: java-core
description: Programming language ka matlab strict instructions hain. Java unhi mein se ek language hai, aur yeh chapter sirf usi baat pe hai.
tags: [java, history, programming]
template: concept
code: none
---

## Why it matters

Bina language ke aap ek rule machine ko nahi de sakte aur laptop aur server pe same result nahi paa sakte. Backend order service wahi rule hai: fee paid ho aur item stock mein ho, to order store karo. Interviewer language, program, aur run ko alag sunna chahta hai, aur Java ki asli dates. "Write once, run anywhere" ka matlab runtime installed hai, yeh nahi ki ek file pehle se phone app hai.

## Definition

Programming language rules ka set hai. In rules se aap aisi instructions likhte ho jinhe computer bina guess kiye follow kare. Java ek programming language hai. Aap instructions text mein likhte ho. Ek tool Java ke rules jaanta hai aur check karta hai. Doosra tool steps ko chalata hai. Rule toota to check fail hota hai aur kuch nahi chalta.

Mess ke menu card ko socho. Dost se aap keh sakte ho "swadisht bana dena." Dost khud gap bhar lega. Computer ke paas gap nahi hota. Card pe dish ka naam, count, aur galat count pe kya karna hai, yeh sab likha hona chahiye. Java machine ke liye wahi card hai.

Chhota example: "Agar marks 33 se kam hain, to is student ko pass list se hata do." Yeh ek instruction hai. Java se aap aisi instruction likhoge taaki result laptop aur server pe same rahe.

## How it works

### Language, program, aur run

Aapka laptop pehle se instructions maanta hai. Woh processor ke electrical patterns hain. Aap woh patterns haath se nahi likhte. Programming language unke aage baithti hai. Aap words aur symbols likhte ho. Grammar English se sakht hai. `marks` aur `Marks` alag naam hain. Line ke end pe mark bhoolna style nahi hai. Woh tooti hui instruction hai.

Teen words alag rakho. Language rules hai. Program woh text hai jo rules use karta hai. Run ka matlab hai machine us text ko chalaye. Yeh chapter sirf language hai. Program aur run agle do chapters hain.

### Java kaise aayi

James Gosling ne Sun Microsystems mein language ka kaam lead kiya. Mike Sheridan aur Patrick Naughton early team mein the. Project 1991 mein shuru hua. Language pehle Oak kehti thi, phir naam Java hua. Sun ne 23 May 1995 ko ise public announce kiya. JDK 1.0, pehla development kit, 23 January 1996 ko release hua.

Public promise tha "write once, run anywhere." Aap program ek baar likhte ho. Har operating system ke liye dobara nahi likhte. Har computer pe Java runtime hona chahiye jo us program ko chalane ko raazi ho. Runtime agla topic hai. Yeh promise design goal hai, jaadu nahi. Jis machine pe runtime nahi, wahan promise fail hai. Ek file apne aap phone app aur website nahi ban jaati.

Oracle ne April 2009 mein Sun ko kharidne ka elaan kiya. Deal 27 January 2010 ko poori hui. Aaj Oracle Java ko sambhalta hai, aur Java Community Process platform ke changes dekhta hai. Dates isliye chahiye taaki interview ka jawab sach rahe.

### Job post wali versions

Lagbhag har chhe mahine mein naya Java release aata hai. Zyadatar teams long-term support release pe tikti hain, jise LTS kehte hain. Listings mein aap Java 8 (March 2014), Java 11 (September 2018), Java 17 (September 2021), aur Java 21 (19 September 2023) dekho ge. Java 25, 16 September 2025 ko release hua, naya LTS hai. Yeh course JDK 21 use karta hai, aur aage ke programs usi pe check hue hain. 21 aakhri Java nahi hai. Yeh ek stable line hai jispe kai teams ab bhi hire karti hain.

Agar post "Java 8" kahe, to class, variable, aur loop pehle se us line mein hain. Naye forms tab daalna jab line allow kare.

### Kahin milta hai, bina jhooti kahani ke

Socho ek app, jaise food delivery. Phone ka screen ek program hai. Server jo order leta hai, restaurant check karta hai, aur bill rakhta hai, doosra program hai. India ki kai backend roles mein woh server Java mein likha hota hai. Banks, insurers, aur public portals bhi bade Java services chalate hain. Yeh aap job listings mein dekh sakte ho. Yeh kisi ek company ke private design ka claim nahi hai.

Android apps Java se shuru hue. Google ab naye Android app code ke liye Kotlin recommend karta hai. Purani Android codebases mein Java ab bhi hai, aur app ke peeche ka server alag faisla hai. Agar is mahine sirf phone screen chahiye, to Kotlin ya web course chhota raasta ho sakta hai. Backend SDE role chahiye to Java seedha raasta hai.

### Kab kuch aur chuno

Aaj raat photos rename karni hain to Java mat chuno. Chhota script kaafi hai. Java tab chuno jab placements aur backend teams ise pehchante hon, aur aap shortcuts se pehle strict rules seekhna chahte ho.

Asli job mein yeh yahan dikhega: ticket kehta hai "order service Java 17 hai," aur aapse service padhne ki ummeed hai, 1995 ka speech nahi.

### Java, C++, aur Python

Fresher interview mein yeh teen saath aate hain. Facts chhote hain. Har job ka ek jeetne wala mat banao.

| | Java | C++ | Python |
| --- | --- | --- | --- |
| Kya hai | Bytecode banta hai, phir JVM chalati hai | Ek OS ke liye native machine code | Aksar apna bytecode, phir interpreter |
| Syntax | Braces, class, aur har slot pe type | Braces, types, aur memory aap sambhalte ho | Indentation, type aksar run time pe |
| Kab use karo | Backend service jo mahine chale | Engine, game, hardware ke paas ka code | Script, data, chhota prototype |
| Speed ya memory | JVM ki shuruat mehangi hai; lamba process tez hai | Alag runtime zaroori nahi; memory aap chhodte ho | Likhna tez; tight loop slow |
| Common pitfall | "Run anywhere" sun kar runtime bhoolna | Leak, kyunki garbage collector default nahi | Prototype ko service maan lena |

Kaun sa chunoon? Backend SDE role ke liye Java chuno aur yeh course khatam karo. Posting systems kahe to C++. Ek shaam ke script ke liye Python, service ke bajaye nahi.

## Example

Cultural club ka gate rule hai. Student fest mein tabhi ghus sakta hai jab fee paid ho aur ID photo match kare. Volunteer dost ke liye rule mod sakta hai. Program nahi.

Pehle outcome guess karo. Fee unpaid hai aur photo match karti hai. Kya student andar aayega?

Bina gap wali instruction yeh hai: entry sirf tab jab fee paid ho aur photo match kare. Unpaid ka matlab no entry hai, photo achhi ho tab bhi. Paid ho aur photo galat ho, tab bhi no entry. Programming language isliye hai taaki yeh rule har ID pe chale, sirf gate pe khade dost pe nahi.

Aaj aap is rule ke liye Java nahi likhoge. Agla chapter tools install karta hai aur ek line print karne wala program chalata hai. Uske baad wala chapter dikhata hai ki line aapki file se machine tak kaise jaati hai.

### Khud try karo

Fest rule ko teen chhoti lines mein likho jo ek anjaan aadmi follow kar sake. "Usually" mat likhna.

:::answer
Ek seedha version: fee flag padho, photo match hai ya nahi padho, aur entry tabhi do jab dono haan hon. Baaki har case no entry hai. Agar lines mein "judgement use karo" bacha hai, to computer unhe nahi chala sakta.
:::

## Common mistakes

- Java ko "computer" ya "software" kehna. Java language hai. Program woh hai jo aap likhte ho. Run woh hai jo machine karti hai.
- Kehna ki Java 1991 mein release hua. Project 1991 mein shuru hua. Public announcement 23 May 1995 thi. JDK 1.0 23 January 1996 ko aaya.
- "Write once, run anywhere" ko yeh samajhna ki ek file phone app, Windows app, aur website ban jaati hai. Promise yeh hai ki same Java program wahan chale jahan Java runtime ho.
- Company ke naam ratna, program likhne ki jagah. Listings batati hain ki Java hire hota hai. Aapke chhote programs batate hain ki aap likh sakte ho.

## Summary

- **Language.** Programming language strict tarika hai instructions likhne ka, jisme computer guess na kare.
- **Java.** Java aisi hi ek language hai. Same program wahan chalta hai jahan matching runtime ho.
- **Dates.** Kaam 1991 mein Sun pe shuru hua, announcement 23 May 1995 thi, aur JDK 1.0 23 January 1996 ko aaya. Oracle 2010 se ise sambhalta hai.
- **Versions.** Listings LTS lines 8, 11, 17, 21, aur ab 25 ka naam leti hain. Yeh course 21 pe hai.
- **Kyun aap.** India ki backend roles aksar Java maangti hain. Phone screen aur server alag programs hain.

Aage aap JDK 21 install karoge aur ek line print karne wala program chalaoge. History yahin rukti hai. Keyboard ka kaam wahan se shuru hota hai.

## Practice

1. Dost kehta hai "Java 1991 mein aa gaya, aur write once, run anywhere ka matlab meri file pehle se Android app hai." Aap kya theek karoge?

:::answer
Yeh rehene do ki kaam 1991 mein Sun pe shuru hua. Release theek karo: Sun ne Java 23 May 1995 ko announce kiya, aur JDK 1.0 23 January 1996 ko aaya. Slogan theek karo: Java program un machines pe chalta hai jinpe Java runtime ho. Woh apne aap phone app nahi hai. Naya Android app code aksar Kotlin hota hai, aur phone screen backend service wala program nahi hai.
:::

2. Cousin weekend pe photos rename karna chahta hai. Placement cell backend role ke liye resume pe Java chahti hai. Kaun sa tool kis goal pe fit hai?

:::answer
Rename script ko Java ki ceremony nahi chahiye. Chhoti scripting language ek shaam ke file kaam pe fit hai. Java placement goal pe fit hai kyunki backend listings ise maangti hain aur strict rules bade services ki practice dete hain. Java photos rename kar sakta hai, par shuruat slow hai. Sirf script backend interview mein ek hole chhod deti hai.
:::

## Interview Q&A

:::qa
Programming language ek saans mein kya hai?
---
Programming language rules ka set hai. Aap instructions likhte ho aur computer gap nahi bharta. Java ek language hai. Program woh text file hai jo language use karti hai. Run ka matlab hai machine us file ko chalaye. In teen words ko mix karoge to baaki interview gadbad ho jayega.
:::

:::qa
Java kisne banayi, aur public ne kab dekhi?
---
James Gosling ne Sun Microsystems mein language ka kaam lead kiya. Mike Sheridan aur Patrick Naughton early team mein the. Project 1991 mein shuru hua, pehle naam Oak tha, phir Java. Sun ne 23 May 1995 ko announce kiya. JDK 1.0 23 January 1996 ko release hua. Oracle ne Sun ki kharid 27 January 2010 ko poori ki aur ab platform sambhalta hai.
:::

:::qa
Write once, run anywhere sach mein kya promise karta hai?
---
Aap program ek baar likhte ho aur use un operating systems pe chalate ho jinpe Java runtime ho. Har system ke liye naya program nahi likhte. Iska matlab yeh nahi ki ek source file website, desktop installer, aur phone app ban jaaye. Har machine ka runtime shared program ko possible banata hai. JDK wala chapter in tools ko alag karega.
:::

:::qa
Fresher ko 2026 mein kaun si Java version install karni chahiye?
---
Is course ke liye JDK 21 install karo. Java 21 ek LTS release hai, 19 September 2023 ki. Teams ab bhi 8, 11, aur 17 chalti hain, aur Java 25, 16 September 2025, naya LTS hai. 21 pe jo core seekhoge woh 17 pe bhi core hai. Naye-only forms tab avoid karo jab tak codebase allow na kare.
:::

:::qa
Backend job ke liye Java kyun, sirf Android ke liye kyun nahi?
---
Backend service request leti hai, rules lagati hai, aur result store karti hai. Indian job listings ki kai services Java hain. Android app code alag path hai, aur Google naye Android UI code ke liye Kotlin recommend karta hai. Agar role "Java, Spring, SQL" kahe, to Java khud se shuru karo, server wali side pe, phone layout se nahi.
:::
