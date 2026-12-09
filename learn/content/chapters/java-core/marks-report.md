---
title: Project Marks Report
slug: marks-report
section: java-core
description: Paanch marks padho, phir total, average, highest, lowest, grade, aur har subject ka pass ya fail print karo.
tags: [project, arrays, loops, input]
template: concept
---

## Why it matters

Ab tak har program ek hi kaam karta tha. Report card un sab ko ek file mein karta hai. Program numbers padhta hai. Program unhe rakhta hai. Program unpe chalta hai. Program numbers se words chunta hai. Agar aap yeh tukde ek `main` mein nahi jod sakte, to abhi poora program nahi bana. Abhi sirf alag examples ka dher hai. Interviewer whiteboard pe aksar yahi shape maangta hai. N values padho. Summary print karo. Aisi list mat uthao jo is chapter mein nahi hai. Yeh chapter wahi program hai. Yeh chapter 5 se 10 tak ki cheezein use karta hai. Uske baad ki cheez yahan nahi aati. Asli job mein chhoti report yahi shape leti hai. Numbers aate hain. Ek summary nikalta hai.

## Definition

Yeh ek poora program hai. Isme kai ideas hain jo aap pehle se jaante ho. Steps us order mein hain jise padhne wala follow kar sake. English mein ise small project kehte hain. Marks report paanch integers ek array mein padhta hai. Phir woh total print karta hai. Average print hota hai. Sabse zyada mark print hota hai. Sabse kam mark print hota hai. Average ka ek grade print hota hai. Har subject ka pass ya fail print hota hai.

Chhota example: paanch marks `78 64 91 55 83` ka total 371 hai aur average 74.2 hai.

## How it works

Ise steps mein banao. Poori file ek saans mein mat likho.

Pehle paanch integers padho. `Scanner` aur `nextInt` pehle se aapke hain. Array ki length 5 hai. Length loop se pehle chuni hui hai. Array badhti nahi. Isliye length pehle se fixed hai. Index 0 se chalta hai. Woh tab tak chalta hai jab tak `marks.length` se chhota hai.

Doosra, summary numbers ke liye array pe ek baar chalo. `total` 0 se shuru karo. `highest` aur `lowest` `marks[0]` se shuru karo. 0 se mat shuru karo. Lowest jo 0 se shuru ho, galat hai jab har mark 0 se upar ho. Highest jo 0 se shuru ho, galat hai jab har mark negative ho. Yahan negative marks nahi maange. Phir bhi shuruati value pehla slot hai. Yahi aadat hai.

Teesra, average. `total / marks.length` do `int` values pe fraction gira deta hai. Aap 74.2 chahte ho, 74 nahi. Total ko cast karo: `(double) total / marks.length`. Cast divide se pehle lagta hai. Cast tight bind karta hai. Divide mein ek `double` result ko `double` bana deta hai. Yeh cast variables wale chapter ka tha. Yahan use jaan boojh kar karo.

Chautha, grade average pe `if` / `else if` chain hai. 90 aur upar A hai. 75 aur upar B hai. 60 aur upar C hai. 40 aur upar D hai. Usse neeche F hai. 74.2 abhi 75 nahi hai. Isliye grade C hai. Order matter karta hai. Chauda test pehle ho to upar wale grades usi mein sama jayein. Pass mark 40 hai. Yahan seedhi comparison hai, taaki line saaf dikhe. Har subject apni line hai. Average ka grade aur ek subject ka pass alag sawal hain.

Paanchva, doosra loop har subject ka pass ya fail print karta hai.

### Grade bands

| | A | B | C | D | F |
| --- | --- | --- | --- | --- | --- |
| Kya hai | Sabse upar | Mazboot | Aaram se pass | Bahut kam pass | Line ke neeche |
| Syntax | `average >= 90` | `average >= 75` | `average >= 60` | `average >= 40` | aakhri `else` |
| Kab use karo | Jab upar wale tests fail ho chuke hon | Wahi | Wahi | Wahi | Jab upar kuch na mile |
| Speed ya memory | Ek comparison | Ek comparison | Ek comparison | Ek comparison | Extra test nahi |
| Common pitfall | Neeche wale test ke baad rakhna | `>` se 75.0 kho dena | 74.2 ko B kehna | D ko fail maan lena | else bhoolna |

Kaun sa chunoon? Source mein band nahi chunte. Tests upar se neeche likho. Average unme se ek mein gire. 74.2 pe C pehla test hai jo true hai.

Baad ka tool is file ko chhota kar sakta hai. Use yahan mat lao. Na list class, na stream, na string method. Agle chapters unka naam lete hain. Yeh file tab bhi samajh aani chahiye jab aapne sirf arrays tak padha ho.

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

Line se line. Array mein paanch slots hain. Pehla loop unhe keyboard se bharta hai. Doosra loop har mark jodta hai. Extremes bhi rakhta hai. Index 0 bhi shamil hai. Isliye extremes wala `for` 0 se shuru ho sakta hai. Average `total` ko cast karta hai. 371 banta 5 `.2` rakhta hai. Grade chain C pe rukti hai. Aakhri loop fail print nahi karta. 55 ab bhi kam se kam 40 hai.

### Khud try karo

Pass line aisi rakho ki 39 fail print kare. Aur batao `(double)` hataoge to average kya dikhega.

:::answer
40 se kam mark upar wale code mein pehle se fail print karta hai. 39 fail print karega. Cast ke bina `total / marks.length` integer division hai. Isliye 371 / 5 par 74 print hoga, 74.2 nahi. Grade phir bhi C rahega. Fraction jaan boojh kar jaayegi.
:::

## Common mistakes

- `highest` ko 0 se shuru karna. Baad mein mark 0 allow ho to theek hai. Pehla slot imaandar shuruat hai.
- Do ints ko divide karke 74.2 ki ummeed. Cast total ko divide se pehle chhuna chahiye.
- `average >= 60` ko `average >= 90` se pehle test karna. 95 bhi C print karega.
- Length 5 ki array mein chhe numbers padhna. Chhatha `nextInt` store nahi hota. Lamba loop run pe throw karta hai.

## Summary

- **Ek file.** Report input, array, loops, cast, aur `if` / `else if` ko saath use karti hai.
- **Padho.** Paanch `nextInt` calls `marks` ko index 0 se bharti hain.
- **Summary walk.** Total 0 se shuru hota hai. Highest aur lowest `marks[0]` se shuru hote hain.
- **Average.** `(double) total / marks.length` fraction rakhta hai. Do ints fraction nahi rakhte.
- **Do sawal.** Grade average ke baare mein hai. Pass ya fail har subject ke baare mein hai.

Agle chapter ka topic Strings hai. Wahan text aata hai. Is report ko class mein rakhna abhi zaroori nahi.

## Practice

1. Marks `10 20 30 40 50` hain. Cast ke saath total, average, aur grade kya hain?

:::answer
Total 150 hai. Average 30.0 hai. 30, 40 se kam hai, isliye grade F hai. Pehle teen subjects fail print karte hain. Aakhri do pass print karte hain. Grade pe bharosa karne se pehle jod karo.
:::

2. Array ki length dimaag mein badle bina chhatha subject jodna hai. Program mein kya badlega, aur kya nahi karna?

:::answer
`new int[5]` ko `new int[6]` karo. Chhe numbers type karo. Loops pehle se `marks.length` use karte hain. Isliye nayi length ke saath chalte hain. Length 5 ki array pe `marks[5] = ...` mat likho. Woh index hai hi nahi. Badhti list Lists chapter ka topic hai. Yeh fix nayi length hai.
:::

## Interview Q&A

:::qa
Total ko divide se pehle cast kyun?
---
`total` aur `marks.length` dono `int` hain. `int` division fraction gira deti hai. Isliye 371 / 5 = 74. `(double) total` left side ko `double` bana deta hai. Phir division 74.2 rakhti hai. Divide ke baad cast der se hai. Fraction pehle hi ja chuki hoti hai.
:::

:::qa
highest aur lowest marks[0] se kyun shuru?
---
Pehla asli mark legal extreme hai. 0 se shuru karoge to lowest 0 pe atak jayega jab har mark bada ho. Woh jhoot hai. Loop index 1 se shuru ho sakta hai. Ya index 0 ko shamil karke value ko khud se ek baar compare kar sakta hai. Dono mein array ke bahar ka number mat banao.
:::

:::qa
Grade aur per-subject line mein farak kya hai?
---
Grade average dekhta hai aur ek letter print karta hai. Aakhri loop har slot dekhta hai aur pass ya fail print karta hai. Student ka grade C ho sakta hai aur har subject 40 ya usse upar, jaise sample mein. Ek kam subject apni line pe fail ho sakta hai jab average ab bhi D paar kare. Do walks hain. Do sawal hain.
:::

:::qa
Length 5 kyun likhi, user se kyun nahi padhi?
---
Problem paanch subjects kehti hai. Fixed length fixed row se milti hai. Count pehle padhna legal hai. Arrays chapter ne wahi kiya. Yahan count spec ka hissa hai, isliye array 5 se banta hai. Loops phir bhi `length` use karte hain. Us ek number ki baad ki edit har walk ko update karti hai.
:::

:::qa
Yeh file kin pehle chapters pe tikti hai?
---
Variables slots aur cast ke liye. Operators `+` aur comparisons ke liye. Input `Scanner` ke liye. Conditionals grade aur pass test ke liye. Loops walks ke liye. Arrays row aur index ke liye. Baad ke chapter se kuch nahi. Jo line aisa tool maange jo aapne nahi dekha, woh is file mein nahi aati.
:::
