---
title: Union-find
slug: union-find
section: dsa
description: Four desks. Three unions leave one component.
tags: [union-find, components, parent]
code: java
---

## Why it matters

Whether two items are in one group is not an order question.
Union-find groups items.
It can also tell whether two items are in the same group.
This lesson has four items, numbered `0`, `1`, `2`, and `3`.
After the unions `0-1`, `2-3`, and `1-2`, one component remains.
`0` and `3` share a root.
The second line is `1`.

Where you'll see this in a real job: two records join one group.
A third record stays apart until something joins it.
You do not walk the whole graph on every question.

## Definition

Union-find groups items.
It can tell whether two items are in the same group.
The English term is union-find.
Each item has a parent.
Find walks the parent until the item is its own parent.
That item is the root.
Unite joins two roots.
When the roots differ, the component count drops by one.
When the roots match, the count does not drop.
A tiny example is three unions, and then the parts are `1`.

## Example

Brute force scans the whole list on every question.
A better BFS can count components from an adjacency list.
The optimal choice here is union-find when you only join and ask.
You do not walk the whole graph again.
This program has no path compression.
Find walks straight along the parent.
There is no rank either.
The new root always points at the root found first.

At the start the parent is `[0, 1, 2, 3]`.
The parts are `4`.
Each item is its own root.

Unite `0` and `1`.
The roots differ.
The parent of `1` becomes `0`.
The parts are `3`.

Unite `2` and `3`.
The parent of `3` becomes `2`.
The parts are `2`.

Unite `1` and `2`.
Find on `1` walks to `0`.
Find on `2` stays at `2`.
The roots differ.
The parent of `2` becomes `0`.
The parts are `1`.

Find on `3` walks from `2` to `0`.
Find on `0` is `0`.
Both roots are `0`.
The second line is `1`.
`0` and `3` are in one group.

A second unite of `0-1` leaves the parts at `1`.
The root is already the same.
Unite returns `0`.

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

`SameRoot` shows only `0` and `1` joined.
The parent is `[0, 0, 2, 3]`.
`2` is still its own root.
`parent[0]` and `parent[2]` differ.
The print is `0`.
That flag means same root, not time.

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

Path compression could shorten the walk.
In this file the parent stays as unite wrote it.
The walk is `3` to `2` to `0`.
If `3` became the parent of `2` instead, find would still meet one root.
The array trace would change.
The trace in this file is `3` to `2` to `0`.

Write the parent array after each unite.
After `0-1` the array is `[0, 0, 2, 3]`.
After `2-3` the array is `[0, 0, 2, 2]`.
After `1-2` the array is `[0, 0, 0, 2]`.
The slot of `3` is still `2`.
Find walks from that slot to `0`.
Compression would write `3` straight to `0`.
This file has no such line, so a second find still takes those two steps.
`unite` calls `find` first, then compares the roots.
If you join the items directly, without the roots, the chain can break.
The parent of `1` is `0`.
If you make `1` the parent of `2`, `0` falls out of that group.
That is why the code joins roots, not the raw items.

## Dry run

The parent starts as `[0, 1, 2, 3]`, and the parts are `4`.
After `0-1` the parent of `1` is `0`, and the parts are `3`.
After `2-3` the parent of `3` is `2`, and the parts are `2`.
After `1-2`, find walks `1` to `0` and the parent of `2` becomes `0`, so the parts are `1`.
Find on `3` now walks from `2` to `0`.
The second line is `1`.
`SameRoot` prints `0` on parent `[0, 0, 2, 3]`, because `2` is a different root.

## Common mistakes

- Assuming every unite drops a component. A unite on the same root drops `0`.
- Treating find as a direct index in the parent array. Find walks to the root.
- Calling `1` a time. The first line is a component count. The second line is a same-root flag.
- Assuming path compression in this program. The loop walks the parent as it was written.

## Summary

- **Groups.** Union-find groups items and uses one root to say two items share a group.
- **Parts.** After the unions `0-1`, `2-3`, and `1-2`, the print is `1`.
- **Same root.** Find on `0` and find on `3` both reach `0`, so the second line is `1`.
- **Apart.** When only `0-1` is joined, `2` stays apart, and `SameRoot` prints `0`.
- **Repeat.** A second unite on the same root does not drop the parts. It returns `0`.

The next project is campus paths.
There the group and the hop are two different questions.

## Practice

1. How many components remain after the three unions?

:::answer
`1`. Four items start. Each unite of different roots removes one component. `0-1`, `2-3`, and `1-2` remove three. `4 - 3 = 1`.
:::

2. If only `0` and `1` are joined, do `0` and `2` share a root?

:::answer
No. The print is `0`. `SameRoot` shows parent `[0, 0, 2, 3]`. `2` is still its own root, and the root of `0` is `0`.
:::

3. What does a second unite on the same root do?

:::answer
It returns `0` and the parts do not drop. Find meets one root for both items. The component count stays, because no new group was made.
:::

## Interview Q&A

:::qa
When is union-find different from BFS?
---
When you walk the whole graph once, BFS is enough. When edges arrive one by one and each question asks whether two items are already joined, union-find is cheaper. In this lesson three unions leave one component. No order is required.
:::

:::qa
What does UnionCount print?
---
The first line is `1`, the remaining components. The second line is `1`, because find on `0` and find on `3` meet at one root. There were `4` items. Each successful unite removes one component. The number is a group count, not a time.
:::

:::qa
What does find do?
---
It walks the parent until `parent[x] == x`. This program has no path compression. The parent of `3` is `2` and the parent of `2` is `0`, so find on `3` returns the root `0`. There is no rank in this file either.
:::

:::qa
Why does a unite on the same root not drop the parts?
---
The two items are already in one group. Unite returns `0`. `SameRoot` is a small form of the same idea: `0` and `2` are apart, so the print is `0`. The count drops only on a new join.
:::

:::qa
What complexity should you assume?
---
In this looping find, one find can take `O(n)` if the chain is long. Unite is two finds. Path compression and rank make that nearly constant. This file skips that optimization so the parent array stays easy to read. Brute force scans the whole list on every question.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag.

1. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) — Medium
2. [Redundant Connection](https://leetcode.com/problems/redundant-connection/) — Medium
3. [Accounts Merge](https://leetcode.com/problems/accounts-merge/) — Medium
4. [Number of Operations to Make Network Connected](https://leetcode.com/problems/number-of-operations-to-make-network-connected/) — Medium
5. [Most Stones Removed with Same Row or Column](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/) — Medium
6. [Number of Provinces](https://www.geeksforgeeks.org/problems/number-of-provinces/1) — Medium
