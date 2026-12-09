---
title: Binary search on the answer
slug: binary-search-on-answer
section: dsa
description: Weights 1, 2, 3, 4 teen din mein. Sabse chhoti capacity 4 hai.
tags: [binary-search, answer, capacity]
code: java
---

## Why it matters

Sorted array pe binary search aap kar chuke ho. Wahan aap ek index dhoondhte ho. Is chapter mein array sorted hona zaroori nahi. Jo sorted hota hai woh jawab ki line hai.

Weights `1, 2, 3, 4` hain. Din ki limit `3` hai. Sawal yeh hai: sabse chhoti capacity kaun si hai jispe saara load teen din mein nikal jaaye. Jawab `4` hai. Usi capacity pe din bhi `3` hain.

Capacity ek load hai. Din ek alag ginti hai. Dono ko ek number mat banao. Pehli printed line capacity hai. Doosri printed line din hain.

## Definition

Binary search on the answer ek sorted range of answers pe search hai. Har mid pe aap ek haan ya naa check chalate ho. Yahan check yeh hai: is capacity se teen din mein saara load jaata hai ya nahi.

Haan ho to chhoti capacity abhi possible hai. Aap high ko mid kar dete ho. Naa ho to low `mid + 1` ho jaata hai.

Low max item hai, `4`. Usse chhoti capacity item `4` ko rakh hi nahi sakti. High poora sum hai, `10`. Ek din mein poora load hamesha feasible hai. In dono ke bahar search bekaar hai.

## Example

Teen tarike hain. Brute matlab seedha tarika jo sahi jawab deta hai, chahe slow ho ya extra jagah le. Better matlab usi jawab ka sasta kadam. Optimal matlab sabse sasta sahi tarika.

Brute har capacity `4` se `10` tak din ginati hai. Better usi line ko aadha karti hai. Optimal wahi binary search hai, kyunki haan wala side sorted hai. Ek baar haan aa gaya to usse badi capacity bhi haan hai. Checks O(log R) hain. Har check O(n) hai. Extra space O(1) hai. R yahan `10 - 4` ki range hai.

`days` load jodta hai. `load + x` capacity se bada ho to naya din shuru hota hai aur load zero se phir us item se bharta hai. Item us naye din pe jaata hai.

Low `4` hai. High `10` hai. Mid `(4 + 10) / 2` hai, yaani `7`. Capacity `7` pe `1 + 2 + 3` ek din mein samaate hain. `4` agle din jaata hai. Din `2` hain. `2` teen se kam hai, isliye high `7` ho jaata hai.

Ab mid `(4 + 7) / 2` hai, yaani `5`. Capacity `5` pe `1 + 2` pehle din hai. `3` doosre din hai. `4` teesre din hai. Din `3` hain, jo limit ke barabar hai. High `5` ho jaata hai.

Ab mid `(4 + 5) / 2` hai, yaani `4`. Capacity `4` pe bhi din `3` hain. High `4` ho jaata hai. Low aur high mil gaye. Print `4` hai, phir us capacity ke din `3`.

Capacity `6` is search ka ant nahi hai. Woh `2` din leti hai. Woh feasible hai. Woh minimum nahi hai. Yahi monotonic rule hai. Ek capacity kaam kare to usse badi bhi kaam karti hai. Aap left side pe chhote jawab ko dhoondhte ho. Weights ki line wahi rehti hai. Jo line aadhi hoti hai woh capacity ki line hai.

```java ShipDays.java run
public class ShipDays {
    public static void main(String[] args) {
        // smallest capacity that ships 1,2,3,4 within 3 days
        int[] w = {1, 2, 3, 4};
        int low = 4;
        int high = 10;
        while (low < high) {
            int mid = (low + high) / 2;
            if (days(w, mid) <= 3) high = mid;
            else low = mid + 1;
        }
        System.out.println(low);
        System.out.println(days(w, low));
    }
    static int days(int[] w, int cap) {
        int days = 1;
        int load = 0;
        for (int x : w) {
            if (load + x > cap) {
                days++;
                load = 0;
            }
            load += x;
        }
        return days;
    }
}
```

**Expected output**

```output
4
3
```

`ShipDays` low `4` aur high `10` se shuru karta hai. `days` teen se kam ya barabar ho to high mid ban jaata hai. Warna low `mid + 1` hota hai. Ant mein low `4` hai aur `days` bhi `3` hai.

```java CheckCap.java run
public class CheckCap {
    public static void main(String[] args) {
        // capacity 6 needs 2 days, capacity 10 needs 1
        int[] w = {1, 2, 3, 4};
        System.out.println(days(w, 6));
        System.out.println(days(w, 10));
    }
    static int days(int[] w, int cap) {
        int days = 1;
        int load = 0;
        for (int x : w) {
            if (load + x > cap) {
                days++;
                load = 0;
            }
            load += x;
        }
        return days;
    }
}
```

**Expected output**

```output
2
1
```

`CheckCap` do seedhi capacities dikhata hai. Capacity `6` pe `2` din lagte hain. `1 + 2 + 3` capacity `6` mein samaate hain, aur `4` agle din jaata hai. Capacity `10` pe `1` din hai. Saara load ek din mein samaata hai. `4` in dono ka jawab nahi hai.

## Dry run

Capacity `4` pe pehla din `1` leta hai, phir `2`. `1 + 2` `3` hai. `3` nahi samaata, kyunki `3 + 3` `4` se bada hai. Doosra din `3` hai. `3 + 4` phir bada hai, isliye teesra din `4` hai. Kul `3` din.

Capacity `3` item `4` ko rakh hi nahi sakti. Isliye low `4` hai, `1` nahi. High `10` poora sum hai. Search isi band range mein chalti hai.

`6` pe din `2` hain. Woh `3` se kam hai, isliye feasible hai, lekin sabse chhoti capacity nahi. Program `4` print karta hai, phir `3`.

Agar din ki limit `2` hoti to capacity `4` fail ho jaati, kyunki uspe `3` din lagte hain. Search `6` ki taraf badhti, jahan din `2` hain. Limit badlo to purana `4` galat ho jaata hai. Interview mein pehle weights bolo, phir din ki limit, phir low aur high, phir ek mid ka days check.

## Common mistakes

- Low ko `1` rakhna jab max item `4` hai.
- High ko max item rakhna, jabki poora sum `10` chahiye ho sakta hai.
- Feasible mid pe low badhana. Haan ka matlab chhoti capacity abhi baaki hai. High ko mid karo.
- `days` ko capacity samajh lena. Pehli line capacity hai, doosri line din hain.

## Summary

- **Jawab sorted hai.** Capacity ki line monotonic hai. Weights ki line search ka index nahi hai.
- **Band.** Low max weight `4` hai. High total `10` hai. Bahar search bekaar hai.
- **Check.** `days <= 3` ho to high mid pe aata hai. Naa ho to low `mid + 1` hota hai.
- **Print.** `ShipDays` pehle `4` print karta hai, phir `3`.
- **Seedha check.** Capacity `6` pe `2` din hain. Capacity `10` pe `1` din hai. Minimum phir bhi `4` hai.

Agla chapter two pointers hai. Wahan sorted line ke do ends ek saath chalte hain.

## Practice

1. Capacity `6` pe kitne din lagte hain?

:::answer
`2` din. `1 + 2 + 3` capacity `6` mein samaate hain, aur `4` agle din jaata hai. `CheckCap` yahi pehli line print karta hai. Yeh capacity nahi hai. Yeh din ki ginti hai.
:::

2. Low `4` kyun hai, `1` kyun nahi?

:::answer
Sabse bhaari item `4` hai. Capacity `3` us item ko kisi din nahi rakh sakti. Isliye search `4` se shuru hoti hai. High `10` isliye hai kyunki ek din mein poora sum rakhna hamesha feasible hai.
:::

3. Capacity `10` pe din kitne hain?

:::answer
`1`. Saara load ek din mein samaata hai. `CheckCap` ki doosri line yahi hai. Optimal capacity phir bhi `4` hai, kyunki sawal teen din ke andar sabse chhoti capacity ka hai.
:::

## Interview Q&A

:::qa
Binary search on the answer sorted array search se alag kaise hai?
---
Sorted array search ek index dhoondhti hai. Yahan array `1, 2, 3, 4` sorted hai bhi, lekin search uske index pe nahi hai. Search capacity ki line pe hai, `4` se `10` tak. Har mid pe `days` haan ya naa kehta hai. Haan aane ke baad chhoti capacity try hoti hai.
:::

:::qa
ShipDays 4 aur 3 kyun print karta hai?
---
Pehli line sabse chhoti capacity hai jo teen din mein load nikaal deti hai. Weights `1, 2, 3, 4` hain. Capacity `4` pe din bhi `3` hain, isliye doosri line `3` hai. Capacity `6` tez hai, `2` din, lekin sawal minimum capacity ka hai.
:::

:::qa
Low aur high kaun se numbers hain?
---
Low max item hai, `4`, kyunki usse chhoti capacity ek item ko rakh nahi sakti. High sum hai, `10`, kyunki ek din mein poora load hamesha jaata hai. In dono ke bahar search bekaar hai. Mid isi range mein aadha hota hai.
:::

:::qa
Feasible mid pe aap low badhate ho ya high ghatate ho?
---
High ko mid karte ho, kyunki chhoti capacity abhi possible hai. Naa aaye to low `mid + 1` hota hai. Low badha doge jab haan aa chuka ho, to aap chhoti capacity chhod doge. `ShipDays` isi rule se `4` tak pahunchta hai.
:::

:::qa
Complexity kya hai?
---
Range ki lambai R hai, yahan high aur low ka farak. Har step range aadhi hoti hai, isliye O(log R) checks. Har check saare weights dekhta hai, O(n). Extra space O(1) hai. Brute har capacity check karta hai. Chhoti range pe farak chhota dikhta hai. Badi range pe nested scan mehnga hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho.

1. [Capacity To Ship Packages Within D Days](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) — Medium
2. [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) — Medium
3. [Split Array Largest Sum](https://leetcode.com/problems/split-array-largest-sum/) — Hard
4. [Minimum Number of Days to Make m Bouquets](https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/) — Medium
5. [Find the Smallest Divisor Given a Threshold](https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/) — Medium
6. [Magnetic Force Between Two Balls](https://leetcode.com/problems/magnetic-force-between-two-balls/) — Medium
