---
title: Union-find
slug: union-find
section: dsa
description: Four desks. Three unions leave one component.
tags: [union-find, components, parent]
code: java
---

## Why it matters

Whether two desks are in one group is not an ordering question. Union-find answers it. Where you'll see this in a real job: two students join the same project group, and a third stays apart until someone connects them. In this lesson there are four desks. After the unions `0-1`, `2-3`, and `1-2` there is `1` component, and `0` and `3` share a root, so the second print is `1`.

## Definition

Union-find keeps a parent for each item. Find walks the parent until the item is its own parent. Unite joins two roots. When the roots differ, the component count drops by one.

Think of hostel rooms. Rooms `0` and `1` are one group. Rooms `2` and `3` are another. Then `1` and `2` meet, and all four are one group.

## Example

Brute force scans the whole graph for every pair. A better BFS on an adjacency list can count components. Union-find is the optimal choice here when you only join and ask, and you do not walk the whole graph again. This program has no path compression. Find walks the parent directly.


Count it again, out loud. Say the input, then the unit, then the operation. This is a lesson assumption. It is not a company's graph. Change an input and the print changes. Do not paste the old number onto the new input. In an interview, say the formula. Name the box. Do not leave a generic step. Do not add a node count and an edge count on one line. Each printed line answers a different question. The first line and the second line are separate.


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


After three unions the parts are `1`. The second line is `1`, so `0` and `3` share a root.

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


`SameRoot` shows only `0` and `1` joined. `2` stays apart, so the print is `0`.

## Dry run

The parent array starts as `[0, 1, 2, 3]` and the parts are `4`. Unite `0` and `1`: the roots differ, the parent of `1` becomes `0`, and the parts are `3`. Unite `2` and `3`: the parent of `3` becomes `2`, and the parts are `2`. Unite `1` and `2`: find on `1` reaches parent `0`, and find on `2` stays at `2`. The roots differ, so the parent of `2` becomes `0` and the parts are `1`. Find on `3` walks from parent `2` to `0`. Both roots are `0`, so the second line is `1`. In SameRoot the parent array is `[0, 0, 2, 3]`, and `0` and `2` differ.

Say the parent after each unite. It starts as `[0, 1, 2, 3]`. After `0-1` the parent of `1` is `0` and the parts are `3`. After `2-3` the parent of `3` is `2` and the parts are `2`. After `1-2`, find walks `1` to `0` and the parent of `2` becomes `0`, so the parts are `1`. Find on `3` now walks from `2` to `0`. The second line is that match. Joining `0-1` a second time leaves the parts at `1`, because the root is already the same. `SameRoot` shows the same stop in a short line: the parent of `2` is `2`, the parent of `0` is `0`, and the print is `0`. Picture the four desks as four mess lines. Each line starts alone. `0` and `1` meet and three lines remain. `2` and `3` meet and two lines remain. `1` and `2` meet and one line remains. Find then asks which line holds `3`. It walks through `2` and reaches `0`. That is why `0` and `3` are together. Path compression could shorten that walk, and this file leaves the parent as the unite wrote it. You can trace the array with a finger. There is no rank either, so the new root always points at the earlier root. If you made `2` the parent of `3` the other way, find would still meet at one root, and the trace of the array would change. This file's trace is `3` to `2` to `0`. Keep that trace.

## Common mistakes

- Assuming unite always drops a component. A unite on the same root drops nothing.
- Treating find as an array index. Find walks to the root.
- Calling `1` a time. It is a component count, then a same-root flag.
- Assuming path compression is in this program. The loop walks the parent directly.

## Summary

- **Parent.** Each desk walks to its root.
- **Parts.** After three unions the print is `1`.
- **Same root.** `0` and `3` meet, so the second line is `1`.
- **Apart.** If only `0-1` is joined, `2` stays apart and the print is `0`.
- **Same-root unite.** Joining them again does not drop the parts.

Graph order is a different chapter. The question here is only the group.

## Practice

1. How many components remain after the three unions?

:::answer
`1`. Four desks start. Each different-root unite removes one component. `0-1`, `2-3`, and `1-2` remove three. `4 - 3 = 1`.
:::

2. If only `0` and `1` are joined, do `0` and `2` share a root?

:::answer
No. The print is `0`. `SameRoot` shows the parent array `[0, 0, 2, 3]`. `2` is still its own root.
:::

3. What does a second unite on the same root do?

:::answer
It returns `0` and the parts do not drop. Find sees one root for both items. The component count stays where it was.
:::

## Interview Q&A

:::qa
When is union-find different from BFS?
---
When you walk the whole graph once, BFS is a fit. When edges arrive one by one and you keep asking whether two items are already joined, union-find is the cheaper question. In this lesson three unions leave one component. No order is required.
:::

:::qa
What does UnionCount print?
---
The first line is `1`, the remaining components. The second line is `1`, because find on `0` and find on `3` meet at one root. There were `4` desks. Each successful unite removes one component. This is not the size of a company's social graph.
:::

:::qa
What does find do?
---
It walks the parent until `parent[x] == x`. This program has no path compression. The parent of `3` is `2` and the parent of `2` is `0`, so find on `3` returns the root `0`. Rank is not in this file either.
:::

:::qa
Why does a same-root unite not drop the parts?
---
The two items are already in one group. Unite returns `0`. `SameRoot` is the small form of that idea: `0` and `2` are apart, so the print is `0`, and the print would be `1` if they were joined. The count falls only on a new join.
:::

:::qa
What complexity should you assume?
---
With this walking find, one find can take O(n) when the chain is long. Unite is two finds. In practice, path compression and rank make it nearly constant. Those optimizations are not here, so the parent array can be traced by hand. Brute force scans the whole list on every question.
:::

## Problems

Solve these yourself. Open the statement, build it, then look at the tag.

1. [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) — Medium
2. [Redundant Connection](https://leetcode.com/problems/redundant-connection/) — Medium
3. [Accounts Merge](https://leetcode.com/problems/accounts-merge/) — Medium
4. [Number of Operations to Make Network Connected](https://leetcode.com/problems/number-of-operations-to-make-network-connected/) — Medium
5. [Most Stones Removed with Same Row or Column](https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/) — Medium
6. [Number of Provinces](https://www.geeksforgeeks.org/problems/number-of-provinces/1) — Medium
