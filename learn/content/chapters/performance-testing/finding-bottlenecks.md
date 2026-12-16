---
title: "Finding the Slow Part"
slug: finding-bottlenecks
section: performance-testing
description: "Bottleneck woh hissa hai jis pe baaki wait karte hain. Pehle signal padho, phir part ka naam. Server guess nahi karte. Confirm baad ke real run pe hoga."
tags: ["bottleneck", "signal", "pool"]
code: java
template: concept
---

## Why it matters

Naam pehle bol doge to aap ek server ko blame kar dete ho, aur signal abhi table mein pada hai. p95 up hai ya errors up hain, yeh do alag signals hain, aur dono ka part same nahi hota. Interviewer poochta hai ki aap pehle kya padhte ho, signal ya machine ka naam. Asli job mein aap result row se signal likhte ho, phir us signal ke saath ek part ka naam rakhte ho, aur us naam ko tab tak guess kehte ho jab tak real run use confirm na kare. Is page pe woh confirm nahi hota, yahan sirf padhne ka order hai.

## Definition

Bottleneck woh hissa hai jis pe baaki system wait karta hai. Aap pehle signal padhte ho, phir part ka naam rakhte ho. Aap server guess nahi karte. English mein is hisse ko bottleneck kehte hain. Signal woh badlaav hai jo result row dikhati hai, jaise p95 up ya errors up.

Chhota example: signal `p95-up` ke saath part `db` hai. Signal `errors-up` ke saath part `pool` hai. Yeh lesson pairs hain. Aap inhe real run pe baad mein confirm karoge. Yeh page sirf order sikhata hai.

## How it works

### Signal pehle kyun

Signal woh column hai jo badla. p95 up ka matlab is lesson mein tail aur slow ho gayi. Errors up ka matlab fails badh gaye. Dono ko ek hi naam "slow" mat do. Slow time ho sakta hai, ya fail ho sakta hai. Order isliye signal se shuru hota hai kyunki naam signal ke bina ek guess hai. Guess galat part pe time barbaad karta hai. Aap table kholte ho, signal likhte ho, phir part. Ulta order yeh kehta hai ki aapne machine pehle choose kar li aur table baad mein fit ki. Interview mein yahi farak poochte hain.

### p95-up aur db, is lesson mein

Is lesson ka pehla pair signal `p95-up` aur part `db` hai. Database woh jagah hai jahan query wait kar sakti hai, aur tail us wait ko dikha sakti hai. Yeh wajah lesson ke pair ki hai, kisi live server ki diagnosis nahi. Aap yeh nahi kehte ki har slow tail database hai. Aap yeh kehte ho ki is page pe signal pehle aaya, phir part ka naam. Real run pe aap query time, lock, ya index alag se dekho ge. Woh confirm is page pe nahi hai. Aap use baad mein karoge. Abhi program sirf do lines print karta hai taaki order yaad rahe: signal, phir part.

### errors-up aur pool

Doosra pair signal `errors-up` aur part `pool` hai. Pool woh seats hain jo connection ke liye rakhi jaati hain. Seats khatam hon to nayi request error paa sakti hai, jabki CPU theek dikhe. Isliye errors up is lesson mein pool ki taraf ishara karta hai. Yeh phir bhi lesson pair hai. Aap yeh nahi jaante ki kisi company ka pool chhota hai. Aap sirf reading order practice kar rahe ho. Errors up ko database guess se mat badlo, aur p95 up ko pool guess se mat badlo, is page ke pairs mein. Signal decide karta hai kaun sa naam aage aayega. Confirm real run pe hoga. Yeh page woh run nahi karta.

### Do lines, ek word nahi

Ek word "slow" signal ko mita deta hai. p95 up time hai. Errors up fail hai. Program do lines isliye print karta hai. Pehli line signal ka naam hai. Doosri line part ka naam hai. Aap unhe ek string mein chipkaoge to order gayab ho jaata hai, aur reader part ko pehle padh leta hai. Baad ke real run pe aap wahi order dobara lagate ho. Aap row kholte ho aur dekhte ho kaun sa column badla. Agar p95 ab bhi upar hai, lesson pair db tab tak rehta hai jab tak query time us pair ko confirm na kare. Agar errors upar hain, pair pool hai. Is page pe woh row kisi tool se nahi khulti. Aap sirf order ko do lines mein dekhte ho. Part ko host name mat banao. `db` aur `pool` hisse hain, machine ka address nahi. Address bina signal ke wahi guess hai jise yeh page mana karta hai. Confirm baad mein hoga. Abhi naam signal ke baad aata hai.

| | Signal first | Server guess |
| --- | --- | --- |
| Kya hai | Pehle row ka badlaav | Pehle machine ka naam |
| Syntax | `signal p95-up` then `part db` | A server name with no signal |
| Kab use karo | Result table ke baad | Is page pe kabhi nahi |
| Speed ya memory | Ek column padhna | Galat hissa pe time |
| Common pitfall | Part ko signal se pehle likh dena | Bina signal ke server blame karna |

Signal first chuno, kyunki part ka naam signal se aata hai. Bina signal ke server ka naam ek guess hai.

Aap is pair ko real run pe baad mein confirm karoge. Yeh page sirf padhne ka order sikhata hai. Yeh kisi company ka incident nahi hai.

## Example

Pehla program p95 wala signal aur uska lesson part print karta hai. Doosri line kya hogi?

```java SlowSignal.java run
public class SlowSignal {
    public static void main(String[] args) {
        // read the signal first, then name the part
        System.out.println("signal p95-up");
        System.out.println("part db");
    }
}
```

**Expected output**

```output
signal p95-up
part db
```

Pehli line signal hai, p95 up. Doosri line part hai, db. Order signal phir part hai. Yeh lesson pair hai, live diagnosis nahi. Aap ise real run pe baad mein confirm karoge. Is page pe koi database start nahi hota.

Doosra program errors wala signal print karta hai. Part kaun sa hai?

```java ErrorSignal.java run
public class ErrorSignal {
    public static void main(String[] args) {
        // rising errors name the pool in this lesson
        System.out.println("signal errors-up");
        System.out.println("part pool");
    }
}
```

**Expected output**

```output
signal errors-up
part pool
```

Signal `errors-up` hai aur part `pool` hai. Errors badhne ko is lesson mein pool se joda gaya hai, database se nahi. Yeh bhi lesson pair hai. Confirm baad mein hoga. Program koi server guess print nahi karta.

Khud try karo. Agar aap pehle `part db` likho aur signal na likho, woh line kis column ki hai, signal ya guess?

:::answer
Woh guess hai. Part ka naam signal ke bina table se nahi aaya. Is page ka order pehle `signal p95-up` hai, phir `part db`. Signal hataoge to naam ek server guess ban jaata hai. Confirm is page pe hota nahi.
:::

## Common mistakes

- Server ka naam signal se pehle bol dena.
- Har slow tail ko database keh dena. Is page pe woh ek lesson pair hai.
- Errors up ko p95 up ka hi naam de dena. Dono signals alag hain.
- Lesson pair ko kisi company ka incident keh dena. Confirm baad ke real run pe hoga.
- CPU theek hai isliye pool ko chhod dena. Errors up is lesson mein pool ki taraf ishara karta hai.

## Summary

- **Bottleneck.** Woh hissa hai jis pe baaki wait karte hain. Naam signal ke baad aata hai.
- **Order.** Pehle signal, phir part. Server guess is page ka pehla step nahi hai.
- **p95-up.** Is lesson mein part `db` hai. Yeh diagnosis nahi, reading pair hai.
- **errors-up.** Is lesson mein part `pool` hai. Fails aur slow tail alag signals hain.
- **Confirm later.** Real run pe aap pair ko confirm karoge. Yeh page sirf order sikhata hai.

Agla course Testing in CI/CD hai. Wahan aap suite ko ek stage mein chalana seekhoge, aur Jenkins is build mein start nahi hoga.

## Practice

1. p95-up aur errors-up ka lesson part alag kyun hai?

:::answer
p95-up tail ka signal hai, isliye is lesson ka part db hai. errors-up fails ka signal hai, isliye is lesson ka part pool hai. Dono ko ek naam slow mat do. Yeh pairs reading exercise hain. Aap inhe real run pe baad mein confirm karoge. Yeh page sirf order sikhata hai.
:::

2. Bina signal ke `part db` kyun guess hai?

:::answer
Part ka naam tab banta hai jab signal pehle likha ho. Signal na ho to db ek machine ka naam hai jo aapne choose kiya. Is page ka order `signal p95-up` phir `part db` hai. Ulta order table ko baad mein fit karta hai. Confirm is page pe nahi hota.
:::

## Interview Q&A

:::qa
Bottleneck kya hai, aur aap use kaise naam dete ho?
---
Bottleneck woh hissa hai jis pe baaki system wait karta hai. Aap pehle signal padhte ho, jaise p95-up ya errors-up, phir part ka naam rakhte ho. Is lesson mein p95-up ka part db hai aur errors-up ka part pool hai. Yeh reading pairs hain. Aap inhe real run pe baad mein confirm karoge. Yeh page sirf order sikhata hai.
:::

:::qa
Server ka naam pehle kyun nahi bolte?
---
Naam signal ke bina ek guess hai. Guess galat part pe time le jaata hai. Order yeh hai ki table se signal likho, phir part. Ulta order yeh kehta hai ki machine pehle choose ho gayi aur row baad mein fit hui. Is page pe koi server start nahi hota aur koi incident file nahi hai.
:::

:::qa
p95-up ko pool se kyun nahi jodte, is lesson mein?
---
Is page pe p95-up ka pair db hai, kyunki tail wait ko dikhati hai aur lesson us wait ko database se jodta hai. errors-up ka pair pool hai, kyunki fails seats khatam hone pe aa sakte hain. Signals ko aapas mein mat badlo. Yeh diagnosis nahi hai. Confirm real run pe hoga.
:::

:::qa
Is page pe aap confirm kyun nahi karte?
---
Confirm ke liye real run chahiye, jismein query time ya pool ki free seats dikhein. Woh run yahan nahi hai. Program sirf signal aur part print karta hai. Aap order seekhte ho: signal pehle, naam baad mein. Real run baad mein aayega, aur tab aap is lesson pair ko check karoge.
:::
