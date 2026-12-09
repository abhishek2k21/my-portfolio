---
title: Union-find
slug: union-find
section: dsa
description: Chaar desks. Teen unions ke baad ek component bachta hai.
tags: [union-find, components, parent]
code: java
---

## Why it matters

Do items ek group mein hain ya nahi, yeh order ka sawal nahi hai.
Union-find groups banata hai.
Woh yeh bhi bata sakta hai ki do items ek hi group mein hain.
Is lesson mein chaar items hain, number `0`, `1`, `2`, aur `3`.
Unions `0-1`, `2-3`, aur `1-2` ke baad component `1` hai.
`0` aur `3` ka root same hai.
Doosri line `1` hai.

Asli job mein do records ek group mein judte hain.
Teesra alag rehta hai jab tak koi use na jode.
Har baar poora graph ghumne ki zaroorat nahi.

## Definition

Union-find items ko groups mein rakhta hai.
Woh bata sakta hai ki do items ek hi group mein hain.
English term union-find yahi hai.
Har item ka parent hota hai.
Find parent ke peeche chalta hai jab tak item khud apna parent na ho.
Woh item root hai.
Unite do roots ko jodta hai.
Roots alag hon to component ek kam ho jaata hai.
Roots same hon to count nahi girta.
Chhota example teen unions ke baad parts `1` hai.

## Example

Brute force har sawal pe poori list scan karta hai.
Better adjacency list se BFS components gin sakta hai.
Optimal yahan union-find hai jab sirf judna aur poochna ho.
Poora graph baar baar ghoomne ki zaroorat nahi.
Is program mein path compression nahi hai.
Find seedha parent ke peeche chalta hai.
Rank bhi nahi hai.
Naya root hamesha pehle wale root ki taraf jaata hai.

Shuru mein parent `[0, 1, 2, 3]` hai.
Parts `4` hain.
Har item apna root hai.

Unite `0` aur `1`.
Roots alag hain.
`1` ka parent `0` ho jaata hai.
Parts `3`.

Unite `2` aur `3`.
`3` ka parent `2` hota hai.
Parts `2`.

Unite `1` aur `2`.
Find `1` parent `0` pe jaata hai.
Find `2` khud `2` hai.
Roots alag hain.
`2` ka parent `0` ho jaata hai.
Parts `1`.

Find `3` parent `2` se `0` tak jaata hai.
Find `0` seedha `0` hai.
Dono roots `0` hain.
Doosri line `1` hai.
`0` aur `3` ek group mein hain.

Agar `0-1` doosri baar jodo to parts `1` hi rehte hain.
Root pehle se same hai.
Unite `0` return karta hai.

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

`SameRoot` sirf `0` aur `1` ko juda dikhata hai.
Parent `[0, 0, 2, 3]` hai.
`2` ab bhi apna root hai.
`parent[0]` aur `parent[2]` alag hain.
Print `0` hai.
Yeh same-root flag hai, time nahi.

```java SameRoot.java run
public class SameRoot {
    public static void main(String[] args) {
        // only 0 and 1 are joined. desk 2 stays apart
        int[] parent = {0, 0, 2, 3};
        System.out.println(parent[0] == parent[2] ? 1 : 0);
    }
}
```

**Expected output**

```output
0
```

Path compression is walk ko chhota kar sakti hai.
Is file mein parent waisa hi rehta hai jaise unite ne likha.
`3` se `2` se `0` wahi rasta hai.
Agar `2` ko `3` ka parent bana dete, ulta, to find phir bhi ek root pe milta.
Array ka trace badal jaata.
Is file ka trace `3` se `2` se `0` hai.

Parent array ko har unite ke baad dobara likho.
`0-1` ke baad array `[0, 0, 2, 3]` hai.
`2-3` ke baad array `[0, 0, 2, 2]` hai.
`1-2` ke baad array `[0, 0, 0, 2]` hai.
`3` ka slot ab bhi `2` hai.
Find us slot se `0` tak chalta hai.
Compression hota to `3` seedha `0` pe likh jaata.
Yahan woh line nahi hai, isliye doosri find bhi wahi do kadam chalti hai.
`unite` pehle `find` karta hai, phir root compare karta hai.
Agar aap items ko seedha jod do, bina root ke, to chain toot sakti hai.
`1` ka parent `0` hai.
`1` ko `2` ka parent banaoge to `0` us group se kat jaayega.
Isliye code roots jodta hai, items nahi.

## Dry run

Parent shuru `[0, 1, 2, 3]` hai, parts `4`.
`0-1` ke baad parent of `1` `0` hai, parts `3`.
`2-3` ke baad parent of `3` `2` hai, parts `2`.
`1-2` ke baad find `1` ko `0` pe le jaata hai aur parent of `2` `0` ban jaata hai, parts `1`.
Find `3` ab `2` se `0` tak chalta hai.
Doosri line `1` hai.
`SameRoot` parent `[0, 0, 2, 3]` pe `0` print karta hai, kyunki `2` alag root hai.

## Common mistakes

- Unite ko hamesha component ghatana. Same root pe unite `0` ghatata hai.
- Find ko parent array ka seedha index samajhna. Find root tak chalta hai.
- `1` ko time kehna. Pehli line component count hai. Doosri line same-root flag hai.
- Path compression is program mein maan lena. Yahan loop seedha parent pe jaata hai.

## Summary

- **Groups.** Union-find items ko groups mein rakhta hai aur same root se same group batata hai.
- **Parts.** Teen unions `0-1`, `2-3`, aur `1-2` ke baad print `1` hai.
- **Same root.** Find `0` aur find `3` dono `0` pe milte hain, doosri line `1`.
- **Apart.** Sirf `0-1` jude hon to `2` alag rehta hai, `SameRoot` `0` print karta hai.
- **Repeat.** Same root pe dubara unite parts nahi ghatata, woh `0` return karta hai.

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

3. Same root pe dubara unite kya karta hai?

:::answer
`0` return karta hai aur parts nahi ghatta. Find dono ko ek hi root pe paata hai. Component count wahi rehta hai, kyunki naya group nahi bana.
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
Parent ke peeche chalta hai jab tak `parent[x] == x` na ho. Is program mein path compression nahi hai. `3` ka parent `2` hai aur `2` ka parent `0` hai, isliye find `3` root `0` deta hai. Rank bhi is file mein nahi hai.
:::

:::qa
Same root pe unite kyun parts nahi ghatata?
---
Dono items pehle se ek group mein hain. Unite `0` return karta hai. `SameRoot` isi idea ka chhota roop hai: `0` aur `2` alag hain to print `0`. Count sirf naye jod pe girta hai.
:::

:::qa
Complexity kya maano?
---
Is loop wale find mein ek find `O(n)` tak ja sakta hai agar chain lambi ho. Unite do finds hai. Path compression aur rank isko lagbhag constant bana dete hain. Yahan woh optimization nahi hai, taaki parent array seedha dikhe. Brute har sawal pe poori list scan karta hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho.

1. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) — Medium
2. [Redundant Connection](https://leetcode.com/problems/redundant-connection/) — Medium
3. [Accounts Merge](https://leetcode.com/problems/accounts-merge/) — Medium
4. [Number of Operations to Make Network Connected](https://leetcode.com/problems/number-of-operations-to-make-network-connected/) — Medium
5. [Most Stones Removed with Same Row or Column](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/) — Medium
6. [Number of Provinces](https://www.geeksforgeeks.org/problems/number-of-provinces/1) — Medium
