---
title: "Manual Testing"
slug: manual-testing
section: testing-basics
description: "Manual testing mein ek insaan check chalata hai. Scripted ke steps likhe hote hain. Exploratory ek charter aur notes ke saath chalti hai."
tags: ["manual", "scripted", "exploratory"]
code: java
template: concept
---

## Why it matters

Expected result pehli baar aankh se dikhta hai, tool se pehle. Login ke steps likhe hon to doosra insaan wahi raasta chalta hai. Charter ho to aap ek jagah dhoondte ho aur note likhte ho, kyunki bina note ke session hua hi nahi. Interviewer scripted aur exploratory ko alag define karwata hai. Asli job mein wahi check baad mein repeat hota hai jo ek baar sach mein dekhne layak tha.

## Definition

Manual testing woh check hai jo ek insaan khud chalata hai. English mein ise manual testing kehte hain. Scripted ka matlab hai steps pehle se likhe hain. Aap unhe padh kar chalte ho. Exploratory ka matlab hai aap ek charter follow karte ho aur notes likhte ho. Charter woh chhoti line hai jo batati hai kahan dekhna hai.

Chhota example: likha hua login case scripted hai. Classroom cart pe "size S landed as M" exploratory ki note hai. Jo check har build pe dubara chalega, use baad mein repeat karo. Ek baar ki nazar insaan ke paas rehti hai.

## How it works

### Insaan pehle dekhta hai

Manual isliye pehle aata hai kyunki expected result tab tak pakka nahi hota jab tak kisi ne use dekha na ho. Aap galat expected ko roz repeat kar sakte ho agar pehli baar aankh ne use judge na kiya ho. Scripted case woh likha hua login hai: page kholo, demo user likho, submit karo, home dikhe. Aap beech mein naya step jod kar usi case ko pass nahi karte. Naya step zaroori lage to case update karo aur dubara chalao. Actual result screen ka text hai, sirf ek green dot nahi. "Login works" judge nahi hota. Home screen dikhi, yeh judge hota hai.

Scripted isliye seedha hai kyunki doosra insaan wahi steps chala sakta hai. Weak tab hota hai jab steps mein "etc" ho ya expected khali ho. Etc ka matlab writer ko bhi nahi pata. Khali expected ka matlab pass har reader ke liye alag hai. Login ka case chhota rakho. Password rule aur home screen do cases hain. Ek mein dono ghol doge to fail yeh nahi batayega kaun sa toota.

### Charter aur note

Exploratory random clicking nahi hai. Charter pehle likho: is session mein classroom cart ka size dekho, payments mat kholo. Time box rakho taaki aap poora product ghoomte na raho. Time khatam ho to ruk jao. Bachi hui curiosity agla charter hai, isi session ka extra time nahi. Session ke dauran "clicked around" mat likho. Likho kya try kiya aur kya dikha. Lesson ki note ek line hai: `size S landed as M`. Yeh note bug report ka beej ban sakti hai. Bina note ke aapne mouse chalaya, session nahi hua.

Charter aur scripted case ek doosre ke dushman nahi hain. Scripted wahan hai jahan steps pehle se pakke hain, jaise login. Exploratory wahan hai jahan aap abhi seekh rahe ho ki size kahan bigadta hai. Exploratory se naya sawal nikalta hai. Woh sawal agla scripted case ban sakta hai jab aap use dobara chalana chahte ho. Dono manual hain. Dono mein insaan actual result likhta hai.

### Repeat tab, jab layak ho

Har manual check ko turant repeat machine ko mat do. Ek baar ki nazar ka expected abhi hil sakta hai. Jo check har build pe chalega, jaise likha hua login, woh repeat ke layak hai. Jo charter ek baar size ka note laaya, woh tab tak insaan ke paas rehta hai jab tak wahi note dobara maanga na jaye. Repeat se pehle steps chhote aur expected judge hone layak hone chahiye. "Works" wala expected repeat karoge to galat check roz chalega. Agle chapter mein case ki quality hai. Yahan itna hai ki pehle insaan dekhe, phir wahi check repeat ho jo dobara chalane layak hai.

Scripted aur exploratory ka time alag hai. Scripted ka time steps jitna hai. Exploratory ka time box pehle se likha hai. Dono ko ek ghante ka "testing" mat kaho. Naam se pata chalta hai aap likhe hue login chala rahe ho ya note bana rahe ho. Model pehle `scripted:login` print karta hai jab steps likhe hon. Doosra `exploratory` aur wohi ek note print karta hai. Koi browser yahan nahi khulta.

| | Scripted | Exploratory |
| --- | --- | --- |
| Kya hai | Likhe hue steps ko insaan chalata hai | Charter ke peeche notes |
| Syntax | `scripted:login` | `exploratory` aur `size S landed as M` |
| Kab use karo | Steps pehle se pakke hon | Abhi seekhna ho ki kya bigadta hai |
| Speed ya memory | Steps jitna time, seedha | Time box, note likhna padta hai |
| Common pitfall | Beech mein step jod kar pass kar dena | Bina note ke clicking ko session bolna |

Steps pakke hon to scripted chuno, kyunki doosra insaan wahi raasta chalta hai. Seekhna ho to exploratory chuno, aur ek line ka note likho. Repeat us check ko do jo har build pe dubara chalega.

Neeche ke programs lesson model hain. Yeh test tool nahi hain. Yeh scripted ya exploratory ka label print karte hain. Koi browser yahan nahi chalta.

## Example

Pehla model likhe hue login steps dekhta hai. Label guess karo.

```java ScriptedCase.java run
public class ScriptedCase {
    public static void main(String[] args) {
        // lesson model: scripted means the login steps are already written
        String steps = "open login, type the demo user, submit";
        if (!steps.isEmpty()) {
            System.out.println("scripted:login");
        }
    }
}
```

Steps likhe hain. Kaun sa type print hoga?

```output
scripted:login
```

`scripted:login` isliye hai kyunki steps pehle se likhe hain. Khali steps pe yeh line nahi aati. Yeh insaan wahi login case chalata hai. Model browser nahi kholta. Woh sirf naam print karta hai taaki scripted aur exploratory alag dikhen.

Doosra model charter ka note print karta hai. Do lines guess karo.

```java ExploreNote.java run
public class ExploreNote {
    public static void main(String[] args) {
        // lesson model: exploratory follows a charter and keeps a one-line note
        System.out.println("exploratory");
        System.out.println("size S landed as M");
    }
}
```

Pehli line kya hai, aur note kya kehti hai? Guess karke output padho.

```output
exploratory
size S landed as M
```

Pehli line `exploratory` hai, kyunki aap charter follow kar rahe ho. Doosri line note hai: size S size M ban kar dikhi. Yeh classroom cart hai. Note ke bina session ka koi record nahi. Yahi line baad mein bug report ka actual ban sakti hai. Abhi yeh sirf note hai.

Khud try karo. Login ke steps likhe hain, par aap beech mein ek naya click jod kar pass kar dete ho. Yeh scripted rehta hai ya toot jaata hai?

:::answer
Yeh scripted toot jaata hai. Pass unhi steps ka hai jo likhe the. Naya click zaroori ho to case update karo aur dubara chalao. Actual result home screen ka text hai, ek green dot nahi.
:::

## Common mistakes

- Exploratory ko random clicking samajhna aur note na likhna.
- Scripted case mein beech ka naya step jod kar pass kar dena.
- "Clicked around" ko session ka result maan lena.
- Har pehli nazar ko turant repeat kar dena.
- Scripted aur exploratory dono ko ek hi "testing" ghanta bol dena.

## Summary

- **Insaan.** Manual testing mein ek insaan check khud chalata hai.
- **Scripted.** Steps likhe hote hain, jaise login ka case.
- **Exploratory.** Charter follow hota hai aur note likhi jaati hai: size S landed as M.
- **Repeat.** Woh check repeat karo jo har build pe dubara chalega.
- **Model.** Yeh programs labels aur ek note dikhate hain. Yeh test tool nahi hain.

Agla chapter Test Case Quality hai. Wahan title, chhote steps, aur expected result doosre insaan ke judge ke layak hone chahiye.

## Practice

1. Login ke steps pehle se likhe hain. Yeh scripted hai ya exploratory, aur pass kab toot-ta hai?

:::answer
Yeh scripted hai. Pass unhi steps ka hai jo likhe the. Beech mein naya step jod kar pass karoge to case toot jaata hai. Pehle case update karo, phir dubara chalao. Actual result screen ka text hona chahiye.
:::

2. Cart pe size S ki jagah M dikha. Exploratory ki note kya hogi, aur bina note ke kya bacha?

:::answer
Note `size S landed as M` hai. Bina note ke session ka record nahi bacha, chahe aapne mouse chalaya ho. Yahi line baad mein report ka actual ban sakti hai. Charter payments ki taraf nahi jaata.
:::

## Interview Q&A

:::qa
Manual testing kya hai?
---
Manual testing woh check hai jo ek insaan khud chalata hai. Scripted mein steps pehle se likhe hote hain. Exploratory mein aap charter follow karte ho aur notes likhte ho. Dono mein actual result aankh se likha jaata hai. Tool uske baad aata hai, pehle nahi.
:::

:::qa
Scripted aur exploratory mein farq kya hai?
---
Scripted likhe hue steps hain, jaise login. Aap unhe padh kar chalte ho aur beech mein naya step jod kar pass nahi karte. Exploratory ek charter hai aur ek note. Random clicking exploratory nahi hai. Bina note ke session hua hi nahi.
:::

:::qa
Check ko repeat kab karte ho?
---
Jab woh check har build pe dubara chalane layak ho, jaise likha hua login. Ek baar ki nazar insaan ke paas rehti hai jab tak wahi note dobara na manga jaye. Repeat se pehle expected doosre insaan ke judge ke layak hona chahiye. "Works" roz repeat mat karo.
:::

:::qa
Exploratory ki note kaisi hoti hai?
---
Ek line jo kehti hai kya try hua aur kya dikha. Is lesson mein `size S landed as M`. "Clicked around" note nahi hai. Yahi line baad mein bug report ka beej ban sakti hai. Charter yeh bhi kehta hai kahan nahi jana, jaise payments.
:::
