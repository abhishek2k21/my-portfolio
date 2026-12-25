---
title: Loops
slug: loops
section: java-core
description: Loops condition true rehne tak block repeat karte hain—for counter sambhalta hai, while event check karta hai, aur break/continue flow control karte hain.
tags: [for, while, loops]
template: concept
---

## Why it matters

Ek hi code ko copy-paste karne se bugs badhte hain, aur agar `while` loop apni condition update karna bhool jaaye to woh hamesha chalta rehta hai—backend thread ka CPU 100% par phansa deta hai. Isi tarah `<` vs `<=` ki off-by-one galti batch ki aakhri invoice silently chhod deti hai.

Asli job mein yeh yahan dikhega: records par iterate karna, polling/retry loops, aur off-by-one ya infinite-loop bugs se bachna.

## Definition

**Loop** tab tak code block repeat karta hai jab tak condition `true` rahe, aur `false` hote hi bahar aa jaata hai.
- **`for`** initialization, condition, aur update ko ek header mein rakhta hai—known counts ke liye best.
- **`while`** har pass se pehle condition check karta hai; **`do-while`** pehle ek baar body chala kar phir check karta hai.

## How it works

### 1. `for` ke Teen Parts aur `while` Updates

`for (int i = 1; i <= 3; i++)` mein:
1. **Initialization** (`int i = 1`) shuru mein ek baar chalta hai.
2. **Condition** (`i <= 3`) har pass se pehle check hoti hai.
3. **Update** (`i++`) body ke har pass ke baad chalta hai.

`while` mein condition variable ko body ke andar update karna zaroori hai—bhoolne par **infinite loop** ban jaata hai. Loop se turant nikalne ke liye `break` aur current pass skip karne ke liye `continue` use karo.

### 2. Sahi Loop Kaise Chunein

| | `for` | `while` | `do-while` | Enhanced `for` |
| --- | --- | --- | --- | --- |
| Best for | Known count ya index | Event/sentinel par rukna | Kam se kam ek baar chalna | Har item, bina index ke |
| Syntax | `for (int i = 0; i < n; i++)` | `while (cups <= 3)` | `do { } while (cups <= 3);` | `for (int mark : marks)` |
| Common pitfall | `<` vs `<=` off-by-one | Update bhoolne se infinite loop | `while (...)` ke baad `;` bhoolna | Index `i` se array modify nahi kar sakte |

## Example

Pehle fixed count (`1` se `3`) ke liye `for` loop dekho.

```java Overs.java run
public class Overs {
    public static void main(String[] args) {
        // The counter moves, the body repeats
        for (int over = 1; over <= 3; over++) {
            System.out.println("Over " + over);
        }
    }
}
```

**Expected output**

```output
Over 1
Over 2
Over 3
```

- `<=` ko `<` karne par `Over 3` chhoot jayega.

Ab `while` se sentinel input padho jab tak `-1` na aaye (`stdin: 10`, `20`, `-1`).

```java SentinelSum.java run stdin:10|20|-1
import java.util.Scanner;

public class SentinelSum {
    public static void main(String[] args) {
        // -1 is the signal to stop, not a mark to add
        Scanner scanner = new Scanner(System.in);
        int sum = 0;
        int value = scanner.nextInt();
        while (value != -1) {
            sum = sum + value;
            value = scanner.nextInt();
        }
        System.out.println(sum);
    }
}
```

**Expected output**

```output
30
```

- `-1` `sum` mein add hue bina loop rok deta hai.

Aakhir mein `continue` (`3` skip karta hai) aur `break` (`5` par exit karta hai) dekho.

```java BreakDemo.java run
public class BreakDemo {
    public static void main(String[] args) {
        // break leaves the loop; continue skips the rest of this pass
        for (int n = 1; n <= 5; n++) {
            if (n == 3) {
                continue;
            }
            if (n == 5) {
                break;
            }
            System.out.println(n);
        }
    }
}
```

**Expected output**

```output
1
2
4
```

- `continue` ne `3` skip kiya, aur `break` ne `5` print hone se pehle loop band kar diya.

### Khud try karo

Agar `while (cups <= 3)` loop `cups` print kare aur `cups` ko kabhi update na kare, to kya hoga?

:::answer
Woh hamesha ke liye `1` print karta rahega (infinite loop) jab tak process kill na karo, kyunki `cups <= 3` kabhi `false` nahi hoga.
:::

## Common mistakes

- **Off-by-one (`<` vs `<=`):** `1, 2, 3` chahiye par `over < 3` likhne se `3` chhoot jaata hai.
- **`while` mein update bhoolna:** Infinite loop banta hai jo CPU ko 100% par lock kar deta hai.
- **`for` counter ko double-update karna:** Body aur header dono mein `i` badalne se elements skip hote hain.
- **Accumulator ko loop ke andar reset karna:** `int sum = 0;` loop ke *pehle* declare karo, andar nahi.

## Summary

- Loop condition `true` rehne tak block repeat karta hai aur `false` hote hi exit karta hai.
- `for` initialization ek baar chalata hai, har pass se pehle condition check karta hai, aur har pass ke baad update chalata hai.
- `while` mein body ke andar condition update karna zaroori hai taaki loop khatam ho sake.
- `do-while` condition check karne se pehle body ek baar zaroor chalata hai; enhanced `for` bina index ke items iterate karta hai.
- `break` loop se turant bahar nikalta hai; `continue` agle iteration par jump karta hai.

Aage aap **arrays** mein ek hi naam ke andar kai values store karna aur `for` loops se unhein process karna seekhoge.

## Practice

1. Aapko overs `1` se `5` tak chahiye, aur aapne `for (int over = 1; over < 5; over++)` likha. Kaun sa over missing hai, aur kaise fix karoge?

:::answer
Over `5` missing hai kyunki `over` ke `5` hote hi loop ruk jaata hai. `< 5` ko `<= 5` (ya `< 6`) karo.
:::

## Interview Q&A

:::qa
for loop ke teen parts kya hote hain?
---
Initialization (ek baar chalta hai), condition (har pass se pehle check hoti hai), aur update (har pass ke baad chalta hai).
:::

:::qa
while aur for kab use karein?
---
Jab iteration count ya index range pata ho tab `for` use karo; jab rukna kisi runtime event ya sentinel value par depend kare tab `while` use karo.
:::

:::qa
break aur continue mein kya farak hai?
---
`break` loop se turant bahar nikalta hai, jabki `continue` current iteration ka bacha code skip karke agle condition/update check par jaata hai.
:::

:::qa
Agar shuru mein hi condition false ho to kya for ka update chalta hai?
---
Nahi. Pehle pass se pehle hi condition check hoti hai; agar woh `false` hai, to na body chalti hai aur na update.
:::
