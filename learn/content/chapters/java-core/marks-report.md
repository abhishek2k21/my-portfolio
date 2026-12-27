---
title: Project Marks Report
slug: marks-report
section: java-core
description: Paanch marks padho, phir total, average, highest, lowest, grade, aur har subject ka pass ya fail print karo.
tags: [project, arrays, loops, input]
template: concept
---

## Why it matters

Ab tak humne jitne programs likhe, har ek sirf ek chhota kaam karta tha—kabhi input liya, kabhi loop chalaya, kabhi array print kiya. Lekin real-world programs aise tukdon mein nahi chalte. Ek report card ko input lena hai, use store karna hai, loop chala kar summary nikalni hai, decisions lene hain, aur final result print karna hai—sab ek saath.

Interviewers whiteboard par aksar yahi pattern poochte hain: "N values padho, stats nikalo, aur summary print karo." Yahan hum jaan-boojh kar sirf arrays, loops, conditionals, aur casting use kar rahe hain—aage ke shortcuts nahi—taaki aapka core logic ekdum pakka ho jaaye.

## Definition

Yeh ek poora console program hai jo paanch integer marks ko ek `int[]` array mein padhta hai aur complete report print karta hai: total, decimal average, highest mark, lowest mark, average ke hisaab se ek letter grade, aur har subject ka alag `pass` ya `fail`.

Jaise agar input `78 64 91 55 83` ho, to total `371`, average `74.2`, highest `91`, lowest `55`, grade `C`, aur paanch baar `pass` print hoga.

## How it works

### Problem ko char chhote steps mein todo

Poori file ek saans mein mat likho. Ise char simple passes mein socho:

1. **Input padho:** Sabse pehle `new int[5]` banao kyunki array ka size banne ke baad badal nahi sakta, phir loop se indexes `0` se `4` tak `Scanner.nextInt()` se values bharo.
2. **Total, highest, aur lowest ek saath nikalo:** `total` ko `0` se shuru karo, lekin `highest` aur `lowest` ko `marks[0]` se shuru karo. `0` se kyun nahi? Socho agar saare marks `55` ya usse zyada hain aur aapne `lowest = 0` rakha, to koi bhi mark `0` se chhota nahi milega aur `lowest` jhooth bol kar `0` hi reh jayega! `marks[0]` se shuru karne par extremes hamesha array ke asli data se aate hain.
3. **Divide karne se pehle cast karo:** `total` aur `marks.length` dono `int` hain. Java mein `371 / 5` integer division karta hai aur `.2` ko uda kar sirf `74` deta hai. `(double) total / marks.length` likhne se division se *pehle* `total` `double` ban jaata hai, isliye `74.2` bachta hai.
4. **Average ka grade, phir har subject ka check:** Grade ke liye upar se neeche (`90`, `75`, `60`, `40`, `else`) `if` / `else if` chain chalti hai. Uske baad ek doosra loop har `marks[i] >= 40` check karke `pass` ya `fail` print karta hai.

### Grade bands kaise filter hote hain

| | A | B | C | D | F |
| --- | --- | --- | --- | --- | --- |
| Matlab | Sabse upar | Mazboot | Aaram se pass | Mushkil se pass | Fail line ke neeche |
| Condition | `average >= 90` | `average >= 75` | `average >= 60` | `average >= 40` | aakhri `else` |
| Order rule | Sabse pehle | A ke baad | B ke baad | C ke baad | Hamesha aakhir mein |
| Common pitfall | Chhote test ke baad rakhna | `>` laga kar `75.0` miss karna | `74.2` ko B samajhna | D ko fail maan lena | `else` bhool jaana |

Order kyun matter karta hai? Agar aapne `average >= 60` sabse upar likh diya, to `95` marks bhi pehle hi condition par ruk kar `C` print kar dega! Isliye `90` se neeche aane par `74.2` pehle `90` aur `75` ko fail karta hai aur `60` par ruk kar `C` deta hai.

Poora program likhne se pehle integer division wale trap ko alag se dekh lo:

```java AverageCast.java run
public class AverageCast {
    public static void main(String[] args) {
        // Cast the total before dividing, or the fraction is already gone
        int total = 371;
        int count = 5;
        System.out.println(total / count);
        System.out.println((double) total / count);
    }
}
```

**Expected output**

```output
74
74.2
```

## Example

Input `78 64 91 55 83` ke liye pehle khud trace karo ki kya print hoga, phir code dekho.

```java MarksReport.java run stdin:78|64|91|55|83
import java.util.Scanner;

public class MarksReport {
    public static void main(String[] args) {
        // Five subject marks, then total, average, extremes, grade, and each pass
        Scanner scanner = new Scanner(System.in);
        int[] marks = new int[5];
        for (int i = 0; i < marks.length; i++) {
            marks[i] = scanner.nextInt();
        }
        int total = 0;
        int highest = marks[0];
        int lowest = marks[0];
        for (int i = 0; i < marks.length; i++) {
            total = total + marks[i];
            if (marks[i] > highest) {
                highest = marks[i];
            }
            if (marks[i] < lowest) {
                lowest = marks[i];
            }
        }
        double average = (double) total / marks.length;
        System.out.println(total);
        System.out.println(average);
        System.out.println(highest);
        System.out.println(lowest);
        if (average >= 90) {
            System.out.println("A");
        } else if (average >= 75) {
            System.out.println("B");
        } else if (average >= 60) {
            System.out.println("C");
        } else if (average >= 40) {
            System.out.println("D");
        } else {
            System.out.println("F");
        }
        for (int i = 0; i < marks.length; i++) {
            if (marks[i] >= 40) {
                System.out.println("pass");
            } else {
                System.out.println("fail");
            }
        }
    }
}
```

**Expected output**

```output
371
74.2
91
55
C
pass
pass
pass
pass
pass
```

Ab memory mein step by step dekho kya hua. Pehle loop ne `marks[0]` se `marks[4]` tak input bhara. Doosre loop ne ek hi walk mein `total` ko `371` kiya, `highest` ko `91` par aur `lowest` ko `55` par update kiya. Phir `(double) total / marks.length` ne `74.2` diya, jo `average >= 60` mein aakar `C` print karta hai. Aakhri loop ne har subject ko `40` se compare kiya—kyunki sabse kam mark `55` bhi `40` se bada hai, paanchon subjects `pass` print karte hain.

### Khud try karo

Agar kisi subject mein `39` marks aayein to aakhri loop kya print karega, aur `(double)` hata dene par `average` kya dikhayega?

:::answer
`39` `40` se kam hai, isliye woh subject `fail` print karega. Agar aap `(double)` hata do, to `total / marks.length` integer division ban jayega: `371 / 5` `74` print karega, `74.2` nahi (halanki grade phir bhi `C` hi rahega).
:::

## Common mistakes

- `lowest` ya `highest` ko `0` se shuru karna, jisse saare marks positive hone par `lowest` galat `0` par atak jaata hai.
- Bina `(double)` cast kiye `total / marks.length` divide karna, ya divide ke baad `(double) (total / marks.length)` likhna jab fraction pehle hi gayab ho chuki hoti hai.
- Grade ke `if` / `else if` checks ko chhote se bade order mein likhna (`>= 40` sabse pehle), jisse `95` bhi `D` par ruk jaata hai.
- Loop mein `i <= marks.length` likh dena, jo `marks[5]` padhne ki koshish karke `ArrayIndexOutOfBoundsException` se crash karta hai.

## Summary

- `Scanner`, `int[]` array, loops, type casting, aur `if` / `else if` ko milakar ek hi `main` method mein poori report banti hai.
- `highest` aur `lowest` ko hamesha `marks[0]` se shuru karo taaki extremes array ke asli data se aayein, kisi farzi `0` se nahi.
- Divide karne se pehle `(double) total / marks.length` cast lagao taaki decimal fraction surakshit rahe.
- Grade thresholds ko hamesha bade se chhote order (`90` se `40`) mein likho taaki upar wale grades neeche wale tests mein na dab jayein.
- Overall grade (`average` par) aur per-subject `pass` / `fail` (`marks[i]` par) do alag sawal hain, isliye dono ko alag handle karo.

## Practice

1. Agar marks `10 20 30 40 50` hon, to total, cast ke baad average, grade, aur paanchon pass/fail lines kya hongi?

:::answer
Total `150` hoga aur `(double) 150 / 5` `30.0` dega. Kyunki `30.0 < 40`, grade `F` hoga. Per-subject loop mein `10`, `20`, `30` par `fail` aur `40`, `50` par `pass` print hoga.
:::

2. Maan lo aapko chhatha subject jodna hai. Code mein kya badalna hoga, aur kis galti se bachna chahiye?

:::answer
`new int[5]` ko `new int[6]` karo aur chhe numbers input do. Kyunki saare loops `marks.length` use karte hain, woh apne aap `6` ke hisaab se chalenge. Length 5 ke array mein kabhi `marks[5] = ...` mat likhna—woh slot exist hi nahi karta aur program crash ho jayega.
:::

## Interview Q&A

:::qa
Divide karne se pehle total ko double mein cast kyun karte hain?
---
`total` aur `marks.length` dono `int` hain, isliye `total / marks.length` integer division karke `371 / 5` ko `74` bana deta hai. `(double) total` lagane se numerator pehle `double` banta hai aur division `74.2` deta hai. Divide ke baad cast karne ka koi fayda nahi kyunki fraction pehle hi kat chuki hoti hai.
:::

:::qa
highest aur lowest ko 0 ke bajaye marks[0] se kyun shuru karte hain?
---
`marks[0]` array ka ek asli element hai. Agar aap `lowest = 0` rakho aur saare marks `55` se `91` ke beech hon, to `lowest` galat `0` hi reh jayega kyunki koi mark `0` se chhota nahi hai. `marks[0]` se shuru karne par aisi galti nahi hoti.
:::

:::qa
Overall grade aur per-subject pass/fail mein kya farak hai?
---
Grade ek summary number (`average`) par `if` / `else if` chain chalata hai. Per-subject loop har element `marks[i] >= 40` ko alag se check karta hai. Aisa ho sakta hai ki har subject pass ho aur average `C` ho, ya ek subject fail ho lekin average phir bhi pass ho.
:::

:::qa
Array ka size user se padhne ke bajaye 5 kyun rakha?
---
Problem statement mein paanch subjects fixed hain, isliye `new int[5]` seedha aur saaf hai. Kyunki har loop `5` ke bajaye `marks.length` use karta hai, kal ko size badalna ho to sirf ek jagah `new int[...]` badalna padega.
:::

:::qa
Yeh project peeche ke kin concepts ko ek saath jodta hai?
---
Isme variables aur casting (`(double) total`), `Scanner` input, `int[]` array creation aur indexing, `for` loops, aur `if` / `else if` branching—Chapter 5 se 10 tak ke saare core concepts ek saath use hue hain.
:::

### Interview me ye bolo:

- "`highest` aur `lowest` ko `0` ke bajay hamesha `marks[0]` se initialize karna chahiye taaki har tarah ke numbers par result sahi aaye."
- "Average nikalte waqt `(double) total / marks.length` likhte hain taaki integer division decimal hissa na kaate."
- "Ek single array pass mein total, max, aur min nikalna code ko clean aur `O(n)` fast rakhta hai."
