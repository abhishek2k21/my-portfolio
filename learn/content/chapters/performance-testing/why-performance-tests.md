---
title: "Why Performance Tests Exist"
slug: why-performance-tests
section: performance-testing
description: "Performance test yeh poochta hai ki system chune hue load pe kaisa behave karta hai. 100 users aur 1 percent lesson numbers hain, measurement nahi."
tags: ["performance", "load", "stress"]
code: java
template: concept
---

## Why it matters

Ek sahi click sirf itna kehta hai ki ek user ka page khula. Woh yeh nahi kehta ki sau scripts ek saath request bhejein to error kitni hai. Performance test woh sawal hai, aur bina is sawal ke aap ek akele page ko speed ka naam de dete ho. Interviewer load, stress, soak, aur spike alag-alag poochta hai, aur number ke saath yeh bhi poochta hai ki woh number lesson hai ya measured result. Asli job mein checkout ka plan pehle expected count likhta hai, phir us count pe error rate ka limit, aur us limit ko tab tak lesson assumption kehta hai jab tak team ka real target na aaye.

## Definition

Performance test woh test hai jo yeh poochta hai ki system ek chune hue load pe kaisa behave karta hai. Load expected count hai. Stress us count ke paar jaata hai. Soak usi count ko lambi der tak pakde rakhta hai. Spike count ko achanak uchhalta hai. English mein is test ko performance test kehte hain.

Chhota example: load ka lesson sawal yeh line hai, `100 users, error rate under 1 percent`. Yahan 100 aur 1 percent lesson numbers hain. Yeh kisi company ka measured result nahi hai. Aap in numbers ko class ke assumption ki tarah padhte ho. Dashboard ki tarah nahi.

## How it works

### Sawal pehle, tool baad mein

Performance test tab shuru hota hai jab aap sawal likh chuke ho. Sawal do hisson ka hota hai: kitne users, aur kaun sa limit. Users yahan log nahi hain. Users script hain jo request bhejte hain. Tool inhe virtual user kehta hai. Isliye 100 users ka matlab 100 scripts hai. Is page pe koi tool start nahi hota. Aap sirf sawal ka shape seekhte ho. Graph tab useful hai jab aap pehle se jaante ho ki pass kya hai. Limit ke bina "tez" ek feeling ban jata hai, aur feeling har reader ke liye alag hoti hai.

### Load expected count hai

Load ka matlab expected count ko steady rakhna hai. Expected count woh number hai jo aapne sawal mein chuna. Is lesson mein woh 100 hai. Aap 100 ko beech run mein 500 nahi banaate, kyunki phir sawal badal gaya. Error rate ka limit is lesson mein 1 percent se neeche hai. 100 aur 1 percent lesson numbers hain, measurement nahi. Yeh kisi company ke traffic se nahi aaye. Aap inhe class ke assumption ki tarah bolte ho. Jab team apna real target de, tab aap number badalte ho. Tab tak label lesson rehta hai. Load roz ka test isliye hai kyunki roz aap yahi dekhna chahte ho: expected count pe error rate limit ke andar hai ya nahi. Ek fast page jo errors de, load ka pass nahi hai. Time theek dikhe aur requests fail hon, to sawal adhoora tha. Isliye count aur error rate ek hi line mein likhe jaate hain.

### Stress limit ke paar jaata hai

Stress expected count ke paar jaata hai. Wajah yeh hai ki aap pehla tootna dekhna chahte ho. Tootna error ho sakta hai, timeout ho sakta hai, ya bahut slow response. Stress roz ka test nahi hai. Roz ka sawal load hai, chhota aur repeatable. Stress tab chalte ho jab limit dhundhni ho. Errors badhne ke baad aur users jodna us sawal ko dhundhla karta hai. Pehle rukte ho aur dekhte ho kaun sa signal bigda. Is page pe woh run nahi hota. Aap sirf naam alag rakhte ho taaki report galat sawal ka jawab na de.

### Soak time hai, spike jump hai

Soak usi path ko lambi der pakde rakhta hai. Count badalne ki zaroorat nahi. Time badalta hai. Wajah yeh hai ki kuch bugs pehle minute mein nahi dikhte. Connection jo wapas pool mein nahi jaata, dheere seats khatam karta hai. Memory dheere badh sakti hai. Is page pe ghante ka run nahi hai. Aap sirf sawal ka naam rakhte ho, taaki pehla minute poori kahani na ban jaye. Spike alag hai. Spike count ko achanak uchhalta hai. Stress dheere paar jaata hai. Spike jump hai. System jo dheere climb se bach jaye, jump pe fail ho sakta hai, kyunki pool us pal khali ho. Shaant samples average ko neeche kheenchte hain, isliye average jump ko chhupa sakta hai. Spike ka naam load ya stress se mat badlo. Chaar naam isliye alag hain kyunki chaar sawal alag hain. Ek hi report chaaron ka jawab nahi de sakti.

| | Load | Stress | Soak | Spike |
| --- | --- | --- | --- | --- |
| Kya hai | Expected count pe sawal | Count ke paar ka sawal | Lambi der ka sawal | Achanak jump ka sawal |
| Syntax | `100 users` | `past the count` | `hold the count` | `jump the count` |
| Kab use karo | Roz ka plan | Limit dhundhni ho | Dheema bug dhundhna ho | Achanak bheed ka sawal |
| Speed ya memory | Count steady rehta hai | Kaam badhta jaata hai | Time lamba hota hai | Count ek pal mein badalta hai |
| Common pitfall | Stress ko roz ka test bana dena | Errors ke baad aur users jodna | Pehle minute ko poori kahani maan lena | Average se jump chhupa dena |

Roz ke plan ke liye load chuno, kyunki wahi expected count hai aur error rate ka limit usi ke saath likha jaata hai.

Is page ka har number lesson assumption hai. 100 users aur 1 percent se neeche error rate kisi company ka measured result nahi hai. Bina label lesson ke reader 100 ko live traffic samajh leta hai.

## Example

Pehla program chaar naam print karta hai, ek line pe ek sawal. Output se pehle guess karo: pehli line kaun sa naam hai?

```java LoadKinds.java run
public class LoadKinds {
    public static void main(String[] args) {
        // four names, one performance question each
        System.out.println("load");
        System.out.println("stress");
        System.out.println("soak");
        System.out.println("spike");
    }
}
```

**Expected output**

```output
load
stress
soak
spike
```

Pehli line `load` hai, expected count wala sawal. Doosri `stress` hai, us count ke paar. Teesri `soak` hai, lamba time. Chauthi `spike` hai, achanak jump. Program koi tool start nahi karta. Woh sirf chaar naam alag rakhta hai taaki aap unhe ek hi word mein na mila do.

Doosra program load ka lesson sawal print karta hai. 100 aur 1 percent lesson numbers hain, measurement nahi. Poori line kya hogi?

```java LoadQuestion.java run
public class LoadQuestion {
    public static void main(String[] args) {
        // lesson question for load, not a measured result
        System.out.println("100 users, error rate under 1 percent");
    }
}
```

**Expected output**

```output
100 users, error rate under 1 percent
```

Line mein count bhi hai aur error rate ka limit bhi. Dono lesson numbers hain. Yeh kisi run ki table nahi hai aur kisi company ka traffic nahi hai. Agar aap sirf `100 users` likho, limit gayab ho jaata hai aur "tez" phir se feeling ban jata hai.

Khud try karo. Load ka count 40 ho aur error rate ka limit 1 percent hi rahe. Line kya hogi, aur 40 kis tarah ka number hai?

:::answer
Line `40 users, error rate under 1 percent` hogi. 40 aur 1 percent dono lesson numbers hain. Yeh kisi run ka measured result nahi hai. Sawal wahi rehta hai: expected count pe error rate limit ke andar hai ya nahi.
:::

## Common mistakes

- Ek sahi click ko performance maan lena. Ek click sirf functional sawal hai.
- Stress ko roz ka test bana dena. Roz ka sawal load hai.
- Soak ko pehle minute se judge karna. Soak ka sawal lamba time hai.
- Spike ko average mein chhupa dena. Jump shaant samples ke neeche gir jaata hai.
- 100 users ko kisi company ka traffic bata dena. Woh lesson number hai, measurement nahi.

## Summary

- **Performance sawal.** Yeh test poochta hai ki system chune hue load pe kaisa behave karta hai, ek click sahi hai ya nahi yeh nahi.
- **Load.** Expected count steady rehta hai, aur error rate ka limit usi line mein likha jaata hai.
- **Stress.** Count limit ke paar jaata hai taaki pehla tootna dikhe, aur yeh roz ka test nahi hai.
- **Soak aur spike.** Soak lamba time hai. Spike achanak jump hai. Dono ka naam load se alag rehta hai.
- **Lesson numbers.** 100 users aur 1 percent lesson assumptions hain. Yeh kisi company ka measured result nahi hai.

Agla chapter JMeter Plan Shape hai. Wahan aap thread group, sampler, aur listener ka naam alag karoge, bina GUI khole.

## Practice

1. Load aur stress mein farak kya hai, aur 100 users kis tarah ka number hai?

:::answer
Load expected count ko steady rakhta hai. Stress us count ke paar jaata hai taaki pehla tootna dikhe. 100 users is page ka lesson number hai. Yeh kisi company ka measured traffic nahi hai. Error rate ka lesson limit 1 percent se neeche hai, aur woh bhi measurement nahi hai.
:::

2. Soak aur spike ko load kyun nahi kehna chahiye?

:::answer
Soak ka sawal time ka hai. Count wahi reh sakta hai, der lambi hoti hai, taaki dheema bug dikhe. Spike ka sawal achanak jump ka hai. Stress dheere paar jaata hai, spike uchhalta hai. Agar teenon ko load kaho, report galat sawal ka jawab deti hai.
:::

## Interview Q&A

:::qa
Performance test functional test se kaise alag hai?
---
Functional test poochta hai ki ek user ka jawab sahi hai ya nahi. Performance test poochta hai ki chune hue load pe system kaisa behave karta hai. Load expected count hai. Is lesson mein woh count 100 users hai aur error rate ka limit 1 percent se neeche hai. Dono lesson numbers hain, kisi company ka measured result nahi.
:::

:::qa
Load, stress, soak, aur spike ko ek-ek line mein kaise bolo?
---
Load expected count ko steady rakhta hai. Stress us count ke paar jaata hai. Soak usi count ko lambi der pakadta hai. Spike count ko achanak uchhalta hai. Chaar naam chaar sawal hain. Ek ko doosre ka report mat kaho, kyunki sawal badal gaya to jawab bhi badal gaya.
:::

:::qa
100 users aur 1 percent ko result kyun nahi keh sakte?
---
Dono is page ke lesson numbers hain. Koi tool yahan chala nahi, aur koi company ka traffic measure nahi hua. Aap kehte ho in this lesson the load question is 100 users and an error rate under 1 percent. Jab team real target de, tab number badalta hai. Tab tak label lesson rehta hai.
:::

:::qa
Error rate load ke sawal mein kyun likha jaata hai?
---
Sirf count yeh nahi kehta ki pass kya hai. Page tez fail ho sakta hai aur time chhota dikhega. Error rate fails ko requests se compare karta hai. Is lesson mein limit 1 percent se neeche hai, aur woh lesson number hai. Bina limit ke tez ek feeling reh jaata hai, aur feeling har reader pe badalti hai.
:::
