---
title: "Equivalence Partitioning"
slug: equivalence-partition
section: testing-basics
description: "Equivalence class un inputs ka set hai jinhe rule ek jaisa treat kare. Class se ek representative chuno, har value nahi."
tags: ["equivalence", "partition", "representative"]
code: none
template: concept
---

## Why it matters

Range ke har ek number ke liye alag test case likhna time waste karta hai aur koi naya sawal nahi poochta—agar rule `40` aur `41` dono ko ek hi branch pe bhejta hai, to doosra run sirf pehli baat dohrata hai. Equivalence class unhi ek jaise inputs ka group hai, isliye interviews mein poori list ke bajaye ek representative maanga jaata hai. Asli job mein aap ek valid value aur har invalid side ki ek value likhte ho, taaki har naya case ek alag behaviour check kare.

## Definition

Equivalence class un inputs ka set hai jinhe system ka rule bilkul ek jaisa treat karta hai, aur partitioning ka matlab hai inputs ko aise groups mein baantna jo aapas mein overlap na karen. Aap class ke har member ko nahi chalate, balki ek representative chunte ho kyunki baaki saare members bhi usi code path pe jaate hain.

Chhota example: `1` se `100` tak ki fee valid class hai jiska representative `40` pass hota hai, `0` aur usse neeche ek invalid class hai jiska representative `-5` fail hota hai, aur `100` se upar doosri invalid class hai. Boundary values edges the, jabki yeh chapter poori class ke baare mein hai.

## How it works

### Ek treatment, ek class

Class isliye banti hai kyunki rule ek comparison ke baad ek hi raasta chunta hai. `fee >= 1 && fee <= 100` ke andar aane wala har integer ek hi pass branch pe jaata hai, isliye `40`, `41`, aur `70` alag sawal nahi hain—unme se ek chalana kaafi hai. Apne test cases wahan kharch karo jahan treatment badalta hai: pass aur fail alag treatments hain, isliye valid aur invalid alag classes banti hain.

Partition tab toot-ta hai jab ek hi number do classes mein aa jaaye. Yahan range inclusive hai isliye `100` valid class mein hai, `101` upar wali invalid class mein hai, aur `0` neeche wali invalid class mein hai—koi bhi number beech mein latka nahi rehta. Validation checks ka order bhi matter karta hai: pehle range se bahar wale checks likho aur aakhir mein valid check, warna galat sign hone par edge do buckets mein gir sakta hai.

### Representative, poori list nahi

Representative class ka koi bhi ek member hota hai, uska edge pe hona zaroori nahi. Pichhle chapter ne `0`, `1`, `100`, aur `101` ko edges ki tarah dekha tha; yeh chapter un edges ke peeche ke poore set ko dekhta hai. `1` se `100` ki valid class mein `40` beech mein baitha hai aur poore andar wale set ki taraf se bolta hai, isliye aapko `2` se `99` tak saare numbers nahi chalane padte. Isi tarah `-5` neeche wali invalid class ka representative hai—`0` edge tha, aur `-5` us poore neeche wale set ka representative hai.

Yahan do alag invalid classes isliye hain kyunki fail hone ki wajah alag hai: `-5` bahut chhota hai aur `150` bahut bada. Chahe simple model dono pe `fail` hi print kare, unhe ek hi "bad" bucket mein daalne se failure vague ho jaata hai aur pata nahi chalta ki chhota toota ya bada. Split pehle se alag rakhne par jab baad mein "too small" aur "too large" jaise alag error messages aayenge, tab aapko naya partition nahi banana padega.

### Class kab toote

Agar ek class ke andar koi doosra rule chhupa ho to us class ko todna padta hai. Maan lo `1` se `100` valid hai, par `80` se upar extra confirmation maanga jaata hai—ab `1` se `79` aur `80` se `100` ke saath system alag behave karta hai, isliye do alag valid classes aur do alag representatives banenge. Yeh split hamesha requirement ke hisaab se karo, andaze se nahi; agar extra confirmation requirement mein nahi hai, to ek hi valid class kaafi hai.

Boundary aur class ek hi cheez ke do naam nahi hain, aur ek achhi test suite mein dono rehte hain. Boundary (`1`, `100`) comparison sign ko edge pe prove karti hai, jabki class representative (`40`) ek run mein poore beech ke set ko cover karta hai. Sirf edge check karoge to beech ka koi rule chhoot sakta hai, aur sirf `40` check karoge to edge pe off-by-one bug chhup sakta hai.

| | Boundary value | Equivalence class |
| --- | --- | --- |
| Kya hai | Range ka edge, jahan sign faisla kare | Inputs ka set jise rule ek jaisa treat kare |
| Syntax | `0`, `1`, `100`, `101` | Representative `40`, `-5`, `150` |
| Kab use karo | Comparison ka sign prove karna ho | Ek branch ko ek value se cover karna ho |
| Speed ya memory | Char edge values | Ek value per class, poori list nahi |
| Common pitfall | Beech ko edge samajh lena | Do alag reasons ko ek invalid bucket mein daalna |

Sign ka sawal ho to boundary value chuno, kyunki faisla edge pe hota hai. Ek jaisa treatment ho to equivalence class chuno, aur usme se ek representative chalao.

## Example

Pehla test-case table valid class (`1` se `100`) se `40` aur neeche wali invalid class (`0` aur usse neeche) se `-5` leta hai. Dono cases ka result guess karo.

| Case ID | Partition / Class | Representative Input | Expected Result | Reason |
| :--- | :--- | :--- | :--- | :--- |
| EP-01 | Valid (`1` to `100`) | `40` | Pass | `1` se `100` ki valid class ka member hai |
| EP-02 | Invalid below (`<= 0`) | `-5` | Fail | `0` aur usse neeche wali invalid class mein hai |

`40` pass hai kyunki woh `1` se `100` ki valid class mein hai. `-5` fail hai kyunki woh `0` aur usse neeche wali class mein hai. Table `41` ya `-4` nahi chalaata, kyunki woh members isi bucket mein aate hain. `0` bhi neeche wali class mein hai, par representative `-5` hai.

Doosra test-case table upar wali invalid class (`> 100`) se `150` leta hai.

| Case ID | Partition / Class | Representative Input | Expected Result | Reason |
| :--- | :--- | :--- | :--- | :--- |
| EP-03 | Invalid above (`> 100`) | `150` | Fail | `100` se upar wali alag invalid class mein hai |

`150` fail hai kyunki woh `100` se upar hai. Word `Fail` wahi hai jo `-5` pe tha, par class wahi nahi hai. `-5` chhota hai, `150` bada hai. Dono ko ek bucket bol doge to baad ka alag error message likhne ki jagah nahi bachegi. Isliye neeche wali class aur upar wali class ke liye alag cases bante hain.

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
