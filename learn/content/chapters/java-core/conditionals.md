---
title: Conditionals
slug: conditionals
section: java-core
description: Conditionals code ka path choose karte hain—if/else boolean expressions check karta hai, aur switch exact case labels par jump karta hai.
tags: [if, else, switch]
template: concept
---

## Why it matters

Socho aapne age-check likha jahan 18 ya usse bade log vote kar sakte hain, par galti se `age >= 18` ki jagah `age > 18` likh diya. Jo banda aaj hi 18 ka hua hai, system use gate se wapas bhej dega. Ya phir ek classic `switch` mein order status handle karte waqt ek `break` bhool gaye—aur ek hi order par "payment received" aur "order cancelled" dono notifications chali gayin.

Branching bugs isliye khatarnak hote hain kyunki code bina error ke compile ho jaata hai. Ek baar aap yeh samajh jao ki Java `if` aur `switch` ko andar se kaise chalata hai, to yeh boundary aur fall-through bugs aapko turant dikhne lagenge.

## Definition

**Conditional** aapke program ko ek condition ke base par sahi code path choose karne deta hai.

Java mein **`if / else if / else`** upar se neeche `boolean` expressions check karta hai aur sirf pehle `true` branch ko chalata hai. **`switch`** ek discrete value (jaise `int`, `String`, ya `enum`) ko `case` labels se match karta hai—ya to classic `case:` blocks se (jo `break` na hone par fall through karte hain) ya modern arrow `case ->` arms se (jinmein fall-through kabhi nahi hota).

## How it works

### Java `if (...)` ke andar sirf `boolean` hi kyun maangta hai?

Ek second ruko—agar aapne pehle C ya JavaScript padhi hai, to wahan `if (1)` ya `if (count)` chal jaata hai. Lekin Java mein `if (age)` ya `if (age = 18)` likhte hi compiler error de deta hai.

Kyun? Kyunki `age = 18` ka result `int` (`18`) hota hai, jabki `if (...)` ko strictly `boolean` chahiye. Lekin asli bug trap dhyan mein rakhna: **agar variable pehle se `boolean` hai, to `if (flag = true)` bina error compile ho jaata hai!** Kyunki `flag = true` `flag` mein `true` assign karke khud `true` return karta hai, isliye branch har baar chal padti hai. Isliye `== true` likhne ke bajay seedha `if (flag)` ya `if (!flag)` likho.

Hamesha `if` aur `else` ke saath `{ }` braces lagao, chahe andar ek hi line ho. Agar kal kisi ne bina braces ke neeche ek aur line indent karke add kar di, to woh line condition ke bahar bina roke chal padegi.

### `else if` mein narrow condition pehle rakhne ka rule

Chalo step by step trace karte hain ki `else if` chain kaise chalti hai. Java upar se neeche checks chalata hai aur **jaise hi pehla match `true` hota hai, wahin ruk jaata hai**—neeche ke branches dekhta bhi nahi.

Yahan 90% log galti karte hain: woh `marks >= 40` ko `marks >= 75` se pehle rakh dete hain. Agar kisi ke `90` marks aaye, to pehla check `90 >= 40` hi `true` ho jayega aur chain wahin khatam! `>= 75` wala merit branch kabhi chalega hi nahi. Isliye hamesha narrow condition upar rakho.

### Classic `switch` fall-through vs modern arrow `switch` (`case ->`)

Andar se classic `case:` `switch` ek jump table ki tarah kaam karta hai: Java value check karke seedha matching `case:` par jump karta hai aur wahan se **neeche sequential chalna shuru kar deta hai**. `break` chhodne par execution agle `case` mein **fall through** ho jaata hai. Dhyan rahe ki har ek `case` par `break` mandatory nahi hota: jaan-boojh kar group kiye gaye shared cases bina `break` ke ek hi block chala sakte hain, aur `switch` ka sabse aakhiri branch apne aap bahar nikal jaata hai (halanki classic `case:` mein `break` lagana reordering bugs se bachata hai).

Modern Java (Java 14 se standard) mein **arrow `switch`** (`case 1 -> ...`) bhi milta hai: har `->` arm sirf apna statement ya `{ ... }` block chalata hai, **kabhi fall through nahi karta**, aur comma laga kar (`case 6, 7 -> ...`) multiple labels bina `break` ke clean tareeke se group ho jaate hain.

`switch` mein `byte`, `short`, `char`, `int`, unki wrapper classes (`Byte`, `Short`, `Character`, `Integer`), `String`, `enum` types, aur (Java 21 se) pattern matching ke saath reference types use ho sakte hain.

| | `if / else if` | `switch` |
| --- | --- | --- |
| Kya check karta hai | Koi bhi `boolean` expression | `byte`/`short`/`char`/`int` (+ wrappers), `String`, `enum`, ya Java 21 patterns |
| Syntax | `if (age >= 18) { } else if (age >= 13) { }` | `switch (day) { case 2 -> ...; }` ya `case 2: ... break;` |
| Best for | Ranges aur combined logic (`&&`, `\|\|`) | Exact status codes, day numbers, commands |
| Common pitfall | Broad condition narrow se pehle rakhna | `break` bhoolne se fall-through hona |

Practical code mein jab ranges (`marks >= 75`) ya `&&`/`||` wali conditions hon tab `if / else if` use karo. Jab ek hi variable ko exact labels se match karna ho tab `switch` cleanest rehta hai.

## Example

Pehle `if / else` se age read karke branch karo (`stdin: 17`).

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

`17 >= 18` `false` hai, isliye Java `if` block skip karke `else` chalati hai.

Ab `switch` aur `break` se ek discrete `day` code route karo.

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

`day` seedha `case 2` par jump karta hai, print karta hai, aur `break` par ruk jaata hai taaki `default` na chale.

Ab modern arrow `switch` (`case ->`) dekho jismein na `break` likhna padta hai aur na fall-through ka khatra rehta hai.

```java ArrowMenu.java run
public class ArrowMenu {
    public static void main(String[] args) {
        // Arrow switch runs only the matched arm with no fall-through
        int day = 6;
        switch (day) {
            case 1 -> System.out.println("Monday: rajma");
            case 2 -> System.out.println("Tuesday: paneer");
            case 6, 7 -> System.out.println("Weekend: special thali");
            default -> System.out.println("Regular menu");
        }
    }
}
```

**Expected output**

```output
Weekend: special thali
```

`case 6, 7 ->` Saturday aur Sunday ko ek hi line mein group karta hai aur bina `break` ke sirf wahi arm chala kar nikal jaata hai.

Aakhir mein simple value selection ke liye nested `if` aur ternary operator `? :` dekho.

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

Yahan `74 >= 40` `true` hai, isliye Java outer block mein jaata hai, `74 >= 75` (`false`) check karta hai, aur inner `else` chalata hai.

### Khud try karo

`age` `18` hai aur check `if (age > 18)` likha hai, aur `else` mein `"Not yet"` hai. Kya print hoga?

:::answer
`"Not yet"` print hoga, kyunki `>` mein `18` include nahi hota. `18` ko include karne ke liye `>= 18` use karo.
:::

## Common mistakes

- `if (...)` ke andar `==` ki jagah `=` lagana—`int` par `if (age = 18)` compile nahi hota, lekin `boolean` par `if (flag = true)` **compile ho jaata hai**, `flag` ko `true` bana deta hai, aur hamesha branch chala deta hai! Seedha `if (flag)` likho.
- `marks >= 40` jaisi broad condition ko `marks >= 75` se pehle rakhna, jisse merit branch dead code ban jaata hai.
- Classic `case:` mein galti se non-final branch par `break` bhoolna jisse neeche fall-through ho jaata hai (jahan fall-through nahi chahiye wahan arrow `case ->` prefer karo).
- Single-line `if` mein `{ }` braces chhodna—baad mein ek aur line add hote hi bug aa jaata hai.

## Summary

- Conditionals sirf matching branch chalate hain aur baaki sab skip kar dete hain.
- `if (...)` ko `boolean` expression chahiye—`if (count = 5)` compile nahi hota, par `boolean` par `if (flag = true)` compile hokar galti se `flag` badal deta hai.
- `if / else if` chains mein narrow conditions ko broad conditions se pehle rakho.
- Classic `case:` bina `break` ke fall through karta hai (aakhiri branch ya jaan-boojh kar grouped cases ko chhod kar), jabki arrow `case ->` mein fall-through nahi hota.
- `default` kisi bhi unmatched value ko handle karta hai.

## Practice

1. `day = 1` par ek `switch` Monday aur Tuesday dono print kar raha hai. Kya missing hai?

:::answer
`case 1` ke end mein `break;` statement missing hai. Bina `break` ke execution seedha `case 2` mein fall through ho jaata hai.
:::

## Interview Q&A

:::qa
if aur switch kab use karein?
---
Ranges aur compound boolean conditions (`&&`, `||`) ke liye `if / else if` use karo. Ek variable ko discrete exact values (jaise status codes ya enums) se match karne ke liye `switch` use karo.
:::

:::qa
switch fall-through kya hota hai?
---
Classic `switch` mein ek `case` match hone ke baad execution `break` ya `return` milne tak aage ke cases mein chalta rehta hai. `break` bhoolna duplicate-action bugs ki ek aam wajah hai.
:::

:::qa
Kya Java mein if ki condition int ho sakti hai?
---
Nahi. Java mein `if (...)` ke andar strictly `boolean` expression chahiye; `if (count)` compile nahi hota jab tak `if (count > 0)` na likho.
:::

:::qa
Kya switch mein default likhna zaroori hai?
---
Classic `switch` statement mein `default` optional hota hai (halanki unexpected values ko cleanly handle karne ke liye end mein rakhna acchi practice hai). Lekin `switch` expressions (jo value return karte hain) aur pattern switches ka exhaustive hona zaroori hai—isliye unmein `default` lagana padta hai jab tak saare possible cases (jaise sabhi `enum` constants ya `sealed` subtypes) cover na hon.
:::

### Interview me ye bolo:

- "Java ke `if` ko strict `boolean` chahiye—`if (x = 5)` compile nahi hota, par `boolean` par `if (flag = true)` chupchaap assign karke compile ho jaata hai."
- "Purane `switch` mein `break` bhoolne par agle cases mein fall-through ho jaata hai, jabki modern arrow `case ->` mein fall-through nahi hota."
- "`if / else if` ladder mein hamesha strict condition upar aur broad condition neeche rakhni chahiye."
