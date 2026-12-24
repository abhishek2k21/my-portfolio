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

Yeh program age padh kar decide karta hai ki user vote de sakta hai ya nahi. Output guess karo jab input `17` ho.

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

`nextInt()` `17` store karta hai. Kyunki `17 >= 18` `false` hai, Java `if` block skip karke `else` block chalati hai. File mein dono messages likhe hone ka matlab yeh nahi ki dono chalenge—sirf matching branch chalti hai, aur `18` type karne par pehla message print hota hai.

Agle example mein hostel mess board day number ke hisaab se menu dikhata hai. Guess karo jab `day` `2` ho to kya print hoga.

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

`day` `case 2` se match karta hai, `"Tuesday: paneer"` print karta hai, aur `break` se `switch` ke bahar aa jaata hai. Agar aap `case 2` ke baad `break` hata do, to execution `default` mein gir kar `"Check the board"` bhi print kar degi. `default` kisi bhi aise number ko sambhalta hai jiska `case` nahi likha gaya.

### Khud try karo

`age` `18` hai aur condition `if (age > 18)` likhi hai, jabki `else` mein `"Not yet"` hai. Kya print hoga?

:::answer
`"Not yet"` print hoga, kyunki `>` strict comparison hai aur `18` ko shaamil nahi karta. `>= 18` likhne par hi `18` pass hota hai—ek galat symbol boundary badal deta hai.
:::

Is nested example mein `74` outer check (`>= 40`) pass karta hai lekin inner check (`>= 75`) fail karta hai, isliye andar wala `else` chalta hai. Neeche wala ternary expression wahi pass check ek line mein karta hai.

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

Andar wala `if` tabhi chalta hai jab bahar wali condition `true` ho, jabki ternary operator `? :` ek expression mein do simple values mein se ek chunne ke liye behtar hai.

## Common mistakes

- `if` condition mein `==` ya `>=` ki jagah `=` lagana: `=` assignment karta hai, comparison nahi.
- `if / else if` chain mein broad condition ko narrow condition se pehle rakhna, jisse narrow block kabhi chal hi na paaye.
- Classic `switch` mein `break` bhoolna, jisse execution neeche ke cases mein fall through ho jaati hai.
- `if` blocks se curly braces `{ }` hatana aur maan lena ki agli indented line bhi `if` ke andar hai.

## Summary

- **Choice:** Conditional `boolean` check ya `switch` value ke hisaab se ek matching block chalata hai aur baaki skip kar deta hai.
- **`if`:** Tab apna block chalata hai jab parentheses mein likhi `boolean` condition `true` ho.
- **`else` aur `else if`:** `else if` tab agla test karta hai jab pichle tests `false` hon, aur `else` bache hue sab cases sambhalta hai.
- **`switch`:** Matching `case` pe jump karta hai, aur `break` agle cases mein fall-through rokta hai.
- **`default`:** Kisi bhi unlisted value ko handle karta hai (ranges ke liye hamesha `if / else if` use karo).

Agle chapter mein aap **loops** seekhoge, jinse ek hi code block ko ek baar ke bajaye kai baar repeat kiya jaata hai.

## Practice

1. Age 20 ko vote karne ki permission milni chahiye, lekin code mein `if (age > 20)` likha hai. Kya badloge, aur abhi 20 pe kya hota hai?

:::answer
`>` ko `>=` kar do. Abhi `20 > 20` `false` hota hai, isliye 20 `else` branch mein chala jaata hai jabki 21 pass hota hai.
:::

2. Day 1 pe `switch` Monday aur Tuesday dono print kar raha hai. Kya missing hai?

:::answer
`case 1` ke end pe `break;` statement missing hai. Bina `break` ke execution seedha `case 2` mein gir jaati hai aur Tuesday bhi print kar deti hai.
:::

## Interview Q&A

:::qa
if aur switch mein kya farak hai?
---
`if` koi bhi `boolean` expression test karta hai—isliye ranges aur `&&`/`||` wali conditions ke liye sahi hai—jabki `switch` ek single discrete value (jaise day code ya status) ke matching `case` pe jump karta hai.
:::

:::qa
Fall-through kya hota hai?
---
Classic `switch` mein ek `case` match hone ke baad execution lagatar neeche ke cases mein chalti rehti hai jab tak `break` ya `return` na mile. Isi ko fall-through kehte hain—yeh kabhi jaan-boojh kar use hota hai par aksar `break` bhoolne ki wajah se bug hota hai. (Modern switch expressions mein yeh nahi hota.)
:::

:::qa
Kya if ki condition int ho sakti hai?
---
Nahi. Java `if (...)` ke andar strictly `boolean` maangta hai, isliye `int` variable pe `if (age)` compile nahi hota—aapko `if (age >= 18)` jaisa comparison likhna padta hai.
:::

:::qa
Kya else if hamesha if ke baad chalta hai?
---
Nahi. `else if` tabhi check hota hai jab usse pehle wali sabhi `if` aur `else if` conditions `false` rahi hon. Jaise hi ek branch `true` hoti hai, chain ka baaki hissa skip ho jaata hai.
:::

:::qa
switch mein default kahan rakhte hain, aur kya yeh zaroori hai?
---
`default` optional hai aur aam taur par `switch` ke end mein (apne `break` ke saath) unexpected values handle karne ke liye rakha jaata hai. Bina `default` ke, unmatched value pe kuch bhi nahi chalta.
:::
