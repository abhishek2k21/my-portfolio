---
title: Dynamic Programming
slug: dynamic-programming
section: dsa
description: Stairs memo and tabulation, a tiny 0/1 knapsack, and Kadane.
tags: [dp, knapsack, stairs]
---

## Introduction

The plain meaning of dynamic programming is this: a larger answer is built from smaller answers, and that same smaller answer is asked for again and again. You compute it once and keep it. The next time you do not run the tree again. The place you keep it can be one variable, or it can be an array.

Abhishek, you have already seen recursion. There a method called itself on a smaller input. The stair question also has a smaller input: the number of ways to reach `n` stairs is the sum of the ways for `n - 1` and the ways for `n - 2`. The difference is that the code in this chapter does not build that tree. It slides two numbers forward. The second program is a small knapsack. The best value for each capacity sits in an `int` array.

Two numbers in this chapter are worth keeping. The value of `ways(4)` is `5`. The value of `ways(2)` is `2`. The knapsack has two items. The first has weight `2` and value `3`. The second has weight `3` and value `4`. The capacity is `5`. The best value is `7`, because both items fit together. The output is below. Add it by hand first, then match it with the print.

The name dynamic programming is long. The work is not long. Write the smaller answer, use it again, and run the loop in the direction that does not spoil the older answer. In the knapsack that direction is right to left. The reason for that direction, with the numbers, is in section 3.

## 1. Reuse a smaller answer

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: search chhota jawab ek baar nikal kar rakhta hai, taaki wahi hisaab dobara na chale.
en: IRCTC stores a smaller answer and reuse it instead of computing it again. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Reuse the answer
subtitle: Like IRCTC reading a smaller answer again
nodes: Ask | Store | Read
captions: overlap | save | reuse
pill: ok | ready
step: 1. Same question | The smaller answer comes back in several branches | focus: 0
step: 3. Read it | A number written once is not computed again next time | focus: 2
step: 2. Store | In "Reuse the answer", Store sits between Ask and Read. The note "save" is what you check on this stop: Store means save at this moment. | focus: 1
:::

### 1.1 Overlap

:::steps
title: Overlap
subtitle: Like a worked trace of Overlap
nodes: n | n - 1 | n - 2 | ways(4)
captions: start | check | result | edge
pill: ok | trace
step: 1. n | Overlap means the same smaller question comes back in many branches. | focus: 0
step: 2. n - 1 | The last step that reaches stairs is either one stair or two stairs. | focus: 1
step: 3. n - 2 | Before a one-stair step you were at n - 1. | focus: 2
step: 4. ways(4) | Before a two-stair step you were at n - 2. | focus: 3
:::

Overlap means the same smaller question comes back in many branches. Think about the stairs. The last step that reaches `n` stairs is either one stair or two stairs. Before a one-stair step you were at `n - 1`. Before a two-stair step you were at `n - 2`. The two groups are different, because the last step is different. That is why their counts are added.

`ways(4)` needs `ways(3)` and `ways(2)`. `ways(3)` itself needs `ways(2)` and `ways(1)`. `ways(2)` was asked for in two places. Once directly for `ways(4)`, and once inside `ways(3)`. That is the overlap. With two stairs this repeat looks small. As soon as `n` grows, that same `ways(2)` will come back in a hundred branches if you compute it with recursion every time.

The recursion tree does not give a wrong answer. It does the same addition again and again. The decision in dynamic programming is: do not compute the same addition a second time. Read the number that has already been found once. In the stairs that number lives in two variables. In the knapsack that number lives in `dp[c]`, where `c` is the capacity.

One more picture. You ask for a copy of a bill, and every counter calculates that same copy again. Keep the total from the first time, and show it at the next counter. Overlap is when the bill total is the same at many counters. Storing it is the next step.

### 1.2 Store it

Storing means keeping the smaller answer under some name, so the next call can read it. If there is an array, the index is the name of that smaller question. `dp[5]` can mean the best value for capacity `5`. If there are two variables, their names are the previous two stair counts.

In Java, `new int[cap + 1]` builds an array that holds `0` in every slot. That is the default. The knapsack starts from this zero, because no item has been seen yet and the value is zero. A later loop updates this array. The old zero stays until some item gives a better value at that capacity.

The stair code does not build an array. It needs only the two previous answers, not the whole history. `a` is the older one, and `b` is the newer one. The new sum is `a + b`. Then `a` moves into the place where `b` was, and `b` becomes the new sum. Two boxes slide forward. Memory stays small, and a small case such as `n = 4` can be walked by hand.

While you store, this question matters: the number I am reading, which round does it belong to? In the stairs, `a` and `b` are always the answers of the two steps before the current step. In the knapsack, whether `dp[c - weight]` has already been updated by this item is told by the direction of the loop. The wrong direction adds the same item twice. The right direction reads the answer from the previous items. That is the whole job of section 3.2.

## 2. Stairs

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: chhota planner seedhiyon ke do pichle jawab jod kar agla count nikalta hai.
en: Uber adds the two previous stair counts to get the next one. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Stair counts
subtitle: Like Uber adding the two previous stair counts
nodes: One | Two | Next
captions: earlier | previous | sum
pill: ok | ready
step: 2. Two older counts | The value of ways(1) is 1 and the value of ways(2) is 2 | focus: 1
step: 2. Add them | ways(4) is the sum of those two previous counts, and the value is 5 | focus: 1
step: 1. One | In "Stair counts", One is the first stop, before Two. The note "earlier" is what you check on this stop: One means earlier at this moment. | focus: 0
step: 3. Next | In "Stair counts", Next is the last stop, after Two. The note "sum" is what you check on this stop: Next means sum at this moment. | focus: 2
:::

### 2.1 One step or two

:::steps
title: One step or two
subtitle: Like a worked trace of One step or two
nodes: n | 1 | 2 | ways(1)
captions: start | check | result | edge
pill: ok | trace
step: 1. n | The stairs stand in one line. | focus: 0
step: 2. 1 | One step climbs one stair. | focus: 1
step: 3. 2 | The other step climbs two stairs. | focus: 2
step: 4. ways(1) | You must reach from zero. | focus: 3
:::

The stairs stand in one line. One step climbs one stair. The other step climbs two stairs. You must reach `n` from zero. Order matters. `1` then `2` is a different path from `2` then `1`.

`ways(1)` is one. Only a single step. In the code, when `n <= 2` the method returns `n` directly, so the value of `ways(1)` is `1`. `ways(2)` has two ways. Two single steps: `1+1`. Or one double step: `2`. So the return value is `2`. These two numbers are the start of the later loop.

`ways(3)` is the sum of those two. If the last step is single, the paths before it are `ways(2)`. If the last step is double, the path before it is `ways(1)`. `2 + 1 = 3`. The three paths are: `1+1+1`, `1+2`, and `2+1`.

`ways(4)` means `ways(3) + ways(2)`. `3 + 2 = 5`. The five paths are these.

`1+1+1+1`

`1+1+2`

`1+2+1`

`2+1+1`

`2+2`

None of these paths is repeated. `2+2` appears once. `1+1+2` and `2+1+1` are different because the double step is in a different place. The count is five, so `ways(4)` prints `5`.

These numbers are `1, 2, 3, 5`. Each number is the sum of the previous two. You do not have to call this Fibonacci. Here the meaning is the number of ways up the stairs. Before you apply a formula from memory, write this list for `n = 4` yourself. The list and the return value of the code should match.

### 2.2 Two variables

There is no need to keep the whole array, because the new step needs only the two previous numbers. The code starts with `a = 1` and `b = 2`. These are `ways(1)` and `ways(2)`. The loop runs from `i = 3` to `i = n`.

On each turn, `c = a + b`. `c` is the answer for the current `i`. Then `a = b` and `b = c`. The old `a` goes away, because the next stair does not need it. The new pair becomes `n - 2` and `n - 1` for the next stair.

Here is the trace for `ways(4)`. Start with `a = 1`, `b = 2`. At `i = 3`: `c = 3`, then `a = 2`, `b = 3`. At `i = 4`: `c = 5`, then `a = 3`, `b = 5`. The loop ends. The method returns `b`, which is `5`.

`ways(2)` never enters the loop. `n <= 2` is true, and the method returns `2` at once. `main` first prints `ways(4)`, then `ways(2)`. The two lines are `5` and `2`.

```java ClimbStairs.java run
public class ClimbStairs {
    static int ways(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(ways(4));
        System.out.println(ways(2));
    }
}
```

**Expected output**

```output
5
2
```

`int a = 1, b = 2` declares two variables on one line. Both are `int`. `c` is inside the loop, so each turn builds a new local variable. `a` and `b` are outside the loop, so they keep sliding. The return is `b`, not `c`, because `c` lives only inside the loop block. The last sum has already been copied into `b`.

If someone asks for `n = 5`, one more turn runs. From `a = 3` and `b = 5`, `c = 8`, and `b` becomes `8`. There will be eight paths. The code stays the same. The loop simply goes around once more. In the assignment you will get this eight from the variables. Writing the list is optional.

## 3. Knapsack

:::company
name: Google Maps
hi: Google Maps ka cart budget ke andar items ka best value rakhta hai. Item poora lo ya chhodo. Yeh khule mein dikhta hai: koi jagah search karta hai aur map route dikhata hai.
en: Google Maps fills a cart up to a budget and keep the best value. Take a whole item or leave it. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Cart and budget
subtitle: Like Google Maps filling a cart up to a budget
nodes: Item | Budget | Value
captions: once | capacity | best
pill: ok | ready
step: 1. Both items | Weights 2 and 3 fit inside capacity 5 | focus: 0
step: 2. Best value | Values 3 and 4 together make the last slot 7 | focus: 1
step: 3. Value | In "Cart and budget", Value is the last stop, after Budget. The note "best" is what you check on this stop: Value means best at this moment. | focus: 2
:::

### 3.1 Weight and value

:::steps
title: Weight and value
subtitle: Like a worked trace of Weight and value
nodes: 5 | 2 | 3 | 4
captions: start | check | result | edge
pill: ok | trace
step: 1. 5 | The weight of an item takes space in the bag. | focus: 0
step: 2. 2 | The value of an item is the benefit you want to keep. | focus: 1
step: 3. 3 | In this demo the capacity of the bag is 5. | focus: 2
step: 4. 4 | The first has weight 2 and value 3. | focus: 3
:::

A knapsack is a bag. The weight of an item takes space in the bag. The value of an item is the benefit you want to keep. In this demo the capacity of the bag is `5`. There are two items. The first has weight `2` and value `3`. The second has weight `3` and value `4`. A fraction of an item is not allowed. Take the whole item, or leave it. This is called 0/1 knapsack. `0` means leave it. `1` means take it once. The same item does not go in twice.

Write the four choices by hand.

Take nothing. Weight `0`, value `0`.

Only the first. Weight `2`, value `3`. It fits in capacity `5`.

Only the second. Weight `3`, value `4`. This fits too.

Both. Weight `2 + 3 = 5`, value `3 + 4 = 7`. The weight equals the capacity, so it fits.

The best value is `7`. The code will keep this in `dp[5]`. A number larger than `7` is not possible on this input, because there is no third item and an item cannot be taken twice.

The length of `dp` is `cap + 1`, which is `6`. The index runs from `0` to `5`. `dp[c]` means: from the items seen so far, what is the best value at capacity `c`? At the start every index is `0`. `dp[0]` always stays `0`. At capacity zero no item fits.

The outer loop is over items. `i = 0` is the first item, and `i = 1` is the second. The inner loop is over capacity. That is the topic of the next subsection, because its direction is what protects 0/1. Remember this much here: `take = dp[c - w[i]] + v[i]`. The best value of the smaller capacity, plus the value of this item. If this is larger than `dp[c]`, only then does `dp[c]` change. If it is smaller, the old value stays. The old value is the answer that says "leave this item out."

### 3.2 Loop capacity from the right

The inner loop is this: `for (int c = cap; c >= w[i]; c--)`. Capacity starts at `5` and falls down to the weight. The first item has weight `2`, so the values of `c` are `5, 4, 3, 2`. `c = 1` and `c = 0` never run for this item, because the item does not fit there.

The first item has value `3` and weight `2`. At every step `dp[c - 2]` is still `0`.

At `c = 5`: take is `0 + 3 = 3`. `dp[5]` becomes `3`.

At `c = 4`: take is `3`. `dp[4]` becomes `3`.

At `c = 3`: take is `3`. `dp[3]` becomes `3`.

At `c = 2`: take is `3`. `dp[2]` becomes `3`.

The array is now this: `0` at index `0` and `1`, and `3` from index `2` through `5`. There is one item, and it was taken once. At capacity `4` the value is not `6`. `6` would appear if the same item were added twice. The backward loop did not do that.

The second item has weight `3` and value `4`. The loop runs `c = 5, 4, 3`.

At `c = 5`: `dp[2] + 4 = 3 + 4 = 7`. `7` is larger than the `3` in `dp[5]`, so `dp[5] = 7`. These are both items. `dp[2]` is the value of the first item. Plus `4` is the second item. The weight is `2 + 3 = 5`.

At `c = 4`: `dp[1] + 4 = 4`. `dp[1]` is zero, because the first item does not fit in capacity `1`. `4` is larger than the old `3`, so `dp[4] = 4`. Both items do not fit in capacity `4`, because their weight is `5`. Only the second item is better.

At `c = 3`: `dp[0] + 4 = 4`. `dp[3]` becomes `4`.

`dp[2]` is not updated in this loop, because `c` only goes down to `3`. The `3` from the first item stays there. The final array is: `0, 0, 3, 4, 4, 7`. The print is `dp[5]`, which is `7`.

| cap | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| start | 0 | 0 | 0 | 0 | 0 | 0 |
| after first item | 0 | 0 | 3 | 3 | 3 | 3 |
| after second item | 0 | 0 | 3 | 4 | 4 | 7 |

Now think about that same first item, weight `2` and value `3`, and reverse the loop, left to right, up to capacity `4`. At `c = 2`, `dp[2] = 3`. When `c = 4` arrives, `dp[2]` has already changed in this same round. `take = 3 + 3 = 6`. `6` means the same item twice. That is wrong in a 0/1 knapsack. When you walk from right to left, `c = 4` comes first. At that moment `dp[2]` is still the old `0`. Take is `3`. The item is written once.

Backward is safe because `dp[c - weight]` is a smaller index. The smaller index will be visited later in this round. Until the larger index reads it, the smaller index is still the answer from the previous items. The new number for this item has not been written there yet. When the next item arrives, the array will walk from right to left again, and by then this new number will have become "the previous item."

> Remember this: the capacity loop runs from right to left, so that `dp[c - weight]` has not yet been updated by this item. Otherwise the same item gets added twice.

```java KnapsackDemo.java run
public class KnapsackDemo {
    public static void main(String[] args) {
        // lesson sample
        int[] w = {2, 3};
        int[] v = {3, 4};
        int cap = 5;
        int[] dp = new int[cap + 1];
        for (int i = 0; i < w.length; i++) {
            for (int c = cap; c >= w[i]; c--) {
                int take = dp[c - w[i]] + v[i];
                if (take > dp[c]) dp[c] = take;
            }
        }
        System.out.println(dp[5]);
    }
}
```

**Expected output**

```output
7
```

`if (take > dp[c])` writes only when taking is better. If the values are equal, the old number stays. This input has no equal case. Together the two items make `7`, which is larger than `3` from the first item alone and larger than `4` from the second item alone. `main` prints only `dp[5]`. The array in the middle is not printed. Read it from the table above.

If the capacity were `4`, the best would be `4`, only the second item. Both do not fit. You can see that from the table without changing the code. If the capacity changes, the length of `dp` changes, and the right-to-left rule stays the same.

## 4. Memoization and tabulation

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: ek chhota jawab pehli baar nikal kar rakhta hai, taaki wahi sawal agli branch mein dobara na chale.
en: Zomato computes a small answer once and keep it, so the same question does not run again on the next branch. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Save the small answer
subtitle: Like Zomato storing a small answer and reading it back
nodes: Ask n | Memo | Table | Read
captions: top-down | saved | bottom-up | same 5
pill: ok | two styles
step: 1. Ask | ways(4) asks for the smaller 3 and 2 | focus: 0
step: 2. Memo | A number written once is not computed again | focus: 1
step: 3. Table | A loop fills the array from 1 up to n | focus: 2
step: 4. Read | Both styles give 5 for ways(4) | focus: 3
:::

The stairs code above is already bottom-up, with two variables. The new part of this section is two names. Memoization is top-down: recursion calls the smaller problem, and writes the answer into an array. Tabulation is bottom-up: a loop fills a table from the small index to the large index. Both answers should match. The difference is the order, and the difference is the stack.

### 4.1 Top-down on the stairs

:::steps
title: Top-down on the stairs
subtitle: Like a worked trace of Top-down on the stairs
nodes: ways(4) | ways(3) | ways(2) | ways(1)
captions: start | check | result | edge
pill: ok | trace
step: 1. ways(4) | Without memory, runs separately in two branches. | focus: 0
step: 2. ways(3) | On a small that stays hidden. | focus: 1
step: 3. ways(2) | A large asks the same small question again and again. | focus: 2
step: 4. ways(1) | A memo array stops that repeat. | focus: 3
:::

`ways(4)` needs `ways(3)` and `ways(2)`. `ways(3)` needs `ways(2)` and `ways(1)`. Without memory, `ways(2)` runs separately in two branches. On a small `n` that stays hidden. A large `n` asks the same small question again and again. A memo array stops that repeat.

`memo[n] != 0` means this slot is already filled. Stair answers start at `1`, and zero is not a valid answer, so zero can mean "still empty". `ways(1)` and `ways(2)` return `1` and `2` directly. They do not need the memo. On `ways(4)` the method first calls `ways(3)`. `ways(3)` writes `ways(2) + ways(1)`, which is `2 + 1 = 3`, and `memo[3] = 3`. Then `ways(4)` adds `ways(2)`. `memo[4] = 3 + 2 = 5`. If another branch asks for `ways(3)`, the array returns `3`. A second recursion does not run.

The time is `O(n)`, because each index is computed once. Without the memo this same recursion makes about `O(2^n)` calls, in the Fibonacci shape. The space is in two places: the `memo` array is `O(n)`, and the recursion stack is `O(n)` deep, because the first branch walks from `n` down to `1` before any return. Top-down asks for a stack. On `n = 4` the stack is short. On a large `n`, keep stack overflow in mind.

### 4.2 Bottom-up, and the knapsack memo

Bottom-up reverses the order. First write `dp[1] = 1` and `dp[2] = 2`. Then the loop from `i = 3` to `n` sets `dp[i] = dp[i - 1] + dp[i - 2]`. When `i` arrives, both smaller answers are already in the table. There is no recursion. `ways(4)` is `5` again. `ways(5)` is one more step: `5 + 3 = 8`. The program prints three lines, `5`, `5`, and `8`. The first is top-down, the second is bottom-up `4`, and the third is bottom-up `5`.

The table's space is `O(n)`. The two variables from the earlier section fold this table into `O(1)` space, because only the two previous numbers are required. Memoization does not get those two variables for free, because recursion keeps the middle calls on the stack. When you only need the final answer and a loop can walk the order, tabulation uses less stack.

The knapsack memo has two dimensions. `memo[i][c]` means: from item `i` onward, the best value at capacity `c`. `-1` means an empty slot, because the value `0` can be a real answer. Do not treat zero as "empty". That is why the array is filled with `-1` first.

`go(0, 5)` looks at two roads. Skip item `0`: `go(1, 5)`. Take item `0`, because weight `2` fits in capacity `5`: value `3` plus `go(1, 3)`. Item `1` has weight `3` and value `4`. `go(1, 5)` can take it, `4 + go(2, 2)`. `i == 2` is the base and returns `0`, so that road is `4`. `go(1, 3)` can also take item `1`, which is `4` again. Together with item `0` that is `3 + 4 = 7`. The skip road's `4` is smaller. The best is `7`, the same `dp[5]` the earlier section computed bottom-up.

The calls overlap. `memo` stores each of them once. There are `n` items and a capacity `W`. The distinct states are `n * (W + 1)`. The time is `O(nW)`. The space is `O(nW)` for the memo, plus a recursion stack of `O(n)`. The earlier bottom-up folds onto one array of `O(W)`, and the right-to-left loop stops an item from being taken twice. Both styles give the same `7`. In an interview, say: top-down is recursion plus a memo, bottom-up is a loop plus a table. The answer is the same. The bill is different.

```java StairsMemo.java run
public class StairsMemo {
    static int topDown(int n, int[] memo) {
        // 0 means this step is not filled yet; stair answers start at 1
        if (n <= 2) return n;
        if (memo[n] != 0) return memo[n];
        memo[n] = topDown(n - 1, memo) + topDown(n - 2, memo);
        return memo[n];
    }
    static int bottomUp(int n) {
        if (n <= 2) return n;
        int[] dp = new int[n + 1];
        dp[1] = 1;
        dp[2] = 2;
        for (int i = 3; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
        return dp[n];
    }
    public static void main(String[] args) {
        int n = 4;
        System.out.println(topDown(n, new int[n + 1]));
        System.out.println(bottomUp(n));
        System.out.println(bottomUp(5));
    }
}
```

**Expected output**

```output
5
5
8
```

```java KnapsackMemo.java run
import java.util.Arrays;
public class KnapsackMemo {
    static int go(int i, int c, int[] w, int[] v, int[][] memo) {
        if (i == w.length || c == 0) return 0;
        if (memo[i][c] != -1) return memo[i][c];
        int skip = go(i + 1, c, w, v, memo);
        int take = 0;
        if (w[i] <= c) take = v[i] + go(i + 1, c - w[i], w, v, memo);
        memo[i][c] = Math.max(skip, take);
        return memo[i][c];
    }
    public static void main(String[] args) {
        // -1 marks an empty slot because 0 is a real value
        int[] w = {2, 3};
        int[] v = {3, 4};
        int cap = 5;
        int[][] memo = new int[w.length][cap + 1];
        for (int[] row : memo) Arrays.fill(row, -1);
        System.out.println(go(0, cap, w, v, memo));
    }
}
```

**Expected output**

```output
7
```

One edge case: a capacity of `0` returns `0` at once. Even if items remain, the bag is empty. A second edge: when the weight is larger than the capacity, only the skip runs. The `take` branch stays closed. A third edge: do not fill the memo with `0` when `0` is a valid answer. On a knapsack that mistake turns an old call into a new call.

## 5. Kadane, the third classic

:::company
name: Swiggy
hi: Swiggy roz ke profit ki line se sabse bada lagatar hissa nikal hai. Yeh ek chhota DP hai jo sirf do numbers rakhta hai. Yeh khule mein dikhta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai.
en: Swiggy keeps the best consecutive stretch of daily profit. That is a small DP that stores only two numbers. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: One choice at each day
subtitle: Like Swiggy choosing the old sum or a fresh start each day
nodes: Day -2 | Restart 1 | Window 6 | Best 6
captions: start | drop the past | 4 to 1 | stays
pill: ok | O(n)
step: 1. Start | The first day -2 is both the best and the current sum | focus: 0
step: 2. Restart | 1 alone is better than joining it to -2 | focus: 1
step: 3. Window | The sum of 4, -1, 2 and 1 is 6 | focus: 2
step: 4. Best | After -5 the best still stays at 6 | focus: 3
:::

### 5.1 The choice at each index

:::steps
title: The choice at each index
subtitle: Like a worked trace of The choice at each index
nodes: i | -2, 1, -3, 4, -1, 2, 1, -5,  | 4, -1, 2, 1 | 6
captions: start | check | result | edge
pill: ok | trace
step: 1. i | Kadane is the DP whose state is small. | focus: 0
step: 2. -2, 1, -3, 4, -1, 2, 1, -5, | At index there are two choices. | focus: 1
step: 3. 4, -1, 2, 1 | Add this element to the old stretch, or start a new stretch here. | focus: 2
step: 4. 6 | The old stretch is useful only when its sum is larger together with this element. | focus: 3
:::

Kadane is the DP whose state is small. At index `i` there are two choices. Add this element to the old stretch, or start a new stretch here. The old stretch is useful only when its sum is larger together with this element. On the sample `-2, 1, -3, 4, -1, 2, 1, -5, 4` the best window is `4, -1, 2, 1`, and the sum is `6`.

The same idea can be written top-down: let `best(i)` mean the best sum of a stretch that ends at index `i`. A formula `best(i) = a[i] + max(0, best(i - 1))` refuses to fall below zero, but that is wrong on an all-negative array, because at least one element is required. The code in this file keeps `Math.max(a[i], cur + a[i])`. The all-negative `-3, -1, -2` answers `-1`, not zero.

### 5.2 Why the space is O(1)

:::steps
title: Why the space is O(1)
subtitle: Like a worked trace of Why the space is O(1)
nodes: dp[i] | cur | best | O(n)
captions: start | check | result | edge
pill: ok | trace
step: 1. dp[i] | There is no need to keep a full table dp[i], because the next index only needs the previous cur. | focus: 0
step: 2. cur | Two variables, cur and best, are enough. | focus: 1
step: 3. best | It is the same fold as the two stair variables. | focus: 2
step: 4. O(n) | The difference is that Kadane keeps a max, and the stairs keep a sum. | focus: 3
:::

There is no need to keep a full table `dp[i]`, because the next index only needs the previous `cur`. Two variables, `cur` and `best`, are enough. The time is `O(n)`, one walk. The space is `O(1)`. It is the same fold as the two stair variables. The difference is that Kadane keeps a max, and the stairs keep a sum.

On an empty array, `a[0]` crashes. On one element the loop does not run, and that element is the best.

```java KadaneDemo.java run
public class KadaneDemo {
    static int maxSum(int[] a) {
        // cur is the stretch ending here; best never moves backward
        int best = a[0];
        int cur = a[0];
        for (int i = 1; i < a.length; i++) {
            cur = Math.max(a[i], cur + a[i]);
            best = Math.max(best, cur);
        }
        return best;
    }
    public static void main(String[] args) {
        System.out.println(maxSum(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
        System.out.println(maxSum(new int[]{-3, -1, -2}));
    }
}
```

**Expected output**

```output
6
-1
```

> Keep this: memoization reminds the recursion. Tabulation fills a table from the small index. The stairs give `5` either way. The knapsack memo gives `7`, in `O(nW)`. Kadane gives `6` in one walk, in `O(1)` space, and on an all-negative line it keeps the least bad element.

## Complexity

Stairs `ways(4)` is `5` and `ways(5)` is `8`. Recursion without memory reruns every branch, about `O(2^n)` calls. Memoization writes each index once, time `O(n)`, array `O(n)`, stack `O(n)`. Tabulation is the same `O(n)` time with `O(1)` extra stack and an array of `O(n)`. Two variables fold even the array into `O(1)` space, because only the two previous answers are required.

The knapsack has two items, weights `2` and `3`, values `3` and `4`, capacity `5`, best `7`. There are `n * (W + 1)` states. The memo is time `O(nW)` and space `O(nW)` plus a stack of `O(n)`. Bottom-up uses one array of `O(W)` space, time `O(nW)`, right to left so an item is not added twice. When `W` is huge this does not feel polynomial. It is called pseudo-polynomial.

Kadane on `-2, 1, -3, 4, -1, 2, 1, -5, 4` is `6`. Time is `O(n)` and space is `O(1)`. All-negative `-3, -1, -2` is `-1`. An empty array crashes. The naive every-subarray loop is `O(n^2)`.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Stairs, plain recursion | `O(2^n)` | `O(n)` | The same small question, again and again. On `n = 4` it stays hidden. |
| Stairs, memo top-down | `O(n)` | `O(n)` | Each index once. The stack is also `O(n)`. |
| Stairs, table or two variables | `O(n)` | `O(n) or O(1)` | The table is `O(n)` space. Two variables are `O(1)` space. |
| 0/1 knapsack memo | `O(nW)` | `O(nW)` | State `(item, capacity)`. `-1` is an empty slot. `0` is a valid value. |
| 0/1 knapsack one array | `O(nW)` | `O(W)` | Right to left. Left to right takes the item twice. |
| Kadane | `O(n)` | `O(1)` | One choice per index. All-negative keeps the least bad element. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/). Two variables are `O(n)` time and `O(1)` space. `n = 1` and `n = 2` are the bases.

:::answer
**Answer:** `ways(5)` is `8`. `ways(1)` is `1` and `ways(2)` is `2`.

`1` and `2` are the bases, so the loop does not run for them. `ways(3) = 2+1 = 3`, `ways(4) = 3+2 = 5`, and `ways(5) = 5+3 = 8`. The two variables `a` and `b` keep those previous answers instead of a full table.

```java Dsa20I1.java run
public class Dsa20I1 {
    static int ways(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // two variables keep ways(n-2) and ways(n-1)
        System.out.println(ways(5));
        System.out.println(ways(1));
        System.out.println(ways(2));
    }
}
```

**Expected output**

```output
8
1
2
```

**Time and space:** The loop is `O(n)` time. Two variables are `O(1)` space.

**Edges:** `n = 1` and `n = 2` return immediately. `n = 0` returns `0` in this code, and there are no stairs. A negative `n` would also return `n`, which is not a case here. If only one step size were allowed, this two-step sum would be the wrong recurrence.
:::

2. [House Robber](https://leetcode.com/problems/house-robber/). The previous two houses are `O(n)` time and `O(1)` space. Neighbours cannot both be taken. An empty array is `0`.

:::answer
**Answer:** The best for `[1, 2, 3, 1]` is `4`. An empty array is `0`.

House `1` stores `1`. House `2` stores `max(1, 2) = 2`. House `3` stores `max(2, 1+3) = 4`. The last `1` stores `max(4, 2+1) = 4`. Houses `1` and `3` are taken together. Neighbours `2` and `4` are not. An empty loop never runs, so `prev1` stays `0`.

```java Dsa20I2.java run
public class Dsa20I2 {
    static int rob(int[] a) {
        int prev2 = 0, prev1 = 0;
        for (int x : a) {
            int cur = Math.max(prev1, prev2 + x);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
    public static void main(String[] args) {
        // take this house plus the one before last, or skip it
        System.out.println(rob(new int[]{1, 2, 3, 1}));
        System.out.println(rob(new int[]{}));
    }
}
```

**Expected output**

```output
4
0
```

**Time and space:** One walk is `O(n)` time. The previous two houses are `O(1)` space.

**Edges:** An empty array is `0`. One house is that house's value. All zeros stay `0`. A negative loot is not in this problem, and the max would still drop it. Duplicate values do not break the neighbour rule.
:::

3. [Coin Change](https://leetcode.com/problems/coin-change/). Bottom-up is `O(amount * coins)`. Impossible returns `-1`. Amount `0` is `0` coins.

:::answer
**Answer:** Amount `11` takes `3` coins, `5+5+1`. Amount `0` takes `0` coins. A lone `2` cannot make `3`, so the result is `-1`.

`dp[0] = 0`. Two `5`s and one `1` pull `dp[11]` down to `3`. Amount `0` starts the inner loop at the coin, which is already past `0`, so `dp[0]` stays `0`. Coin `2` never lands on `3`, the sentinel `amount + 1` remains, and the print is `-1`.

```java Dsa20I3.java run
import java.util.Arrays;
public class Dsa20I3 {
    static int coin(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int coin : coins) {
            for (int x = coin; x <= amount; x++) {
                dp[x] = Math.min(dp[x], dp[x - coin] + 1);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
    public static void main(String[] args) {
        // left to right is correct here because a coin may be reused
        System.out.println(coin(new int[]{1, 2, 5}, 11));
        System.out.println(coin(new int[]{1}, 0));
        System.out.println(coin(new int[]{2}, 3));
    }
}
```

**Expected output**

```output
3
0
-1
```

**Time and space:** Bottom-up is `O(amount * coins)` time. The `dp` array is `O(amount)` space.

**Edges:** Amount `0` is always `0`. An empty coin list with amount `> 0` is `-1`. One coin that divides the amount uses count `amount / coin`. A duplicate coin does not improve the same `dp` a second time beyond the first copy.
:::

4. [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/). 0/1 knapsack is `O(n * sum/2)`. An odd total is false.

:::answer
**Answer:** `[1, 5, 11, 5]` is true. `[1, 2, 3, 5]` is false because the total `11` is odd.

The first total is `22`, half `11`. `11` is one side and `1+5+5` is the other. The second total `11` cannot break into two equal parts. The even case is a 0/1 knapsack on target `sum/2`, right to left so an item is not added twice.

```java Dsa20I4.java run
public class Dsa20I4 {
    static boolean can(int[] a) {
        int sum = 0;
        for (int x : a) sum += x;
        if ((sum & 1) == 1) return false;
        int t = sum / 2;
        boolean[] dp = new boolean[t + 1];
        dp[0] = true;
        for (int x : a) {
            for (int c = t; c >= x; c--) dp[c] = dp[c] || dp[c - x];
        }
        return dp[t];
    }
    public static void main(String[] args) {
        // odd totals cannot split; even totals use a 0/1 knapsack
        System.out.println(can(new int[]{1, 5, 11, 5}));
        System.out.println(can(new int[]{1, 2, 3, 5}));
    }
}
```

**Expected output**

```output
true
false
```

**Time and space:** Time is `O(n * sum/2)`. The boolean row is `O(sum/2)` space.

**Edges:** An empty array has total `0`, which is even, and `dp[0]` is true. One odd element is false. One even element such as `2` is still false, because the single item cannot sit on both sides. Duplicate values `5, 5` with target `5` are true. A negative number can flip the odd or even total.
:::

5. [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/). The DP is `O(n^2)`. The patience-tails version is `O(n log n)`.

:::answer
**Answer:** The length is `4`. One sequence is `2, 3, 7, 101`.

`10` and `9` start at length `1`. `2` is also `1`. `5` after `2` is `2`. `3` after `2` is `2`. `7` after `3` or `5` is `3`. `101` after that is `4`. `18` after `7` does not pass `4`, and it is smaller than `101`. The best is `4`.

```java Dsa20I5.java run
public class Dsa20I5 {
    static int lis(int[] a) {
        int n = a.length;
        int[] dp = new int[n];
        int best = 1;
        for (int i = 0; i < n; i++) {
            dp[i] = 1;
            for (int j = 0; j < i; j++) {
                if (a[j] < a[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
            }
            best = Math.max(best, dp[i]);
        }
        return best;
    }
    public static void main(String[] args) {
        // every earlier smaller value can extend by one
        System.out.println(lis(new int[]{10, 9, 2, 5, 3, 7, 101, 18}));
    }
}
```

**Expected output**

```output
4
```

**Time and space:** The two loops are `O(n^2)` time. The `dp` array is `O(n)` space. A patience-tails version can be `O(n log n)` time.

**Edges:** An empty array would wrongly keep `best = 1` in this code, so length `0` needs a separate guard. One element is `1`. A fully decreasing array is `1`. Duplicates do not extend the length because the test is strict `<`.
:::

6. [Unique Paths](https://leetcode.com/problems/unique-paths/). Grid DP is `O(m * n)`. You can fold it to one row of `O(n)` space.

:::answer
**Answer:** A grid of `3` rows and `2` columns has `3` paths.

Moves are only right or down. That is two downs and one right. The orders are down down right, down right down, and right down down. One row starts as `[1, 1]`. On the second row the right cell becomes `1+1 = 2`. On the third row it becomes `2+1 = 3`.

```java Dsa20I6.java run
import java.util.Arrays;
public class Dsa20I6 {
    static int paths(int m, int n) {
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        for (int r = 1; r < m; r++) {
            for (int c = 1; c < n; c++) dp[c] += dp[c - 1];
        }
        return dp[n - 1];
    }
    public static void main(String[] args) {
        // one row: each cell adds the left neighbour onto the cell above
        System.out.println(paths(3, 2));
    }
}
```

**Expected output**

```output
3
```

**Time and space:** The grid is `O(m * n)` time. One row is `O(n)` space.

**Edges:** A `1 by 1` grid has `1` path and no move. One row is only rights, still `1` path. If `m` or `n` is zero, there is no grid. Cells are not duplicated. Each cell is added once per row.
:::

7. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/). Kadane is `O(n)` and `O(1)`. Cover all-negative and one element.

:::answer
**Answer:** The best window `4, -1, 2, 1` sums to `6`. On the all-negative array `-3, -1, -2` the answer is `-1`, not zero.

Start at `-2`. `1` alone is better. `-3` breaks that `1`. `4` is a new start, then `-1`, `2`, and `1` add up to `6`. `-5` drops the current sum, and the best stays `6`. The final `4` alone does not beat `6`. On all negatives the least bad element is `-1`.

```java Dsa20I7.java run
public class Dsa20I7 {
    static int maxSum(int[] a) {
        int best = a[0];
        int cur = a[0];
        for (int i = 1; i < a.length; i++) {
            cur = Math.max(a[i], cur + a[i]);
            best = Math.max(best, cur);
        }
        return best;
    }
    public static void main(String[] args) {
        // restart when the running sum is worse than the element alone
        System.out.println(maxSum(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
        System.out.println(maxSum(new int[]{-3, -1, -2}));
    }
}
```

**Expected output**

```output
6
-1
```

**Time and space:** One walk is `O(n)` time. `cur` and `best` are `O(1)` space.

**Edges:** An empty array crashes on `a[0]`. One element is itself the best. Do not write zero for an all-negative array. Duplicate maximum values keep the first best until a larger one arrives.
:::

8. [Edit Distance](https://leetcode.com/problems/edit-distance/). Two strings are `O(n * m)` time and space. An empty string costs the length of the other.

:::answer
**Answer:** `cat` to `cut` is one replace, cost `1`. An empty string to `ab` is two inserts, cost `2`.

`c` matches, `a` and `u` differ, and `t` matches. Changing the middle letter is enough. The row for an empty first string is `0, 1, 2`, and the last cell is the length of the other string.

```java Dsa20I8.java run
public class Dsa20I8 {
    static int edit(String a, String b) {
        int n = a.length(), m = b.length();
        int[][] dp = new int[n + 1][m + 1];
        for (int i = 0; i <= n; i++) dp[i][0] = i;
        for (int j = 0; j <= m; j++) dp[0][j] = j;
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];
                else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
            }
        }
        return dp[n][m];
    }
    public static void main(String[] args) {
        // replace, delete, or insert, and an empty string costs the other length
        System.out.println(edit("cat", "cut"));
        System.out.println(edit("", "ab"));
    }
}
```

**Expected output**

```output
1
2
```

**Time and space:** Two strings are `O(n * m)` time and `O(n * m)` space.

**Edges:** Both empty is `0`. One empty string costs the length of the other. Equal strings cost `0`. Duplicate letters copy the diagonal when they match.
:::

## Summary

- **1. Reuse a smaller answer.** Overlap means the same smaller question comes back in many branches.
- **2. Stairs.** `1` then `2` is a different path from `2` then `1`.
- **3. Knapsack.** The weight of an item takes space in the bag.
- **4. Memoization and tabulation.** The stairs code above is already bottom-up, with two variables.
- **5. Kadane, the third classic.** Add this element to the old stretch, or start a new stretch here.
- memoization reminds the recursion. Tabulation fills a table from the small index. The stairs give `5` either way. The knapsack memo gives `7`, in `O(nW)`. Kadane gives `6` in one walk, in `O(1)` space, and on an all-negative line it keeps the least bad element.
## Practice Questions

1. What are the values of `ways(1)`, `ways(2)`, `ways(3)`, and `ways(4)`? Write the five paths for `ways(4)`.

:::answer
**Answer:** `ways(1) = 1`, `ways(2) = 2`, `ways(3) = 3`, and `ways(4) = 5`.

The five paths for `ways(4)` are `1+1+1+1`, `1+1+2`, `1+2+1`, `2+1+1`, and `2+2`. The three paths for `ways(3)` are `1+1+1`, `1+2`, and `2+1`. `3 + 2 = 5`. No path is listed twice. `1+1+2` and `2+1+1` differ.

```java Dsa20Q1.java run
public class Dsa20Q1 {
    static int ways(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // ways(4) is ways(3) + ways(2)
        System.out.println(ways(1));
        System.out.println(ways(2));
        System.out.println(ways(3));
        System.out.println(ways(4));
    }
}
```

**Expected output**

```output
1
2
3
5
```

**Time and space:** The loop through `n = 4` is `O(n)` time. Two variables are `O(1)` space.

**Edges:** `n = 1` is only `1`. `n = 2` is `1+1` and `2`. `n = 0` returns `0` in this function. A negative input returns `n` directly, which is not a stair case.
:::

2. In ClimbStairs, why are `a` and `b` equal to `1` and `2` at the start?

:::answer
**Answer:** `a = 1` and `b = 2` because those are `ways(1)` and `ways(2)`.

The loop starts at `i = 3`. The two base answers have to be in hand before the first pass. `a` is the older smaller one, and `b` is one stair ahead of it. At `i = 3`, `c = 1+2 = 3`, then `a` becomes `2` and `b` becomes `3`.

```java Dsa20Q2.java run
public class Dsa20Q2 {
    public static void main(String[] args) {
        // a is ways(1) and b is ways(2) before i starts at 3
        int a = 1;
        int b = 2;
        System.out.println(a);
        System.out.println(b);
    }
}
```

**Expected output**

```output
1
2
```

**Time and space:** The two assigns are `O(1)` time and `O(1)` space.

**Edges:** `n = 1` never reaches these variables. It returns `1` immediately. `n = 2` skips the loop too. Seed `a` with `0` and `ways(3)` becomes `2`, short of the three real paths. A negative seed would break the recurrence.
:::

3. Why does `ways(2)` never enter the loop?

:::answer
**Answer:** `ways(2)` does not enter the loop because `n <= 2` is true and the method returns `2` at once.

The loop would start at `i = 3`. `3 <= 2` is false, so the pass at `i = 3` never runs for `n = 2`. The returned value is `n` itself, which is `2`: two single steps, or one double step.

```java Dsa20Q3.java run
public class Dsa20Q3 {
    public static void main(String[] args) {
        // n <= 2 returns before i = 3
        int n = 2;
        System.out.println(3 <= n);
        System.out.println(n);
    }
}
```

**Expected output**

```output
false
2
```

**Time and space:** The base check is `O(1)` time and `O(1)` space.

**Edges:** `n = 1` returns through the same door, value `1`. `n = 3` fails the check and the loop runs once. `n = 0` also satisfies `<= 2` and returns `0`. A negative input returns before the loop as well.
:::

4. Two items, weights `2` and `3`, values `3` and `4`, capacity `5`. What is the value of only the first, only the second, and both?

:::answer
**Answer:** Only the first item is `3`, only the second is `4`, and both together are `7`.

The first weight `2` fits in capacity `5`, value `3`. The second weight `3` also fits, value `4`. Both weigh `2+3 = 5` and are worth `3+4 = 7`. That equals the capacity, so it is allowed. Taking nothing is value `0`.

```java Dsa20Q4.java run
public class Dsa20Q4 {
    public static void main(String[] args) {
        // first item, second item, then both, all fit in capacity 5
        int first = 3;
        int second = 4;
        int both = 3 + 4;
        System.out.println(first);
        System.out.println(second);
        System.out.println(both);
    }
}
```

**Expected output**

```output
3
4
7
```

**Time and space:** The three choices are `O(1)`. The knapsack table is `O(nW)` time and, in this demo, `O(W)` space.

**Edges:** Capacity `0` admits none of the three item choices, value `0`. Capacity `4` cannot hold both, so the best is `4`. One item removes the second-only and both choices. A negative value can turn the max around. A duplicate item is not taken twice in 0/1.
:::

5. After the first item, why is `dp[4]` not `6`?

:::answer
**Answer:** After the first item, `dp[4]` is `3`, not `6`. `6` appears only when that same item is added twice.

Right to left: at `c = 4`, `dp[2]` is still `0`, so the take is `0+3 = 3`. `c = 2` writes `3` later, and `dp[4]` does not read it again. Left to right: `c = 2` first sets `dp[2] = 3`, then `c = 4` computes `3+3 = 6`. One item is worth `3`. `6` is two copies.

```java Dsa20Q5.java run
public class Dsa20Q5 {
    static int backward(int cap) {
        int[] dp = new int[cap + 1];
        int w = 2, v = 3;
        for (int c = cap; c >= w; c--) dp[c] = dp[c - w] + v;
        return dp[4];
    }
    static int forward(int cap) {
        int[] dp = new int[cap + 1];
        int w = 2, v = 3;
        for (int c = w; c <= cap; c++) dp[c] = dp[c - w] + v;
        return dp[4];
    }
    public static void main(String[] args) {
        // right to left reads a still-zero dp[2]; left to right reads the new 3
        System.out.println(backward(5));
        System.out.println(forward(5));
    }
}
```

**Expected output**

```output
3
6
```

**Time and space:** One item's capacity loop is `O(W)` time and `O(W)` space.

**Edges:** Capacity `2` gives `3` in both directions, because there is no room for a second copy. Capacity `1` cannot hold the item, so `dp[1]` stays `0`. An empty item list leaves every slot `0`. A negative weight would break the loop direction.
:::

6. How does the second item use `dp[2]` at `c = 5`, and which two values add up to `7`?

:::answer
**Answer:** At `c = 5` the second item reads `dp[2] + 4`. The sum of `3` and `4` is `7`.

After the first item, `dp[2] = 3`, the value of weight `2`. The second item has weight `3` and value `4`. `2 + 3 = 5`, so capacity `5` looks at the smaller slot `dp[2]`. `3 + 4 = 7`, which is larger than the old `dp[5] = 3`, so `dp[5]` becomes `7`.

```java Dsa20Q6.java run
public class Dsa20Q6 {
    public static void main(String[] args) {
        // dp[2] still holds the first item when the second item reads it
        int[] dp = {0, 0, 3, 4, 4, 7};
        int fromFirst = dp[2];
        int second = 4;
        System.out.println(fromFirst);
        System.out.println(second);
        System.out.println(fromFirst + second);
    }
}
```

**Expected output**

```output
3
4
7
```

**Time and space:** One cell update is `O(1)`. The full table is `O(nW)` time and `O(W)` space.

**Edges:** If `dp[2]` were zero, only the second item `4` would remain. At capacity `4`, `dp[1] + 4 = 4`, and the first item does not fit there. Without the first item, `7` is never built. A negative value can pull `7` downward.
:::

7. How does a left-to-right loop add one item twice? Say the small example of weight `2` and value `3` in your own words.

:::answer
**Answer:** A left-to-right loop adds the weight `2` value `3` item twice. `dp[2]` becomes `3`, then `dp[4]` becomes `6`.

At `c = 2` the take is `dp[0] + 3 = 3`. At `c = 4` the same round reads that new `dp[2]`, `3 + 3 = 6`. `6` means two copies of the same item. That is wrong for 0/1. Right to left visits `c = 4` first, while `dp[2]` is still `0`, so the take is only `3`.

```java Dsa20Q7.java run
public class Dsa20Q7 {
    public static void main(String[] args) {
        // left to right sees the value this same item just wrote
        int[] dp = new int[5];
        int w = 2, v = 3;
        dp[2] = dp[0] + v;
        dp[4] = dp[2] + v;
        System.out.println(dp[2]);
        System.out.println(dp[4]);
    }
}
```

**Expected output**

```output
3
6
```

**Time and space:** The two cells are `O(1)`. The capacity loop is `O(W)` time and `O(W)` space.

**Edges:** Capacity `2` has no room for a second copy, so `dp[2]` stays `3`. Capacity `0` never runs the loop. One item with a backward loop does not build `6`. A second distinct item can also be added extra times by a forward loop.
:::

## Assignment

On paper, compute `ways(5)` from the same two variables. Start `a` and `b` at `1` and `2`. For `i = 3`, `i = 4`, and `i = 5`, write `c`, then the new `a`, then the new `b`. Call the final `b` the value of `ways(5)`. Then, in one sentence, write why `ways(5)` is the sum of the two previous answers.

After that, build the knapsack table again, capacity `5`, with the same two items. For each item, write the values of `c` in the order the loop runs: from the larger capacity to the smaller capacity. At each `c`, write the arithmetic for `take` and say whether `dp[c]` changed. The last line should have `dp[5]` equal to `7`. Separately, write four sentences: if the capacity loop moves from `2` toward `5`, why `dp[4]` can become `6` on the first item, and why that same slot stays `3` when the loop runs from right to left. Do not add a new Java file. The table and those four sentences are the assignment.

## Q&A

:::qa
What do overlap and store mean in dynamic programming?
---
Overlap means the same smaller question comes back in many places. In the stairs, `ways(4)` asks for `ways(2)` and `ways(3)` also asks for it. If you count with recursion every time, that same addition repeats. On a small `n` the answer stays correct and the work still grows.

Storing stops that repeat. Keep the value `2` of `ways(2)` once, and read it the next time. In the knapsack the store is `dp[c]`, the best value for a capacity. In the stairs the store is two variables, because only the two previous answers are needed. In an interview, say this: a smaller answer is repeating, write it down, then build the larger answer from what you wrote.
:::

:::qa
Why does the last step in climbing stairs make two groups?
---
The last step is either one stair or two stairs. Every path whose last step is one stair comes after the paths that reach `n - 1`. Every path whose last step is two stairs comes after the paths that reach `n - 2`. The last step is different, so these two groups do not sit inside each other.

Their counts are added. `ways(4) = ways(3) + ways(2) = 3 + 2 = 5`. The list of five includes `2+2` and also `1+1+1+1`. The code does not write this list. It keeps only the count. Match it with the list so that `5` is understood, not only memorized.
:::

:::qa
Why does the loop with two variables use less memory than an array?
---
`ways(i)` needs only `ways(i - 1)` and `ways(i - 2)`. `ways(i - 3)` is not needed directly. It has already been added inside `ways(i - 1)`. Two boxes are enough. `a` is the older one, `b` is the newer one, `c` is their sum, and then the boxes slide one step.

An array would also be correct: `dp[i] = dp[i - 1] + dp[i - 2]`. In this small question the extra space of an array has no benefit. With two variables the trace of `n = 4` can be written in three lines. The return is `b` because the last sum is copied into `b` and `c` ends inside the loop.
:::

:::qa
Why is an item not taken twice in a 0/1 knapsack?
---
0/1 means leave it, or take one whole item. No fraction, and no duplicate. In this demo the item of weight `2` exists only once. Even when the capacity is `4`, its value is `3`, not `6`. `6` appears when that same weight is added twice.

The code keeps this rule as long as the capacity loop runs from right to left. The new value of `dp[c]` is built from `dp[c - weight]`. The smaller index is still old in this round. The value of this item is not already sitting there. That is why the item appears once in the sum. If the loop runs from left to right, the smaller index can be new from this same round, and the item gets added twice.
:::

:::qa
In this knapsack, why is dp[5] seven and why is dp[4] four?
---
At capacity `5` both items fit. The weight is `2 + 3 = 5`. The value is `3 + 4 = 7`. When the loop of the second item looks at `c = 5`, `dp[2]` is the `3` from the first item. `3 + 4 = 7`, which is larger than the `3` from the first item alone. `dp[5]` becomes `7`.

At capacity `4` the weight `5` of both items does not fit. `dp[1]` is zero, because the first item does not fit in capacity `1`. `0 + 4 = 4`. This is only the second item, and it is larger than the `3` of the first item alone. `dp[4]` becomes `4`. Seven is not possible here. The print is only `dp[5]`, so the screen shows `7`.
:::

:::qa
Why must the capacity loop run from right to left?
---
The loop writes the new value of this item into `dp[c]`, and it reads `dp[c - weight]`. From right to left, the larger index is updated first. The smaller index comes later. When the larger index reads, the smaller index is still the number from the previous items. The effect of this item is not in it yet.

From left to right, the smaller index is updated first. The larger index reads that new number and adds the same item again. Weight `2` and value `3` can be turned into `6` at capacity `4` that way. `6` is two copies. The real loop of the demo runs from right to left, so after the first item `dp[2]` through `dp[5]` are `3`, not `6`, and after both items `dp[5]` is `7`.
:::
