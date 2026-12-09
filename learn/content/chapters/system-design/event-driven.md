---
title: "Event-driven architecture"
slug: event-driven
section: system-design
description: "Outbox flags 1, 1, 0, 1 ka gap 1 hai. Version 3, known 2, accept 0 hai."
tags: ["events","outbox","schema"]
template: concept
code: java
---

## Why it matters

Service apni row bacha le aur kisi ko batana bhool jaaye, ya sabko bata de aur phir row rollback ho jaaye. Interviewer poochta hai agla step kaun decide karta hai, aur row aur event saath kaise rehte hain. Asli job mein order bina notice ke na bache, aur listener aise notice pe kaam na kare jiska order rollback ho chuka ho. Is lesson ki assumption yeh hai: chaar outbox flags 1, 1, 0, aur 1 hain, gap 1 hai, aur event version 3, known 2, accept 0 hai. Yeh kisi product ki missing-event rate nahi hai.

## Definition

Event-driven design mein service apni likhai khatam karti hai aur event publish karti hai. Event ek record hai ki kuch ho chuka. Doosri services react karti hain. Choreography ka matlab hai koi conductor nahi: har service jaanti hai kaun se events uske kaam ke hain aur woh kya karegi. Orchestration ka matlab hai ek service baaki ko agla step, order mein, batati hai. Outbox row aur event ko ek hi database likhai mein rakhta hai, taaki ek bache aur doosra na kho jaaye.

Notice board socho. Har desk woh notices padhta hai jo uske kaam ki hon, aur apna agla kaam khud karta hai. Koi doosre desk ko hukm dene nahi jaata. Jo supervisor har desk ko order mein bulaye, woh doosri shape hai: padhna aasan, aur bhar jaana bhi aasan.

Chhota example: flags 1, 1, 0, aur 1 mein ek 0 hai, aur `OutboxGap` 1 print karta hai. Consumer jo version 1 aur 2 jaanta hai, version 3 ko accept nahi karta, isliye `SchemaFit` 0 print karta hai.

## How it works

### Conductor nahi, ya ek conductor

Choreography mein conductor nahi hota. Har service jaanti hai kaun se events uske kaam ke hain, aur event aane pe woh kya karegi. Nayi service sun sakti hai, baaki ko badle bina. Daam yeh hai ki flow loose rehta hai aur use follow karna mushkil hota hai. Ek service kholo to har step nahi dikhta. Chhuta hua event chup rehta hai: agle desk ne notice suna hi nahi, aur koi ek jagah us khamoshi ki report nahi karti.

Orchestration ek service ko zimma deti hai. Woh conductor baaki ko agla step, order mein, batata hai. Flow padhna aasan hai, kyunki steps ek jagah baithe hain. Daam yeh hai ki conductor bottleneck ban sakta hai, aur ek aisi jagah ban sakta hai jise up rehna hi hai. Har naya step usi ek service ka badlaav hai. Choreography loose rehti hai. Orchestration padhne mein seedhi rehti hai. Chunav isi trade se hota hai, kisi product ke private diagram se nahi.

### Row aur notice, saath

Outbox pattern ek phat ko band karta hai. Order commit karke event bhejna bhool jao, yeh mana hai. Order bach jaayega aur kisi ko pata nahi chalega. Event bhej kar order rollback kar do, yeh bhi mana hai. Listener aise order pe kaam kar baithega jo hai hi nahi. Ilaj ek database transaction hai: dono rows saath bachti hain, ya koi nahi. Order row aur outbox row usi transaction mein likho. Publisher outbox padhta hai aur bhejta hai. Publisher send ke baad, row ko sent mark karne se pehle, crash ho jaaye to woh do baar bhej sakta hai. Repeat gap nahi hai. Gap ka matlab hai outbox row likhi hi nahi gayi.

Yahan chaar orders ke outbox flags 1, 1, 0, aur 1 hain. 1 ka matlab hai outbox row order ke saath likhi gayi. 0 ka matlab hai gap. `OutboxGap` zeros ginta hai aur 1 print karta hai. Teesra flag 1 hota to gap 0 hota. File 0 rakhti hai, isliye 1 print karti hai. Yeh flags lesson ke inputs hain, naapi hui miss rate nahi.

Event schema payload ki shape hai, woh fields jo record le jaata hai, aur uspe version hota hai. Consumer jo version 1 aur 2 samajhta hai, version 3 ko reject kare, fields guess na kare. Guess naye field ko galat matlab de deta hai. `SchemaFit` accepted ko 1 tabhi rakhta hai jab event version known version se bada na ho. Event version 3, known 2, us test pe fail hota hai, isliye accepted 0 hai, matlab accept nahi hua. Print 0 hai.

:::diagram
title: Order aur notice saath commit
caption: Order row aur outbox row saath commit hote hain. Flags 1, 1, 0, aur 1 ek gap 1 chhodte hain.
lane: order row | outbox row | publisher | listener
:::

| | choreography | orchestration |
| --- | --- | --- |
| Kya hai | Har service un events pe react karti hai jo uske kaam ke hon | Ek service baaki ko agla step, order mein, batati hai |
| Agla step kaun decide karta hai | Woh service jisne event suna | Conductor |
| Failure | Chhuta event chup rehta hai, aur poora flow ek jagah nahi padh sakte | Conductor bottleneck ban sakta hai, aur ek jagah jo up rahe |
| Kab use karo | Services alag rahein, aur naya listener baaki ko edit kiye bina jud sake | Steps ek jagah, order mein, padhne hon | 
| Common pitfall | Jab step chale hi na, koi poora path na dikha sake | Har naya step conductor ka badlaav hai |

Kaun sa chunoon? Choreography lo jab services alag rehni chahiye aur flow reactions ka set ho. Orchestration lo jab steps ek jagah padhne hon aur unka order sakht ho. Dono mein order row aur outbox row ek hi transaction mein likho. `OutboxGap` 1 print karta hai. `SchemaFit` 0 print karta hai. Teesra flag 1 kar do to gap 0 ho jaata hai.


## Example

Pehle gap. Phir version. Guess: 1, phir 0.

```java OutboxGap.java run
public class OutboxGap {
    public static void main(String[] args) {
        // 1 means the outbox row was written with the order
        int[] outbox = {1, 1, 0, 1};
        int gap = 0;
        for (int row : outbox) if (row == 0) gap += 1;
        System.out.println(gap);
    }
}
```

**Expected output**

```output
1
```

Har line pe, `outbox` 1, 1, 0, aur 1 rakhta hai. `gap` 0 se shuru hota hai. Loop har flag dekhta hai aur 1 jodta hai jab flag 0 ho. Sirf teesra flag 0 hai, isliye `gap` 1 ban jaata hai. `println` 1 print karta hai. Comment kehta hai 1 ka matlab hai outbox row order ke saath likhi gayi. 0 woh order hai jo bina notice ke bacha.

```java SchemaFit.java run
public class SchemaFit {
    public static void main(String[] args) {
        // consumer understands versions 1 through 2, and this event is 3
        int eventVersion = 3;
        int known = 2;
        int accepted = eventVersion <= known ? 1 : 0;
        System.out.println(accepted);
    }
}
```

**Expected output**

```output
0
```

Har line pe, `eventVersion` 3 hai aur `known` 2 hai. `accepted` 1 tabhi hota hai jab event version known version se bada na ho. Teen, 2 se bada hai, isliye ternary 0 leta hai. `println` 0 print karta hai, matlab accept nahi hua. Comment kehta hai consumer version 1 se 2 tak jaanta hai. Version 3 ke fields guess karoge to unka matlab galat padh jaayega.

Khud try karo. Teesra flag 1 hota to gap kya hota?

:::answer
0. Flags 1, 1, 1, aur 1 mein koi zero nahi, isliye gap ki ginti 0 hai. File teesra flag 0 rakhti hai, aur `OutboxGap` 1 print karta hai. Version alag hai: version 3, known 2, phir bhi 0 print hota hai.
:::


## Common mistakes

- Order commit karke event baad mein bhejna. Beech ka crash row chhod jaata hai, notice nahi.
- Event bhej kar order rollback kar dena. Listener aise order pe kaam karta hai jo hai hi nahi.
- Version 3 ke fields guess karna. Consumer 1 aur 2 jaanta hai, aur `SchemaFit` 0 print karta hai.
- Choreography mein conductor dhundhna. Koi nahi hai, isliye poora flow ek file mein nahi hota.
- Gap 1 ko naapi hui miss rate kehna. Flags 1, 1, 0, aur 1 lesson ke inputs hain.

## Summary

- **Choreography.** Har service un events pe react karti hai jo uske kaam ke hon, aur conductor nahi hota.
- **Orchestration.** Ek service baaki ko agla step batati hai, aur woh conductor bottleneck ban sakta hai.
- **Outbox.** Order row aur outbox row ek hi database transaction mein likhte ho.
- **Gap.** Flags 1, 1, 0, aur 1 mein ek missing row hai, aur `OutboxGap` 1 print karta hai.
- **Schema.** Consumer jo version 2 jaanta hai, version 3 ko reject karta hai, aur `SchemaFit` 0 print karta hai.

Outbox ek event hai jo row ke saath likha gaya. Agle chapter ka naam CQRS and event sourcing hai. Woh event log ko source of truth banata hai aur alag read model khada karta hai.

## Practice

1. `OutboxGap` kya print karta hai, aur teesra flag 1 ho to gap kya hota hai?

:::answer
1. Flags 1, 1, 0, aur 1 hain, aur unmein se ek hi 0 hai, isliye gap ki ginti 1 hai. Teesra flag 1 hota to koi flag 0 na hota aur gap 0 hota. File 0 rakhti hai, isliye `OutboxGap` 1 print karta hai. 1 ka matlab hai outbox row order ke saath likhi gayi.
:::


2. `SchemaFit` 0 kyun print karta hai?

:::answer
Event version 3 hai aur known version 2 hai. Accepted 1 tabhi hota hai jab event version known version se bada na ho. Teen, 2 se bada hai, isliye accepted 0 hai, matlab accept nahi hua. Consumer version 3 ko reject kare, fields guess na kare. Guess naye field ko galat matlab de deta hai.
:::


## Interview Q&A

:::qa
Outbox do failure modes kaise band karta hai?
---
Ek failure order commit karti hai aur event bhejne se pehle mar jaati hai, isliye order bachta hai aur kisi ko pata nahi. Doosri event bhej deti hai aur phir order rollback kar deti hai, isliye listener aise order pe kaam karta hai jo hai hi nahi. Order row aur outbox row ek hi database transaction mein likho: dono rows bachte hain, ya koi nahi. Publisher outbox padhta hai aur bhejta hai. Flags 1, 1, 0, aur 1 mein ek gap hai, aur `OutboxGap` 1 print karta hai.
:::


:::qa
Gap 1 flags se kaise banta hai?
---
1 ka matlab hai outbox row order ke saath likhi gayi. 0 ka matlab hai woh row missing hai. Flags 1, 1, 0, aur 1 hain, isliye ek order ka gap hai. Loop har 0 pe 1 jodta hai, aur `OutboxGap` 1 print karta hai. Teesra flag 1 hota to gap 0 hota. File 0 rakhti hai. Yeh flags lesson ke inputs hain, missing events ki naapi hui rate nahi.
:::


:::qa
Choreography aur orchestration mein farq kya hai?
---
Choreography mein conductor nahi hota. Har service jaanti hai kaun se events uske kaam ke hain aur woh kya karegi. Flow loose rehta hai, naya listener baaki ko edit kiye bina jud sakta hai, aur chhuta event chup rehta hai. Orchestration ka matlab hai ek service baaki ko agla step, order mein, batati hai. Steps ek jagah padhne aasan hain, aur conductor bottleneck ban sakta hai. Dono choice outbox ki zaroorat nahi mitaatin. Row aur event phir bhi saath commit hote hain.
:::


:::qa
Version 3 ko 0 kyun milta hai?
---
Event schema payload ki shape hai, version ke saath. Consumer version 1 aur 2 jaanta hai. `SchemaFit` accepted ko 1 tabhi rakhta hai jab event version known version se bada na ho. Version 3 us test pe fail hota hai, isliye accepted 0 hai, matlab accept nahi hua. Fields guess karne se reject behtar hai, kyunki naya field galat matlab se padh jaata hai. Print 0 hai, koi error string nahi.
:::
