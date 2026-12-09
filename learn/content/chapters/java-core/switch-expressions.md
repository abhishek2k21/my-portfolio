---
title: Switch expressions
slug: switch-expressions
section: java-core
description: Arrow switch ek value return karta hai aur ek case ke baad rukta hai. Classic form agli case mein gir sakta hai. yield block se value deta hai.
tags: [switch, yield, enum]
template: concept
---

## Why it matters

Classic `switch` `break` tak girta rehta hai. `break` gayab ho to galat grade print hota hai. Arrow form ek arm chunta hai. Phir ruk jaata hai. Poora switch woh value ho sakta hai jise aap assign karo. Interviewer `->` versus `:` chahta hai. `yield` chahta hai. Aur aisa enum switch chahta hai jo har constant likhe. Asli job mein: marks 86 grade B bante hain. Tuesday ka khana dal hai. Doosri arm galti se nahi chalti.

## Definition

Switch expression ek value banata hai. English term switch expression hai. Classic form agli case mein gir sakta hai. Arrow form ek case ke baad ruk jaata hai. Ek expression arm ki value khud woh expression hai. Block `yield` se value deta hai. Compiler jitni possibilities dekh sake, switch unhe cover kare. Arms se, ya `default` se.

Chhota example: `marks` 86 hai. `marks / 10` 8 hai. `case 8 -> "B"` B print karta hai.

## How it works

### Ek arm, ek value

`int marks = 86` hai. `marks / 10` 8 hai. Yeh integer division hai. Switch `String` assign karta hai.

`case 10, 9 -> "A"` 100 aur 90s cover karta hai. `case 8 -> "B"` 80 se 89 cover karta hai. `default` baaki sab hai. Uska block `"C"` `yield` karta hai. 86 B chunta hai. Print B hai. B ke neeche koi arm nahi chalti. `break` nahi hai. `->` fall through nahi karta.

Classic form `case 8:` likhta hai. `break` gayab ho to woh agli case mein girta rehta hai. Woh form ab bhi hai. Colon likho to `break` ab bhi chahiye. Warna aap zyada print karoge. Is chapter ke programs sirf arrows use karte hain. Ek switch mein `:` aur `->` mat milao.

`yield` block ko value wapas dene ka tareeka hai. Ek line ki arm ko yeh nahi chahiye. `"B"` pehle se value hai. Jo block grade compute kare use `yield` chahiye. Warna switch ke paas assign karne ko value nahi hoti. Arm ke andar `return` method chhod deta hai. Woh alag control flow hai. Sample ka default C yield karta hai. Woh select nahi hota.

Switch expression apne type ke liye exhaustive hona chahiye. `int` ki itni values hain ki list na ho. Isliye `default` zaroori hai. Enum ka fixed set hai. Har constant likh do to `default` optional hai. Baad mein constant jodo to purana set likhne wala switch compile ruk jata hai. Yahi maqsad hai. Enums chapter ka `Day` `MON` aur `TUE` ke saath meal pe switch ho sakta hai. Monday rice hai. Tuesday dal hai. `Day.TUE` ka print dal hai. Default nahi hai. Dono constants ke naam hain.

### Yeh chapter abhi kya nahi karta

Sealed type pe switch jo `case Student student` likhe, woh pattern matching hai. Woh form sealed chapter hai. Use permitted types chahiye. Yeh chapter `int` pe switch karta hai. Enum constant pe bhi switch karta hai. `->` ke baad variable result hai. Woh pattern variable nahi hai.

Switch expression ek expression hai. Woh assignment ka right-hand side ho sakta hai. Dono samples yahi karte hain. Jo switch statement sirf print kare woh ab bhi legal hai. Fall-through nahi chahiye to arrows use karo. Samples assign karte hain. Phir ek baar print karte hain. Isliye output har program ki ek line hai.

Kai labels ek arm comma se share karte hain. `case 10, 9 -> "A"` ek arm hai. Do arms nahi. Woh 10 se 9 mein nahi girti. Unka result ek hai.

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

Marks se grade, phir din se khana. Lines guess karo.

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

86 ko 10 se bhaag 8 hai. Isliye arm B hai. A arm nahi chalti. Default bhi nahi chalta. Tuesday dal chunta hai. Monday rice chunta. Enum switch mein default nahi hai kyunki `MON` aur `TUE` dono likhe hain. Bina `break` wala colon switch alag program hai. Yeh files use nahi chalate.

Khud try karo. `marks` 86 hai. `marks / 10` kya chunta hai? Kya print hota hai?

:::answer
8, aur print B hai. Integer division remainder gira deti hai. case 8 -> "B" akeli arm hai jo chalti hai. default mein girta nahi. 90 case 9 hota aur A print karta. Sample 90 use nahi karta.
:::

## Common mistakes

- Colon switch mein gayab `break`, aur doosri arm ka chalna.
- Ek switch mein `:` aur `->` milana.
- Arm ke andar `return` jab `yield` chahiye tha.
- `int` switch bina `default` ke.
- Yeh maan lena ki 86 / 10 = 9 hai kyunki 86 90 ke kareeb lagta hai.
- Is chapter mein pattern `case Student student`. Woh sealed types ka intezaar karta hai.

## Summary

- **Arrow.** `case 8 -> "B"` 86 ke liye akeli arm hai. Print B hai.
- **Stop.** Arrow form ek case ke baad rukta hai. A arm aur default nahi chalte.
- **yield.** Block arm apni value `yield` se deti hai. Gayab break se nahi.
- **Enum.** Monday rice hai aur Tuesday dal. Dono constants ke naam hain.
- **Colon.** Classic form ab bhi `break` maangta hai. Yeh programs use nahi karte.

Aage text block ek se zyada line pe query rakhta hai. Har line ki shared indent hatt jaati hai. Runtime value bahar se jodi jaati hai.

## Practice

1. `marks` 86 hai. Switch `marks / 10` pe hai, `case 8 -> "B"` ke saath. Kya print hota hai? Kya default chalta hai?

:::answer
B. Integer division mein 86 / 10 = 8 hai, isliye case 8 chalti hai. Arrow form agli case mein nahi girta, isliye default nahi chalta aur C print nahi hota. case 10, 9 90s aur 100 ke liye alag arm hai. Bina break wala colon form aage gir sakta tha. Yeh nahi girta.
:::

2. `Day.TUE` `MON` pe rice aur `TUE` pe dal switch karta hai, bina default. Kya print hota hai? Default optional kyun hai?

:::answer
dal. Enum ke constants ka fixed set hota hai. MON aur TUE is Day ki har value cover karte hain, isliye compiler switch bina default ke maanta hai. Baad mein naya constant jodna is switch ko compile fail kara deta hai jab tak nayi arm na likho. Yeh us default se safe hai jo naya din chhupa de.
:::

## Interview Q&A

:::qa
Arrow form ko break kyun nahi chahiye?
---
Har -> arm ek result hai. Phir switch khatam hai. case 8 -> "B" B assign karta hai aur default mein nahi jata. Classic colon form agli case mein gir sakta hai jab tak break na aaye. Gayab break extra lines print karta hai, ya do baar assign karta hai. Dono forms ab bhi hain. Is chapter ka naya code arrows use karta hai. Colon rakho to break rakho. Ek switch mein dono styles mat milao.
:::

:::qa
yield kis liye hai?
---
Ek expression wali arm khud value hai. "B" ko yield nahi chahiye. Block arm ke statements hain. Use kehna padta hai kaun si value bahar aati hai. yield "C" woh value hai. return method chhod deta hai. Woh switch ko value dekar khatam nahi karta. Sample ka default yield use karta hai. 86 ke liye woh select nahi hota. Chuni hui arm ek line wali B hai. Print B hai.
:::

:::qa
default kab chhod sakte ho?
---
Jab selector ke type ki values aapne poori likh di hon. MON aur TUE wala enum Day un do arms se cover hai. Isliye DaySwitch mein default nahi hai. Tuesday dal print karta hai. int band set nahi hai. Isliye GradeSwitch ko default chahiye. Enum mein constant jodoge to jo switch pehle complete tha woh compile rukega jab tak arm na jodo. Woh failure hi feature hai.
:::

:::qa
86 B kyun hai, A nahi?
---
Switch marks / 10 pe hai. 86 ko 10 se integer division 8 deti hai. case 8 B se milta hai. case 9 aur case 10 A se milte hain. Woh 90 se upar ke marks hain. Remainder switch se pehle gir jata hai. case 86 -> "B" bhi B print karta, par woh poore band ko group nahi karta. Sample das ke hisaab se group karta hai. 86 ke liye B print hota hai.
:::

:::qa
Yeh chapter baad ke liye kya chhodta hai?
---
Jo switch type se mile, jaise case Student student -> student.name(), use sealed type chahiye. Compiler ko permitted set jaanna hai. Woh sealed chapter hai. Yeh chapter int pe switch karta hai. Enum constant pe bhi. Result String hai jise aap print karte ho. In programs mein pattern variables nahi hain. Arrow aur yield woh tools hain jo aap aage le jaate ho.
:::
