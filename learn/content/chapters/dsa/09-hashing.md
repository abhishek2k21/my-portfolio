---
title: Hashing
slug: hashing
section: dsa
description: Map se two sum, pehla unique character, aur hash collision.
tags: [hashmap, two-sum, frequency]
---

## Why it matters

Array mein number dhoondhna ho to aap shuru se end tak chal sakte ho. Woh chalna sahi hai. Naya sawal aaye to wahi chalna phir shuru se hota hai. Hash is dohrane ko yaad se badal deta hai. Jo cheez ek baar dekh li, use ek key bana do. Agli baar key poocho. Map batata hai ki key hai ya nahi. Saath ki value bhi de deta hai. Java mein yeh kaam `HashMap` karta hai. Aap hash function khud nahi likhte. Aap `put`, `get`, aur `containsKey` use karte ho.

Is chapter mein teen sawal hain. Two sum mein number ko index se kaise yaad rakhte hain? Partner pehle aa chuka hai ya nahi, yeh kaise poochte hain? Frequency ke baad pehla unique character kaise milta hai? Tez lookup ke badle extra memory kyun dete hain? Map ko seedha print kyun nahi karte?

## Definition

Hash map ek key ke neeche value rakhta hai. English term hash map hai. `contains` aur `get` expected constant time mein jawab dete hain. Two sum chalte hue har value ka index yaad rakhta hai. Woh poochta hai ki `target - current` pehle dikha tha ya nahi.

Collision ka matlab do keys ek hi bucket mein girna. Chain phir bhi sahi key dhoondh leti hai. Load factor yeh hai ki table kitni bhari hai, grow hone se pehle.

Chhota example: `{2, 7}` aur target `9`. Pehle `2` store hota hai. `7` aate hi need `2` mil jaata hai. Indexes `0,1` hain.

:::diagram
title: Do keys, ek bucket
caption: Yeh 4-bucket teaching table hai, Java ka HashMap algorithm nahi. Bucket pehle letter ka code modulo 4 hai. java aur jar dono bucket 2 mein chain bante hain. map akela bucket 1 mein hai.
lane: bucket 0 empty
lane: bucket 1 | map
lane: bucket 2 | java | jar
lane: bucket 3 empty
:::

## Example

Brute matlab pehla slow tarika. Yahan brute two sum ke liye har pair check karta hai. `O(n²)` time, `O(1)` extra space. Better matlab aap steps gino. Seen values map mein rakho. Har index ek lookup aur ek insert karta hai. Optimal matlab tight family ka naam, jaise expected `O(n)` time. Extra space map ke liye `O(n)` hai. Yeh space doosre loop ko chhodne ki keemat hai. First unique character wahi trade hai. Ek pass mein count, phir pehli count `1` ke liye scan.

### 1. Remember what you saw

Two sum ka sawal yeh hai: do alag indexes dhoondo jinpe numbers ka sum target ho. Array sorted hai, yeh wada nahi hai. Isliye dono ends wale pointers yahan seedha nahi chalenge. Map original order mein yaad rakhta hai.

#### 1.2 Two sum

```java TwoSum.java run
import java.util.HashMap;
import java.util.Map;
public class TwoSum {
    static String find(int[] a, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) return seen.get(need) + "," + i;
            seen.put(a[i], i);
        }
        return "none";
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(find(new int[]{2, 7, 11, 15}, 9));
        System.out.println(find(new int[]{1, 2, 3}, 7));
    }
}
```

**Expected output**

```output
0,1
none
```

### 2. Count then scan

Unique character ka sawal two sum se alag hai. Yahan partner nahi dhoondh rahe. Yahan ginna hai ki har letter kitni baar aaya, phir left se woh pehla letter chunna hai jo sirf ek baar aaya.

#### 2.2 First unique

```java FirstUnique.java run
import java.util.HashMap;
import java.util.Map;
public class FirstUnique {
    public static void main(String[] args) {
        // lesson sample
        String s = "aabbc";
        Map<Character, Integer> count = new HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            count.put(c, count.getOrDefault(c, 0) + 1);
        }
        char answer = '?';
        for (int i = 0; i < s.length(); i++) {
            if (count.get(s.charAt(i)) == 1) {
                answer = s.charAt(i);
                break;
            }
        }
        System.out.println(answer);
    }
}
```

**Expected output**

```output
c
```

### 3. The trade

Map tez isliye lagta hai kyunki aap poori list dubara nahi chalte. Us tez ke badle jagah lagti hai. Jagah aur order dono ki seema jaan lo, tab hash choose karo.

#### 3.2 Extra memory

> Yaad rakho: HashMap ko seedha print mat karna, order stable nahi hota. Two sum pehle partner dhoondhta hai, phir current number store karta hai, aur indexes `0,1` ki tarah print karta hai. First unique pehle ginti poori karta hai, phir string ke order mein pehla count `1` chunta hai.

### 4. Collisions, load factor, and resize

Hash ka wada yeh nahi hai ki har key ka bucket alag hoga. Bucket kam hain, keys zyada ho sakti hain. Jab do keys ek hi bucket maangein, use collision kehte hain. Collision error nahi hai. Use sambhalne ke do seedhe tareeke hain: chaining, aur open addressing.

#### 4.1 Chaining and open addressing

Chhote table ki length `4` rakho. Bucket number `key % 4` hai. Keys `1`, `5`, aur `9` sab `1` dete hain, kyunki `1 % 4`, `5 % 4`, aur `9 % 4` teeno `1` hain. Teen alag keys, ek bucket. Yahi collision hai.

#### 4.2 Load factor and how Java's HashMap resizes

```java CollisionDemo.java run
public class CollisionDemo {
    public static void main(String[] args) {
        // keys 1, 5 and 9 share bucket 1 when the table length is 4
        int size = 4;
        int[] chain = new int[size];
        for (int k : new int[]{1, 5, 9}) chain[k % size]++;
        System.out.println(chain[1]);
        int[] slot = new int[size];
        java.util.Arrays.fill(slot, -1);
        slot[1] = 1;
        int key = 5;
        int i = key % size;
        while (slot[i] != -1) i = (i + 1) % size;
        slot[i] = key;
        System.out.println(i);
        int n = 3;
        int cap = 4;
        if ((n + 1) * 4 > cap * 3) cap = cap * 2;
        System.out.println(cap);
    }
}
```

**Expected output**

```output
3
2
8
```

> Yaad rakho: collision do keys ka ek bucket hai. Chaining list rakhti hai. Open addressing agla khali slot dhundhti hai, aur delete pe tombstone chahiye. Load factor `0.75` pe table double hota hai. Average `O(1)`, worst `O(n)`, resize amortized.

## Dry run

{2, 7, 11, 15} aur target 9 pe index 0, 2 store karta hai. Index 1 pe need 2 hai, jo map mein index 0 pe pehle se hai, isliye program 0,1 print karta hai. {1, 2, 3} aur target 7 pe koi need maujood nahi, isliye doosri line none hai. Collision demo apni chain ki length, phir mila hua index, phir capacity print karta hai. Un teen lines ko us file ke inserts se milao, guess kiye bucket se nahi.

## Common mistakes

- Poora map print karna. Uska order jawab ka hissa nahi hai aur stable bhi nahi hai.
- Two sum mein lookup ke baad index store karna, jo value ko khud se pair kar sakta hai.
- Count table ke baad yeh maan lena ki key order string order hai. First unique ke liye string ko scan karo.
- Collision ko galat jawab samajhna. Chain isliye hai taaki sahi key phir bhi mile.

## Summary

- **1. Remember what you saw.** Two sum ka sawal yeh hai: do alag indexes dhoondo jinpe numbers ka sum target ho.
- **2. Count then scan.** Unique character ka sawal two sum se alag hai.
- **3. The trade.** Map tez isliye lagta hai kyunki aap poori list dubara nahi chalte.
- **4. Collisions, load factor, and resize.** Hash ka wada yeh nahi hai ki har key ka bucket alag hoga.
- HashMap ko seedha print mat karna, order stable nahi hota. Two sum pehle partner dhoondhta hai, phir current number store karta hai, aur indexes `0,1` ki tarah print karta hai. First unique pehle ginti poori karta hai, phir string ke order mein pehla count `1` chunta hai.

## Practice

1. `2, 7, 11, 15` aur target `9` pe `need` pehle kiska `7` banta hai, aur answer `0,1` kab return hota hai?

:::answer
**Jawab:** pehla `need` `7` hai, number `2` ka. Answer `0,1` tab return hota hai jab index `1` pe `7` aata hai. `2, 7, 11, 15`, target `9`. `i = 0`, `9 - 2 = 7`.

```java Dsa09Q1.java run
import java.util.HashMap;
import java.util.Map;
public class Dsa09Q1 {
    public static void main(String[] args) {
        // first need is 7, the hit is the pair 0,1
        int[] a = {2, 7, 11, 15};
        int target = 9;
        Map<Integer, Integer> seen = new HashMap<>();
        int firstNeed = target - a[0];
        String answer = "none";
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) {
                answer = seen.get(need) + "," + i;
                break;
            }
            seen.put(a[i], i);
        }
        System.out.println(firstNeed);
        System.out.println(answer);
    }
}
```

**Expected output**

```output
7
0,1
```
:::

2. `put` se pehle `containsKey` kyun hai? Sirf `5` aur target `10` pe ulta order same index ko pair kyun bana deta?

:::answer
**Jawab:** check pehle isliye hai taaki current number khud ko partner na maan le. Ulta order akela `5` target `10` pe index `0,0` bana deta hai. Sahi order: `need` `5` poocho jab map khali hai, phir `5` store karo. Doosra `5` hai hi nahi, jawab `none`.

```java Dsa09Q2.java run
import java.util.HashMap;
import java.util.Map;
public class Dsa09Q2 {
    public static void main(String[] args) {
        // put first lets the only 5 find itself
        int[] a = {5};
        int target = 10;
        Map<Integer, Integer> early = new HashMap<>();
        early.put(a[0], 0);
        String reversed = early.containsKey(target - a[0]) ? early.get(target - a[0]) + ",0" : "none";
        Map<Integer, Integer> seen = new HashMap<>();
        String correct = "none";
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) correct = seen.get(need) + "," + i;
            seen.put(a[i], i);
        }
        System.out.println(correct);
        System.out.println(reversed);
    }
}
```

**Expected output**

```output
none
0,0
```
:::

3. `1, 2, 3` aur target `7` `none` kyun hai? Teenon ka sum `6` is sawal ka answer kyun nahi?

:::answer
**Jawab:** `none`, kyunki koi do indexes `7` nahi banate. Teenon ka sum `6` do numbers ka pair nahi hai. `i = 0`, `1`, need `6`, miss, store. `i = 1`, `2`, need `5`, miss, store. `i = 2`, `3`, need `4`, miss, store. Pairs: `1+2=3`, `1+3=4`, `2+3=5`.

```java Dsa09Q3.java run
import java.util.HashMap;
import java.util.Map;
public class Dsa09Q3 {
    public static void main(String[] args) {
        // every pair misses 7, and 6 is three numbers
        int[] a = {1, 2, 3};
        int target = 7;
        Map<Integer, Integer> seen = new HashMap<>();
        String answer = "none";
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) answer = seen.get(need) + "," + i;
            seen.put(a[i], i);
        }
        System.out.println(answer);
        System.out.println(a[0] + a[1] + a[2]);
    }
}
```

**Expected output**

```output
none
6
```
:::

## Interview Q&A

:::qa
Two sum mein map number ko index se kyun yaad rakhta hai?
---
Sawal values ka sum hai, lekin print indexes maangta hai. `2` aur `7` ka sum `9` hai, aur program `0,1` likhta hai. Map ki key number hai, map ki value us number ki jagah hai. Partner `target - a[i]` hai.
:::

:::qa
containsKey se pehle put kar dena kya bigaadta hai?
---
Current number map mein aa jaata hai, phir aap usi number ko partner ki tarah dhoondhte ho. Target us number ka dugna ho to `need` current number hi hai. Map haan keh deta hai, lekin doosri jagah hai hi nahi. Ek akela `5` target `10` pe jhootha pair ban jaata hai.
:::

:::qa
First unique ke liye do baar string kyun chalti hai?
---
Pehli baar aap ginte ho. Pehla `a` aate waqt aage ek aur `a` baaki hai. Use unique kehna jaldi hai. Jab poori ginti ban jaaye, tab `a` ki value `2` hai, `b` ki `2` hai, aur `c` ki `1` hai. Tab jaakar "ek baar" ka matlab pakka hai.
:::

:::qa
getOrDefault yahan 0 kyun leta hai?
---
Pehli baar koi letter aata hai to uski key map mein hoti hi nahi. `get` us pe `null` deta hai. `null` mein `1` jodna crash hai, kyunki `null` number nahi hai. `getOrDefault(c, 0)` missing key ko `0` maan leta hai. `0 + 1` se pehli ginti `1` ban jaati hai.
:::

:::qa
HashMap ko seedha print karna answer kyun hila deta hai?
---
`HashMap` keys ko ek fixed order mein ghumane ka wada nahi karta. Aaj ki run mein ek order dikhe aur doosri run mein doosra. Logic sahi ho tab bhi expected output ki line match nahi karegi. Isliye dono programs map ko `println` nahi karte.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
2. [Group Anagrams](https://leetcode.com/problems/group-anagrams/) — Medium
3. [First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/) — Easy
4. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Easy
5. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) — Medium
6. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) — Medium
