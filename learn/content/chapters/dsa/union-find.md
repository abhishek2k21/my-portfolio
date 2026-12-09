---
title: Union-find
slug: union-find
section: dsa
description: Chaar desks. Teen unions ke baad ek component bachta hai.
tags: [union-find, components, parent]
code: java
---

## Why it matters

Do desks ek group mein hain ya nahi, yeh order ka sawal nahi hai. Union-find yahi kehta hai. Asli job mein do students ek hi project group mein judte hain, aur teesra alag rehta hai jab tak koi use na jode. Is lesson mein chaar desks hain. Unions `0-1`, `2-3`, aur `1-2` ke baad component `1` hai, aur `0` aur `3` ka root same hai, print `1`.

## Definition

Union-find har item ka parent rakhta hai. Find parent ke peeche chalta hai jab tak item khud apna parent na ho. Unite do roots ko jodta hai. Roots alag hon to component ek kam ho jaata hai.

Hostel rooms socho. Room `0` aur `1` ek group. Room `2` aur `3` doosra group. Phir `1` aur `2` milte hain, to charon ek group.

## Example

Brute force har pair ke beech poora graph scan karta hai. Better adjacency list se BFS components gin sakta hai. Optimal yahan union-find hai jab sirf judna aur poochna ho, poora graph baar baar na ghoomna pade. Is program mein path compression nahi hai. Find seedha parent ke peeche chalta hai.


Dobara gino, awaaz se. Pehle input bolo, phir unit, phir operation. Yeh lesson assumption hai. Kisi company ka graph nahi hai. Input badlo to print badlega. Purana number us naye input pe chipkao mat. Interview mein formula bolo. Box ka naam rakho. Generic step mat chhodo. Capacity aur din, ya node aur edge, ek line pe mat jodo. Har print ka matlab alag hai. Pehli line aur doosri line alag sawal hain.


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


Teen unions ke baad parts `1` hai. Doosri line `1` hai, matlab `0` aur `3` ek hi root pe hain.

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


`SameRoot` sirf `0` aur `1` ko jod kar dikhata hai. `2` alag rehta hai, isliye print `0` hai.

## Dry run

Shuru mein parent `[0, 1, 2, 3]` hai aur parts `4` hain. Unite `0` aur `1`: roots alag hain, `1` ka parent `0` ho jaata hai, parts `3`. Unite `2` aur `3`: `3` ka parent `2` hota hai, parts `2`. Unite `1` aur `2`: find `1` parent `0` pe jaata hai, find `2` khud `2` hai. Roots alag hain, isliye `2` ka parent `0` ho jaata hai aur parts `1`. Find `3` parent `2` se `0` tak jaata hai. Dono roots `0` hain, isliye doosri line `1` hai. SameRoot mein parent `[0, 0, 2, 3]` hai, aur `0` aur `2` alag hain.

Har unite ke baad parent bolo. Pehle `[0, 1, 2, 3]`. `0-1` ke baad `1` ka parent `0` hai, parts `3`. `2-3` ke baad `3` ka parent `2` hai, parts `2`. `1-2` ke baad find `1` ko `0` pe le jaata hai aur `2` ka parent `0` ban jaata hai, parts `1`. Find `3` ab `2` se `0` tak chalta hai. Doosri line isi match ki hai. Agar `0-1` doosri baar jodo to parts `1` hi rehte hain, kyunki root pehle se same hai. `SameRoot` wahi rukawat chhoti line mein dikhata hai: `2` ka parent `2` hai, `0` ka parent `0` hai, print `0`. Chaar desks ko mess ki chaar lines samjho. Pehle har line alag hai. `0` aur `1` milte hain to teen lines. `2` aur `3` milte hain to do lines. `1` aur `2` milte hain to ek line. Find tab poochta hai ki `3` kis line mein hai. Woh `2` se hote hue `0` pe pahunchta hai. Isliye `0` aur `3` ek hain. Path compression is walk ko chhota kar sakti hai, lekin is file mein parent waisa hi rehta hai jaise unite ne likha. Aap array ungli se trace kar sakte ho. Rank bhi nahi hai, isliye naya root hamesha pehle wale root ki taraf jaata hai. Agar `2` ko `3` ka parent bana dete, ulta, to find phir bhi ek root pe milta, lekin array ka trace badal jaata. Is file ka trace `3` se `2` se `0` hai. Use yaad rakho. Parent array badlo to find ka rasta badlega, aur purana `0` tab galat ho sakta hai jab `2` jud chuka ho. Parts ginti hai, time nahi. Root match alag line hai. Input badlo to dubara chalao, purana 1 mat chipkao.

## Common mistakes

- Unite ko hamesha component ghatana. Same root pe unite `0` ghatata hai.
- Find ko parent array ka index samajhna. Find root tak chalta hai.
- `1` ko milliseconds kehna. Woh component count hai, phir same-root flag.
- Path compression is program mein maan lena. Yahan loop seedha parent pe jaata hai.

## Summary

- **Parent.** Har desk apne root tak chalti hai.
- **Parts.** Teen unions ke baad print `1` hai.
- **Same root.** `0` aur `3` milte hain, doosri line `1`.
- **Alag.** Sirf `0-1` jode to `2` alag rehta hai, print `0`.
- **Same root unite.** Dobara jodne pe parts nahi ghatte.

Graph order alag chapter hai. Yahan sirf group ka sawal hai.

## Practice

1. Teen unions ke baad components kitne hain?

:::answer
`1`. Chaar desks shuru hoti hain. Har alag-root unite ek component hataata hai. `0-1`, `2-3`, aur `1-2` teen hatate hain. `4 - 3 = 1`.
:::

2. Sirf `0` aur `1` jude hon to `0` aur `2` same root hain?

:::answer
Nahi. Print `0` hai. `SameRoot` parent `[0, 0, 2, 3]` dikhata hai. `2` ab bhi apna root hai.
:::

3. Same root pe dubara unite kya karta hai?

:::answer
`0` return karta hai aur parts nahi ghatta. Find dono ko ek hi root pe paata hai. Component count wahi rehta hai.
:::

## Interview Q&A

:::qa
Union-find BFS se alag kab hai?
---
Jab aapko poora graph ek baar ghoomna hai, BFS theek hai. Jab edges ek ek karke aati hain aur har baar poochna hai ki do items jud chuke hain ya nahi, union-find sasta hai. Is lesson mein teen unions ke baad ek component bachta hai. Order ki zaroorat nahi hai.
:::

:::qa
UnionCount kya print karta hai?
---
Pehli line `1` hai, bache hue components. Doosri line `1` hai, kyunki find `0` aur find `3` ek hi root pe milte hain. Desks `4` thi. Har successful unite ek component hataata hai. Yeh company ke social graph ka size nahi hai.
:::

:::qa
Find kya karta hai?
---
Parent ke peeche chalta hai jab tak `parent[x] == x` na ho. Is program mein path compression nahi hai. `3` ka parent `2` hai aur `2` ka parent `0` hai, isliye find `3` root `0` deta hai. Rank bhi is file mein nahi hai.
:::

:::qa
Same root pe unite kyun parts nahi ghatata?
---
Dono items pehle se ek group mein hain. Unite `0` return karta hai. `SameRoot` isi idea ka chhota roop hai: `0` aur `2` alag hain to print `0`, aur agar woh jude hote to print `1` hota. Count sirf naye jod pe girta hai.
:::

:::qa
Complexity kya maano?
---
Is loop wale find mein ek find O(n) tak ja sakta hai agar chain lambi ho. Unite do finds hai. Practice mein path compression aur rank isko lagbhag constant bana dete hain. Yahan woh optimization nahi hai, taaki parent array ungli se dikhe. Brute har sawal pe poori list scan karta hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho.

1. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) — Medium
2. [Redundant Connection](https://leetcode.com/problems/redundant-connection/) — Medium
3. [Accounts Merge](https://leetcode.com/problems/accounts-merge/) — Medium
4. [Number of Operations to Make Network Connected](https://leetcode.com/problems/number-of-operations-to-make-network-connected/) — Medium
5. [Most Stones Removed with Same Row or Column](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/) — Medium
6. [Number of Provinces](https://www.geeksforgeeks.org/problems/number-of-provinces/1) — Medium
