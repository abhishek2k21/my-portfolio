---
title: "Quality Gates"
slug: quality-gates
section: testing-cicd
description: "Quality gate woh rule hai jo merge rokta hai jab chuna hua check pass na ho. Jo check chala hi nahi, woh pass nahi hai."
tags: ["quality-gate", "merge", "not-run"]
code: java
template: concept
---

## Why it matters

Merge ho jaaye jab tests fail hon, to galat code agle insaan ki branch mein chala jaata hai, aur gate woh rule hai jo is merge ko rokta hai. Bina gate ke report ka fail sirf ek line reh jaata hai, rokne wala kaam nahi. Interviewer poochta hai not-run ko pass kyun nahi kehte, aur skip ko bhi pass kyun nahi likhte jab check chala hi nahi. Asli job mein gate chune hue checks padhta hai, aur unme se koi pass na ho to merge rukta hai. Is page pe koi server merge nahi karta, aap rule plain Java mein padhte ho.

## Definition

Quality gate woh rule hai jo merge rokta hai jab chuna hua check pass na ho. Check jo chala hi nahi, woh pass nahi hai. English mein is rule ko quality gate kehte hain. Block ka matlab merge rukna hai. Pass ka matlab chuna hua check sahi nikla.

Chhota example: tests `fail` hon to line `block` hai. Tests `not-run` hon to bhi `block` hai. Tests `pass` hon to hi line `pass` hai.

## How it works

### Gate ek chuna hua check padhta hai

Gate har file nahi padhta. Woh woh check padhta hai jo aapne chuna, is lesson mein tests. Tests ka word `pass`, `fail`, ya `not-run` ho sakta hai. Gate in teen ko alag rakhta hai. Agar aap doosra check baad mein jodna chaaho, use alag rule chahiye. Is page pe sirf tests hain, taaki ek rule saaf dikhe. Merge ka matlab hai code ko agle hisse mein jaane dena. Gate us jaane ko rokta hai jab word pass na ho. Koi git server yahan nahi chal raha. Program sirf word print karta hai.

### Fail block hai

Tests `fail` hon to program `block` print karta hai. Wajah wahi hai jo stage mein thi: galat check ke baad aage badhna galat code ko aage le jaata hai. Gate stage se ek kadam aage hai. Stage pipeline rokta hai. Gate merge rokta hai. Dono ka idea same hai, jagah alag hai. Is page pe Jenkins nahi chal raha aur koi merge button nahi hai. Aap fixed string `fail` se `block` dekhte ho. Fail ko warning mat banao jo merge hone de. Warning chhup jaati hai. Block rukta hai.

### Not-run pass nahi hai

Tests `not-run` hon to bhi `block` hai. Yeh is chapter ka naya hissa hai. Not-run ka matlab check chala hi nahi. Report wale chapter mein ise skip kaha gaya tha. Gate ke liye skip aur not-run dono ka matlab yahi hai: result bana hi nahi. Result bina pass nahi hota. Isliye gate use pass nahi maanta. Sirf word `pass` line `pass` deta hai. Program doosri file pehle not-run pe `block` print karta hai, phir pass pe `pass`. Dono lines isliye hain taaki aap dekh sako ki block default hai aur pass ek khaas word hai. Khaali report, gayab job, ya skip, teeno not-run ki tarah padhe jaate hain is lesson mein. Unhe green mat likho.

### Ek fail kaafi hai

Gate average nahi nikalta. Teen checks mein se do pass hon aur ek fail, to word pass nahi banta. Is lesson mein program ek hi check dikhata hai, tests, taaki rule saaf rahe. Wahi rule kai checks pe lagta hai: koi ek chosen check pass na ho, merge rukta hai. Khali string bhi pass nahi hai. `""` word `pass` ke barabar nahi. Not-run, skip, aur khali, teeno block hain. Report ka green count gate ko dhokha de sakta hai agar us count mein skip chhupa ho. Gate count nahi padhta. Gate word padhta hai. Word pass ke alawa sab block hai. Isliye doosra program do cases print karta hai, ek block aur ek pass, taaki aap dekh sako pass kitna patla rule hai. Koi server is word ko merge button se nahi jodta. Yeh page sirf rule hai.

| | Pass | Fail | Not-run |
| --- | --- | --- | --- |
| Kya hai | Chuna hua check sahi nikla | Check chala, result galat | Check chala hi nahi |
| Syntax | `pass` | `block` | `block` |
| Kab use karo | Merge jaane de | Merge roko | Merge roko |
| Speed ya memory | Ek chala hua sahi check | Ek chala hua galat check | Koi run nahi |
| Common pitfall | Har green count ko pass kehna | Fail ko warning bana dena | Not-run ko pass likh dena |

Sirf `pass` pe gate kholo, kyunki fail aur not-run dono ka matlab hai ki chuna hua check pass nahi hua. Agar report pass 2 dikhaye aur skip 1 chhupa de, gate phir bhi word maangta hai. Word pass na mile to block rehta hai. Count ka green hona gate ko nahi kholta. Yahi wajah hai ki program strings compare karta hai, totals nahi.

Yeh words lesson rules hain. Koi company ki pipeline yahan merge nahi kar rahi. Koi server start nahi hota.

## Example

Pehla program tests fail dekhta hai. Line kya hogi?

```java GateFail.java run
public class GateFail {
    public static void main(String[] args) {
        // a failed test blocks the merge
        String tests = "fail";
        if (tests.equals("fail")) {
            System.out.println("block");
        } else {
            System.out.println("pass");
        }
    }
}
```

**Expected output**

```output
block
```

Tests `fail` hain, isliye line `block` hai. Merge nahi hota, is lesson ke rule mein. Yeh kisi server ka button nahi hai. Fixed string hai. Gate average nahi nikalta, isliye ek fail kaafi hai. Doosre checks ka pass is line ko pass nahi bana deta.

Doosra program not-run aur pass dono dekhta hai. Pehli line kya hogi, aur doosri?

```java GateCases.java run
public class GateCases {
    public static void main(String[] args) {
        // not-run blocks; only the word pass opens the gate
        String missed = "not-run";
        String clean = "pass";
        if (missed.equals("pass")) {
            System.out.println("pass");
        } else {
            System.out.println("block");
        }
        if (clean.equals("pass")) {
            System.out.println("pass");
        } else {
            System.out.println("block");
        }
    }
}
```

**Expected output**

```output
block
pass
```

Pehli line `block` hai kyunki `not-run` pass nahi hai. Doosri line `pass` hai kyunki word exactly `pass` hai. Sirf yahi word gate kholta hai. Koi network nahi khuli. Khali string bhi is program mein pass nahi banti, kyunki woh `pass` ke barabar nahi hoti.

Khud try karo. Tests ka word `skip` ho to doosre program jaisa check use pass kyun nahi maanta?

:::answer
`skip` word `pass` nahi hai, isliye line `block` hogi. Skip aur not-run dono ka matlab check chala nahi. Result bana hi nahi, isliye gate pass nahi deta. Sirf exact word pass merge ko is lesson mein jaane deta hai.
:::

## Common mistakes

- Tests fail hone pe bhi merge ko jaane dena.
- Not-run ko pass likh dena. Check chala hi nahi.
- Skip ko gate ke liye pass maan lena. Result hai hi nahi.
- Green count ko gate ka pass keh dena jab usme skips hon.
- Is page ke `block` ko kisi company ki live pipeline keh dena. Yeh lesson rule hai.

## Summary

- **Gate.** Chuna hua check pass na ho to merge rukta hai. Is lesson mein check tests hai.
- **Fail.** Tests fail hon to line `block` hai. Warning se kaam nahi chalta.
- **Not-run.** Tests not-run hon to bhi `block` hai. Chala hi nahi, woh pass nahi.
- **Only pass.** Word `pass` hi doosri line `pass` deta hai. Baaki block hai.
- **No server.** Koi merge server yahan nahi chal raha. Words fixed strings hain.

Agla kaam SDET project Desk suite hai. Wahan ek UI check aur ek API check ek main mein chalenge, phir gate dono words padhega.

## Practice

1. Tests `fail` aur tests `not-run` dono pe gate kya karta hai?

:::answer
Dono pe line `block` hai. Fail ka matlab check chala aur galat tha. Not-run ka matlab check chala hi nahi. Dono mein chuna hua check pass nahi hua, isliye merge rukta hai. Sirf word pass gate kholta hai. Koi server yahan merge nahi karta.
:::

2. Skip gate ke liye pass kyun nahi hai?

:::answer
Skip ka matlab check chala nahi, report wale chapter ki tarah. Result bana hi nahi. Gate pass sirf tab deta hai jab word pass ho. Skip us word ke barabar nahi hai, isliye block hai. Yeh lesson rule hai, live pipeline nahi.
:::

## Interview Q&A

:::qa
Quality gate kya karta hai?
---
Quality gate merge rokta hai jab chuna hua check pass na ho. Is lesson mein woh check tests hai. Fail pe block hai, not-run pe bhi block hai, aur sirf word pass pe pass hai. Koi merge server is page pe nahi chal raha. Aap fixed strings se rule dikhate ho.
:::

:::qa
Not-run pass kyun nahi hai?
---
Not-run ka matlab check chala hi nahi. Result bana hi nahi, isliye use sahi nahi keh sakte. Report mein ise skip bhi kehte hain. Gate ke liye dono ka matlab same hai: pass nahi. Program pehli line block print karta hai jab word not-run ho. Green count is baat ko chhupa sakta hai, gate nahi chhupata.
:::

:::qa
Gate aur Jenkins stage mein farak kya hai?
---
Stage pipeline rokta hai jab suite fail ho. Gate merge rokta hai jab chuna hua check pass na ho. Idea same hai, jagah alag hai. Is page pe Jenkins nahi chal raha aur koi merge nahi ho raha. Dono rules lesson text hain. Fail ko warning mat banana, kyunki warning aage badhne deti hai.
:::

:::qa
Sirf pass hi gate kyun kholta hai?
---
Pass ka matlab chuna hua check chala aur sahi nikla. Fail galat result hai. Not-run missing result hai. Teeno mein se sirf pass merge ko jaane de sakta hai, is lesson mein. Program do lines dikhata hai: not-run pe block, pass pe pass. Koi company pipeline yahan merge nahi kar rahi.
:::
