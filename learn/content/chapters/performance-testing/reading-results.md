---
title: "Reading a Result Table"
slug: reading-results
section: performance-testing
description: "Result row mein samples, errors, aur percentile hota hai. p95 ka matlab 95 percent lesson samples us time ya usse kam pe the. Average tail chhupa sakta hai."
tags: ["p95", "average", "errors"]
code: java
template: concept
---

## Why it matters

Average ek number mein bahut si calls ko mila deta hai, isliye paanch slow calls pachaanve fast calls ke neeche chhup sakti hain aur average theek dikhta hai. Bina percentile ke aap tail ko pass keh dete ho. Interviewer poochta hai p95 ka matlab kya hai, aur average kab dhoka deta hai. Asli job mein result table samples, errors, aur p95 alag columns mein rakhti hai, taaki ek column doosre ko cover na kare. Is page ki rows lesson rows hain, kisi company ka measured result nahi.

## Definition

Result row mein samples, errors, aur ek percentile hota hai. p95 ka matlab hai ki 95 percent lesson samples us time pe ya usse kam pe the. Average un samples ka beech ka hisaab hai, aur woh slow tail ko chhupa sakta hai. English mein is number ko percentile kehte hain, aur is lesson ka percentile p95 hai.

Chhota example: samples 100, errors 0, p95 200. Yeh lesson row hai. Doosri row mein average 50 hai aur p95 800 hai, isliye program `look-at-tail` kehta hai. 50, 200, aur 800 lesson numbers hain, measurement nahi.

## How it works

### Samples aur errors pehle

Samples woh calls hain jo row gin rahi hai. Bina sample count ke p95 yeh nahi kehta ki kitni calls pe woh number bana. 10 samples pe p95 ek kahani hai. 100 pe doosri. Is lesson mein samples 100 hain. Errors woh calls hain jo fail hui. Zero errors ka matlab is row mein koi fail nahi hai. Zero errors slow tail ko pass nahi bana deta. Time alag column hai. Errors alag column hain. Dono ko ek word "fine" mein mat milao. Is page ki 100 aur 0 lesson numbers hain. Koi tool yahan chala nahi. Aap row ka shape padh rahe ho, dashboard nahi.

### p95 tail ka number hai

p95 ka matlab hai 95 percent lesson samples us time pe ya usse kam pe the. Is lesson mein woh time 200 hai. Iska matlab yeh nahi ki har user ne 200 wait kiya. Paanch percent samples 200 se upar ho sakte hain. Percentile isliye useful hai kyunki woh ek akele bahut slow call ko poori kahani nahi banne deta, aur average ki tarah tail ko gayab bhi nahi karta. Aap p95 ko "typical user" mat kaho. Typical average ka kaam hai, aur average yahan dhoka de sakta hai. 200 lesson number hai. Yeh kisi company ka SLA nahi hai. Aap kehte ho in this lesson p95 is 200.

### Average tail chhupa sakta hai

Doosri lesson row mein average 50 hai aur p95 800 hai. Average chhota hai kyunki zyada samples tez the. p95 bada hai kyunki tail bahut slow hai. Agar aap sirf 50 padho, aap tail miss kar doge. Program isliye `look-at-tail` print karta hai. Rule yeh nahi hai ki har bada p95 production incident hai. Rule yeh hai ki chhota average aur bada p95 ek saath hon to pehle tail dekho. 50 aur 800 lesson numbers hain, measured result nahi. Aap inhe class ki row ki tarah padhte ho. Real run pe aap apni table se compare karoge. Woh run is page pe nahi hai.

### Errors ko time se pehle mat chhupao

p95 tab bhi padho jab errors zero na hon, par zero errors ko speed ka inaam mat do. Ek row mein errors 4 hon aur p95 chhota ho, to calls tez fail ho rahi hain. Tez fail healthy tail nahi hai. Isliye program pehli file mein errors ki line samples ke baad aur p95 se pehle print karta hai. Order yeh kehta hai: pehle kitni calls, phir kitni galat, phir tail. Average is order mein hai hi nahi, kyunki average tail ko replace kar deta hai. Doosri file average ko sirf isliye layi hai taaki aap dekh sako woh p95 se kitna door ho sakta hai. 50 aur 800 lesson numbers hain. Aap inhe company ke hafta ka graph nahi kehte. Aap kehte ho is lesson row mein average chhota hai aur tail badi hai, isliye look-at-tail.

| | Average | p95 |
| --- | --- | --- |
| Kya hai | Samples ka beech ka hisaab | 95 percent samples is time ya usse kam |
| Syntax | `average 50` | `p95 200` |
| Kab use karo | Beech ka andaaza chahiye | Slow tail dekhna ho |
| Speed ya memory | Slow calls ko neeche kheench sakta hai | Tail ko row pe rakhta hai |
| Common pitfall | 50 ko poori kahani maan lena | 200 ko har user ka wait keh dena |

Tail wale sawal pe p95 chuno, kyunki average slow calls ko tez samples ke neeche chhupa sakta hai.

Samples 100, errors 0, p95 200, average 50, aur p95 800 sab lesson rows hain. Inhe kisi company ke report ka number mat banao.

## Example

Pehla program ek lesson row print karta hai. Teesri line kya hogi?

```java LessonRow.java run
public class LessonRow {
    public static void main(String[] args) {
        // one lesson row: samples, errors, and p95
        System.out.println("samples 100");
        System.out.println("errors 0");
        System.out.println("p95 200");
    }
}
```

**Expected output**

```output
samples 100
errors 0
p95 200
```

Pehli line 100 samples hai. Doosri 0 errors hai. Teesri p95 200 hai. 100, 0, aur 200 lesson numbers hain, measurement nahi. p95 ka matlab hai 95 percent in lesson samples ka time 200 ya usse kam tha. Har user ne 200 wait kiya, yeh line yeh nahi kehti.

Doosra program average 50 aur p95 800 dekhta hai. Word kya hoga?

```java TailCheck.java run
public class TailCheck {
    public static void main(String[] args) {
        // a small average beside a large p95 means look at the tail
        int average = 50;
        int p95 = 800;
        if (average == 50 && p95 == 800) {
            System.out.println("look-at-tail");
        } else {
            System.out.println("average-ok");
        }
    }
}
```

**Expected output**

```output
look-at-tail
```

Average 50 hai aur p95 800 hai, dono lesson numbers. Chhota average tail ko chhupa raha hai, isliye line `look-at-tail` hai. `average-ok` tab hota jab yeh pair na ho. Yeh kisi company ki slow night nahi hai. Yeh padhne ka rule hai.

Khud try karo. Average 50 ho aur p95 bhi 50 ho. Program kaun sa word print karega, aur aap tail ko kyun nahi pukaroge?

:::answer
Condition average 50 aur p95 800 dono maangti hai. p95 50 hai, isliye word `average-ok` hoga. Tail alag nahi dikh raha, kyunki p95 average jitna hi hai. Yeh phir bhi lesson numbers hain, measured result nahi.
:::

## Common mistakes

- Average 50 ko poori kahani maan lena jab p95 800 ho.
- p95 200 ko har user ka wait keh dena. 95 percent us time ya usse kam pe the.
- Errors 0 ko speed ka pass keh dena. Time alag column hai.
- Samples ke bina p95 padhna. Count ke bina number adhoora hai.
- 100, 200, 50, aur 800 ko kisi company ka measured result keh dena.

## Summary

- **Row.** Samples, errors, aur percentile alag columns hain. Ek doosre ko cover nahi karta.
- **p95.** 95 percent lesson samples us time pe ya usse kam pe the. Har user ka wait nahi.
- **Lesson row.** Samples 100, errors 0, p95 200 lesson numbers hain, measurement nahi.
- **Tail.** Average 50 aur p95 800 pe program `look-at-tail` kehta hai.
- **Average.** Beech ka hisaab hai. Slow calls tez samples ke neeche chhup sakti hain.

Agla chapter Finding the Slow Part hai. Wahan aap pehle signal padhoge, jaise p95 up, phir part ka naam, aur server guess nahi karoge.

## Practice

1. p95 200 ka matlab kya hai, aur kya matlab nahi hai?

:::answer
Matlab yeh hai ki 95 percent lesson samples 200 pe ya usse kam pe the. Matlab yeh nahi hai ki har user ne 200 wait kiya. 200 lesson number hai, kisi company ka measured SLA nahi. Paanch percent samples 200 se upar ho sakte hain.
:::

2. Average 50 aur p95 800 pe program kya print karta hai, aur kyun?

:::answer
Program `look-at-tail` print karta hai. Average chhota hai kyunki zyada samples tez the. p95 bada hai kyunki tail slow hai. Sirf 50 padhoge to tail chhoot jaayegi. 50 aur 800 lesson numbers hain, measured result nahi.
:::

## Interview Q&A

:::qa
p95 ka matlab kya hai?
---
p95 ka matlab hai ki 95 percent lesson samples us time pe ya usse kam pe the. Is lesson mein woh time 200 hai. Iska matlab yeh nahi ki har user ne 200 wait kiya. Paanch percent samples usse upar ho sakte hain. 200 lesson number hai, kisi company ka measured result nahi.
:::

:::qa
Average slow tail ko kaise chhupa deta hai?
---
Average tez samples aur slow samples ko ek number mein mila deta hai. Zyada calls tez hon to average chhota rehta hai, chahe kuch calls bahut slow hon. Is lesson mein average 50 hai aur p95 800 hai, isliye program look-at-tail kehta hai. Sirf average padhoge to tail report mein nahi dikhega.
:::

:::qa
Errors zero hone ka matlab speed theek hai?
---
Nahi. Errors alag column hain aur time alag column hai. Zero errors ka matlab is lesson row mein koi fail nahi hai. p95 phir bhi bada ho sakta hai. Dono ko ek word fine mein mat milao. Samples 100 aur errors 0 lesson numbers hain, kisi live run ki table nahi.
:::

:::qa
Samples ka count p95 ke saath kyun likhte hain?
---
Bina sample count ke p95 yeh nahi kehta ki kitni calls pe woh number bana. 10 samples aur 100 samples alag kahani hain. Is lesson mein samples 100 hain. Woh lesson number hai. Aap row ko tab padhte ho jab samples, errors, aur p95 teeno likhe hon. Ek column akela sawal adhoora chhodta hai.
:::
