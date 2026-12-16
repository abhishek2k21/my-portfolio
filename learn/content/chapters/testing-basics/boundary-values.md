---
title: "Boundary Value Analysis"
slug: boundary-values
section: testing-basics
description: "Bug range ke edge pe baithta hai. Fee 1 se 100 tak hai, dono ends shamil, to 0 aur 101 fail hain aur 1 aur 100 pass."
tags: ["boundary", "off-by-one", "inclusive"]
code: java
template: concept
---

## Why it matters

Beech ka number pass ho sakta hai jab comparison ka sign galat ho. Fee `40` tab bhi andar hai jab code `100` ko bahar phenk de. Edge wahi jagah hai jahan sign andar aur bahar ka faisla har baar karta hai. Interviewer `0`, `1`, `100`, aur `101` ki list maangta hai. Asli job mein allowed range ka aakhri legal value aur pehla illegal value alag cases hain, ek happy path nahi.

## Definition

Boundary value range ka woh edge hai jahan rule andar aur bahar ka faisla karta hai. English mein ise boundary value kehte hain. Bug yahin baithta hai, kyunki comparison ka sign isi number pe galat ho sakta hai. Beech ka number dono signs pe pass ho sakta hai. Edge nahi.

Chhota example: fee `1` se `100` tak allowed hai, dono ends shamil. `1` aur `100` pass hain. `0` aur `101` fail hain. `100` ko bahar karne wala sign off-by-one hai. Wahi chaar numbers is chapter ka check hain.

## How it works

### Sign edge pe faisla karta hai

Range ka rule ek comparison hai. Inclusive ka matlab hai dono ends count hote hain. Fee `1` se `100` tak hai, isliye `fee >= 1` aur `fee <= 100` dono chahiye. `1` pehla legal value hai. `100` aakhri legal value hai. `0` pehla illegal value hai neeche ki taraf. `101` pehla illegal value hai upar ki taraf. In char ko isliye chalte hain kyunki sign yahin dikhta hai. `40` in char mein nahi hai. `40` tab bhi pass hota hai jab upar wala sign `<` ho, kyunki `40` `100` se chhota hai. Galat sign tab tak chhupa rehta hai jab tak aap `100` na bhejo.

Speech mein "1 se 100" yeh nahi batata ki `100` andar hai. Requirement ke shabd padho: up to, less than, at least, inclusive. Is lesson mein inclusive likha hai, isliye `100` pass hai. Open range hota to `100` fail hota aur `99` aakhri legal hota. Aap requirement ka shabd badlo to char numbers badalte hain. Formula yaad rakho, purani list ratta mat maro. Integer fee hai. `abc` boundary nahi hai, kyunki woh number hi nahi. Woh alag sawal hai.

### Char values, char cases

`0` fail isliye hai kyunki woh `1` se ek kam hai. Agar code `fee > 1` likhe, `0` phir bhi fail rahega aur `1` bhi fail ho jayega. Sirf `0` chalane se neeche wala sign prove nahi hota. `1` alag case hai. `101` fail isliye hai kyunki woh `100` se ek zyada hai. Sirf `101` yeh prove nahi karta ki `100` andar hai. `100` alag case hai. Char values ko ek case mein mat daalo. Fail tab yeh nahi batayega kaun sa number toota. Har value ka apna expected result hai: pass ya fail.

Andar ka padosi, jaise `2` ya `99`, sign ka faisla nahi karta jab ends inclusive hon. `99` `<= 100` pe bhi pass hai aur `< 100` pe bhi. Isliye yeh chapter unhe list mein nahi rakhta. Unka group agle chapter ka topic hai. Yahan itna hai ki edge pehla sawal hai, beech baad ka. Program deterministic hai. Koi random number nahi, koi aaj ki date nahi. Har run pe wahi char lines.

### Off-by-one

Sabse seedha boundary bug off-by-one hai. Rule `fee <= 100` hai aur code `fee < 100` likh deta hai. `99` pass rehta hai. `100` fail ho jaata hai, jabki `100` legal fee hai. Aapne sirf `99` check kiya ho to bug nikalta hi nahi. Isliye doosra model `fee < 100` lagata hai aur `100` pe fail print karta hai. `99` usi model mein pass rehta hai, taaki aap dekho bug poori range ko nahi, sirf aakhri legal value ko kaat-ta hai. Neeche wala end `fee >= 1` waisa hi rehta hai. Dono ends ek saath tootna zaroori nahi. Ek sign ek edge bigaadta hai.

Off-by-one ulta bhi hota hai. `fee <= 101` `101` ko andar le aata hai. Pehla model `101` ko fail isliye rakhta hai taaki yeh ulta sign bhi pakda ja sake. Expected result requirement se aata hai, code se nahi. Code `fail` de aur requirement `pass` kahe to bug code mein hai. Aap expected ko code ke output se match karke green mat banao.

| | Inclusive check | Off-by-one |
| --- | --- | --- |
| Kya hai | Dono ends shamil, `1` aur `100` pass | Upar wala sign `<` hai, `100` bahar |
| Syntax | `fee >= 1 && fee <= 100` | `fee >= 1 && fee < 100` |
| Kab use karo | Requirement inclusive ho | Galat sign dikhana ho |
| Speed ya memory | Char values, chhota run | Do values, sirf toota hua edge |
| Common pitfall | Sirf `40` chala kar range ko done bolna | `99` pass dekh kar `100` chhod dena |

Inclusive requirement ho to `<= 100` wala check chuno, kyunki `100` legal hai. `< 100` tab dikhao jab aap off-by-one samjha rahe ho, kyunki wahi `100` ko fail karta hai.

Neeche ke programs lesson model hain. Yeh test tool nahi hain. Yeh pass aur fail print karte hain taaki edge dikhe. Koi fee yahan charge nahi hoti.

## Example

Pehla model `0`, `1`, `100`, aur `101` ko inclusive rule se mark karta hai. Char lines guess karo.

```java InclusiveFee.java run
public class InclusiveFee {
    public static void main(String[] args) {
        // lesson model: a fee allows 1 to 100 inclusive, so 0 and 101 fail
        int[] fees = {0, 1, 100, 101};
        for (int fee : fees) {
            String mark = (fee >= 1 && fee <= 100) ? "pass" : "fail";
            System.out.println(fee + ":" + mark);
        }
    }
}
```

`100` pass hai ya fail? Guess karke output padho.

```output
0:fail
1:pass
100:pass
101:fail
```

`0` fail hai kyunki woh `1` se bahar hai. `1` pass hai kyunki neeche wala end shamil hai. `100` pass hai kyunki upar wala end shamil hai. `101` fail hai kyunki woh `100` se bahar hai. `<=` hi woh sign hai jo `100` ko andar rakhta hai. Beech ka `40` is print mein nahi hai, kyunki woh edge nahi hai.

Doosra model wahi range `fee < 100` se check karta hai. `100` ki line guess karo.

```java OffByFee.java run
public class OffByFee {
    public static void main(String[] args) {
        // lesson model: fee < 100 drops the included edge, so 100 fails
        int[] fees = {99, 100};
        for (int fee : fees) {
            String mark = (fee >= 1 && fee < 100) ? "pass" : "fail";
            System.out.println(fee + ":" + mark);
        }
    }
}
```

`99` pass rahega ya `100`? Guess karke output padho.

```output
99:pass
100:fail
```

`99` pass hai kyunki woh `100` se chhota hai. `100` fail hai kyunki `<` usse bahar phenk deta hai. Requirement inclusive hai, isliye yeh fail bug hai. Sirf `99` wala case is bug ko nahi dekhta. Dono programs ka farq sirf upar wale sign ka hai.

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
