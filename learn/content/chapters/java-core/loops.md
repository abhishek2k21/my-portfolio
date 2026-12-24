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

Scorer ko teen over labels chahiye. Output guess karo. Teen lines, numbers 1, 2, aur 3.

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

`over` 1 se shuru hota hai. Body print karti hai, phir `over` 2 hota hai, phir 3. 3 ke baad update 4 banata hai. `4 <= 3` false hai. "Over 4" nahi hai. `+` us line ke liye word aur number ko ek string mein jodta hai. `<=` ko `<` kar do to over 3 chhoot jaata hai.

Chai counter `while` use karta hai. Lines guess karo.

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

`cups` loop se pehle banta hai. `for` ka counter header mein banta hai. Yahan aisa nahi. Body print karti hai, phir ek jodti hai. `cups` 4 hote hi test fail hota hai. `cups = cups + 1` ko print se upar le jao to 1 chhootega aur 4 print ho sakta hai. Body ke andar ka order matlab ka hissa hai.

### Khud try karo

`while` ki body `cups` print karti hai aur use kabhi nahi badhati. Program kya karta hai?

:::answer
Woh 1 hamesha print karta hai, ya jab tak aap use na maaro. Condition `cups <= 3` true rehti hai kyunki `cups` 1 pe rukta hai. Har `while` ko aisa badlaav chahiye jo condition ko false bana sake. `for` ka update header mein bhoolna mushkil hai. `while` ka update aapka kaam hai.
:::

`cups` 4 se shuru hota hai, aur test `<= 3` maangta hai. Line guess karo. Body test se pehle chalti hai.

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

Wahi numbers pe `while` kuch print nahi karta. `do-while` 4 print karta hai, phir dekhta hai 5 `<= 3` nahi, aur rukta hai. Yeh ek extra pass hi ise chunne ki wajah hai.

Nested loop andar ki row khatam karta hai, phir bahar wala counter badhta hai. Line ke end pe space hai kyunki har number ke baad space print hota hai.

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

Marks tab tak type karo jab tak `-1` na aaye. `-1` rukne ka signal hai. Woh jod mein nahi aata.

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

`continue` 3 ko chhodta hai. `break` 5 print hone se pehle nikal jaata hai.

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

Quit jaisa word `String` comparison maangta hai, jo baad ka chapter hai. `-1` sirf `int` aur `while` use karta hai.

## Common mistakes

- Overs 1, 2, aur 3 chahiye aur `over < 3` likhna. Aakhri value andar nahi aati.
- `while` mein update bhoolna aur terminal atka dena.
- Counter body ke andar declare karna taaki woh har pass reset ho. `for` mein start ek baar chalta hai.
- Counter ko body mein bhi badalna aur `for` ke update mein bhi, taaki woh do se kude aur ek line chhoot jaaye.

## Summary

- **Repeat.** Loop block tab tak chalata hai jab tak condition true ho, phir loop ke baad aage badhta hai.
- **for.** `for` ka start ek baar chalta hai, test har pass se pehle, aur update har pass ke baad.
- **while.** `while` pehle test karta hai. Aap khud variable update karo, warna loop khatam nahi hota.
- **Bounds.** `<= 3` teen ko shamil karta hai. `< 3` nahi karta. Woh bound chuno jo aapki label se mile.
- **Body ka order.** Update se pehle print current value dikhata hai. Pehle update karo to aap chhodte ya aage nikal jaate ho.

Aage kai marks ek naam share karte hain aur aap unpe index loop se chalte ho jo ab seekha. Woh shared naam array hai.

## Practice

1. Aap overs 1 se 5 ki lines chahte ho. Aapne `for (int over = 1; over < 5; over++)` likha. Kaun sa over gayab hai, aur kya badloge?

:::answer
Over 5 kabhi nahi chalta, kyunki `over` 5 hote hi test fail hota hai. `<` ko `<=` karo, ya exclusive end chahiye to `over < 6` likho. Update `over++` pehle se theek hai.
:::

2. `while` ko 1, 2, aur 3 print karna chahiye, par woh 2, 3, aur 4 print karta hai. Update kahan khisak gaya?

:::answer
Update print se pehle chalta hai, aur shuruat 1 thi, isliye pehli printed value 2 hai. 3 se shuru hone wale pass mein update 4 banata hai aur print ab bhi hota hai kyunki test pass ke shuru mein true tha. Output 2, 3, 4 hai to increment print se pehle hai aur condition 4 ko allow karti hai. Print pehle rakho aur `cups = cups + 1` uske baad, `while (cups <= 3)` aur `cups` 1 se shuru.
:::

## Interview Q&A

:::qa
for loop ke teen hisse kya hain?
---
Initialisation, condition, aur update. `for (int over = 1; over <= 3; over++)` `over` ek baar banata hai, har pass se pehle `over <= 3` test karta hai, aur body ke baad `over++` chalata hai. Body teen header hisso mein se ek nahi hai. Woh woh cheez hai jinhe yeh hisse control karte hain.
:::

:::qa
while kab chuno, for kab?
---
`for` tab jab repeat ek ginti ho jise aap header mein shuru, test, aur update kar sako. `while` tab jab rukne ki condition koi event ho jo kaam ke andar dikhe, jaise "insaan ne quit type kiya," aur counter kahani na ho. Dono same repeats likh sakte hain. Header us wajah se milna chahiye jis wajah se aap rukte ho.
:::

:::qa
Infinite loop kis se banta hai?
---
Aisi condition se jo kabhi false na ho. `while` mein aam wajah yeh hai ki jis variable ko test padhta hai use update karna bhool gaye. `for` mein aap galat variable update kar sakte ho ya body mein counter reset kar sakte ho. Program `main` khatam nahi karta. Aap use bahar se rokte ho.
:::

:::qa
Agar test shuru mein hi false ho to kya for ka update chalta hai?
---
Nahi. Update us body ke baad chalta hai jo chali. Agar `over` 5 se shuru ho aur test `over <= 3` ho, body nahi chalti aur update nahi chalta. Loop chhoot jaata hai, jo infinite loop se alag hai.
:::

:::qa
break aur condition ke false hone mein farak kya hai?
---
False condition planned stop hai, header pe check. `break` body ke andar se turant nikal jaata hai, chahe header ab bhi true hota. Normal end ke liye condition use karo. `break` tab jab jaldi rukne ki wajah ho, aur comment mein woh wajah likho taaki agla padhne wala dekhe.
:::
