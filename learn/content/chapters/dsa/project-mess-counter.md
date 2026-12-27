---
title: Project: Mess counter
slug: project-mess-counter
section: dsa
description: Slips 40, 20, 40, 10. Count 2, best adjacent 60, sorted pair found.
tags: [capstone, hashing, window, two-pointers]
code: java
---

## Why it matters

Hashing, sliding window, aur two pointers alag chapters mein the. Yeh counter unhe ek slip line pe maangta hai.

Slips `40, 20, 40, 10` hain, aur yahan teen alag sawal hain: `40` ki slip kitni baar aayi, do padosi slips ka sabse bada sum kya hai, aur kya sorted line par `60` ka pair milta hai?

`40` do baar aata hai, best adjacent sum `60` hai, aur sorted pair mil jaata hai (`1`). Yeh teen numbers alag units hain—`2` count hai, `60` sum hai, aur `1` pair milne ka flag hai—isliye inhein ek number mat samjho.

## Definition

Yeh capstone teen tools ko ek bill line pe jodta hai. Hash count ek value ki ginti hai. Sliding window do padosi slots ka sum hai. Two pointers sorted line ke do ends se target pair dhoondhte hain.

Pehli slip `40`, doosri `20`, teesri `40`, aur aakhri `10` hai. Counter pehle `40` ginta hai, phir padosi slips ka jod dekhta hai, aur aakhir mein array ko in-place sort karke pair dhoondhta hai.

## Example

Teen tarike hain: brute force seedha tarika hai jo har case check karke sahi jawab deta hai bhale hi slow ho, better usi jawab ka sasta kadam hai, aur optimal is problem ke liye sabse sasta sahi tarika hai.

Brute force nested loops se har value ko har value se compare karta hai (`O(n²)`). Better approach mein hash count `O(n)` mein, sliding window `O(n)` mein, aur array ko in-place sort (`O(n log n)`) karne ke baad two pointers `O(n)` mein chalta hai—bina alag sorted copy banaye (`Arrays.sort(int[])` sirf `O(log n)` stack space leta hai). Dhyan dein ki sirf pair-sum sawal ke liye hash-based pair check `O(n)` optimal hota hai; yahan sort + two pointers sorted array par two pointers practice karne ke liye use hua hai.

`40, 20, 40, 10` par `40` ki ginti index `0` par `1` aur index `2` par `2` hoti hai, jabki `20` aur `10` se count nahi badalta, isliye pehli line `2` print hoti hai.

Adjacent sums `40 + 20 = 60`, `20 + 40 = 60`, aur `40 + 10 = 50` hain, isliye best `60` rehta hai aur doosri line `60` aati hai.

In-place sort ke baad `10, 20, 40, 40` par left `10` par aur right aakhri `40` par hota hai. `10 + 40 = 50` `60` se chhota hone ke kaaran left aage badh kar `20` par aata hai, jahan `20 + 40 = 60` milne par `1` print hota hai. Original unsorted order par two pointers mat chalayein kyunki right end `10` sabse bada number nahi hai aur rule toot jaata hai—isliye pehle sort karna zaroori hai. Agar sorted array par target `100` hota to sabse bada pair `40 + 40 = 80` bhi kam padta aur `0` print hota.

```java MessBoard.java run
import java.util.HashMap;

public class MessBoard {
    public static void main(String[] args) {
        // bills 40, 20, 40, 10. HashMap count for 40 is 2; sliding window (k=2) best is 60
        int[] bills = {40, 20, 40, 10};
        HashMap<Integer, Integer> freq = new HashMap<>();
        for (int bill : bills) freq.put(bill, freq.getOrDefault(bill, 0) + 1);
        int count = freq.getOrDefault(40, 0);

        int win = bills[0] + bills[1];
        int best = win;
        for (int i = 2; i < bills.length; i++) {
            win += bills[i] - bills[i - 2];
            if (win > best) best = win;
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

`MessBoard` pehle `HashMap` se `40` ki ginti `2` print karta hai, phir width `2` ki sliding window se best adjacent sum `60` print karta hai.

```java PairSum.java run
import java.util.Arrays;

public class PairSum {
    public static void main(String[] args) {
        // sort original bills {40, 20, 40, 10} -> {10, 20, 40, 40}, then two pointers for 60
        int[] a = {40, 20, 40, 10};
        Arrays.sort(a);
        int i = 0;
        int j = a.length - 1;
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

Count, window, aur pair teen alag jawab hain. Unhe ek line pe mat likho.

Count: index `0` pe `40`, count `1`. Index `1` pe `20`, count wahi. Index `2` pe `40`, count `2`. Index `3` pe `10`, count `2`.

Window: `40 + 20 = 60`, `20 + 40 = 60`, `40 + 10 = 50`. Best `60` pe atak jaata hai.

Pair: `i` `10` pe, `j` aakhri `40` pe, sum `50`, `i` badhta hai. Ab `20 + 40 = 60`, loop rukta hai, found `1`.

Agar target `100` hota to sabse bada pair `40 + 40 = 80` bhi kam padta. `i` aur `j` mil kar `0` chhodte. Purana `1` us target pe galat hai.

Agar slips `10, 10, 10, 10` hoti to `40` ki ginti zero hoti. Adjacent best `20` hota. Target `60` nahi milta. Purane `2`, `60`, aur `1` us input pe galat hain. Pehle array bolo, phir kaun sa tool kis sawal pe hai.

Hash tab jab ginti chahiye. Window tab jab padosi ka sum chahiye. Two pointers tab jab line sorted ho aur pair ka target fixed ho. Nested loop sirf tab dikhao jab aap brute samjha rahe ho. Optimal pass alag hai. `2` baar hai. `60` padosi sum hai. `1` pair ka flag hai.

## Common mistakes

- `40` ki ginti ko adjacent sum samajhna. `2` count hai, `60` sum hai.
- Unsorted line pe two pointers chalana. Pair wala program pehle array ko in-place sort karta hai.
- Best adjacent `50` likh dena. `40 + 10` chhota hai.
- Teen tools ko ek O(n²) loop mein wapas jod dena.

## Summary

- **Count.** `40` do baar aata hai, pehli line `2`. Index `0` aur index `2` use badhate hain.
- **Window.** Adjacent sums `60`, `60`, aur `50` hain. Best `60` hai, doosri line.
- **Pair.** Sorted `10, 20, 40, 40` pe `20 + 40` target `60` hai. Print `1`.
- **Alag lines.** Count, sum, aur found teen alag units hain. Unhe ek number mat banao.
- **Complexity.** Count aur window `O(n)` hain; in-place sort (`O(n log n)`) aur two pointers (`O(n)`) `O(n²)` nested loops se bachate hain, jabki extra space ke saath hash pair check `O(n)` mein ho jaata hai.

Agla chapter linked list hai. Wahan index ki jagah next ka address hota hai.

## Practice

1. `40` kitni baar aata hai?

:::answer
`2`. Slips `40, 20, 40, 10` hain. Hash ya seedha loop dono `2` dete hain. Yeh sum nahi hai. `MessBoard` ki pehli line yahi hai.
:::

2. Best adjacent sum kya hai?

:::answer
`60`. `40 + 20` aur `20 + 40` dono `60` hain. `40 + 10` sirf `50` hai. `MessBoard` ki doosri line `60` hai.
:::

3. Naye input `{30, 50, 30, 20}` aur target `70` par `30` ki ginti, best adjacent sum, aur pair flag kya hoga?

:::answer
`30` ki ginti `2` hogi, best adjacent sum `80` (`30 + 50` ya `50 + 30`) hoga, aur sorted `{20, 30, 30, 50}` par `20 + 50 = 70` milne se pair flag `1` hoga.
:::

## Interview Q&A

:::qa
Is capstone mein teen tools kyun hain?
---
Ek bill line teen sawal poochti hai. Count hashing hai. Do padosi ka best sum sliding window hai. Sorted pair two pointers hai. Brute teeno ko nested loops (`O(n²)`) se karta hai. Har sawal ke liye alag tool `O(n²)` se bachata hai (hash pair check `O(n)` hai, jabki sort + two pointers `O(n log n)` hai). `2`, `60`, aur `1` teen alag prints hain.
:::

:::qa
MessBoard 2 aur 60 kyun print karta hai?
---
`40` index `0` aur index `2` pe hai, isliye count `2`. Adjacent sums `60`, `60`, aur `50` hain, best `60`. Pehli line count hai. Doosri line sum hai. Inhe time ya milliseconds mat kaho. Dono alag sawal hain.
:::

:::qa
PairSum 1 kyun hai?
---
Sorted array `10, 20, 40, 40` hai. Target `60`. `10 + 40` chhota hai, isliye left aage badhta hai. `20 + 40` barabar hai, found `1`. Unsorted original line pe yahi pointer rule galat ho sakta hai, kyunki right end `10` sabse bada number nahi hai. Isliye pehle sort.
:::

:::qa
Agar target 100 ho to print kya hoga?
---
`0`. Sabse bada pair `40 + 40 = 80` hai, jo `100` se kam hai. Pointers mil kar ruk jaate hain bina found ke. Purana `1` us target pe galat hai. Input badlo to program dubara chalao.
:::

:::qa
Complexity kya hai?
---
Count `O(n)` hai. Window `O(n)` hai. `Arrays.sort(int[])` in-place `O(n log n)` mein sort karta hai (`O(log n)` stack space, koi sorted copy nahi), aur two-pointer pass `O(n)` hai. Extra space allow ho to `HashMap` pair check `O(n)` time mein hota hai, jabki brute har pair `O(n²)` hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho.

1. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
2. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Easy
3. [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) — Easy
4. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) — Medium
5. [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) — Easy
6. [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) — Medium
