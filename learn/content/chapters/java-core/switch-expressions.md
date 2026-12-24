---
title: Switch expressions
slug: switch-expressions
section: java-core
description: Arrow switch ek value return karta hai aur ek case ke baad rukta hai. Classic form agli case mein gir sakta hai. yield block se value deta hai.
tags: [switch, yield, enum]
template: concept
---

## Why it matters

Classic `switch` mein agar aap `break` bhool jaayein, to code agli case mein girta rehta hai aur galat grade print kar deta hai. Arrow form (`->`) sirf ek arm chunta hai aur wahin ruk jata hai, aur poora `switch` ek value return kar sakta hai jise aap kisi variable mein assign kar sakte ho. Interview mein `->` vs `:`, `yield` ka use, aur aise `enum` switch ke baare mein poocha jata hai jo har constant ko cover kare. Asli job mein `86` marks ko `"B"` grade ya `Day.TUE` ko `"dal"` mein badalna bina is darr ke ki galti se doosri arm chal jayegi.

## Definition

Switch expression ek value return karta hai. Classic colon form (`case 8:`) agli case mein fall through kar sakta hai, jabki arrow form (`case 8 ->`) ek case ke baad ruk jata hai, aur block arm se value wapas dene ke liye `yield` use hota hai. Compiler maangta hai ki `switch` har possible value ko cover kare—ya to arms se ya `default` se.

Chhota example: `marks` `86` ho to `marks / 10` `8` hota hai, aur `case 8 -> "B"` `"B"` return karta hai.

## How it works

### Ek arm, ek value

`int marks = 86` ke liye integer division `marks / 10` `8` deta hai, aur switch expression ek `String` assign karta hai. `case 10, 9 -> "A"` `90` se `100` cover karta hai, `case 8 -> "B"` `80` se `89` cover karta hai, aur `default` block `"C"` `yield` karta hai. `86` ke liye `"B"` chuna jata hai aur `switch` wahin ruk jata hai—`break` ki zaroorat hi nahi kyunki `->` fall through nahi karta.

Classic `case 8:` syntax ab bhi chalta hai, par usme `break` lagana zaroori hai warna code agli case mein chala jayega. Ek hi `switch` mein `:` aur `->` ko kabhi mix mat karo.

Jab kisi arm mein ek expression ke bajaye poora `{ ... }` block ho, to value return karne ke liye `yield` likhte hain. Arm ke andar `return` mat likho, kyunki `return` poore method se bahar nikal deta hai, sirf `switch` se nahi.

Switch expression ko apne type ke liye exhaustive hona padta hai. `int` ki bahut saari values hoti hain, isliye `GradeSwitch` mein `default` zaroori hai. Wahin `enum` ke paas constants ka fixed set hota hai—agar aap saare constants (`MON` aur `TUE`) likh dein to `default` optional ho jata hai, aur baad mein naya constant jodte hi compiler aapko yaad dila dega.

### Yeh chapter abhi kya nahi karta

Sealed type par `case Student student` likhna pattern matching hai, jo aage sealed-classes chapter mein aayega. Is chapter mein hum sirf `int` aur `enum` constants par switch kar rahe hain.

Kyunki switch expression ek value deta hai, aap ise assignment ke right-hand side par rakh sakte ho. Aap comma se kai labels ko ek hi arm mein jod sakte ho, jaise `case 10, 9 -> "A"`, aur yeh `10` se `9` mein fall through nahi karta.

| | arrow switch | classic switch | yield |
| --- | --- | --- | --- |
| Kya hai | Ek arm, ek value | Colon labels, fall-through | Block arm se value |
| Syntax | `case 8 -> "B"` | `case 8:` aur `break` | `default -> { yield "C"; }` |
| Kab use karo | Grade, khana | Purana code jo aap padh rahe ho | Arm jise statements chahiye |
| Speed ya memory | Ek result | Do arms chalna aasaan | Wahi result, arm mein zyada jagah |
| Common pitfall | Arrow switch mein colon milana | Gayab break | jahan yield chahiye wahan return |

Kaun sa chunoon? Naya code `->` use karta hai. Block arm `yield` use karti hai. Enum har constant likhta hai. `int` `default` rakhta hai. Colon form us code ke liye chhodo jiske paas pehle se ho. Arm convert karne se pehle uska `break` mat hatao.

Integer division maayne rakhti hai. 86 / 10 = 8 hai. 8.6 nahi. Case digit hai. Raw marks nahi. 90 case 9 hota. Woh A print karta. Sample ke marks 86 hain. Isliye line B hai.

## Example

Yahan do switch expressions hain: pehla `marks` ko letter grade mein badalta hai, aur doosra `Day` enum ko meal mein. Output lines guess karein.

```java GradeSwitch.java run
public class GradeSwitch {
    public static void main(String[] args) {
        // the arrow form returns one value
        int marks = 86;
        String grade = switch (marks / 10) {
            case 10, 9 -> "A";
            case 8 -> "B";
            default -> {
                yield "C";
            }
        };
        System.out.println(grade);
    }
}
```

**Expected output**

```output
B
```

```java DaySwitch.java run
public class DaySwitch {
    public static void main(String[] args) {
        // every constant is named, so there is no default
        Day day = Day.TUE;
        String meal = switch (day) {
            case MON -> "rice";
            case TUE -> "dal";
        };
        System.out.println(meal);
    }
}

enum Day { MON, TUE }
```

**Expected output**

```output
dal
```

`GradeSwitch` mein integer division se `86 / 10` `8` deta hai, isliye `case 8 -> "B"` chalta hai aur na `"A"` arm chalti hai aur na `default`. `DaySwitch` mein `Day.TUE` `case TUE -> "dal"` se match hota hai, aur `default` ki zaroorat isliye nahi hai kyunki dono constants (`MON` aur `TUE`) likhe gaye hain.

Khud try karo: `marks` `86` hai. `marks / 10` kya chunta hai, aur kya print hota hai?

:::answer
Yeh `8` chunta hai (kyunki integer division remainder hata deti hai) aur `B` print karta hai. Sirf `case 8 -> "B"` chalta hai aur `default` mein fall through nahi hota (`90` hone par `case 9` chalta aur `A` print hota).
:::

## Common mistakes

- Classic colon switch mein `break` bhool jaana, jisse execution agli case mein gir jaati hai.
- Ek hi `switch` ke andar `:` aur `->` syntax ko mix karna.
- Switch expression ke block arm mein `yield` ke bajaye `return` likhna (`return` poore method se bahar nikal deta hai).
- Bina `default` branch ke `int` switch expression likhna.
- Yeh maan lena ki `86 / 10` round hokar `9` ban jayega, jabki integer division use `8` par truncate karti hai.
- Unsealed type par `case Student student` jaisa pattern likhne ki koshish karna (sealed types par pattern switches agle chapter mein aate hain).

## Summary

- **Arrow syntax:** `case 8 -> "B"` `86 / 10` se match hota hai aur bina `break` ke `B` print karta hai.
- **No fall-through:** Har arrow arm ek result dekar turant `switch` se bahar aa jaati hai.
- **Block arms:** Multi-statement `{ ... }` arm se value return karne ke liye `yield` use karein.
- **Exhaustive enums:** Sabhi enum constants (`MON` aur `TUE`) likhne par `default` ki zaroorat nahi rehti.
- **Classic colon form:** Purane colon form mein fall-through rokne ke liye ab bhi `break` zaroori hai.

Aage text blocks aapko source code mein multi-line strings saaf likhne dete hain aur common incidental indentation apne aap hata dete hain.

## Practice

1. `marks` `86` hai aur switch `marks / 10` par `case 8 -> "B"` ke saath chalta hai. Kya print hoga, aur kya `default` chalega?

:::answer
`B`. Integer division se `86 / 10 = 8` milta hai, isliye `case 8 -> "B"` chalkar turant ruk jata hai—`default` nahi chalta aur `C` print nahi hota (bina `break` wale colon switch ke ulta, arrow switch kabhi fall through nahi karta).
:::

2. `Day.TUE` bina `default` ke `MON` par `"rice"` aur `TUE` par `"dal"` deta hai. Kya print hoga, aur `default` optional kyun hai?

:::answer
`dal`. Kyunki `Day` ek `enum` hai jiske constants ka fixed set hai aur `MON` tatha `TUE` dono likhe hain, compiler maan leta hai ki switch `default` ke bina bhi poora hai. Baad mein naya constant jodne par compile error aayega jab tak aap uski arm na jodein.
:::

## Interview Q&A

:::qa
Arrow form ko break ki zaroorat kyun nahi hoti?
---
Har `->` arm ek result dekar turant `switch` ko khatam kar deti hai, isliye `case 8 -> "B"` `"B"` assign karke `default` mein nahi jaati. Classic colon form (`case 8:`) `break` milne tak agli cases mein girti rehti hai, jisse `break` bhoolne par bug aa jata hai. Naye code mein hamesha `->` use karein aur ek hi `switch` mein `:` aur `->` mix na karein.
:::

:::qa
yield kis liye use hota hai?
---
Jab switch expression ki arm ek single expression ho jaise `"B"`, toh kisi keyword ki zaroorat nahi hoti. Jab arm mein `{ ... }` block ke andar kai statements hon, toh `yield` batata hai ki us arm se kaun si value bahar aayegi (jaise `default -> { yield "C"; }`). Wahan `return` kabhi mat likhein, kyunki `return` switch ko value dene ke bajaye poore method se bahar nikal deta hai.
:::

:::qa
Switch expression mein default kab chhod sakte hain?
---
Jab switch selector type ki har possible value ko cover kar le. `DaySwitch` mein `Day` ke paas sirf `MON` aur `TUE` hain, isliye dono ko likhne se `default` ki zaroorat nahi rehti—aur baad mein `WED` jodne par compiler aapko error dekar yaad dila dega. `int` ki saari values nahi likhi ja saktin, isliye `GradeSwitch` mein `default` zaroori hai.
:::

:::qa
86 ke liye grade A ke bajaye B kyun aata hai?
---
Kyunki switch `marks / 10` par chal raha hai. Integer division `86 / 10` ko `8` par truncate karti hai, jo `case 8 -> "B"` se match hota hai. Sirf `90` aur usse upar ke marks (`9` ya `10`) hi `case 10, 9 -> "A"` se match hote hain.
:::

:::qa
Sealed-classes chapter ke liye kis tarah ka switch chhoda gaya hai?
---
Types par pattern-matching switches—jaise `case Student student -> student.name()`—jinhein `sealed` interfaces chahiye hote hain taaki compiler har permitted subtype ko jaan sake. Yeh chapter `->` aur `yield` ke saath constant `int` aur `enum` switch expressions par focus karta hai.
:::
