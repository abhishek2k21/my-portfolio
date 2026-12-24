---
title: Java kya hai
slug: what-is-java
section: java-core
description: Is chapter mein sirf itna hai ki programming language kya hoti hai, aur Java usme se ek language kyun hai.
tags: [java, history, programming]
template: concept
code: none
---

## Why it matters

Computer aapki normal Hindi ya English nahi samajhta—usse har kaam strict steps mein likh kar batana padta hai, aur isi tarike ko **programming language** kehte hain. Bina ek shared language ke, aap apne laptop pe likhe rules kisi teammate ke system ya server pe same result ke saath nahi chala sakte.

Yeh pehla chapter sirf **Java language** ko samajhne ke liye hai (pehla program likhna aur use chalana agle do chapters mein aayega). Interview mein **language**, **program**, aur **run** ko alag-alag rakhna—aur Java ki sahi dates yaad rakhna—aapke basics ko pehle hi sawaal se strong dikhata hai.

## Definition

**Programming language** woh strict rules hain jinmein aap computer ke liye step-by-step instructions likhte ho. Computer beech ka koi step khud nahi sochta—aapne jo likha hai, woh sirf wahi chalata hai.

**Java** aisi hi ek language hai. Aap apni instructions ek `.java` text file mein likhte ho. Pehle ek checker tool (**compiler**) check karta hai ki aapka code Java ke rules follow kar raha hai ya nahi; agar ek bhi rule toota, to woh wahin ruk jaata hai aur kuch nahi chalta. Uske baad ek runner tool (**JVM**) un checked steps ko chalata hai.

Chhota example: *"Agar marks 33 se kam hain, to is student ko pass list se hata do."* Yeh ek clear rule hai. Java mein aap aise rules likhte ho taaki aapke laptop pe bhi wahi result aaye, aur kisi doosri machine pe bhi.

## How it works

### Language, program, aur run

Aapke laptop ka processor andar sirf electrical signals (0 aur 1) samajhta hai. Koi bhi insaan un signals ko haath se nahi likhta. Programming language un signals ke upar ek readable layer deti hai jahan aap words aur symbols likh sakte ho. Bas iski grammar English se zyada strict hoti hai: `marks` aur `Marks` do alag naam maane jaate hain, aur line ke end pe semicolon `;` bhool gaye to code toot jaata hai.

Teen words ko hamesha alag rakho:
- **Language:** Woh grammar aur rules (Java khud).
- **Program:** Woh text file jo aap un rules ka use karke likhte ho.
- **Run:** Machine ka us program ko step by step execute karna.

Is chapter mein sirf **language** hai; pehla program likhna aur use run karna agle do chapters mein aayega.

### Java kaise aayi

Sun Microsystems mein **James Gosling** ne Java ka kaam lead kiya, aur **Mike Sheridan** wa **Patrick Naughton** shuru ki team mein the. Project **1991** mein **Oak** naam se shuru hua aur baad mein **Java** bana. Sun ne ise **23 May 1995** ko announce kiya, aur pehla development kit (**JDK 1.0**—Java likhne aur chalane ka toolkit) **23 January 1996** ko release hua.

Java ka bada promise tha: **"Write Once, Run Anywhere."** Matlab aap program ek baar likho, Windows, Mac ya Linux ke liye alag-alag na likho. Iske liye har machine pe ek **Java runtime** installed hona chahiye (jo Java ke beech wale format ko chalana jaanta ho—ise hum agle chapters mein detail mein dekhenge). Yeh ek practical engineering goal hai, jaadu nahi: agar machine pe runtime nahi hai to program nahi chalega, aur ek file apne aap phone app ya website nahi ban jaati.

Baad mein Oracle ne **April 2009** mein Sun ko kharidne ka elaan kiya aur **27 January 2010** ko deal poori hui. Aaj Oracle, Java Community Process (JCP) ke saath milkar Java ko sambhalta hai.

### Job post wali versions

Har chhe mahine mein Java ka naya release aata hai, lekin zyadatar teams stability ke liye **LTS (Long-Term Support)** versions use karti hain. Job posts mein aapko mostly **Java 8** (March 2014), **Java 11** (September 2018), **Java 17** (September 2021), **Java 21** (19 September 2023), aur **Java 25** (16 September 2025) dikhenge.

Yeh course **JDK 21** use karta hai aur aage ke saare programs isi pe tested hain. Agar kisi job post mein Java 8 ya Java 17 likha ho to ghabraane ki baat nahi—classes, variables, aur loops jaise core basics sab mein same rehte hain; bas aap purane version mein naye syntax shortcuts use nahi karte.

### Kahan milta hai

Ek food-delivery app ka example lo: phone ki screen ek program hai, aur peeche server pe chalne wala **backend** program—jo order leta hai, inventory check karta hai, aur bill save karta hai—bilkul alag program hai. India mein aisi bahut saari backend services (e-commerce, banking, insurance, aur sarkari portals) Java mein likhi hoti hain.

Android apps bhi shuru mein Java mein banti thi, lekin ab Google naye Android UI code ke liye Kotlin suggest karta hai (purane codebases mein ab bhi Java milti hai). Agar aapko jaldi mobile screens banani hain to Kotlin ya web chhota raasta hai; lekin agar aap **backend Software Engineer (SDE)** job chahte ho, to Java seedha raasta hai.

### Kab kuch aur chuno

Agar aaj raat sirf 50 photos ka naam badalna hai, to Java mat uthao—uske liye ek chhoti script kaafi hai. Java tab chuno jab aapko reliable backend services banani hon, backend SDE interviews clear karne hon, aur aisi strict language chahiye ho jo galtiyan pehle hi pakad le.

Asli job mein yeh yahan dikhega: Jira ticket pe likha hoga *"order service Java 17 pe chalti hai"*—aapse us code ko padhna aur samajhna expected hota hai, 1995 ki history sunana nahi.

### Java, C++, aur Python

Fresher interview mein Java, C++, aur Python saath mein aate hain. Facts chhote hain. Har job ke liye ek hi winner mat bana dena.

Table mein bytecode aur JVM ka naam aata hai. Dono agle chapters mein khulenge. Abhi itna kaafi hai. Java ka program pehle ek beech ki file banta hai, phir chalta hai. C++ seedha us machine ke code mein chala jata hai. Python aksar kisi aur tareeke se chalta hai.

| | Java | C++ | Python |
| --- | --- | --- | --- |
| Kya hai | Bytecode banta hai, phir JVM chalati hai | Ek OS ke liye native machine code | Aksar apna bytecode, phir interpreter |
| Syntax | Braces, class, aur har slot pe type | Braces, types, aur memory aap sambhalte ho | Indentation, type aksar run time pe |
| Kab use karo | Backend service jo mahine chale | Engine, game, hardware ke paas ka code | Script, data, chhota prototype |
| Speed ya memory | JVM ki shuruat mehangi hai; lamba process tez hai | Alag runtime zaroori nahi; memory aap chhodte ho | Likhna tez; tight loop slow |
| Common pitfall | "Run anywhere" sun kar runtime bhoolna | Leak, kyunki garbage collector default nahi | Prototype ko service maan lena |

Kaun sa chunoon? Backend ki SDE job ke liye Java lo, aur yeh course khatam karo. Post mein systems likha ho to C++ lo. Ek shaam ki script ke liye Python lo. Service ke bajaye Python mat rakhna.

## Example

Fest ka rule simple hai. Student tabhi andar jaata hai jab fee paid ho aur ID ki photo match kare. Dost ke liye koi insaan rule badal sakta hai. Program rule nahi badalta. Jo likha hai, program wahi karta hai.

Pehle soch lo. Fee unpaid hai, aur photo match kar rahi hai. Kya student andar jayega?

Rule yeh hai. Entry tabhi milegi jab fee paid ho aur photo match kare. Fee unpaid hai to entry nahi, chahe photo sahi ho. Fee paid hai aur photo galat hai, tab bhi entry nahi. Programming language isi liye hoti hai, taaki yeh rule har ID pe chale. Sirf gate pe khade dost ke dimaag mein na rahe.

Aaj is rule ke liye Java nahi likhna. Agla chapter tools install karta hai, aur ek line print karne wala program chalata hai. Uske baad wala chapter dikhata hai ki woh line aapki file se machine tak kaise jaati hai.

### Khud try karo

Fest ke rule ko teen chhoti lines mein likho. Aisa likho ki koi anjaan aadmi bhi follow kar sake. "Usually" mat likhna.

:::answer
Ek seedha version yeh hai. Fee ka flag padho. Photo match ho rahi hai ya nahi, yeh bhi padho. Dono haan hon, tabhi entry do. Baaki har case mein entry mat do. Agar line mein "khud faisla karo" likha reh gaya, to computer use nahi chala sakta.
:::

## Common mistakes

- Java ko computer ya software mat kaho. Java language hai. Program woh cheez hai jo aap likhte ho. Run woh kaam hai jo machine karti hai.
- Yeh mat kaho ki Java 1991 mein release hua. Project 1991 mein shuru hua tha. Public announcement 23 May 1995 ko hui. JDK 1.0 23 January 1996 ko aaya.
- "Write once, run anywhere" ka matlab yeh nahi ki ek file phone app, Windows app, aur website ban jaye. Matlab yeh hai ki wahi Java program wahan chalega jahan Java ka runtime installed ho. Runtime woh program hai jo Java ko chalata hai.
- Company ke naam rato mat. Program likho. Job listings yeh batati hain ki Java ki hiring hoti hai. Aapke chhote programs yeh dikhate hain ki aap likh sakte ho.

## Summary

- **Language.** Programming language woh rules hain jinme aap steps likhte ho, taaki computer beech ka step khud na soch le.
- **Java.** Java aisi hi ek language hai. Wahi program wahan chalta hai jahan matching runtime installed ho.
- **Dates.** Kaam 1991 mein Sun pe shuru hua. Announcement 23 May 1995 ko hui. JDK 1.0 23 January 1996 ko aaya. Oracle 2010 se Java sambhalta hai.
- **Versions.** Job posts mein LTS lines 8, 11, 17, 21, aur ab 25 dikhti hain. Yeh course 21 pe chalta hai.
- **Kyun aap.** India ki backend jobs aksar Java maangti hain. Phone ki screen aur uske peeche wala program alag hote hain.

Aage aap JDK 21 install karoge, aur ek line print karne wala program chalaoge. History yahin rukti hai. Keyboard wala kaam wahan se shuru hota hai.

## Practice

1. Dost kehta hai "Java 1991 mein aa gaya, aur write once, run anywhere ka matlab meri file pehle se Android app hai." Aap kya theek karoge?

:::answer
1991 wali baat rehne do. Kaam Sun pe usi saal shuru hua tha. Release theek karo. Sun ne Java 23 May 1995 ko announce kiya, aur JDK 1.0 23 January 1996 ko aaya. Slogan bhi theek karo. Java ka program un machines pe chalta hai jinpe Java ka runtime ho. Woh file apne aap phone ki app nahi ban jaati. Naya Android app code aksar Kotlin mein hota hai. Phone ki screen, backend wala program nahi hoti.
:::

2. Cousin weekend pe photos ka naam badalna chahta hai. Placement cell backend job ke liye resume pe Java chahti hai. Kaun sa tool kis kaam ke liye theek hai?

:::answer
Naam badalne ke liye Java ki lambi tayyari nahi chahiye. Chhoti scripting language ek shaam ke file kaam ke liye kaafi hai. Java placement ke kaam ke liye theek hai, kyunki backend ki listings Java maangti hain. Sakht rules bade programs ki practice bhi dete hain. Java se photos ka naam badal sakta hai, par shuruat slow padegi. Sirf script se backend interview mein ek kami reh jaati hai.
:::

## Interview Q&A

:::qa
Programming language ek saans mein kya hai?
---
Programming language woh rules hain jinme aap steps likhte ho. Computer beech ka step khud nahi sochta. Java ek language hai. Program woh text file hai jo language use karti hai. Run ka matlab hai ki machine us file ko chala rahi hai. In teen words ko mix kar doge, to baaki interview gadbad ho jayega.
:::

:::qa
Java kisne banayi, aur public ne kab dekhi?
---
James Gosling ne Sun Microsystems mein language ka kaam lead kiya. Mike Sheridan aur Patrick Naughton shuru ki team mein the. Project 1991 mein shuru hua. Pehle naam Oak tha, phir Java ho gaya. Sun ne 23 May 1995 ko announce kiya. JDK 1.0 23 January 1996 ko release hua. Oracle ne Sun ki kharid 27 January 2010 ko poori ki. Ab Oracle hi platform sambhalta hai.
:::

:::qa
Write once, run anywhere sach mein kya promise karta hai?
---
Aap program ek baar likhte ho. Phir use un operating systems pe chalate ho jinpe Java ka runtime ho. Har system ke liye naya program nahi likhte. Runtime woh installed program hai jo aapka Java program chalata hai. Iska matlab yeh nahi ki ek source file website, desktop installer, aur phone ki app ban jaye. Har machine ka runtime hi is baat ko possible banata hai. JDK wale chapter mein yeh tools alag-alag samjhaye jayenge.
:::

:::qa
Fresher ko 2026 mein kaun si Java version install karni chahiye?
---
Is course ke liye JDK 21 install karo. Java 21 ek LTS release hai, 19 September 2023 ki. LTS ka matlab lambi support wali line hai. Kai teams ab bhi 8, 11, aur 17 chala rahi hain. Java 25, 16 September 2025 wali, naya LTS hai. 21 pe jo core seekhoge, woh 17 pe bhi core hai. Jo forms sirf nayi line mein hain, unhe tab tak mat use karna jab tak codebase allow na kare.
:::

:::qa
Backend job ke liye Java kyun, sirf Android ke liye kyun nahi?
---
Backend wala program request leta hai, rules lagata hai, aur result save karta hai. Backend ka matlab screen ke peeche wala hissa hai. Indian job listings ki kai services Java mein likhi hoti hain. Android app ka code alag raasta hai. Google naye Android screen code ke liye Kotlin suggest karta hai. Agar role mein "Java, Spring, SQL" likha hai, to Java screen ke peeche wali side se shuru karo. Phone ke layout se nahi.
:::
