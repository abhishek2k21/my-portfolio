---
title: Binary search on the answer
slug: binary-search-on-answer
section: dsa
description: Weights 1, 2, 3, 4 teen din mein. Sabse chhoti capacity 4 hai.
tags: [binary-search, answer, capacity]
code: java
---

## Why it matters

Sorted array par binary search aap kar chuke ho, jahan aap ek index dhoondhte ho. Is chapter mein array ka sorted hona zaroori nahi hai—yahan jawab ki range sorted hoti hai.

Weights `1, 2, 3, 4` hain aur din ki limit `3` hai. Sawal yeh hai ki sabse chhoti capacity kaun si hai jisse saara load teen din mein bheja ja sake. Ise ek truck mein boxes load karne jaisa samjho: truck kam se kam sabse bhaari box (`4`) jitna bada hona chahiye, total weight (`10`) se bada kabhi nahi chahiye, aur agar `7` capacity ka truck samay par pahuncha deta hai to usse bada har truck bhi pahuncha dega—isliye aap ek-ek karke nahi, balki truck size par binary search karte ho. Jawab `4` hai, aur usi capacity par din bhi `3` lagte hain. Dhyan rahe ki capacity ek load hai aur din ek alag ginti, isliye dono ko ek mat samjho: pehli printed line capacity hai aur doosri din.

## Definition

Binary search on the answer ek sorted range of answers pe search hai. Har mid pe aap ek haan ya naa check chalate ho. Yahan check yeh hai: is capacity se teen din mein saara load jaata hai ya nahi.

Haan ho to chhoti capacity abhi possible hai. Aap high ko mid kar dete ho. Naa ho to low `mid + 1` ho jaata hai.

Low max item (`4`) par set hota hai kyunki usse chhoti capacity item `4` ko rakh hi nahi sakti, aur high poore sum (`10`) par hota hai kyunki ek din mein poora load hamesha bheja ja sakta hai. In dono ke bahar search karna bekaar hai.

## Example

Brute force `4` se `10` tak har capacity ke liye din ginta hai, jabki better usi line ko aadha karta hai. Optimal tarika binary search hai kyunki feasible side monotonic hai: agar ek capacity kaam kar gayi, to usse badi har capacity bhi kaam karegi. Ismein O(log R) checks lagte hain, jahan har check O(n) time aur O(1) extra space leta hai (R yahan `4` se `10` ki range hai).

`days` load jodta hai, aur jab `load + x` capacity se bada ho jaata hai to naya din shuru hokar load zero se us item ke saath phir bharta hai.

`low = 4` (sabse bhaari box `max(w)`) aur `high = 10` (kul load `sum(w)`) se shuru karne par pehla `mid = 4 + (10 - 4) / 2 = 7` aata hai (`low + (high - low) / 2` likhte hain taaki bade numbers par `low + high` overflow na ho). Capacity `7` par `1 + 2 + 3` pehle din aur `4` agle din jaata hai, yani `2` din (`<= 3`), isliye `high = 7` ho jaata hai. Phir `mid = 4 + (7 - 4) / 2 = 5` par `1 + 2`, `3`, aur `4` teen din lete hain, to `high = 5` hota hai. Aakhir mein `mid = 4 + (5 - 4) / 2 = 4` par bhi `3` din lagte hain, isliye `high = 4` hokar `low` se mil jaata hai aur output `4`, phir `3` aata hai.

Bounds ka logic ek truck ki tarah samjho: truck ki capacity kam se kam sabse bhaari akele box (`max(w)`) jitni honi hi chahiye warna woh box kabhi load hi nahi hoga, aur zyada se zyada saare boxes ke total (`sum(w)`) jitni kaafi hai kyunki tab saara load `1` din mein chala jaata hai. Real code mein `low` aur `high` array par loop chala kar nikaalte hain.

Capacity `6` par search nahi rukti kyunki woh `2` din leti hai—feasible zaroor hai, lekin minimum nahi. Monotonic rule ke kaaran aap chhote jawab ke liye left side search karte ho, jahan weights ki line wahi rehti hai aur sirf capacity ki line aadhi hoti hai.

```java ShipDays.java run
public class ShipDays {
    public static void main(String[] args) {
        // smallest capacity that ships 1,2,3,4 within 3 days
        int[] w = {1, 2, 3, 4};
        int low = 4;
        int high = 10;
        while (low < high) {
            int mid = low + (high - low) / 2;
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

1. Naye weights `{2, 3, 5, 7}` aur limit `2` din par capacity `9` kitne din leti hai?

:::answer
`3` din. Pehle din `2 + 3 = 5` (`5 + 5 = 10 > 9` isliye `5` agle din), doosre din `5`, aur teesre din `7`. Limit `2` din hai, isliye `9` fail hoti hai aur search `low = mid + 1` karke `10` ki taraf badhti hai.
:::

2. Weights `{3, 5, 8, 10}` par `low` `10` aur `high` `26` kyun hain, `1` aur `10` kyun nahi?

:::answer
Sabse bhaari item `10` hai—capacity `9` item `10` ko kisi bhi din nahi utha sakti, isliye `low = 10`. Sabka total `3 + 5 + 8 + 10 = 26` hai, jo `1` din mein poora load bhej deta hai, isliye `high = 26`.
:::

3. Weights `{2, 3, 5, 7}` aur limit `2` din ke liye sabse chhoti valid capacity kya hai?

:::answer
`10`. Pehle din `2 + 3 + 5 = 10` aur doosre din `7`, kul `2` din. Kyunki `9` par `3` din lagte hain, `10` minimum valid capacity hai.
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
6. [Magnetic Force Between Two Balls](https://leetcode.com/problems/magnetic-force-between-two-balls/) — Medium (inverted search direction: yahan maximum capacity minimize karne ke bajaye minimum gap maximize karna hai — gap `mid` chale to answer save karke right mein `low = mid + 1` search karo, warna `high = mid - 1`)
