---
title: Project: Mess counter
slug: project-mess-counter
section: dsa
description: Slips 40, 20, 40, 10. Count 2, best adjacent 60, sorted pair found.
tags: [capstone, hashing, window, two-pointers]
code: java
---

## Why it matters

Hashing, sliding window, aur two pointers alag chapters mein the. Mess counter unhe ek board pe maangta hai. Asli job mein ek counter teen sawal ek saath poochta hai: `40` ki slip kitni baar aayi, padosi do slips ka sabse bada sum kya hai, aur sorted line pe `60` ka pair hai ya nahi. Is lesson ki slips `40, 20, 40, 10` hain. `40` do baar aata hai. Best adjacent sum `60` hai. Sorted pair `60` milta hai, print `1`.

## Definition

Yeh capstone teen tools ko ek bill line pe jodta hai. Hash count ek value ki ginti hai. Sliding window do padosi slots ka sum hai. Two pointers sorted line ke do ends se target pair dhoondhte hain.

Mess socho. Ek slip `40` ki hai. Doosri `20` ki. Teesri phir `40`. Aakhri `10`. Counter pehle `40` ginata hai, phir padosi jod dekhta hai, phir sorted copy pe pair.

## Example

Brute force har value ko har value se compare karta hai, aur har pair alag loop mein. Better hash se count O(n) hai, window ek pass hai, aur sorted pair bhi ek pass hai. Optimal yahi teen passes hain, extra space hash aur sorted copy ka hai. Nested pair search O(n²) yahan zaroori nahi.

Dobara, awaaz se. Pehle input bolo. Phir unit bolo. Phir operation bolo. Yeh lesson ke numbers hain, kisi company ka dashboard nahi. Input badlo to print badlega. Purana number naye input pe mat chipkao. Interview mein formula bolo, yaad kiya hua result nahi. Pehli line aur doosri line alag sawal hain. Unhe ek number mat banao. Hash count time nahi hai. Window sum time nahi hai. Hop count time nahi hai. Component count time nahi hai. Har print ka matlab alag rakho. 

Slips `40, 20, 40, 10`. Adjacent sums `60`, `60`, aur `50` hain. Best `60`. Sorted copy `10, 20, 40, 40` hai. `10+40=50`, chhota, left aage. `20+40=60`, pair mil gaya.

```java MessBoard.java run
public class MessBoard {
    public static void main(String[] args) {
        // bills 40, 20, 40, 10. forty appears twice. best adjacent sum is 60
        int[] bills = {40, 20, 40, 10};
        int count = 0;
        for (int bill : bills) if (bill == 40) count++;
        int best = 0;
        for (int i = 0; i + 1 < bills.length; i++) {
            int sum = bills[i] + bills[i + 1];
            if (sum > best) best = sum;
        }
        System.out.println(count);
        System.out.println(best);
    }
}
```

**Expected output**

```output
2
60
```


`MessBoard` pehle `2` print karta hai, `40` ki ginti. Phir `60`, best adjacent sum.

```java PairSum.java run
public class PairSum {
    public static void main(String[] args) {
        // sorted 10, 20, 40, 40. a pair sums to 60
        int[] a = {10, 20, 40, 40};
        int i = 0;
        int j = 3;
        int found = 0;
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == 60) { found = 1; break; }
            if (sum < 60) i++;
            else j--;
        }
        System.out.println(found);
    }
}
```

**Expected output**

```output
1
```


`PairSum` sorted line pe target `60` dhoondhta hai. Print `1` matlab pair mila. `0` hota agar target is line pe na hota.

## Dry run

Count: index 0 pe `40`, count `1`. Index 1 pe `20`, count wahi. Index 2 pe `40`, count `2`. Index 3 pe `10`, count `2`. Window: `40+20=60`, `20+40=60`, `40+10=50`. Best `60` rehta hai. Pair: `i` `10` pe, `j` aakhri `40` pe, sum `50`, `i` badhta hai. Ab `20+40=60`, loop rukta hai, found `1`. Agar target `100` hota to `40+40=80` bhi kam padta aur `i` `j` se mil kar `0` chhodta. `2` aur `60` time nahi hain. `1` milliseconds nahi hai.

Counter ko interview mein is order mein kholo. Pehle slips padho: `40`, phir `20`, phir `40`, phir `10`. Phir bolo ki count sirf `40` ki hai, padosi sum alag hai, sorted pair teesra sawal hai. Count wale loop mein index `0` count ko `1` karta hai, index `2` use `2` karta hai. Beech ka `20` aur aakhri `10` count nahi badhate. Window mein pehli jodi `60` hai, doosri jodi bhi `60` hai, teesri `50` hai. Isliye best `60` pe atak jaata hai. Sorted copy banane ke baad pointers ends se chalte hain. `10` aur aakhri `40` ka sum `50` hai, target se kam, isliye sirf left badhta hai. `20` aur `40` target hain. Agar aap original order pe pointers chalaoge to right end `10` hai, jo sabse bada number nahi hai, aur rule toot jaata hai. Yahi wajah hai sort ki. Teen prints ko ek sentence mein mat jodo. `2` baar hai. `60` rupaye ka adjacent sum hai. `1` pair mila ya nahi ka flag hai. Agar slips `10, 10, 10, 10` hoti to count of `40` zero hota, adjacent best `20` hota, aur target `60` nahi milta. Purane `2`, `60`, aur `1` us input pe galat hain. Isliye interview mein pehle array bolo, phir kaun sa tool kis sawal pe hai. Hash tab jab ginti chahiye. Window tab jab padosi ka sum chahiye. Two pointers tab jab line sorted ho aur pair ka target fixed ho. Teeno ko ek naam mat do. Nested loop sirf tab dikhao jab aap brute samjha rahe ho, aur turant bolo ki optimal pass alag hai. Chhoti line pe O(n²) sasta lagta hai. Lambi mess line pe wahi loop ruk jaata hai. Isliye tool ka naam pehle bolo, phir uska print. Array badla to dubara chalao.

Count, window, aur pair teen alag jawab hain. Unhe ek line pe mat likho.

## Common mistakes

- `40` ki ginti ko adjacent sum samajhna. `2` count hai, `60` sum hai.
- Unsorted line pe two pointers chalana. Pair wala program sorted copy maanta hai.
- Best adjacent `50` likh dena. `40+10` chhota hai.
- Teen tools ko ek O(n²) loop mein wapas jod dena.

## Summary

- **Count.** `40` do baar aata hai, pehli line `2`.
- **Window.** Adjacent best `60` hai, doosri line.
- **Pair.** Sorted `10, 20, 40, 40` pe target `60` milta hai, print `1`.
- **Alag lines.** Count, sum, aur found teen alag units hain.
- **Optimal.** Har tool ek pass hai. Nested pair search yahan nahi chahiye.

Agla chapter linked list hai, jahan index ki jagah next pointer hota hai.

## Practice

1. `40` kitni baar aata hai?

:::answer
`2`. Slips `40, 20, 40, 10` hain. Hash ya seedha loop dono `2` dete hain. Yeh sum nahi hai. `MessBoard` ki pehli line yahi hai.
:::

2. Best adjacent sum kya hai?

:::answer
`60`. `40+20` aur `20+40` dono `60` hain. `40+10` sirf `50` hai. `MessBoard` ki doosri line `60` hai.
:::

3. Sorted line pe target `60` milta hai?

:::answer
Haan, print `1`. `20` aur `40` judte hain. `10+40` pehle `50` tha, isliye left aage badha. Target `100` is line pe nahi milta.
:::

## Interview Q&A

:::qa
Is capstone mein teen tools kyun hain?
---
Ek bill line teen sawal poochti hai. Count hashing hai. Do padosi ka best sum sliding window hai. Sorted pair two pointers hai. Brute teeno ko nested loops se karta. Optimal har sawal ko ek pass deta hai. `2`, `60`, aur `1` teen alag prints hain.
:::

:::qa
MessBoard 2 aur 60 kyun print karta hai?
---
`40` index 0 aur index 2 pe hai, isliye count `2`. Adjacent sums `60`, `60`, `50` hain, best `60`. Pehli line count hai. Doosri line sum hai. Inhe milliseconds mat kaho.
:::

:::qa
PairSum 1 kyun hai?
---
Sorted array `10, 20, 40, 40` hai. Target `60`. `10+40` chhota hai, left aage badhta hai. `20+40` barabar hai, found `1`. Unsorted original line pe yahi pointer rule galat ho sakta hai, isliye pehle sort.
:::

:::qa
Agar target 100 ho to print kya hoga?
---
`0`. Sabse bada pair `40+40=80` hai, jo `100` se kam hai. Pointers mil kar ruk jaate hain bina found ke. Purana `1` us target pe galat hai. Input badlo to program dubara chalao.
:::

:::qa
Complexity kya hai?
---
Count O(n) hai. Window O(n) hai. Sort O(n log n) hai aur pair uske baad O(n). Extra space sorted copy ka hai. Brute har pair O(n²) hai. Is chhoti line pe farq chhota dikhta hai. Lambi line pe nested loop mehnga hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho.

1. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
2. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Easy
3. [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) — Easy
4. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) — Medium
5. [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) — Easy
6. [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) — Medium
