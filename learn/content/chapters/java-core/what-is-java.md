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

Fresher interviews mein aksar Java, C++, aur Python ko compare karne ke liye pucha jaata hai. Har kaam ke liye ek hi winner declare karne ke bajaye, inke basic differences clear rakho. (Table mein **bytecode** aur **JVM** ka zikr hai jo hum agle chapters mein detail mein padhenge—abhi ke liye bas itna samjho ki Java pehle ek beech ki file banati hai aur phir chalti hai, C++ seedha machine code banata hai, aur Python usually interpreter ke through chalta hai.)

| | Java | C++ | Python |
| --- | --- | --- | --- |
| Kya hai | Bytecode banta hai, phir JVM chalati hai | Ek OS ke liye native machine code | Aksar apna bytecode, phir interpreter |
| Syntax | Braces, class, aur har slot pe type | Braces, types, aur memory aap sambhalte ho | Indentation, type aksar run time pe |
| Kab use karo | Backend service jo mahine chale | Engine, game, hardware ke paas ka code | Script, data, chhota prototype |
| Speed ya memory | JVM ki shuruat mehangi hai; lamba process tez hai | Alag runtime zaroori nahi; memory aap chhodte ho | Likhna tez; tight loop slow |
| Common pitfall | "Run anywhere" sun kar runtime bhoolna | Leak, kyunki garbage collector default nahi | Prototype ko service maan lena |

Kaun si language chunoon? Backend SDE role ke liye Java chuno aur yeh course poora karo. Agar job post mein systems programming likha ho to C++ chuno, aur ek shaam ki quick script ke liye Python use karo—lekin backend services kaise chalti hain yeh seekhna mat chhodo.

## Example

College fest ke gate ka ek simple rule socho: student tabhi andar ja sakta hai jab fee paid ho aur ID ki photo match kare. Gate pe khada koi dost shayad kisi jaan-pehchan wale ke liye rule thoda dhila kar de, lekin program aisa nahi karta—woh sirf wahi karta hai jo likha gaya hai.

Aage padhne se pehle guess karo: fee unpaid hai, aur ID ki photo match kar rahi hai. Kya student andar jayega?

Rule ke hisaab se dono conditions true honi chahiye: fee paid **aur** photo match. Agar fee unpaid hai to photo sahi hone par bhi entry nahi milegi, aur fee paid hone ke baad agar photo galat hai tab bhi entry nahi milegi. Programming language isi liye hoti hai taaki yeh rule har ID pe ek jaisa chale, sirf gate pe khade dost ke bharose na rahe.

Aaj is rule ke liye Java code nahi likhna hai. Agle chapter mein aap tools install karke ek line print karne wala program chalaoge, aur uske baad wale chapter mein dekhoge ki aapki file machine tak kaise pahunchti hai.

### Khud try karo

Fest ke rule ko teen chhote, clear steps mein likho jinhe koi anjaan aadmi bhi bina confusion ke follow kar sake—"usually" jaise vague words mat likhna.

:::answer
Ek seedha version yeh ho sakta hai: check karo ki fee paid hai ya nahi, check karo ki ID ki photo match karti hai ya nahi, aur dono haan hone par hi entry do—baaki har case mein mana kar do. Agar aapke steps mein ab bhi "khud dekh lena" likha hai, to computer use execute nahi kar payega.
:::

## Common mistakes

- Java ko "computer" ya "software" bol dena: Java ek language hai, program woh file hai jo aap likhte ho, aur run woh process hai jab machine us file ko chalati hai.
- Yeh kehna ki Java 1991 mein release hui thi: project par kaam 1991 mein shuru hua tha, public announcement **23 May 1995** ko hui, aur JDK 1.0 **23 January 1996** ko aaya.
- "Write once, run anywhere" ka matlab yeh samajh lena ki ek hi file apne aap phone app, Windows app, aur website ban jaayegi: iska asli matlab yeh hai ki wahi Java program har us machine pe chal sakta hai jahan compatible Java runtime installed ho.
- Company trivia ratne ke bajaye code likhne par dhyaan na dena: job listings batati hain ki Java ki demand hai, lekin aapke khud ke likhe chhote programs prove karte hain ki aapko Java aati hai.

## Summary

- **Language:** Programming language woh strict rules hain jinmein aap steps likhte ho taaki computer ko beech ka koi step khud na sochna pade.
- **Java:** Java ek aisi hi language hai jismein likha program kisi bhi matching runtime wali machine pe chal sakta hai.
- **Dates:** Kaam 1991 mein Sun pe shuru hua, public announcement 23 May 1995 ko hui, aur JDK 1.0 23 January 1996 ko aaya; 2010 se Oracle ise sambhalta hai.
- **Versions:** Job posts mein aksar LTS versions 8, 11, 17, 21, aur ab 25 dikhte hain, aur yeh course JDK 21 use karta hai.
- **Backend focus:** India ki bahut saari backend jobs Java maangti hain, aur phone ki screen wala app peeche chalne wale backend program se bilkul alag hota hai.

Agle chapter mein aap JDK 21 install karoge aur apna pehla ek-line program chalaoge—history yahin khatam hoti hai aur ab keyboard pe asli kaam shuru hota hai.

## Practice

1. Agar koi dost kahe, "Java 1991 mein aayi thi, aur write once, run anywhere ka matlab meri file pehle se Android app hai," to aap kya theek karoge?

:::answer
1991 wali baat itni sahi hai ki kaam Sun pe usi saal shuru hua tha, lekin public announcement **23 May 1995** ko hui aur JDK 1.0 **23 January 1996** ko release hua. Slogan ke baare mein yeh clear karo ki Java program unhi machines pe chalta hai jinpe Java runtime installed ho—woh file apne aap phone app nahi ban jaati, aur naya Android UI code aksar Kotlin mein likha jaata hai jo backend program se alag hota hai.
:::

2. Aapke cousin ko weekend pe photos ka naam badalne ke liye ek script chahiye, aur placement cell backend roles ke liye resume pe Java chahti hai. Kaun sa tool kis kaam ke liye sahi hai?

:::answer
Photos rename karne ke liye Java ke bade setup ki zaroorat nahi hai—ek chhoti scripting language aise one-evening kaam ke liye zyada tez hai. Placement ke liye Java bilkul sahi hai kyunki backend listings ise maangti hain aur iske strict rules aapko bade systems ke liye tayyar karte hain. Java se bhi files rename ho sakti hain par woh unnecessary heavy padega, jabki sirf scripting language seekhne se backend interview mein gap reh jaayega.
:::

## Interview Q&A

:::qa
Simple words mein programming language kya hoti hai?
---
Programming language woh strict rules hain jinmein aap computer ke liye step-by-step instructions likhte ho taaki machine ko kuch guess na karna pade. Java ek language hai, usmein likhi text file ek program hai, aur machine ka use execute karna ek run hai—interview mein in teeno terms ko alag rakhna fundamentals ko clear dikhata hai.
:::

:::qa
Java kisne banayi, aur public mein kab launch hui?
---
Sun Microsystems mein **James Gosling** ne language ka kaam lead kiya, aur **Mike Sheridan** wa **Patrick Naughton** shuru ki team mein the. Project 1991 mein **Oak** naam se shuru hua aur baad mein **Java** bana; Sun ne ise **23 May 1995** ko announce kiya aur **JDK 1.0** **23 January 1996** ko release hua. Oracle ne **27 January 2010** ko Sun ki kharid poori ki aur aaj platform ko sambhalta hai.
:::

:::qa
"Write once, run anywhere" sach mein kya promise karta hai?
---
Iska matlab hai ki aap program ek baar likhte ho aur har us operating system pe chala sakte ho jahan Java runtime installed ho, bajaye Windows, Mac, aur Linux ke liye alag-alag code likhne ke. Iska matlab yeh bilkul nahi ki ek hi source file website, desktop installer, aur phone app ban jaayegi—har machine pe runtime hona zaroori hai, jise hum JDK wale chapter mein detail mein samjhenge.
:::

:::qa
Ek fresher ko kaun sa Java version install karna chahiye?
---
Is course ke liye **JDK 21** install karo, jo 19 September 2023 ka LTS (Long-Term Support) release hai. Kai teams ab bhi Java 8, 11, ya 17 use karti hain aur Java 25 (16 September 2025) naya LTS hai, lekin 21 pe seekhe core concepts har version mein kaam aate hain—bas purane codebase mein naye syntax features use karne se bacho.
:::

:::qa
Backend job ke liye Java kyun seekhein, sirf Android ke liye kyun nahi?
---
Backend program request leta hai, business rules lagata hai, aur result store karta hai—yeh screen ke peeche wala hissa hai, aur India ki kai backend services Java mein likhi hain. Android development ek alag track hai jahan Google naye UI code ke liye Kotlin recommend karta hai. Agar job description mein "Java, Spring, SQL" likha hai, to mobile layouts ke bajaye server-side Java se shuru karo.
:::
