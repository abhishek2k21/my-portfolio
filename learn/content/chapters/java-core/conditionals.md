---
title: Conditionals
slug: conditionals
section: java-core
description: Conditional chunta hai kaun si lines chalen. if aur else do raaste hain. switch ek labelled raasta chunta hai.
tags: [if, else, switch]
template: concept
---

## Why it matters

Agar age check `>=` ki jagah `>` se likha ho, to exact 18 saal wala user bhi reject ho jaata hai. Aur `switch` mein `break` bhool jaane par code agle case mein gir jaata hai—jaise order service mein paid customer ko "cancelled" message bhi chala jaaye.

Interview mein `if` vs `switch`, Java mein condition ka strictly `boolean` hona (`int` nahi), aur `switch` fall-through kaise hota hai—yeh sab poocha jaata hai. Ek symbol poora faisla badal deta hai.

## Definition

**Conditional** ek `boolean` check ke hisaab se decide karta hai ki code ka kaun sa hissa chalega. `if` apna block tab chalata hai jab condition `true` ho, aur `else` tab chalta hai jab woh `false` ho.

`switch` seedha us `case` pe jump karta hai jo value se match kare, aur `break` use agle `case` mein girne se rokta hai. Ek baar mein sirf chuna hua raasta chalta hai.

Chhota example: `if (age >= 18)` voting message chunta hai, kyunki `>=` wahi `boolean` deta hai jo `if` ko chahiye.

## How it works

### if aur else

`if (...)` ke andar ki condition hamesha `boolean` honi chahiye: `age >= 18` ek boolean test hai, jabki `age = 18` assignment hai aur compile nahi hoga.

Block ke liye hamesha curly braces `{ }` lagao, chahe andar ek hi line ho—bina braces ke baad mein add ki gayi doosri line chupchap `if` ke bahar chal sakti hai.

`else if` tab agla test karta hai jab pehla `false` ho, aur aakhri `else` bache hue sab cases sambhalta hai. Poori `if / else if / else` chain mein sirf **ek** block chalta hai. Kyunki Java upar se neeche check karta hai, **order matter karta hai**: agar `age >= 13` ko `age >= 18` se pehle rakha, to 18 saal wala user pehle hi block mein chala jayega. Narrow condition hamesha pehle rakho.

### switch

`switch (day)` `day` ko har `case` label se compare karta hai aur match milte hi wahan se chalna shuru karta hai. Agar case ke end pe `break` nahi hai, to execution **fall through** hokar agle `case` ko bhi chala deti hai.

Classic `switch` mein har case ke end pe `break` lagao jab tak aapko jaan-boojh kar fall-through na chahiye ho (modern switch expressions jo fall-through nahi karte woh aage ke chapter mein aayenge). `default` tab chalta hai jab koi bhi `case` match na ho.

Classic `switch` ko exact `int` ya `String` values ke liye use karo—"age 18 se 60" jaisi range ke liye hamesha `if / else if` lagao.

Asli job mein yeh yahan dikhega: order status wale `switch` mein ek missing `break` customer ko *"order confirmed"* ke saath *"cancelled"* email bhi bhej deta hai.

### if, else if, aur switch

| | if / else if | switch |
| --- | --- | --- |
| Kya hai | Boolean test, pehla false ho to agla | Ek value se milte case pe jump |
| Syntax | `if (age >= 18) { } else if (age >= 13) { }` | `switch (day) { case 2: ... break; }` |
| Kab use karo | Ranges, aur `&&` / `\|\|` se judi conditions | Day code, status, kuch exact labels |
| Speed ya memory | Order mein check; baad wale skip | Direct jump; discrete labels ke liye saaf |
| Common pitfall | Broad test pehle rakh dena | `break` bhoolna, jisse fall-through ho jaaye |

Kaun sa chunoon? Range ya combined conditions (`&&` / `||`) ke liye `if`, aur jab ek variable kuch exact labels mein se ek chune tab `switch` use karo. Classic `switch` ek jump table hai, isolated blocks nahi—isi liye `break` zaroori hota hai.

## Example

Gate age padhti hai. Output guess karo jab typed age 17 ho.

```java VoteGate.java run stdin:17
import java.util.Scanner;

public class VoteGate {
    public static void main(String[] args) {
        // One test picks exactly one branch
        Scanner scanner = new Scanner(System.in);
        int age = scanner.nextInt();
        if (age >= 18) {
            System.out.println("You can vote");
        } else {
            System.out.println("Not yet");
        }
    }
}
```

**Expected output**

```output
Not yet
```

`nextInt` 17 store karta hai. `17 >= 18` false hai, isliye `if` ka block chhoot jaata hai aur `else` chalta hai. File mein dono messages ka hona yeh nahi kehta ki dono chalenge. Sirf woh block chalta hai jiska test is dafe true nikla. 18 type karo to pehla message aata hai. Dono messages file mein hain. Ek chalta hai. Yahi point hai.

Mess board day number use karta hai. `day` 2 ho to line guess karo.

```java MessMenu.java run
public class MessMenu {
    public static void main(String[] args) {
        // switch picks a block by the day number
        int day = 2;
        switch (day) {
            case 1:
                System.out.println("Monday: rajma");
                break;
            case 2:
                System.out.println("Tuesday: paneer");
                break;
            default:
                System.out.println("Check the board");
                break;
        }
    }
}
```

**Expected output**

```output
Tuesday: paneer
```

`day` `case 2` se milta hai. Paneer ki line print hoti hai. `break` switch chhod deta hai. Monday ka case file mein pada rehta hai, par is run mein us tak pahunch hi nahi hoti. Monday print nahi hota. Paneer ke baad `break` hata do to program "Check the board" bhi print karega, kyunki fall-through aage badhta rehta hai. `default` doosri plate nahi hai. Woh day 3, 9, ya kisi aur number ka path hai jiska naam aapne nahi liya.

### Khud try karo

`age` 18 hai aur pehla test `if (age > 18)` hai. Else "Not yet" kahe to kya print hoga?

:::answer
"Not yet". `>` 18 ko shamil nahi karta. Is example mein vote ki umar `>= 18` hai. Ek nishaan raasta badal deta hai. `else` ko dosh dene se pehle operator padho.
:::

74 kam se kam 40 hai, aur abhi 75 nahi, isliye andar wala `else` chalta hai. Ternary wahi pass sawal ek expression mein poochta hai.

```java NestedGate.java run
public class NestedGate {
    public static void main(String[] args) {
        // The inner test runs only when the outer one is true
        int marks = 74;
        if (marks >= 40) {
            if (marks >= 75) {
                System.out.println("pass with merit");
            } else {
                System.out.println("pass");
            }
        } else {
            System.out.println("fail");
        }
        String result = marks >= 40 ? "pass" : "fail";
        System.out.println(result);
    }
}
```

**Expected output**

```output
pass
pass
```

Bahar wala test pehle chalta hai. Andar wala test sirf uske liye chalta hai jo pehle se andar hai. Ternary operators chapter ka chhota form hai, ek value ke liye, blocks ke nest ke liye nahi.

## Common mistakes

- Condition ke andar `=` lagana. Aap `==` ya `>=` jaisi comparison chahte the.
- Pehle chaudi range test karna aur patle block tak kabhi na pahunchna.
- `switch` mein `break` bhoolna aur match ke baad har case print kar dena.
- Braces chhod dena aur maan lena ki agla line ab bhi `if` ke andar hai. Woh nahi hai.

## Summary

- **Choice.** Conditional ek block chalata hai aur baaki chhod deta hai, boolean ya mile hue case ke hisaab se.
- **if.** Parentheses wala test true ho to agla block chalta hai.
- **else.** `else` tab chalta hai jab `if` ka test false tha. `else if` ek aur test karta hai.
- **switch.** `switch` milte `case` se shuru hota hai. `break` fall-through rokta hai.
- **default.** `default` un values ko pakadta hai jinhe aapne list nahi kiya. Ranges ab bhi `if` ki hain.

Aage ek block ek baar ki jagah kai baar chal sakta hai. Woh repeat loop hai. Yahan wali choice baad mein uske andar baith sakti hai.

## Practice

1. Age 20 ko vote karna chahiye. Code kehta hai `if (age > 20)`. Kya badloge, aur aaj 20 kya karta hai?

:::answer
Agar 20 kaafi hai to `>` ko `>=` karo. Aaj 20 test fail karta hai aur doosri branch leta hai. 21 pass karega. Program ka baaki hissa theek ho sakta hai jab boundary galat ho.
:::

2. Day 1 pe `switch` Monday bhi print karta hai aur Tuesday bhi. Kya gayab hai?

:::answer
Monday ke print ke baad `break`. Bina uske execution Tuesday ke case mein girti hai aur use bhi print karti hai. `case 2` se pehle `break` lagao. Agar day sach mein 1 tha to `default` wajah nahi hai.
:::

## Interview Q&A

:::qa
if aur switch mein farak kya hai?
---
`if` boolean test karta hai, isliye ranges aur `&&` `||` wali conditions likh sakta hai. `switch` ek value ko labelled cases se milata hai. Day code ya status ke liye `switch` use karo. "Umar kam se kam 18" ya "fee paid aur photo match" ke liye `if` use karo.
:::

:::qa
Fall-through kya hai?
---
Classic `switch` mein match ke baad JVM agle case mein jaati rehti hai jab tak aap `break` ya `return` na karo. Yahi fall-through hai. Yeh jaan boojh kar ho sakta hai aur menu mein aksar bug hota hai. Naya switch expression, baad ka chapter, aise nahi girta.
:::

:::qa
Kya if ki condition int ho sakti hai?
---
Nahi. Woh `boolean` honi chahiye. `age` jab `int` ho to `if (age)` compile nahi hota. `if (age >= 18)` likho. Kuch languages 0 ko false maanti hain. Java nahi maanti.
:::

:::qa
Kya else if hamesha if ke baad chalta hai?
---
Nahi. `else if` tab chalta hai jab pehle tests false the aur iska apna test true hai. Pehla `if` chal gaya to chain ka baaki hissa chhoot jaata hai. Tests ka order aisa rakho ki pehla true wahi path ho jo aap chahte ho.
:::

:::qa
default kahan baithe, aur kya zaroori hai?
---
`default` optional hai. Use wahan rakho jahan padhne wala "inme se koi nahi" expect kare, aksar aakhir mein, aur doosron ki tarah `break` karo. Bina `default` ke jis value ka case nahi, woh kuch nahi karti. Menu mein kuch na hona aksar "board dekho" se bura hai.
:::
