---
title: Union-find
slug: union-find
section: dsa
description: Four desks, three unions leaving one component, plus UnionOptimized with path compression and union by rank in O(α(n)) amortized time.
tags: [union-find, components, parent]
code: java
---

## Why it matters

Checking whether two items belong to the same group is not an ordering problem—that is what union-find is for. This lesson starts with four items numbered `0`, `1`, `2`, and `3`. After uniting `0-1`, `2-3`, and `1-2`, only `1` component remains, and `0` and `3` share the same root, so the second line prints `1`.

Where you'll see this in a real job: two records join the same group while a third stays separate until something connects it, without walking the whole graph on every query.

## Definition

Union-find groups items and checks whether two items share a group. Each item tracks a parent, and `find` follows parents until an item is its own parent—that item is the root. `unite` merges two roots: when the roots differ, the component count drops by one; when they match, the count stays the same. After three unions on four items, `1` component remains.

## Example

Brute force scans the whole list on every query, while a better BFS can count components from an adjacency list. Union-find is optimal when you only need to join items and query connectivity without re-walking the graph. Note that this program omits path compression and rank: `find` walks straight up the parent chain, and the second root always points to the first.

Initially `parent` is `[0, 1, 2, 3]` with `4` components, as every item is its own root. Uniting `0` and `1` sees different roots, sets `parent[1] = 0`, and drops the count to `3`. Uniting `2` and `3` sets `parent[3] = 2` and drops the count to `2`. Next, uniting `1` and `2` finds `0` for `1` and `2` for `2`, sets `parent[2] = 0`, and drops the count to `1`.

Now `find` on `3` walks from `2` to `0`, matching `find(0) = 0`, so the second line prints `1` because `0` and `3` are in the same group. A second unite of `0-1` sees the same root, returns `0`, and keeps the count at `1`.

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

`SameRoot` shows the state where only `0` and `1` are joined, so `parent` is `[0, 0, 2, 3]`. Since `2` is still its own root and `0` is its own root, `find(parent, 0)` and `find(parent, 2)` differ and the output is `0`—meaning different roots, not a time value or component count. Always compare `find(parent, a) == find(parent, b)` rather than `parent[a] == parent[b]` so deeper nodes are resolved to their root.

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

Path compression could shorten the walk, but in the basic `UnionCount` above, `parent` stays as `unite` wrote it, so the walk from `3` goes `3 -> 2 -> 0`. Notice how `parent` evolves after each union: `[0, 0, 2, 3]` after `0-1`, `[0, 0, 2, 2]` after `2-3`, and `[0, 0, 0, 2]` after `1-2`.

Also notice that `unite` calls `find` first and connects the roots rather than the raw items. Since `parent[1]` is `0`, overwriting `parent[1] = 2` directly without finding roots would detach `1` from `0` and split the `{0, 1}` group (whereas `parent[2] = 1` still lets `find(2)` walk `2 -> 1 -> 0`, though it builds a deeper chain). Connecting roots keeps the tree valid.

In the final optimized version, **path compression** (`parent[x] = find(parent, parent[x])`) and **union by rank** (attaching the shorter tree under the taller root) keep each operation in amortized `O(α(n))`—nearly constant time.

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

The parent starts as `[0, 1, 2, 3]`, and the parts are `4`.
After `0-1` the parent of `1` is `0`, and the parts are `3`.
After `2-3` the parent of `3` is `2`, and the parts are `2`.
After `1-2`, find walks `1` to `0` and the parent of `2` becomes `0`, so the parts are `1`.
Find on `3` now walks from `2` to `0`.
The second line is `1`.
`SameRoot` prints `0` on parent `[0, 0, 2, 3]`, because `2` is a different root.
`UnionOptimized` runs the same three unions with `rank` starting at `[0, 0, 0, 0]`: `0-1` increments `rank[0]` to `1`, `2-3` increments `rank[2]` to `1`, and `1-2` attaches root `2` under `0` (making `rank[0] = 2`), printing `1` and `1` while path compression flattens `parent[3]` to `0` on `find(parent, 3)`.

## Common mistakes

- Assuming every unite drops a component. A unite on the same root drops `0`.
- Treating find as a direct index in the parent array. Find walks to the root.
- Calling `1` a time. The first line is a component count. The second line is a same-root flag.
- Using plain `find` without path compression or union by rank on large inputs (which can degrade to `O(n)` per `find`), instead of `UnionOptimized` with path compression and rank (`O(α(n))` amortized).

## Summary

- **Groups.** Union-find groups items and uses one root to say two items share a group.
- **Parts.** After the unions `0-1`, `2-3`, and `1-2`, the print is `1`.
- **Same root.** Find on `0` and find on `3` both reach `0`, so the second line is `1`.
- **Repeat.** A second unite on the same root does not drop the parts (`0`).
- **Optimized DSU.** `UnionOptimized` adds path compression and union by rank so `find` and `unite` run in `O(α(n))` amortized time.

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

3. On a new input `n = 5` with unions `0-1`, `1-2`, and `3-4`, how many components remain, and is `find(0) == find(4)` true?

:::answer
`2` components remain (`{0, 1, 2}` and `{3, 4}`), and `find(0) == find(4)` is false (`0`) because `0` and `4` are in different groups.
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
`find` walks the `parent` chain until `parent[x] == x`. In the basic `UnionCount` demo, `find` walks without compression (`3 -> 2 -> 0`) so the raw array is easy to trace; in `UnionOptimized`, `find` uses path compression (`parent[x] = find(parent, parent[x])`) and `unite` uses union by rank so every node flattens toward the root.
:::

:::qa
Why does a unite on the same root not drop the parts?
---
The two items are already in one group. Unite returns `0`. `SameRoot` is a small form of the same idea: `0` and `2` are apart, so the print is `0`. The count drops only on a new join.
:::

:::qa
What complexity should you assume?
---
In the unoptimized loop (`UnionCount`), a single `find` can take `O(n)` on a tall chain. `UnionOptimized` adds path compression and union by rank, bringing each `find` and `unite` down to `O(α(n))` amortized time (nearly constant), while brute force scans the whole list on every query.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag.

1. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) — Medium
2. [Redundant Connection](https://leetcode.com/problems/redundant-connection/) — Medium
3. [Accounts Merge](https://leetcode.com/problems/accounts-merge/) — Medium
4. [Number of Operations to Make Network Connected](https://leetcode.com/problems/number-of-operations-to-make-network-connected/) — Medium
5. [Most Stones Removed with Same Row or Column](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/) — Medium
6. [Number of Provinces](https://www.geeksforgeeks.org/problems/number-of-provinces/1) — Medium
