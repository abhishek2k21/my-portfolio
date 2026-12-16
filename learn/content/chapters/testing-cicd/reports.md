---
title: "Reading a Test Report"
slug: reports
section: testing-cicd
description: "Report pass, fail, aur skip ginta hai. Fail ka matlab check chala aur result galat tha. Skip ka matlab check chala hi nahi. Green count skips chhupa sakta hai."
tags: ["report", "fail", "skip"]
code: java
template: concept
---

## Why it matters

Sirf green count dekho ge to do checks chhoot sakte hain aur aap phir bhi pass bol doge. Fail aur skip alag hain: ek chala aur galat nikla, doosra chala hi nahi. Interviewer poochta hai skip ko pass kyun nahi kehte, aur fail wali line ko pehle kyun padhte ho. Asli job mein report teeno counts dikhati hai, aur review pehle fail kholta hai, green total nahi. Is page ke counts lesson counts hain, kisi company ki report nahi, aur green total akela is lesson mein kaafi nahi hota.

## Definition

Report pass, fail, aur skip ginti hai. Fail ka matlab check chala aur result galat tha. Skip ka matlab check chala hi nahi. English mein in teen ko pass, fail, aur skip kehte hain. Green count ke saath skips hon to kaam chhup sakta hai.

Chhota example: pass 2, fail 0, skip 0 ek saaf lesson row hai. Pass 2, fail 1, skip 1 pe program `read-the-fail` bhi kehta hai. Yeh lesson counts hain, measurement nahi.

## How it works

### Fail chala, aur galat tha

Fail tab likha jaata hai jab check run hua aur actual expected se alag nikla. Check ne kaam kiya. Result galat tha. Isliye fail report ki sab se zaroori line hai. Aap use chhupaoge to bug report mein nahi aayega. Is lesson ki doosri row mein fail 1 hai. Ek check chala aur galat tha. Program us row ke baad `read-the-fail` print karta hai, taaki aap green pass 2 pe na ruk jao. Pass 2 yeh nahi kehta ki sab theek hai. Pass sirf un checks ko ginta hai jo chale aur sahi nikle. Fail alag column hai.

### Skip chala hi nahi

Skip tab hota hai jab check run hua hi nahi. Assumption false ho, ya koi line use ignore kar de, to check chup reh jaata hai. Chup ko pass kehna jhoot hai. Pass ka matlab result sahi tha. Skip ka matlab result hai hi nahi, kyunki check chala nahi. Is lesson mein skip 1 us doosri row pe hai. Ek check gayab hai. Green count us gayab ko cover kar sakta hai agar aap sirf pass padho. Isliye teeno numbers ek saath padhe jaate hain. Skip ko fail mat kaho. Fail ne result diya, galat. Skip ne result diya hi nahi. Dono ko ek word red mein milana report ko dhundhla karta hai.

### Saaf row bhi teeno kehti hai

Pehli lesson row pass 2, fail 0, skip 0 hai. Yahan chhupa hua kaam nahi hai, is lesson ke numbers mein. Fail zero hai aur skip zero hai. Aap phir bhi skip column padhte ho. Column gayab ho to aap yeh nahi jaante ki zero tha ya report ne use chhoda. Isliye saaf row bhi teeno lines print karti hai. 2, 0, aur 1 lesson counts hain. Koi suite yahan chali nahi. Yeh kisi company ke dashboard ka hafta nahi hai. Aap shape seekh rahe ho: pass, fail, skip, aur fail ho to pehle fail padho.

### Bolne ka order

Mix row ko aise padho jaise program ne print kiya. Pehle `pass 2`. Ruko. Phir `fail 1`. Yahi wajah hai line `read-the-fail` ki. Phir `skip 1`. Pass pe ruk gaye to aap do facts chhod doge: ek check galat nikla, ek check chala hi nahi. Saaf row mein bhi yahi order hai, values zero ke saath. Zero bolna gayab bolne se alag hai. Aap kehte ho fail zero, skip zero. Aap yeh nahi kehte ki report mein fail ka column tha hi nahi. Lesson counts chhote hain taaki aap shape yaad rakho. 2 aur 1 kisi team ke hafte ka total nahi hai. Bada number yahan laane se reader measurement samajh baithega. Isliye program wahi chhote counts print karta hai jo definition mein hain.

| | Fail | Skip |
| --- | --- | --- |
| Kya hai | Check chala, result galat | Check chala hi nahi |
| Syntax | `fail 1` | `skip 1` |
| Kab use karo | Result expected se alag ho | Check run na hua ho |
| Speed ya memory | Ek chala hua check | Koi run nahi |
| Common pitfall | Pass 2 ke neeche chhupa dena | Skip ko pass keh dena |

Fail wali line pehle padho, kyunki wahan check chala aur result galat tha. Skip alag rehta hai, pass nahi banta. Pass 2 ko headline mat banao. Headline reader ko skip aur fail se pehle rok deti hai. Program headline nahi deta. Woh chaar lines deta hai, jinme aakhri line padhne ka order kehti hai.

Pass 2, fail 0, skip 0, fail 1, aur skip 1 lesson counts hain. Inhe kisi company ki report mat kehna.

## Example

Pehla program saaf lesson row print karta hai. Teesri line kya hogi?

```java CleanReport.java run
public class CleanReport {
    public static void main(String[] args) {
        // a lesson report with nothing skipped and nothing failed
        System.out.println("pass 2");
        System.out.println("fail 0");
        System.out.println("skip 0");
    }
}
```

**Expected output**

```output
pass 2
fail 0
skip 0
```

Pass 2 hai, fail 0 hai, skip 0 hai. Teeno lesson counts hain. Skip zero dikhaya gaya hai taaki column chhupa na rahe. Koi suite is page pe chali nahi. Yeh measured company report nahi hai. Zero bolna zaroori hai, kyunki gayab column reader ko yeh nahi batata ki skip tha hi nahi ya zero tha.

Doosra program mix row print karta hai. Aakhri line kya hogi?

```java MixedReport.java run
public class MixedReport {
    public static void main(String[] args) {
        // a fail ran and was wrong; a skip did not run
        System.out.println("pass 2");
        System.out.println("fail 1");
        System.out.println("skip 1");
        System.out.println("read-the-fail");
    }
}
```

**Expected output**

```output
pass 2
fail 1
skip 1
read-the-fail
```

Pass 2 ab bhi hai. Fail 1 ka matlab ek check chala aur galat tha. Skip 1 ka matlab ek check chala hi nahi. Aakhri line `read-the-fail` hai, taaki aap pass 2 pe ruk kar green na maan lo. Yeh lesson row hai, live dashboard nahi. Chaar lines ka order wahi bolne ka order hai: pehle pass, phir fail, phir skip.

Khud try karo. Sirf `pass 2` padho aur fail 1 aur skip 1 chhod do. Aap kya chhupa rahe ho?

:::answer
Aap ek galat result chhupa rahe ho aur ek check jo chala hi nahi. Pass 2 sirf sahi chale hue checks hain. Fail aur skip alag hain. Line `read-the-fail` isi liye hai. Counts lesson hain, kisi company ki report nahi.
:::

## Common mistakes

- Pass 2 ko poori report maan lena jab fail 1 bhi ho.
- Skip ko pass keh dena. Skip chala hi nahi.
- Fail aur skip ko ek hi red bucket mein daal dena. Dono ka matlab alag hai.
- Saaf row se skip 0 hata dena. Gayab column zero aur chhupa hue mein farak mitata hai.
- 2, 1, aur 0 ko kisi company ki weekly report keh dena. Yeh lesson counts hain.

## Summary

- **Three counts.** Report pass, fail, aur skip ginti hai. Ek doosre ki jagah nahi leta.
- **Fail.** Check chala aur result galat tha. Pehle yahi line padho.
- **Skip.** Check chala hi nahi. Skip pass nahi hai.
- **Green trap.** Pass 2, fail 1, skip 1 pe program `read-the-fail` kehta hai.
- **Lesson counts.** 2, 0, aur 1 lesson numbers hain. Koi suite yahan chali nahi.

Agla chapter The Test Pyramid hai. Wahan unit, API, aur UI ka lesson shape 70, 20, 10 hai, aur woh law nahi hai.

## Practice

1. Fail aur skip mein farak kya hai?

:::answer
Fail ka matlab check chala aur result galat tha. Skip ka matlab check chala hi nahi, isliye result hai hi nahi. Skip ko pass nahi kehte. Dono ko ek word mein mat milao. Is lesson ki mix row mein fail 1 aur skip 1 dono hain, aur line read-the-fail hai.
:::

2. Pass 2, fail 0, skip 0 pe bhi skip line kyun print hoti hai?

:::answer
Skip 0 dikhana yeh kehta hai ki column pada hai aur uski value zero hai. Column hataoge to reader yeh nahi jaanta ki zero tha ya report ne skip chhupa diya. Yeh lesson counts hain. Koi suite is page pe chali nahi.
:::

## Interview Q&A

:::qa
Report ke teen counts kya kehte hain?
---
Pass un checks ko ginta hai jo chale aur sahi nikle. Fail un checks ko ginta hai jo chale aur result galat tha. Skip un checks ko ginta hai jo chale hi nahi. Teeno alag hain. Is page pe pass 2, fail 0, skip 0 ek lesson row hai. Yeh kisi company ki report nahi hai.
:::

:::qa
Skip ko pass kyun nahi kehte?
---
Pass ka matlab result sahi tha. Skip ka matlab check chala hi nahi, isliye result bana hi nahi. Chup ko pass kehna jhoot hai. Green count skips ke saath kaam chhupa sakta hai. Isliye aap skip column padhte ho, chahe value zero ho.
:::

:::qa
read-the-fail kab aata hai?
---
Jab lesson row pass 2, fail 1, aur skip 1 ho. Pass 2 akela green lagta hai. Fail 1 kehta hai ek check chala aur galat tha. Program aakhri line read-the-fail isliye print karta hai taaki aap pehle fail padho. Yeh live dashboard nahi hai. Counts lesson hain.
:::

:::qa
Fail aur skip ko ek red kyun nahi banana chahiye?
---
Fail ne result diya, aur woh galat tha. Skip ne result diya hi nahi. Dono ko ek bucket mein daaloge to aap yeh nahi bata paoge ki check chala ya gayab raha. Report ka kaam yeh farak dikhana hai. Is lesson ki mix row dono numbers alag print karti hai.
:::
