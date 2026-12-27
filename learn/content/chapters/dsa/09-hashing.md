---
title: Hashing
slug: hashing
section: dsa
description: Map se two sum, pehla unique character, Java HashMap collisions aur treeified bins, aur HashSet.
tags: [hashmap, two-sum, frequency]
---

## Why it matters

Array mein kisi number ko dhoondhne ke liye har naye sawal par shuru se chalna kaam dohrana hai. Hashing ise yaad se badal deti hai: jo cheez dekh li uska key bana do, aur agli baar map se value pooch lo. Java mein `HashMap` yeh kaam `put`, `get`, aur `containsKey` se karta hai.

Is chapter mein teen sawal hain: Two Sum mein index kaise yaad rakhte hain, frequency count ke baad pehla unique character kaise milta hai, aur extra memory kyun dete hain jabki map ko seedha print nahi karte.

## Definition

Hash map ek key ke neeche value rakhta hai, aur `containsKey` aur `get` expected constant time mein jawab dete hain. Two Sum chalte hue har value ka index yaad rakhta hai aur poochta hai ki `target - current` pehle dikha tha ya nahi.

Collision tab hota hai jab do keys ek hi bucket mein gir jaayein, par chain phir bhi sahi key dhoondh leti hai; load factor batata hai ki table resize hone se pehle kitni bhari hai.

Chhota example: `{2, 7}` aur target `9` mein pehle `2` store hota hai, aur `7` aate hi need `2` mil jaati hai, jisse indexes `0,1` aate hain.

:::diagram
title: Do keys, ek bucket
caption: Yeh 4-bucket teaching table hai, Java ka HashMap algorithm nahi. Bucket pehle letter ka code modulo 4 hai. java aur jar dono bucket 2 mein chain bante hain. map akela bucket 1 mein hai.
lane: bucket 0 empty
lane: bucket 1 | map
lane: bucket 2 | java | jar
lane: bucket 3 empty
:::

## Example

Brute matlab pehla slow tarika—yahan Two Sum ke liye har pair check karna, jo `O(n²)` time aur `O(1)` extra space leta hai. Better matlab steps ginna: seen values ko map mein rakho taaki har index ek lookup aur ek insert kare. Optimal matlab tight family ka naam bolna, jaise expected `O(n)` time aur map ke liye `O(n)` extra space—yahi doosre loop ko chhodne ki keemat hai. First Unique Character mein bhi yahi trade hai: ek pass mein count karo, phir pehli count `1` ke liye scan karo.

### 1. Remember what you saw

Two Sum ka sawal yeh hai: do alag indexes dhoondo jin par numbers ka sum target ke barabar ho. Kyunki array sorted hone ka koi wada nahi hai, dono ends wale pointers yahan seedha nahi chalenge—map original order mein indexes yaad rakhta hai.

#### 1.1 Two sum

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

#### 2.1 First unique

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

#### 3.1 Extra memory

> Yaad rakho: `HashMap` ko seedha print mat karna, kyunki iska bucket iteration order na sorted hota hai na guaranteed (resize ya alag runs par badal sakta hai). Two sum mein lookup-before-store order rakho (`put` se pehle `containsKey`), aur indexes `0,1` ki tarah print karo. First unique pehle ginti poori karta hai, phir string ke order mein pehla count `1` chunta hai.

### 4. Collisions, load factor, and resize

Hash ka wada yeh nahi ki har key ko alag bucket milega; jab do keys ek hi bucket maangein to use collision kehte hain. Java ka `HashMap` collisions ko **separate chaining** se sambhalta hai (har bucket mein linked list, jo Java 8+ mein bucket mein 8 entries **aur** table `capacity >= 64` hone par `Comparable` keys ke liye balanced red-black tree bin ban jaati hai; warna table resize hoti hai)—open addressing se **nahi**.

#### 4.1 Chaining vs. open addressing

Length `4` ki table mein bucket `key % 4` hai, isliye keys `1`, `5`, aur `9` teeno bucket `1` mein jaate hain—yahi collision hai. Separate chaining unhe bucket `1` mein hi rakhti hai, jabki open addressing (linear probing, jo neeche `slot[]` array mein dikhaya hai) ek alag strategy hai jo agla khali slot dhoondhti hai.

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

> Yaad rakho: collision do keys ka ek bucket hai. Java `HashMap` separate chaining use karta hai (aur Java 8+ mein `Comparable` keys ke liye bucket 8 entries aur `capacity >= 64` par balanced tree bins banakar `O(n)` ke bajaye `O(log n)` worst case deta hai), open addressing **nahi**. Open addressing agla khali slot dhoondhti hai aur delete par tombstone chahiye. Load factor `0.75` par table double hota hai, average `O(1)` aur resize amortized hai.

### 5. HashSet and equals/hashCode

`HashSet` ek guest list jaisa hai: aap sirf yeh poochte ho ki koi value andar hai ya nahi (`contains`), uske saath koi doosri value nahi jodte. Andar se `HashSet` ek `HashMap` hi use karta hai, isliye `add` aur `contains` expected `O(1)` time mein chalte hain.

#### 5.1 The equals and hashCode contract

`hashCode()` ko building ka floor samjho aur `equals()` ko exact flat ka darwaza. Agar do keys `equals()` se barabar hain, to unka `hashCode()` **zaroor** same hona chahiye—warna `HashMap` aur `HashSet` galat bucket mein dhoondhenge aur barabar key ko miss kar denge. (Custom class par ek override karo to dono saath override karo.)

```java HashSetDemo.java run
import java.util.HashSet;
import java.util.Set;
public class HashSetDemo {
    public static void main(String[] args) {
        // HashSet tracks unique values in expected O(1) time
        Set<Integer> seen = new HashSet<>();
        seen.add(3);
        seen.add(7);
        seen.add(3);
        System.out.println(seen.size());
        System.out.println(seen.contains(7));
    }
}
```

**Expected output**

```output
2
true
```

## Dry run

`{2, 7, 11, 15}` aur target `9` par index `0` par `2` store hota hai, aur index `1` par need `2` index `0` par mil jaati hai, isliye `0,1` print hota hai. `{1, 2, 3}` aur target `7` par `none` aata hai. `FirstUnique` `"aabbc"` count karke `c` print karta hai. `CollisionDemo` separate-chaining bucket count (`3`), alag open-addressing linear probe (`2`, jo Java `HashMap` use nahi karta), aur `0.75` load-factor resize (`8`) print karta hai. `HashSetDemo` `2` aur `true` print karta hai.

## Common mistakes

- Poora map print karna. Iska bucket iteration order na sorted hota hai na guaranteed, isliye jawab ka hissa nahi hai.
- Two sum mein lookup se pehle index store karna, jo value ko khud se pair kar sakta hai (index hamesha lookup ke baad store karo).
- Count table ke baad yeh maan lena ki key order string order hai. First unique ke liye string ko scan karo.
- Collision ko galat jawab samajhna. Chain isliye hai taaki sahi key phir bhi mile.

## Summary

- **1. Remember what you saw.** Two Sum `value -> index` store karta hai aur lookup-before-store order (`put` se pehle `containsKey`) rakhta hai taaki koi value khud se pair na ho.
- **2. Count then scan.** First Unique pehle pass mein frequencies ginta hai, phir original string mein pehla count `1` dhoondhta hai.
- **3. The trade.** Map `O(n)` extra space ke badle expected `O(1)` lookup deta hai, aur iska bucket iteration order na sorted hota hai na guaranteed.
- **4. Collisions, load factor, and resize.** Java `HashMap` separate chaining use karta hai (`capacity >= 64` par `Comparable` keys ke liye treeified bins se `O(log n)` worst case) aur load factor `0.75` par double hota hai.
- **5. HashSet aur contract.** `HashSet` expected `O(1)` mein membership check karta hai, aur barabar keys ka `hashCode` same hona chahiye.

## Practice

1. Naye array `{3, 2, 4}` aur target `6` par Two Sum kya return karta hai, aur `3` khud se pair kyun nahi hota?

:::answer
**Jawab:** jawab `1,2` aata hai (`2` aur `4`). Index `0` par `3` aate waqt map khali hota hai isliye `need = 3` miss hota hai, aur uske baad `3 -> 0` store hota hai; baad mein `2` aur `4` milkar `6` banate hain.

```java Dsa09Q1.java run
import java.util.HashMap;
import java.util.Map;
public class Dsa09Q1 {
    public static void main(String[] args) {
        // 3 does not self-pair; 2 and 4 at indexes 1 and 2 sum to 6
        int[] a = {3, 2, 4};
        int target = 6;
        Map<Integer, Integer> seen = new HashMap<>();
        String answer = "none";
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) {
                answer = seen.get(need) + "," + i;
                break;
            }
            seen.put(a[i], i);
        }
        System.out.println(answer);
    }
}
```

**Expected output**

```output
1,2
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
`HashMap` internal buckets ke hisaab se iterate karta hai, isliye key order na sorted hota hai na guaranteed (resize ya alag runs par badal sakta hai). Logic sahi ho tab bhi `println(map)` exact output checks fail kar sakta hai. Isliye dono programs map ko `println` nahi karte.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
2. [Group Anagrams](https://leetcode.com/problems/group-anagrams/) — Medium
3. [First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/) — Easy
4. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Easy
5. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) — Medium (later, after ch15 heap)
6. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) — Medium (prefix-sum + HashMap)
