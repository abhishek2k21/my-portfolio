---
title: Project Marks Report
slug: marks-report
section: java-core
description: Paanch subject marks padho, phir total, average, sabse zyada, sabse kam, grade, aur har subject ka pass ya fail print karo.
tags: [project, arrays, loops, input]
template: concept
---

## Why it matters

Ab tak har program ek trick karta tha. Report card un sab ko ek file mein karta hai: numbers padhta hai, rakhta hai, unpe chalta hai, aur numbers se words chunta hai. Agar aap yeh tukde ek `main` mein nahi jod sakte, to abhi program nahi hai, sirf examples ka dher hai. Interviewer whiteboard pe aksar yahi shape maangta hai: N values padho, summary print karo, aur aisi list mat uthao jo abhi padhai nahi. Yeh chapter wahi program hai, chapter 5 se 10 tak, uske baad kuch nahi.

## Definition

Chhota project ek poora program hai jo kai ideas use karta hai jo aap pehle se jaante ho, us order mein jo padhne wala follow kar sake. Marks report paanch integers array mein padhta hai, phir total, average, sabse zyada mark, sabse kam mark, average ka ek grade, aur har subject ka pass ya fail print karta hai.

Term ke end ki attendance sheet socho. Clerk har subject ke liye naya form nahi banata. Woh ek row bharta hai, phir row ko summary ki tarah padhta hai. Array wahi row hai. Loops clerk ki pencil hain jo row pe chalti hai.

Chhota example: paanch marks `78 64 91 55 83` ka total 371 hai aur average 74.2 hai.

## How it works

Ise steps mein banao. Poori file ek saans mein mat likho.

Pehle paanch integers padho. `Scanner` aur `nextInt` pehle se aapke hain. Array ki length 5 hai, loop se pehle chuni hui, kyunki array badhti nahi. Index 0 se chalta hai jab tak woh `marks.length` se chhota hai.

Doosra, summary numbers ke liye array pe ek baar chalo. `total` 0 se shuru karo. `highest` aur `lowest` `marks[0]` se shuru karo, 0 se nahi. Lowest jo 0 se shuru ho galat hai jab har mark 0 se upar ho, aur highest jo 0 se shuru ho galat hai jab har mark negative ho. Yahan negative marks nahi maange, par shuruati value phir bhi pehla slot hai. Yahi aadat hai.

Teesra, average. `total / marks.length` do `int` values pe fraction gira deta hai. Aap 74.2 chahte ho, 74 nahi. Total ko cast karo: `(double) total / marks.length`. Cast divide se pehle lagta hai kyunki cast tight bind karta hai, aur divide mein ek `double` result ko `double` bana deta hai. Yeh cast variables wale chapter ka tha. Yahan use jaan boojh kar karo.

Chautha, grade average pe `if` / `else if` chain hai. 90 aur upar A. 75 aur upar B. 60 aur upar C. 40 aur upar D. Usse neeche F. 74.2 abhi 75 nahi hai, isliye grade C hai. Order matter karta hai. Chauda test pehle ho to upar wale grades usi mein sama jayein.

Paanchva, doosra loop har subject ka pass ya fail print karta hai. Pass mark 40 hai. Har subject apni line hai. Average ka grade aur ek subject ka pass alag sawal hain.

### Grade bands

| | A | B | C | D | F |
| --- | --- | --- | --- | --- | --- |
| Kya hai | Sabse upar | Mazboot | Aaram se pass | Bahut kam pass | Line ke neeche |
| Syntax | `average >= 90` | `average >= 75` | `average >= 60` | `average >= 40` | aakhri `else` |
| Kab use karo | Jab upar wale tests fail ho chuke hon | Wahi | Wahi | Wahi | Jab upar kuch na mile |
| Speed ya memory | Ek comparison | Ek comparison | Ek comparison | Ek comparison | Extra test nahi |
| Common pitfall | Neeche wale test ke baad rakhna | `>` se 75.0 kho dena | 74.2 ko B kehna | D ko fail maan lena | else bhoolna |

Kaun sa chunoon? Source mein band nahi chunte. Tests upar se neeche likho aur average unme se ek mein gire. 74.2 pe C pehla test hai jo true hai.

Baad ka tool is file ko chhota kar sakta hai. Use yahan mat lao. Na list class, na stream, na string method. Agle chapters unka naam lenge. Yeh file tab bhi samajh aani chahiye jab aapne sirf arrays tak padha ho.

Integer division fraction girati hai. Cast use rakhta hai. Yeh full report se pehle wala step hai.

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

`78 64 91 55 83` ki lines guess karo. Total, average, highest, lowest, grade, phir paanch pass ya fail.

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

Line se line. Array mein paanch slots hain. Pehla loop unhe keyboard se bharta hai. Doosra loop har mark jodta hai aur extremes rakhta hai, index 0 samet. Average `total` ko cast karta hai taaki 371 banta 5 `.2` rakhe. Grade chain C pe rukti hai. Aakhri loop fail print nahi karta, kyunki 55 ab bhi kam se kam 40 hai.

### Khud try karo

Pass line aisi rakho ki 39 fail print kare, aur batao `(double)` hataoge to average kya dikhega.

:::answer
40 se kam mark upar wale code mein pehle se fail print karta hai. 39 fail print karega. Cast ke bina `total / marks.length` integer division hai, isliye 371 / 5 par 74 print hoga, 74.2 nahi. Grade phir bhi C rahega, aur fraction jaan boojh kar jaayegi.
:::

## Common mistakes

- `highest` ko 0 se shuru karna. Baad mein mark 0 allow ho to theek, par pehla slot imaandar shuruat hai.
- Do ints ko divide karke 74.2 ki ummeed. Cast total ko divide se pehle chhuna chahiye.
- `average >= 60` ko `average >= 90` se pehle test karna. 95 bhi C print karega.
- Length 5 ki array mein chhe numbers padhna. Chhatha `nextInt` store nahi hota, ya lamba loop run pe throw karta hai.

## Summary

- **Ek file.** Report input, array, loops, cast, aur `if` / `else if` ko saath use karti hai.
- **Padho.** Paanch `nextInt` calls `marks` ko index 0 se bharti hain.
- **Summary walk.** Total 0 se shuru. Highest aur lowest `marks[0]` se.
- **Average.** `(double) total / marks.length` fraction rakhta hai. Do ints nahi rakhte.
- **Do sawal.** Grade average ke baare mein hai. Pass ya fail har subject ke baare mein hai.

Agle chapters, jo abhi Coming soon hain, text, methods, aur objects ka naam lenge. Baad ka project is report ko class mein rakhega. Abhi uski zaroorat nahi.

## Practice

1. Marks `10 20 30 40 50` hain. Cast ke saath total, average, aur grade kya hain?

:::answer
Total 150 hai. Average 30.0 hai. 30, 40 se kam hai, isliye grade F hai. Pehle teen subjects fail print karte hain aur aakhri do pass. Grade pe bharosa karne se pehle jod karo.
:::

2. Array ki length dimaag mein badle bina chhatha subject jodna hai. Program mein kya badlega, aur kya nahi karna?

:::answer
`new int[5]` ko `new int[6]` karo aur chhe numbers type karo. Loops pehle se `marks.length` use karte hain, isliye nayi length ke saath chalte hain. Length 5 ki array pe `marks[5] = ...` mat likho. Woh index hai hi nahi. Badhti list baad ka chapter hai. Yeh fix nayi length hai.
:::

## Interview Q&A

:::qa
Total ko divide se pehle cast kyun?
---
`total` aur `marks.length` dono `int` hain. `int` division fraction girati hai, isliye 371 / 5 = 74. `(double) total` left side ko `double` banata hai, aur division 74.2 rakhti hai. Divide ke baad cast der se hai. Fraction pehle hi ja chuki hoti hai.
:::

:::qa
highest aur lowest marks[0] se kyun shuru?
---
Pehla asli mark legal extreme hai. 0 se shuru karoge to lowest 0 pe atak jayega jab har mark bada ho, jo jhoot hai. Loop index 1 se shuru ho sakta hai, ya index 0 ko shamil karke value ko khud se ek baar compare kar sakta hai. Dono mein array ke bahar ka number mat banao.
:::

:::qa
Grade aur per-subject line mein farak kya hai?
---
Grade average dekhta hai aur ek letter print karta hai. Aakhri loop har slot dekhta hai aur pass ya fail print karta hai. Student ka grade C ho sakta hai aur har subject 40 ya usse upar, jaise sample mein. Ek kam subject apni line pe fail ho sakta hai jab average ab bhi D paar kare. Do walks hain, do sawal hain.
:::

:::qa
Length 5 kyun likhi, user se kyun nahi padhi?
---
Problem paanch subjects kehti hai. Fixed length fixed row se milti hai. Count pehle padhna legal hai, aur arrays chapter ne wahi kiya. Yahan count spec ka hissa hai, isliye array 5 se banta hai. Loops phir bhi `length` use karte hain, isliye us ek number ki baad ki edit har walk ko update karti hai.
:::

:::qa
Yeh file kin pehle chapters pe tikti hai?
---
Variables slots aur cast ke liye. Operators `+` aur comparisons ke liye. Input `Scanner` ke liye. Conditionals grade aur pass test ke liye. Loops walks ke liye. Arrays row aur index ke liye. Baad ke chapter se kuch nahi. Jo line aisa tool maange jo aapne nahi dekha, woh is file mein nahi aati.
:::
