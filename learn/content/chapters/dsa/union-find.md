---
title: Union-find
slug: union-find
section: dsa
description: Chaar desks, teen unions ke baad ek component, aur path compression + union by rank ke saath UnionOptimized O(α(n)) amortized time mein.
tags: [union-find, components, parent]
code: java
---

## Why it matters

Do items ek hi group mein hain ya nahi, yeh order ka sawal nahi hai—yahi kaam union-find karta hai. Is lesson mein chaar items (`0`, `1`, `2`, aur `3`) hain: `0-1`, `2-3`, aur `1-2` ko unite karne ke baad sirf `1` component bachta hai, aur `0` tatha `3` ka root same hone se doosri line `1` print hoti hai.

Asli kaam mein do records ek group mein judte hain jabki teesra alag rehta hai jab tak koi use na jode, aur har sawal par poora graph ghoomne ki zaroorat nahi padti.

## Definition

Union-find items ko groups mein rakhta hai aur batata hai ki do items ek hi group mein hain ya nahi. Har item ka ek parent hota hai, aur `find` tab tak parent ke peeche chalta hai jab tak item khud apna parent na mil jaaye—wahi root hota hai. `unite` do roots ko jodta hai: agar roots alag hon to component count ek ghat jaata hai, aur agar roots same hon to count nahi girta. Chaar items par teen unions ke baad `1` component bachta hai.

## Example

Brute force har sawal par poori list scan karta hai, jabki better BFS adjacency list se components gin sakta hai. Jab sirf items ko jodna aur connectivity poochna ho, tab union-find optimal hai kyunki poora graph baar-baar ghoomna nahi padta. Is program mein path compression aur rank nahi hain: `find` seedha parent chain par chalta hai, aur doosra root hamesha pehle root ki taraf point karta hai.

Shuru mein `parent` `[0, 1, 2, 3]` aur parts `4` hain, kyunki har item apna root hai. `0` aur `1` ko unite karne par roots alag milte hain, isliye `1` ka parent `0` banta hai aur parts `3` reh jaate hain. `2` aur `3` ko unite karne par `3` ka parent `2` banta hai aur parts `2` ho jaate hain. Phir `1` aur `2` ko unite karne par `find(1)` `0` aur `find(2)` `2` milta hai, isliye `2` ka parent `0` banta hai aur parts `1` ho jaata hai.

Ab `find(3)` `2` se `0` tak jaata hai aur `find(0)` bhi `0` hai, isliye doosri line `1` print hoti hai kyunki `0` aur `3` ek hi group mein hain. Agar `0-1` ko dobara unite karein to root pehle se same milta hai, `unite` `0` return karta hai, aur parts `1` hi rehte hain.

```java UnionCount.java run
public class UnionCount {
    public static void main(String[] args) {
        // four desks. unions 0-1, 2-3, 1-2 leave one component
        int n = 4;
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int parts = n;
        parts -= unite(parent, 0, 1);
        parts -= unite(parent, 2, 3);
        parts -= unite(parent, 1, 2);
        System.out.println(parts);
        System.out.println(find(parent, 0) == find(parent, 3) ? 1 : 0);
    }
    static int find(int[] parent, int x) {
        while (parent[x] != x) x = parent[x];
        return x;
    }
    static int unite(int[] parent, int a, int b) {
        int ra = find(parent, a);
        int rb = find(parent, b);
        if (ra == rb) return 0;
        parent[rb] = ra;
        return 1;
    }
}
```

**Expected output**

```output
1
1
```

`SameRoot` dikhata hai ki jab sirf `0` aur `1` jude hon to `parent` `[0, 0, 2, 3]` hota hai: `2` ab bhi apna root hai, isliye `find(parent, 0)` aur `find(parent, 2)` alag hain aur output `0` aata hai (hamesha `parent[a] == parent[b]` ke bajaye `find(parent, a) == find(parent, b)` compare karein).

```java SameRoot.java run
public class SameRoot {
    static int find(int[] parent, int x) {
        while (parent[x] != x) x = parent[x];
        return x;
    }
    public static void main(String[] args) {
        // only 0 and 1 are joined. desk 2 stays apart
        int[] parent = {0, 0, 2, 3};
        System.out.println(find(parent, 0) == find(parent, 2) ? 1 : 0);
    }
}
```

**Expected output**

```output
0
```

Path compression is walk ko chhota kar sakti hai, lekin upar wale basic `UnionCount` mein `parent` waisa hi rehta hai jaisa `unite` ne likha hai, isliye `3` se rasta `3 -> 2 -> 0` rehta hai. Har unite ke baad parent array aise badalta hai: `0-1` ke baad `[0, 0, 2, 3]`, `2-3` ke baad `[0, 0, 2, 2]`, aur `1-2` ke baad `[0, 0, 0, 2]`.

Yeh bhi dhyan dein ki `unite` pehle `find` call karke roots ko jodta hai, seedha raw items ko nahi. Kyunki `1` ka parent `0` hai, agar aap bina root nikaale `parent[1] = 2` likh dein to `1` apne purane parent `0` se kat jaayega aur `{0, 1}` group toot jaayega (jabki `parent[2] = 1` mein `find(2)` abhi bhi `2 -> 1 -> 0` jaakar `0` dega, lekin lambi chain banegi). Isliye `unite` hamesha roots ko jodta hai.

Final production version mein **path compression** (`parent[x] = find(parent, parent[x])`) aur **union by rank** (chhote tree ko bade tree ke neeche lagana) dono lagte hain, jisse har `find` aur `unite` amortized `O(α(n))` (lagbhag constant time) mein hota hai.

```java UnionOptimized.java run
public class UnionOptimized {
    static int find(int[] parent, int x) {
        if (parent[x] != x) parent[x] = find(parent, parent[x]); // path compression
        return parent[x];
    }
    static int unite(int[] parent, int[] rank, int a, int b) {
        int ra = find(parent, a);
        int rb = find(parent, b);
        if (ra == rb) return 0;
        if (rank[ra] < rank[rb]) {
            parent[ra] = rb;
        } else if (rank[rb] < rank[ra]) {
            parent[rb] = ra;
        } else {
            parent[rb] = ra;
            rank[ra]++;
        }
        return 1;
    }
    public static void main(String[] args) {
        int n = 4;
        int[] parent = new int[n];
        int[] rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int parts = n;
        parts -= unite(parent, rank, 0, 1);
        parts -= unite(parent, rank, 2, 3);
        parts -= unite(parent, rank, 1, 2);
        System.out.println(parts);
        System.out.println(find(parent, 0) == find(parent, 3) ? 1 : 0);
    }
}
```

**Expected output**

```output
1
1
```

## Dry run

Parent shuru `[0, 1, 2, 3]` hai, parts `4`.
`0-1` ke baad parent of `1` `0` hai, parts `3`.
`2-3` ke baad parent of `3` `2` hai, parts `2`.
`1-2` ke baad find `1` ko `0` pe le jaata hai aur parent of `2` `0` ban jaata hai, parts `1`.
Find `3` ab `2` se `0` tak chalta hai.
Doosri line `1` hai.
`SameRoot` parent `[0, 0, 2, 3]` pe `0` print karta hai, kyunki `2` alag root hai.
`UnionOptimized` wahi teen unions `rank = [0, 0, 0, 0]` ke saath chalata hai: `0-1` se `rank[0]` `1` hota hai, `2-3` se `rank[2]` `1` hota hai, aur `1-2` par root `2` root `0` ke neeche lagta hai (`rank[0] = 2`), jisse `1` aur `1` print hota hai aur `find(parent, 3)` path compression se `parent[3]` ko seedha `0` kar deta hai.

## Common mistakes

- Unite ko hamesha component ghatana. Same root pe unite `0` ghatata hai.
- Find ko parent array ka seedha index samajhna. Find root tak chalta hai.
- `1` ko time kehna. Pehli line component count hai. Doosri line same-root flag hai.
- Bade inputs par bina path compression aur union by rank ke plain `find` use karna (jisme ek `find` `O(n)` tak ja sakta hai), jabki `UnionOptimized` path compression aur rank se `O(α(n))` amortized deta hai.

## Summary

- **Groups.** Union-find items ko groups mein rakhta hai aur same root se same group batata hai.
- **Parts.** Teen unions `0-1`, `2-3`, aur `1-2` ke baad print `1` hai.
- **Same root.** Find `0` aur find `3` dono `0` pe milte hain, doosri line `1`.
- **Repeat.** Same root pe dubara unite parts nahi ghatata (`0`).
- **Optimized DSU.** `UnionOptimized` path compression aur union by rank lagata hai, jisse `find` aur `unite` `O(α(n))` amortized time mein chalte hain.

Agla project campus paths hai.
Wahan group aur hop do alag sawal hain.

## Practice

1. Teen unions ke baad components kitne hain?

:::answer
`1`. Chaar items shuru hote hain. Har alag-root unite ek component hataata hai. `0-1`, `2-3`, aur `1-2` teen hatate hain. `4 - 3 = 1`.
:::

2. Sirf `0` aur `1` jude hon to `0` aur `2` same root hain?

:::answer
Nahi. Print `0` hai. `SameRoot` parent `[0, 0, 2, 3]` dikhata hai. `2` ab bhi apna root hai, aur `0` ka root `0` hai.
:::

3. Naye input `n = 5` par unions `0-1`, `1-2`, aur `3-4` ke baad kitne components bachenge, aur kya `find(0) == find(4)` true hoga?

:::answer
`2` components bachenge (`{0, 1, 2}` aur `{3, 4}`), aur `find(0) == find(4)` false (`0`) hoga kyunki `0` aur `4` alag groups mein hain.
:::

## Interview Q&A

:::qa
Union-find BFS se alag kab hai?
---
Jab poora graph ek baar ghoomna ho, BFS theek hai. Jab edges ek ek karke aati hain aur har baar poochna hai ki do items jud chuke hain, union-find sasta hai. Is lesson mein teen unions ke baad ek component bachta hai. Order ki zaroorat nahi hai.
:::

:::qa
UnionCount kya print karta hai?
---
Pehli line `1` hai, bache hue components. Doosri line `1` hai, kyunki find `0` aur find `3` ek hi root pe milte hain. Items `4` the. Har successful unite ek component hataata hai. Yeh group count hai, time nahi.
:::

:::qa
Find kya karta hai?
---
`find` tab tak `parent` chain par chalta hai jab tak `parent[x] == x` na ho. Basic `UnionCount` demo mein `find` bina compression ke chalta hai (`3 -> 2 -> 0`) taaki raw array aasani se trace ho sake; `UnionOptimized` mein `find` path compression (`parent[x] = find(parent, parent[x])`) aur `unite` union by rank use karta hai taaki chain seedha root se jud jaaye.
:::

:::qa
Same root pe unite kyun parts nahi ghatata?
---
Dono items pehle se ek group mein hain. Unite `0` return karta hai. `SameRoot` isi idea ka chhota roop hai: `0` aur `2` alag hain to print `0`. Count sirf naye jod pe girta hai.
:::

:::qa
Complexity kya maano?
---
Unoptimized loop (`UnionCount`) mein lambi chain par ek `find` `O(n)` tak ja sakta hai. `UnionOptimized` path compression aur union by rank jodne par har `find` aur `unite` ko `O(α(n))` amortized (lagbhag constant) bana deta hai, jabki brute force har sawal par poori list scan karta hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho.

1. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) — Medium
2. [Redundant Connection](https://leetcode.com/problems/redundant-connection/) — Medium
3. [Accounts Merge](https://leetcode.com/problems/accounts-merge/) — Medium
4. [Number of Operations to Make Network Connected](https://leetcode.com/problems/number-of-operations-to-make-network-connected/) — Medium
5. [Most Stones Removed with Same Row or Column](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/) — Medium
6. [Number of Provinces](https://www.geeksforgeeks.org/problems/number-of-provinces/1) — Medium
