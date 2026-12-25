---
title: Conditionals
slug: conditionals
section: java-core
description: Conditionals code ka path choose karte hain—if/else boolean expressions check karta hai, aur switch exact case labels par jump karta hai.
tags: [if, else, switch]
template: concept
---

## Why it matters

`age >= 18` ki jagah `age > 18` likhne par 18 saal ka user reject ho jaata hai, aur classic `switch` mein `break` bhoolne se fall-through hota hai—jaise ek hi order par "paid" aur "cancelled" dono emails chali jaana.

Asli job mein yeh yahan dikhega: request validation, role/status routing, aur silent boundary (`>` vs `>=`) ya fall-through bugs se bachna.

## Definition

**Conditional** decide karta hai ki kaun sa code block chalega:
- **`if / else if / else`** `boolean` expressions ko upar se neeche check karta hai aur pehla matching branch chalata hai.
- **`switch`** ek discrete value ke matching `case` label par seedha jump karta hai, aur `break` par rukta hai.

## How it works

### 1. `if / else if / else` (Boolean Conditions aur Order)

Java mein `if (...)` ke andar strictly `boolean` hona chahiye—`if (age = 18)` ya `if (age)` compile nahi hota. Hamesha `{ }` braces lagao taaki baad mein add ki gayi line `if` se bahar na chali jaaye.

Kyunki `else if` checks upar se neeche chalte hain aur pehle match par ruk jaate hain, **narrow conditions pehle rakho**: `age >= 18` se pehle `age >= 13` rakhne par `>= 18` branch kabhi nahi chalegi.

### 2. `switch` aur Fall-Through

Classic `switch` mein `break` chhodne par execution agle `case` mein **fall through** hokar use bhi chala deta hai. Har case ke end mein `break` lagao (jab tak fall-through intentional na ho) aur fallback ke liye `default` rakho.

### 3. `if / else if` vs `switch`

| | `if / else if` | `switch` |
| --- | --- | --- |
| Kya check karta hai | Koi bhi `boolean` expression | Ek discrete value (`int`, `String`, `enum`) |
| Syntax | `if (age >= 18) { } else if (age >= 13) { }` | `switch (day) { case 2: ... break; }` |
| Best for | Ranges aur combined logic (`&&`, `\|\|`) | Exact status codes, day numbers, commands |
| Common pitfall | Broad condition narrow se pehle rakhna | `break` bhoolne se fall-through hona |

Kaun sa chunein? Ranges ya `&&`/`||` ke liye `if` use karo; ek variable ko exact labels se match karne ke liye `switch`.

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

- `17 >= 18` `false` hai, isliye Java `if` block skip karke `else` chalati hai.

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

- `day` `case 2` se match hota hai, print karta hai, aur `break` par ruk jaata hai taaki `default` na chale.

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

- `74 >= 40` `true` hai, `74 >= 75` `false` hai, isliye inner `else` chalta hai.

### Khud try karo

`age` `18` hai aur check `if (age > 18)` likha hai, aur `else` mein `"Not yet"` hai. Kya print hoga?

:::answer
`"Not yet"` print hoga, kyunki `>` mein `18` include nahi hota. `18` ko include karne ke liye `>= 18` use karo.
:::

## Common mistakes

- **`if` ke andar `==` ki jagah `=` lagana:** `=` assignment hai aur boolean test ke roop mein compile nahi hota.
- **Broad condition narrow se pehle rakhna:** `marks >= 75` se pehle `marks >= 40` rakhne par merit branch kabhi nahi chalegi.
- **`switch` mein `break` bhoolna:** Execution neeche ke cases mein fall through ho jaata hai.
- **`{ }` braces chhodna:** Baad mein add ki gayi second indented line bina condition ke chal padti hai.

## Summary

- Conditionals sirf matching branch chalate hain aur baaki sab skip kar dete hain.
- `if (...)` ko strictly `boolean` expression chahiye—kabhi `int` ya assignment nahi.
- `if / else if` chains mein narrow conditions ko broad conditions se pehle rakho.
- Classic `switch` exact values match karta hai aur fall-through rokne ke liye har `case` par `break` maangta hai.
- `default` kisi bhi unmatched value ko handle karta hai.

Aage aap **loops** (`for` aur `while`) seekhoge jo code blocks ko automatically repeat karte hain.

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
Nahi, `default` optional hai, lekin unexpected values ko cleanly handle karne ke liye end mein rakhna acchi practice hai.
:::
