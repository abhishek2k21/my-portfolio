---
title: Loops
slug: loops
section: java-core
description: Loop ek block ko tab tak dohrata hai jab tak condition true rahe. for apna counter le ke chalta hai. while us condition ko check karta hai jise aap khud update karte ho.
tags: [for, while, loops]
template: concept
---

## Why it matters

Ek hi print line ko teen baar copy-paste karna us din bees bugs bana deta hai jab wording badalti hai aur aap ek copy update karna bhool jaate ho.

Usse bhi bura: ek `while` loop jismein counter update karna bhool jaao, kabhi rukta nahi—aur request thread CPU pe atka rehta hai jab tak process kill na kiya jaaye.

Interview mein `for` ke teen hisse, `while` infinite kyun ho sakta hai, aur off-by-one galtiyan (`<` vs `<=`) poochte hain. Invoice report mein aakhri row chhoot jaana koi chhoti style galti nahi, ek missing invoice hai.

## Definition

**Loop** code ke ek block ko tab tak repeat karta hai jab tak condition `true` rahe. `for` apna counter (start, condition, aur update) header mein saath rakhta hai, jabki `while` tab tak chalta hai jab tak body ke andar aapki update ki hui condition `true` rahe.

Jaise hi condition `false` hoti hai, Java loop se bahar nikal kar neeche wale statement pe chala jaata hai.

Chhota example: `for (int over = 1; over <= 3; over++)` body ko teen baar chalata hai jahan `over` ki value `1`, `2`, aur `3` hoti hai.

## How it works

### for ke teen hisse

`for (int over = 1; over <= 3; over++)` mein semicolons se alag teen hisse hain: **initialization** (`int over = 1`, jo shuru mein sirf ek baar chalta hai), **condition** (`over <= 3`, jo har pass se pehle check hoti hai), aur **update** (`over++`, jo body chalne ke baad chalta hai).

Teesre pass ke baad `over` `4` ho jaata hai, `4 <= 3` `false` hota hai, aur loop ruk jaata hai.

`for` tab use karo jab aapko ginti pata ho. Agle chapter mein array indexes ke liye aap `0` se start karoge, aur `"Over 1"` jaise human labels ke liye `1` se.

### while, aur update jo bhoolna nahi

`while (cups <= 3)` body mein jaane se pehle condition check karta hai—agar shuru mein hi `false` ho, to body ek baar bhi nahi chalti. Body ke andar aapko us variable ko update karna zaroori hai jispe condition tikki hai (jaise `cups = cups + 1;`). Update bhool gaye to `cups` hamesha `1` rahega aur **infinite loop** ban jayega.

`do-while` pehle ek baar body chalata hai aur *baad* mein neeche condition check karta hai; ise sirf tab use karo jab *"kam se kam ek baar chalao"* zaroori ho.

Kisi bhi loop mein `break` turant loop se bahar nikal deta hai, jabki `continue` current pass ka baaki hissa skip karke agle check/update pe jump karta hai. Conditions ko saaf rakho taaki dono ki zaroorat kam pade.

Asli job mein yeh yahan dikhega: billing job unpaid invoices pe loop chalati hai, aur ek accidental infinite loop request thread mein CPU ko 100% pe atka deta hai jab tak server restart na ho.

### for, while, do-while, aur enhanced for

| | for | while | do-while | enhanced for |
| --- | --- | --- | --- | --- |
| Kya hai | Header mein count | Test jo aap khud update karo | Body ek baar, phir test | Har value, index nahi |
| Syntax | `for (int i = 0; i < n; i++)` | `while (cups <= 3)` | `do { } while (cups <= 3);` | `for (int mark : marks)` |
| Kab use karo | Ginti pata ho | Rukna event pe ho, count pe nahi | Pehle se false ho tab bhi ek baar chale | Har element chahiye, index nahi |
| Speed ya memory | Counted while jaisa | Update bhoolna aasaan | Test shuru mein false ho to ek extra pass | Index variable nahi; index se overwrite nahi kar sakte |
| Common pitfall | `<` vs `<=` row gira ya jod dete hain | Infinite loop | `while (...)` ke baad `;` bhoolna | `i` nahi dikhta, `marks[i]` nahi likh sakte |

Kaun sa chunoon? Pata ginti ke liye `for`, event-based rukne ke liye `while`, jab body kam se kam ek baar chalni hi ho tab `do-while`, aur arrays/collections pe bina index ke ghoomne ke liye enhanced `for` (`for (int mark : marks)`).

## Example

Maan lo scorer ko teen overs ke labels print karne hain. Output guess karo: teen lines hongi, 1, 2, aur 3.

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

`over` `1` se shuru hota hai, print karta hai, aur `2` phir `3` tak badhta hai. `Over 3` ke baad `over++` ise `4` banata hai, `4 <= 3` `false` hota hai, aur loop ruk jaata hai. `<=` ko `<` karne se `Over 3` chhoot jaayega.

Ab ek chai counter `while` loop use karta hai. Output lines guess karo.

```java ChaiCount.java run
public class ChaiCount {
    public static void main(String[] args) {
        // while checks the condition before each cup
        int cups = 1;
        while (cups <= 3) {
            System.out.println(cups);
            cups = cups + 1;
        }
    }
}
```

**Expected output**

```output
1
2
3
```

`for` loop ke ulta, `cups` `while` loop se pehle declare hota hai. Har pass mein `cups` print aur increment hota hai jab tak `cups` `4` na ho jaaye aur `4 <= 3` `false` na ho. Agar aap `cups = cups + 1;` ko `println` se upar le jaao, to `1` skip ho jaayega aur `4` print ho jaayega—loop body ke andar statements ka order bahut zaroori hai.

### Khud try karo

Agar `while` ki body `cups` ko sirf print kare aur kabhi update na kare, to program kya karega?

:::answer
Yeh hamesha ke liye `1` print karta rahega (infinite loop) jab tak aap process ko band na karo, kyunki `cups <= 3` hamesha `true` rehta hai. Har `while` loop ki body mein ek aisa update hona zaroori hai jo aakhir mein condition ko `false` bana sake.
:::

Is `do-while` example mein `cups` `4` se shuru hota hai jabki condition `<= 3` check karti hai. Guess karo kya print hoga.

```java DoWhileDemo.java run
public class DoWhileDemo {
    public static void main(String[] args) {
        // The body runs once before the test
        int cups = 4;
        do {
            System.out.println(cups);
            cups = cups + 1;
        } while (cups <= 3);
    }
}
```

**Expected output**

```output
4
```

`cups = 4` ke saath ek normal `while` loop kuch bhi print nahi karega, jabki `do-while` pehle ek baar body chalakar `4` print karta hai, phir dekhta hai ki `5 <= 3` `false` hai, aur ruk jaata hai.

Nested loop mein inner loop poori ek row khatam karta hai, aur uske baad hi outer counter agli row pe badhta hai.

```java TimesTable.java run
public class TimesTable {
    public static void main(String[] args) {
        // The inner loop finishes one row before the outer moves on
        for (int row = 1; row <= 2; row++) {
            for (int col = 1; col <= 3; col++) {
                System.out.print(row * col);
                System.out.print(" ");
            }
            System.out.println();
        }
    }
}
```

**Expected output**

```output
1 2 3 
2 4 6 
```

Sentinel loop tab tak marks padhta hai jab tak `-1` na aaye—yahan `-1` rukne ka signal hai, isliye use `sum` mein nahi joda jaata.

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

Aakhir mein, `continue` current pass ka baaki hissa skip karta hai (`3` skip ho jaata hai), jabki `break` `5` print hone se pehle hi loop se bahar nikal deta hai.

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

(`"quit"` jaise word ko sentinel banane ke liye `String` comparison chahiye jo Strings chapter mein aayega—`-1` is example ko `int` aur `while` par simple rakhta hai.)

## Common mistakes

- Overs 1, 2, aur 3 chahiye hone par `over < 3` likh dena: `< 3` `3` se pehle hi ruk jaata hai.
- `while` loop ke andar counter update karna bhoolna, jisse infinite loop ban jaata hai aur program hang ho jaata hai.
- Counter ko loop body ke andar declare ya reset karna, bajaye loop se pehle ya `for` header mein ek baar initialise karne ke.
- Counter ko `for` body ke andar *aur* `for` header mein dono jagah update karna, jisse woh 2-2 karke aage badhta hai aur values skip kar deta hai.

## Summary

- **Repeat:** Loop tab tak code block chalata hai jab tak condition `true` rahe, aur phir neeche ke code pe aage badhta hai.
- **`for`:** Initialization ek baar chalti hai, condition har pass se pehle check hoti hai, aur update har pass ke baad chalta hai.
- **`while`:** Pehle condition check karta hai; body ke andar variable update karne ki zimmedari aapki hoti hai taaki loop ruk sake.
- **Bounds:** `<= 3` mein `3` shaamil hai, jabki `< 3` `2` pe ruk jaata hai—apni problem ke hisaab se sahi bound chuno.
- **Body order:** Update se pehle print karne par current value dikhti hai; pehle update karne se printed range ek aage khisak jaati hai.

Agle chapter mein aap ek hi naam ke andar kai marks—yani **array**—store karoge aur isi `for` loop se unpar chaloge.

## Practice

1. Aap overs 1 se 5 ke liye lines chahte ho, aur aapne `for (int over = 1; over < 5; over++)` likha. Kaun sa over missing hai, aur kya badloge?

:::answer
Over 5 missing hai kyunki `over` `5` hote hi loop ruk jaata hai. `over++` bilkul sahi hai—bas `<` ko `<=` kar do (ya `over < 6` likho).
:::

2. Ek `while` loop ko `1`, `2`, aur `3` print karna chahiye, lekin woh `2`, `3`, aur `4` print kar raha hai. Kyun?

:::answer
Update (`cups = cups + 1;`) `println` se *pehle* likha hai aur condition `3` ko andar aakar `4` banne deti hai. `cups` ko `1` se shuru karke `while (cups <= 3)` ke andar pehle `println(cups)` aur baad mein `cups = cups + 1;` rakho.
:::

## Interview Q&A

:::qa
for loop ke teen hisse kya hote hain?
---
Initialization, condition, aur update. `for (int over = 1; over <= 3; over++)` mein `int over = 1` shuru mein ek baar chalta hai, `over <= 3` har pass se pehle check hota hai, aur `over++` body chalne ke baad chalta hai.
:::

:::qa
while aur for mein se kab kaun sa chunna chahiye?
---
`for` tab chuno jab iteration count ya index range pehle se pata ho; `while` tab chuno jab rukna kisi event ya sentinel value (jaise `-1` aane tak input padhna) pe depend karta ho.
:::

:::qa
Infinite loop kaise banta hai?
---
Jab loop ki condition kabhi `false` na ho—aksar `while` loop ke andar condition variable ko update karna bhool jaane se, ya `for` loop mein galti se galat variable update karne se.
:::

:::qa
Agar condition shuru mein hi false ho, to kya for ka update chalta hai?
---
Nahi. Update sirf tab chalta hai jab loop body kam se kam ek baar chale. Agar `over` `5` se shuru ho aur condition `over <= 3` ho, to body aur update dono nahi chalte aur loop skip ho jaata hai.
:::

:::qa
break aur loop condition ke false hone mein kya farak hai?
---
Condition ka `false` hona header pe check hone wala normal planned exit hai, jabki `break` body ke andar se hi turant loop se bahar nikal deta hai—bhale hi header condition abhi bhi `true` ho.
:::
