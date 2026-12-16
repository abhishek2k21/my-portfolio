---
title: "Load Scenarios"
slug: scenarios
section: performance-testing
description: "Scenario ek path hai jo chune hue count pe chalta hai. Path same rehta hai. Count sawal badalta hai. 10, 50, 100, aur 20 lesson numbers hain."
tags: ["scenario", "load", "soak"]
code: java
template: concept
---

## Why it matters

Agar aap path aur count ek saath badal do, result yeh nahi kehta ki dheere kaun si change ki wajah se aaya. Checkout 10 pe aur search 100 pe do alag sawal hain, aur unhe ek scenario keh doge to report mix ho jaati hai. Interviewer poochta hai ki scenario kya hai, aur count badalne se sawal kyun badalta hai jab path wahi ho. Asli job mein ek scenario file ek path rakhti hai aur count ko alag line pe likhti hai, taaki review sirf size badle, destination nahi. Is page ke counts lesson numbers hain, kisi company ka measured traffic nahi.

## Definition

Scenario ek path hai jo ek chune hue count pe chalta hai. Path wahi rehta hai. Count sawal ko badalta hai. English mein ise scenario kehte hain. Path woh request hai, jaise checkout. Count woh scripts hain jo wahi path chalate hain.

Chhota example: checkout 10 pe, 50 pe, aur 100 pe, har line ke saath word `lesson`. Soak wahi path 20 pe pakadta hai. 10, 50, 100, aur 20 lesson numbers hain. Yeh measurement nahi hai.

## How it works

### Path same kyun rehta hai

Path scenario ki identity hai. Checkout ka matlab cart se order tak ki request hai. Search ka matlab doosri request hai. Agar aap dono ko ek naam de do, to dheera result yeh nahi bata payega ki kaun sa path wait kar raha tha. Isliye lesson path ko checkout pe rokta hai. Count badalta hai, path nahi. Yeh rule isliye hai kyunki aap ek waqt pe ek sawal padhna chahte ho. Do changes ek saath hon to aap cause nahi keh sakte. Aap sirf itna keh sakte ho ki kuch badla. Interview mein yeh line kaafi hai: the path stays, the count changes the question.

### Count sawal badalta hai

10 scripts ka checkout aur 100 scripts ka checkout same path hai, alag sawal hai. Chhota count yeh dekhta hai ki path chal bhi raha hai ya nahi. Bada count yeh dekhta hai ki wahi path expected size pe limit ke andar hai ya nahi. Is lesson mein teeno counts 10, 50, aur 100 hain, aur har line pe word `lesson` hai. Yeh kisi run ki table nahi hai. Yeh kisi company ka peak nahi hai. Label isliye har line pe hai kyunki reader sirf number yaad rakhta hai. Word lesson us yaad ko measurement banne se rokta hai. Aap 10 ko "the site has 10 users" nahi kehte. Aap kehte ho checkout at 10, lesson.

### Soak wahi path, ek count

Soak naya path nahi hai. Soak wahi checkout hai, count 20 pe ruka hua. Count climb nahi karta. Sawal time ka hai, size ka nahi. Is page pe ghante nahi chalte. Program sirf line `soak checkout 20` print karta hai taaki aap dekh sako ki path wahi hai aur count ek hai. 20 bhi lesson number hai. Agar aap soak mein count 10 se 100 tak badalte ho, to woh soak nahi raha. Woh doosra scenario ban gaya, jismein size bhi badal raha hai. Naam alag rakho. Path alag mat karo jab tak aap jaan boojh kar naya sawal na likho.

### Lesson word usi line pe

Word `lesson` footnote mein nahi hai. Woh usi line pe hai jis pe count hai. Footnote copy karte waqt gir jaati hai. Koi ek line slide pe chipka de, `checkout 100`, aur 100 measured peak ban jaaye. Usi line pe lesson ho to copy ke saath label bhi jaata hai. Isliye teen lines aur soak line, chaaron pe label hai, soak pe word soak bhi hai taaki time wala sawal size wale sawal se alag dikhe. 20 ko 100 ke beech ka step mat samajhna. Soak climb nahi karta. 10, 50, aur 100 size badalte hain. 20 ek count pe rukta hai. Charon numbers lesson assumptions hain. Tool ne inhe produce nahi kiya.

| | Same path, new count | New path and new count |
| --- | --- | --- |
| Kya hai | Ek scenario, size badla | Do changes ek saath |
| Syntax | `checkout 10 lesson` | `checkout` phir `search` |
| Kab use karo | Size ka asar dekhna ho | Naya path alag sawal ho |
| Speed ya memory | Ek request shape, naya count | Do shapes, compare mushkil |
| Common pitfall | 10, 50, 100 ko measured peak keh dena | Dono changes ko ek cause keh dena |

Same path aur naya count chuno jab aap size ka sawal padh rahe ho, kyunki tab sirf count badla hai aur path pehle jaisa hai.

Is page ke 10, 50, 100, aur 20 lesson assumptions hain. Inhe kisi company ke sale day ka number mat banao. Koi tool yahan start nahi hua.

## Example

Pehla program checkout ko teen counts pe print karta hai. Har line pe lesson hai. Teesri line kya hogi?

```java CheckoutCounts.java run
public class CheckoutCounts {
    public static void main(String[] args) {
        // one path at three lesson counts
        System.out.println("checkout 10 lesson");
        System.out.println("checkout 50 lesson");
        System.out.println("checkout 100 lesson");
    }
}
```

**Expected output**

```output
checkout 10 lesson
checkout 50 lesson
checkout 100 lesson
```

Path teenon lines pe `checkout` hai. Count 10, phir 50, phir 100 hai. Word `lesson` har line pe hai. 10, 50, aur 100 lesson numbers hain, measurement nahi. Program koi load tool start nahi karta. Woh sirf yeh dikhata hai ki path same hai aur count sawal badalta hai.

Doosra program wahi path soak ke liye rakhta hai. Count 20 hai. Line kya hogi?

```java SoakHold.java run
public class SoakHold {
    public static void main(String[] args) {
        // the same path held at one lesson count
        System.out.println("soak checkout 20");
    }
}
```

**Expected output**

```output
soak checkout 20
```

Line soak kehti hai, path checkout hai, count 20 hai. Count climb nahi kar raha. 20 lesson number hai. Yeh ghante ka run nahi hai. Yeh label hai ki same path ek count pe held hai.

Khud try karo. Checkout ko 50 pe hi rakho aur word lesson hata do. Line padhne wala kya galat samajh sakta hai?

:::answer
Line `checkout 50` ban jaati hai. Path aur count to hain, par label lesson nahi hai. Reader 50 ko measured traffic samajh sakta hai. Is page pe 50 lesson number hai. Word lesson hataane se number measurement jaisa dikhne lagta hai.
:::

## Common mistakes

- Path aur count ek saath badal dena, phir ek cause bata dena.
- 10, 50, aur 100 ko kisi company ka peak keh dena. Yeh lesson numbers hain.
- Har line se word lesson hata dena. Number akela measurement jaisa dikhta hai.
- Soak mein count ko 10 se 100 tak badalte jaana. Woh soak nahi raha.
- Checkout aur search ko ek scenario keh dena. Do path do sawal hain.

## Summary

- **Scenario.** Ek path, ek chuna hua count. Path identity hai. Count sawal ka size hai.
- **Same path.** Checkout 10, 50, aur 100 pe wahi path hai. Sirf count badla hai.
- **Lesson label.** Har line pe `lesson` hai. 10, 50, 100, aur 20 measured result nahi hain.
- **Soak.** Wahi checkout, count 20 pe ruka hua. Count climb nahi karta.
- **One change.** Ek waqt pe ek change padho. Do changes ko ek cause mat kaho.

Agla chapter Reading a Result Table hai. Wahan aap samples, errors, aur p95 ko lesson row ki tarah padhoge, average ko tail mat samajhna.

## Practice

1. Checkout 10 aur checkout 100 same scenario kyun hain, aur sawal alag kyun hai?

:::answer
Path dono mein checkout hai, isliye scenario ki identity same hai. Count 10 se 100 ho gaya, isliye sawal ka size badal gaya. 10 aur 100 lesson numbers hain, measurement nahi. Word lesson har line pe isi liye hai taaki number live traffic na ban jaye.
:::

2. `soak checkout 20` mein count climb kyun nahi karta?

:::answer
Soak wahi path ko ek count pe pakadta hai. Sawal time ka hai, size badalne ka nahi. 20 lesson number hai. Agar count 10 se 100 tak badle, to woh naya scenario ban jaata hai. Is page pe ghante ka run nahi hota. Line sirf label hai.
:::

## Interview Q&A

:::qa
Scenario kya hota hai?
---
Scenario ek path hai jo ek chune hue count pe chalta hai. Path same rehta hai, jaise checkout. Count sawal ko badalta hai. Is lesson mein checkout 10, 50, aur 100 pe hai, har line pe word lesson ke saath. Yeh numbers lesson assumptions hain. Yeh kisi company ka measured traffic nahi hai.
:::

:::qa
Path aur count ek saath kyun nahi badalte?
---
Do changes ek saath hon to result yeh nahi kehta ki dheera kis change ki wajah se aaya. Aap sirf itna keh sakte ho ki kuch badla. Same path rakhoge to count hi naya sawal hai. Naya path alag scenario hai, aur use alag naam chahiye. Ek waqt pe ek sawal padho.
:::

:::qa
10, 50, aur 100 ko peak kyun nahi kehte?
---
Teeno lesson numbers hain. Koi tool yahan chala nahi, aur koi company ka traffic measure nahi hua. Word lesson har line pe hai taaki number akela measurement na lage. Jab team real target de, tab count badalta hai. Tab tak aap kehte ho checkout at this count, lesson.
:::

:::qa
Soak scenario load scenario se kaise alag hai?
---
Load wale teen lines count badalti hain: 10, 50, aur 100. Soak ek hi count rakhta hai, is lesson mein 20, aur path wahi checkout hai. Count climb nahi karta kyunki sawal time ka hai. Is page pe lamba run nahi hota. Line `soak checkout 20` sirf woh label print karti hai.
:::
