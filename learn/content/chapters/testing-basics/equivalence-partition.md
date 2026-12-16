---
title: "Equivalence Partitioning"
slug: equivalence-partition
section: testing-basics
description: "Equivalence class un inputs ka set hai jinhe rule ek jaisa treat kare. Class se ek representative chuno, har value nahi."
tags: ["equivalence", "partition", "representative"]
code: java
template: concept
---

## Why it matters

Range ke har number ko alag case banana time khaata hai aur naya sawal nahi poochta. Rule agar `40` aur `41` ko ek hi branch pe le jaaye, to doosra run pehli baat dohrata hai. Class wahi set hai jise rule ek jaisa treat karta hai. Interviewer representative maangta hai, poori list nahi. Asli job mein aap ek valid value aur har invalid side ki ek value likhte ho, taaki naya case naya behaviour pakde.

## Definition

Equivalence class un inputs ka set hai jinhe rule ek jaisa treat karta hai. English mein ise equivalence class kehte hain. Partition ka matlab hai inputs ko aise groups mein rakhna ki groups overlap na karen. Aap class ka har member nahi chalate. Aap ek representative chunte ho, kyunki usi branch pe baaki members bhi jaate hain.

Chhota example: fee `1` se `100` valid class hai. Representative `40` pass hai. `0` aur usse neeche invalid class hai. Representative `-5` fail hai. `100` se upar doosri invalid class hai. Boundary values edges the. Yeh chapter class hai.

## How it works

### Ek treatment, ek class

Class isliye banti hai kyunki rule ek comparison se ek hi raasta chunta hai. `fee >= 1 && fee <= 100` ke andar har integer ek hi pass branch pe jaata hai. `40`, `41`, aur `70` alag sawal nahi hain. Unme se ek kaafi hai. Doosra run wahi branch dubara chalata hai. Cases un jagah kharch karo jahan treatment badle. Treatment badle to class badalti hai. Pass aur fail alag treatment hain, isliye valid aur invalid alag classes hain.

Partition tab toot-ta hai jab ek number do classes mein dikhe. `100` valid hai, upar wali class mein nahi, kyunki range inclusive hai. `101` upar wali class mein hai. `0` neeche wali class mein hai, kyunki range `1` se shuru hoti hai. Koi number beech mein latka nahi rehta. Order bhi matter karta hai. Pehle bahar wale checks likho, aakhir mein valid. Ulta order edges ko do buckets mein gira sakta hai jab sign galat ho.

### Representative, poori list nahi

Representative class ka koi ek member hai, edge hona zaroori nahi. Pichhle chapter ne `0`, `1`, `100`, aur `101` ko edges ki tarah dekha. Yeh chapter un edges ke peeche ka set dekhta hai. Valid class `1` se `100` hai. `40` beech mein hai, edge pe nahi. Woh poore andar ke set ki taraf se bolta hai. Aap `2` se `99` tak ki list nahi chalate. `-5` neeche wali class ka member hai. `0` bhi usi class mein hai, kyunki rule dono ko fail karta hai. `0` edge tha. `-5` class ka representative hai. Ek pick, poori neeche wali list nahi.

Do invalid classes isliye hain kyunki reason alag hai. `-5` bahut chhota hai. `150` bahut bada hai. Dono pe yeh chhota model `fail` print karta hai, kyunki dono range se bahar hain. Phir bhi woh ek class nahi hain. Ek "bad" bucket fail ko dhundla kar deta hai. Aap yeh nahi bata paoge ki chhota toota ya bada. Baad mein message "too small" aur "too big" alag ho sakta hai. Split pehle se rakho to naya message naya partition nahi maangta. Same word `fail`, alag class.

### Class kab toote

Ek class ke andar doosra rule chhupa ho to use todna padta hai. Maan lo `1` se `100` valid hai, par `80` se upar extra confirm chahiye. Tab `1` se `79` aur `80` se `100` alag classes hain, kyunki system unhe ek jaisa treat nahi karta. Representative bhi alag honge. Yeh split requirement se aata hai, andaze se nahi. Extra confirm likha na ho to ek valid class kaafi hai. Extra rows tab likho jab behaviour badle. Yahi class ka dil hai.

Boundary aur class ek doosre ki jagah nahi bolte. Boundary woh number hai jahan sign faisla karta hai, jaise `1` aur `100`. Class woh set hai jise rule ek jaisa treat kare, jaise `1` se `100` ka andar, jiska ek member `40` hai. Dono checks reh sakte hain. Edge sign pakadta hai. Representative baaki set ko ek run mein pakadta hai. Sirf edge chhod doge to beech ka behaviour andekha reh sakta hai jab koi doosra rule beech mein ho. Sirf `40` chhod doge to off-by-one chhup sakta hai. Is chapter ka model class dikhata hai, edge nahi.

| | Boundary value | Equivalence class |
| --- | --- | --- |
| Kya hai | Range ka edge, jahan sign faisla kare | Inputs ka set jise rule ek jaisa treat kare |
| Syntax | `0`, `1`, `100`, `101` | Representative `40`, `-5`, `150` |
| Kab use karo | Comparison ka sign prove karna ho | Ek branch ko ek value se cover karna ho |
| Speed ya memory | Char edge values | Ek value per class, poori list nahi |
| Common pitfall | Beech ko edge samajh lena | Do alag reasons ko ek invalid bucket mein daalna |

Sign ka sawal ho to boundary value chuno, kyunki faisla edge pe hota hai. Ek jaisa treatment ho to equivalence class chuno, aur usme se ek representative chalao.

Neeche ke programs lesson model hain. Yeh test tool nahi hain. Yeh ek representative ka pass ya fail print karte hain. Poori class yahan loop nahi hoti.

## Example

Pehla model valid class se `40` aur neeche wali class se `-5` leta hai. Dono lines guess karo.

```java ValidClass.java run
public class ValidClass {
    static String mark(int fee) {
        if (fee >= 1 && fee <= 100) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // lesson model: one value from the valid class, one from the class at 0 and below
        System.out.println("valid:40:" + mark(40));
        System.out.println("invalid:-5:" + mark(-5));
    }
}
```

`40` pass hai ya `-5`? Guess karke output padho.

```output
valid:40:pass
invalid:-5:fail
```

`40` pass hai kyunki woh `1` se `100` ki valid class mein hai. `-5` fail hai kyunki woh `0` aur usse neeche wali class mein hai. Model `41` ya `-4` nahi chalaata. Woh members isi branch pe jaate hain. `0` bhi neeche wali class mein hai, par representative `-5` hai.

Doosra model upar wali invalid class se `150` leta hai. Line guess karo.

```java AboveClass.java run
public class AboveClass {
    static String mark(int fee) {
        if (fee >= 1 && fee <= 100) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // lesson model: a second invalid class, above 100, uses representative 150
        System.out.println("invalid:150:" + mark(150));
    }
}
```

`150` pass hoga ya fail? Guess karke output padho.

```output
invalid:150:fail
```

`150` fail hai kyunki woh `100` se upar hai. Word `fail` wahi hai jo `-5` pe tha. Class wahi nahi hai. `-5` chhota hai, `150` bada hai. Dono ko ek bucket bol doge to baad ka alag message likhne ki jagah nahi bachegi. Yeh model sirf upar wali class dikhata hai. Neeche wali class pehle program mein hai.

Khud try karo. `80` se upar extra confirm chahiye, aur `1` se `100` ab bhi numbers hain. `40` aur `90` ek class reh sakte hain ya nahi?

:::answer
Nahi reh sakte. `40` seedha pass hai. `90` pe extra confirm aata hai. Treatment alag hai, isliye do valid classes hain. Representative bhi do honge. Extra confirm requirement mein na ho to `40` poori `1` se `100` class bol sakta hai.
:::

## Common mistakes

- Valid class ka har number alag case bana dena.
- `0` aur `150` ko ek hi invalid bucket mein daal dena.
- `100` ko valid aur above dono mein likh dena.
- Representative ko hamesha edge samajhna. `40` beech se bhi class bol sakta hai.
- Sirf `40` chala kar yeh maan lena ki `1` aur `100` ke sign prove ho gaye.

## Summary

- **Class.** Equivalence class woh set hai jise rule ek jaisa treat kare.
- **Ek value.** Representative ek member hai. Poori list nahi chalti.
- **Valid.** `1` se `100` ki class se `40` pass hai.
- **Do invalid.** `-5` neeche fail hai. `150` upar fail hai. Dono alag classes hain.
- **Edge alag hai.** Boundary value edge hai. Yeh chapter class hai.

Agla chapter Decision Tables hai. Wahan do haan-naa facts ek action chunenge, taaki koi case chhupe nahi.

## Practice

1. Fee `1` se `100` valid hai. `40` pass hai. `41` alag case kyun nahi?

:::answer
`41` usi valid class mein hai. Rule dono ko pass karta hai, isliye doosra run naya sawal nahi poochta. Ek representative kaafi hai. Naya case tab banao jab treatment badle, jaise `100` se upar ka fail.
:::

2. `-5` aur `150` dono fail hain. Ek class kyun nahi?

:::answer
Dono bahar hain, par reason alag hai. `-5` range se neeche hai. `150` range se upar hai. Ek bucket yeh nahi batata kaun si side tooti. Alag message baad mein aaye to split pehle se maujood rehti hai.
:::

## Interview Q&A

:::qa
Equivalence class kya hoti hai?
---
Equivalence class un inputs ka set hai jinhe rule ek jaisa treat kare. Aap ek representative chunte ho, har member nahi. Fee `1` se `100` ek valid class hai, aur `40` uska representative hai. `40` aur `41` alag sawal nahi hain, kyunki dono ek hi pass branch pe jaate hain.
:::

:::qa
Boundary value aur equivalence class mein farq kya hai?
---
Boundary value range ka edge hai, jahan sign faisla karta hai, jaise `1` aur `100`. Equivalence class woh set hai jise rule ek jaisa treat kare. `40` us set ka ek member hai, edge nahi. Edge sign pakadta hai. Representative baaki set ko ek run mein pakadta hai.
:::

:::qa
Do invalid classes kyun rakhte ho jab dono fail hon?
---
Fail ka word same ho sakta hai aur reason alag ho sakta hai. `-5` bahut chhota hai. `150` bahut bada hai. Ek bucket yeh nahi batata kaun si side tooti. Alag class rakho taaki baad ka alag message naya split na maange.
:::

:::qa
Class kab do classes ban jaati hai?
---
Jab rule members ko ek jaisa treat karna band kare. `80` se upar extra confirm aaye to `40` aur `90` alag classes hain. Requirement mein woh confirm na ho to ek valid class kaafi hai. Split andaze se nahi, likhe hue behaviour se aata hai.
:::
