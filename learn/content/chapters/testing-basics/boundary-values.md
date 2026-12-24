---
title: "Boundary Value Analysis"
slug: boundary-values
section: testing-basics
description: "Bug range ke edge pe baithta hai. Fee 1 se 100 tak hai, dono ends shamil, to 0 aur 101 fail hain aur 1 aur 100 pass."
tags: ["boundary", "off-by-one", "inclusive"]
code: none
template: concept
---

## Why it matters

Beech ka koi number tab bhi pass ho sakta hai jab code mein comparison ka sign galat ho—jaise `40` ki fee tab bhi accept ho jaati hai jab code galti se `100` ko reject kar raha ho. Range ke edge pe hi asli faisla hota hai ki sign sahi hai ya nahi, isliye interviews mein aksar `0`, `1`, `100`, aur `101` ki list poochhi jaati hai. Asli job mein allowed range ki aakhri valid value aur uske turant baad wali pehli invalid value ko alag test cases ki tarah likha jaata hai, ek hi happy path mein nahi milaya jaata.

## Definition

Boundary value kisi range ka woh edge hai jahan rule decide karta hai ki value andar hai ya bahar. Bug aksar yahin baithta hai, kyunki comparison sign (`<` ya `<=`) ki galti isi number pe pakdi jaati hai—beech ka number dono signs pe pass ho sakta hai, par edge nahi.

Chhota example dekho: agar fee `1` se `100` tak allowed hai aur dono ends shamil hain, to `1` aur `100` pass hone chahiye, jabki `0` aur `101` fail honge. Jo sign `100` ko bahar kar de woh off-by-one bug hai, aur yahi chaar numbers is chapter ka main check hain.

## How it works

### Sign edge pe faisla karta hai

Range ka rule ek comparison hota hai, aur inclusive ka matlab hai ki dono ends count honge. Agar fee `1` se `100` tak hai, to code mein `fee >= 1` aur `fee <= 100` dono conditions chahiye. Isse chaar key values milti hain: `1` pehli legal value hai, `100` aakhri legal value hai, `0` neeche ki taraf pehli illegal value hai, aur `101` upar ki taraf pehli illegal value hai. Hum in chaaron ko isliye test karte hain kyunki galat sign yahin pakda jaata hai—`40` jaisi beech ki value `<` wale galat sign pe bhi pass ho jaati hai, aur bug tab tak chhupa rehta hai jab tak aap `100` na bhejo.

Bolchal mein "1 se 100" kehne se yeh clear nahi hota ki `100` shamil hai ya nahi, isliye requirement ke shabd dhyan se padho—jaise *up to*, *less than*, *at least*, ya *inclusive*. Yahan rule inclusive hai isliye `100` pass hai; agar open range hota to `100` fail hota aur `99` aakhri legal value banti. Requirement ka shabd badalte hi yeh chaar numbers badal jaate hain, isliye list ratne ki jagah pattern samjho. Yeh bhi dhyan rakho ki fee ek integer hai—`abc` bhejna boundary test nahi hai, kyunki woh number hi nahi hai aur woh ek alag validation ka sawal hai.

### Chaar values, chaar cases

`0` isliye fail hota hai kyunki woh `1` se ek kam hai, par sirf `0` chalane se neeche wala sign prove nahi hota—agar code mein galti se `fee > 1` likha ho, to `0` to fail hoga hi aur saath mein `1` bhi fail ho jayega, isliye `1` ka alag case zaroori hai. Isi tarah `101` upar ki taraf fail hota hai, par sirf `101` yeh prove nahi karta ki `100` accepted hai, to `100` ka bhi alag case chahiye. Kabhi bhi in chaaron values ko ek hi test case mein mat daalo, warna fail hone pe pata nahi chalega ki kaun sa edge toota; har value ka apna alag case aur expected result (pass ya fail) hona chahiye.

Andar ke padosi numbers, jaise `2` ya `99`, inclusive rule mein `<` aur `<=` ka farq nahi dikhate kyunki `99` dono pe pass hota hai. Unki grouping hum agle chapter (Equivalence Partitioning) mein dekhenge. Yahan focus pehle edge pe hai aur program deterministic hai—koi random number ya aaj ki date nahi hai, isliye har run mein result bilkul same rehta hai.

### Off-by-one

Sabse common boundary bug off-by-one hota hai, jahan rule `fee <= 100` ka hai par code mein `fee < 100` likha hota hai. Aise mein `99` to pass ho jaata hai par legal value `100` fail ho jaati hai, aur agar aapne sirf `99` check kiya to bug kabhi nahi dikhega. Dhyan do ki yeh bug poori range nahi todta—`fee >= 1` waise hi kaam karta rehta hai—yeh sirf ek edge ki aakhri valid value ko kaat deta hai.

Off-by-one ulta bhi ho sakta hai, jaise `fee <= 101` likhne se illegal value `101` bhi andar aa jaati hai. Isliye expected result hamesha requirement se aana chahiye, code ke output se nahi. Agar code `fail` de aur requirement `pass` kahe, to bug code mein hai—test ko green karne ke liye expected result ko code ke hisaab se mat badlo.

| | Inclusive check | Off-by-one |
| --- | --- | --- |
| Kya hai | Dono ends shamil, `1` aur `100` pass | Upar wala sign `<` hai, `100` bahar |
| Syntax | `fee >= 1 && fee <= 100` | `fee >= 1 && fee < 100` |
| Kab use karo | Requirement inclusive ho | Galat sign dikhana ho |
| Speed ya memory | Char values, chhota run | Do values, sirf toota hua edge |
| Common pitfall | Sirf `40` chala kar range ko done bolna | `99` pass dekh kar `100` chhod dena |

Inclusive requirement ho to `<= 100` wala check chuno, kyunki `100` legal hai. `< 100` tab dikhao jab aap off-by-one samjha rahe ho, kyunki wahi `100` ko fail karta hai.

## Example

Pehla test-case table `0`, `1`, `100`, aur `101` ko inclusive rule (`1` se `100` dono shamil) ke hisaab se check karta hai. Har row ka expected result guess karo.

| Case ID | Input Fee | Rule | Expected Result | Reason |
| :--- | :--- | :--- | :--- | :--- |
| BV-01 | `0` | `1 <= fee <= 100` | Fail | `1` se kam hai, lower bound ke bahar |
| BV-02 | `1` | `1 <= fee <= 100` | Pass | Lower end shamil hai |
| BV-03 | `100` | `1 <= fee <= 100` | Pass | Upper end shamil hai |
| BV-04 | `101` | `1 <= fee <= 100` | Fail | `100` se zyada hai, upper bound ke bahar |

`0` fail hai kyunki woh `1` se bahar hai. `1` pass hai kyunki neeche wala end shamil hai. `100` pass hai kyunki upar wala end shamil hai. `101` fail hai kyunki woh `100` se bahar hai. `<=` hi woh shart hai jo `100` ko andar rakhta hai. Beech ka `40` is table mein nahi hai, kyunki woh edge nahi hai.

Doosra test-case table dikhata hai ki agar implementation galti se `fee < 100` check kare to upper edge pe kya hota hai.

| Case ID | Input Fee | Expected (Inclusive) | Actual (`fee < 100`) | Status |
| :--- | :--- | :--- | :--- | :--- |
| BV-05 | `99` | Pass | Pass | Pass |
| BV-06 | `100` | Pass | Fail | Bug (Off-by-one) |

`99` pass hai kyunki woh `100` se chhota hai. `100` fail hai kyunki `<` usse bahar phenk deta hai. Requirement inclusive hai, isliye yeh fail bug hai. Sirf `99` wala case is bug ko nahi dekhta. Dono tables ka farq sirf upar wale sign ka hai.

Khud try karo. Rule ab `fee < 100` sach mein ho, inclusive nahi. `100` pass hona chahiye ya fail, aur `99` kya karega?

:::answer
`100` fail hona chahiye, kyunki woh ab legal nahi raha. `99` pass rahega, kyunki woh naya aakhri legal value hai. Expected requirement ke shabd se aata hai. Code ko dekh kar expected mat likho. Inclusive wapas aaye to `100` phir pass ho jayega.
:::

## Common mistakes

- Sirf `40` chala kar range ko check maan lena.
- "1 se 100" sun kar `100` ko bina shabd padhe bahar kar dena.
- `fee < 100` likh kar bhi `100` se pass expect karna.
- `0` aur `1` ko ek case mein daalna, taaki fail yeh na bataye kaun sa number toota.
- `abc` ko boundary samajhna. Woh number hi nahi, isliye edge ka sawal nahi.

## Summary

- **Edge.** Bug comparison ke sign pe baithta hai, range ke beech mein nahi.
- **Inclusive.** Fee `1` se `100` hai, dono ends shamil hain.
- **Char values.** `0` aur `101` fail hain. `1` aur `100` pass hain.
- **Off-by-one.** `fee < 100` legal `100` ko fail kar deta hai. `99` pass rehta hai.
- **Model.** Yeh programs pass aur fail dikhate hain. Yeh test tool nahi hain.

Agla chapter Equivalence Partitioning hai. Wahan edge nahi, poori class ek representative se chalegi.

## Practice

1. Fee `1` se `100` inclusive hai. `50` pass hai. Range done kyun nahi?

:::answer
`50` dono signs pe pass ho sakta hai, `<= 100` pe bhi aur `< 100` pe bhi. Sign ka faisla `1` aur `100` pe hota hai. `0` aur `101` yeh dikhate hain ki bahar wala number reject hota hai. Char values alag cases hain.
:::

2. Code `fee >= 1 && fee < 100` hai. `100` pe kya print hoga, aur yeh bug kyun hai?

:::answer
`100:fail` print hoga. Requirement `100` ko andar rakhti hai, isliye yeh off-by-one hai. `99` pass reh jaata hai, isliye sirf `99` wala case bug ko chhod deta hai. Expected code se copy nahi hota.
:::

## Interview Q&A

:::qa
Boundary value kya hoti hai?
---
Boundary value range ka woh edge hai jahan rule andar aur bahar ka faisla karta hai. Fee `1` se `100` inclusive ho to `1` aur `100` andar ke edges hain, aur `0` aur `101` bahar ke padosi. Beech ka `40` sign chhupa sakta hai. Isliye edge alag case hai.
:::

:::qa
Inclusive range pe kaun se char numbers chalte hain?
---
`0` fail, `1` pass, `100` pass, `101` fail. `0` yeh dikhata hai ki neeche wala end `1` se pehle band hai. `101` yeh dikhata hai ki upar wala end `100` ke baad band hai. Char ko ek case mein mat daalo. Har number ka apna expected hai.
:::

:::qa
Off-by-one dikhta kaise hai?
---
Rule `fee <= 100` hai aur code `fee < 100` likhta hai. `99` pass rehta hai. `100` fail ho jaata hai, jabki `100` legal hai. Sirf `99` check karoge to bug nahi dikhega. Expected requirement se aata hai, code ke output se nahi.
:::

:::qa
Beech ka number kab kaafi hai?
---
Beech ka number tab kaafi hai jab aap sirf itna dikhana chahte ho ki koi andar ki value pass hoti hai. Sign prove karne ke liye woh kaafi nahi. `40` `<` aur `<=` dono pe pass hai. Edge wala case alag rehta hai.
:::
