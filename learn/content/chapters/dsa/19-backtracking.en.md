---
title: Backtracking
slug: backtracking
section: dsa
description: Subsets by take-or-skip, and permutations with a used flag.
tags: [backtracking, subsets, permutations]
---

## Introduction

Backtracking is a way to try choices. You take one choice, move forward with that choice, and when that path is finished you remove the choice. After the removal, the next choice starts from a clean state. This chapter has two small programs. The first builds subsets. The second builds permutations.

Abhishek, you already know basic Java: a class, `main`, an array, `if`, and a method call. Recursion is here too. Recursion means a method calls itself with a smaller job and stops at a base case. Backtracking is a habit on top of recursion. After the call returns, you bring the shared state back to the state it had before that choice.

SubsetDemo prints the subsets of the array `1, 2`. The order is skip-first. The empty subset shows on the screen as `-`. After that comes `2`, then `1`, then `1,2`. PermDemo prints the permutations of the letters `A` and `B`. First `AB`, then `BA`. Both files are complete. The output is written below each program. First walk the order by hand, then match it with the print.

In an interview this question often arrives as "bring every answer." Finding one answer is a different job. The full list stays clean only when the undo is not forgotten. Read these two programs line by line before you memorize a formula. The input is small so the whole call tree can fit on paper.

## 1. Choose, explore, undo

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: outfit box ek kapda choose karke aage dekhta hai, phir use hata kar agla try karta hai.
en: Swiggy chooses one clothing item, look ahead, then undo that choice. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Outfit choice
subtitle: Like Swiggy trying one piece and putting it back
nodes: Choose | Explore | Undo
captions: shirt | look | back
pill: ok | ready
step: 1. Take the piece | One shirt enters this outfit path | focus: 0
step: 2. Put it back | The next choice starts from a clean state | focus: 1
step: 3. Undo | In "Outfit choice", Undo is the last stop, after Explore. The note "back" is what you check on this stop: Undo means back at this moment. | focus: 2
:::

### 1.1 Three steps

:::steps
title: Three steps
subtitle: Like a worked trace of Three steps
nodes: i == a.length | path.length() == a.length | StringBuilder | used[i] = false
captions: start | check | result | edge
pill: ok | trace
step: 1. i == a.length | Give the three steps names, and then the code is easier to read. | focus: 0
step: 2. path.length() == a.length | Each step can be said in one sentence. | focus: 1
step: 3. StringBuilder | In a subset the decision is this: does the number at this index enter the path, or do you leave that number out? | focus: 2
step: 4. used[i] = false | In a permutation the decision is this: should this letter be placed at the end of the path now, and has this letter already been used? | focus: 3
:::

Give the three steps names, and then the code is easier to read. Each step can be said in one sentence.

Choose. You make one decision. In a subset the decision is this: does the number at this index enter the path, or do you leave that number out? In a permutation the decision is this: should this letter be placed at the end of the path now, and has this letter already been used?

Explore. After the decision you call the same method again. Inside the call the index moves forward, or the path grows longer. That is recursion. The method keeps calling until a base case arrives. In SubsetDemo the base case is `i == a.length`. In PermDemo the base case is `path.length() == a.length`. At the base case the answer is written into a `StringBuilder`, then the method returns. A return means one level of the call stack goes back up.

Undo. After the return, remove the change that this branch made. The next branch must not inherit the previous branch's leftover state. In PermDemo that line is written directly: `used[i] = false`. In SubsetDemo the path is a new `String`. The caller's `path` never changes, so there is no separate line that cuts it. The idea is the same in both places. Where the state lives changes how the undo is written.

Picture a small room. You went in through a door, looked at the room, and came back out. Closing the door on the way out is the undo. If the door is left open, the next time you will treat the wrong room as already open. The whole job of backtracking is that closing.

### 1.2 Why undo

Suppose there are two shirts, `A` and `B`, and a bag that records which shirt is currently worn. You put on `A`, then `B`, and you take a photo. Both slots in the bag become true. If you do not take `A` off again, the photo that should start with `B` never gets a chance. The bag still says that `A` is worn. Undo means setting the bag back to false for that letter, so the second photo is a different order.

A shared array needs care because every call sees the same array. A new `String` is different because the old path stays on a different object. When the code writes `path + a[i]`, Java builds a new `String`. The old `path` stays where it was. `used[i] = true` writes inside the old array. That is why you must write `false` back on that same array.

If you delete `used[i] = false` from PermDemo, the first branch finishes by writing `AB` and both flags stay true. The outer loop reaches `i = 1` and skips `B`, because `used[1]` is still true. The call for `BA` never starts. The output is only `AB`. The undo line is the line that brings the second order back.

> Remember this: choose, explore, undo. Writing `false` on the shared `used` array is the undo. When a new `String` is built, the caller's path stays as it was.

The subset program has the same three steps. There are two calls, skip and take, and the path moves forward like a copy. The next section looks at the order of those two calls. Keep the order in mind, because the print is built in that same order.

## 2. Subsets

:::company
name: Netflix
hi: Netflix ka outfit box kuch kapde chhod kar kuch rakhta hai. Khali choice bhi ek subset hai. Yeh khule mein dikhta hai: viewer play dabata hai aur woh title stream hona shuru hota hai.
en: Netflix skips some clothes and keep others. An empty choice is still a subset. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Skip or take
subtitle: Like Netflix choosing pieces of an outfit
nodes: Skip | Take | Set
captions: drop | keep | group
pill: ok | ready
step: 1. Skip first | Leave this piece out of this outfit | focus: 0
step: 2. Take next | The same piece enters on the next branch | focus: 1
step: 3. Set | In "Skip or take", Set is the last stop, after Take. The note "group" is what you check on this stop: Set means group at this moment. | focus: 2
:::

### 2.1 Skip then take

:::steps
title: Skip then take
subtitle: Like a worked trace of Skip then take
nodes: 1 | 2 | n | n = 2
captions: start | check | result | edge
pill: ok | trace
step: 1. 1 | A subset is a group of some numbers from the array. | focus: 0
step: 2. 2 | Order inside the group does not matter. | focus: 1
step: 3. n | The empty group is also a subset. | focus: 2
step: 4. n = 2 | The two numbers 1 and 2 have four subsets: nothing, only 2, only 1, and both. | focus: 3
:::

A subset is a group of some numbers from the array. Order inside the group does not matter. The empty group is also a subset. The two numbers `1` and `2` have four subsets: nothing, only `2`, only `1`, and both. That count is `2` to the power `n`. At `n = 2` the count is `4`.

The `go` method takes four things. `a` is the array. `i` is the index that needs a decision now. `path` is the text of the numbers chosen so far. `out` joins every subset into one string. At the start `i` is zero and `path` is the empty string.

The base case runs when `i` equals the end of the array. No decision is left. If `out` is not already empty, a `|` is written first. Then the path is written. If the path is empty, `-` is written. If you print an empty string directly, nothing shows on the screen, so the dash is a marker.

Below the base case there are two calls, and the order is the order they are written. The first call is skip: `go(a, i + 1, path, out)`. The index moves forward and the path stays the same. That means `a[i]` did not enter this subset. The second call is take. First `next` is built. If the path is empty, `next` is only the text of `a[i]`. If the path already has something, a comma goes in the middle: `path + "," + a[i]`. Then `go(a, i + 1, next, out)`.

On the array `{1, 2}` the tree looks like this. Start at `i = 0` with an empty path.

The first call skips `1`. Now `i = 1` and the path is still empty. Inside that call, the first call also skips `2`. `i = 2`, the base case, the path is empty, and the print is `-`. Coming back, `2` is taken. `next` becomes `"2"`. The base case prints `2`.

When that whole skip-`1` branch is finished, the take-`1` call runs. The caller's path is still empty, because skip did not change it. `next` becomes `"1"`. At `i = 1` there are two calls again. Skip `2`: the path `"1"` is printed. Take `2`: `next` becomes `"1,2"`, and that is printed.

The code below runs that same order. `main` builds a `StringBuilder`, gives `go` the array `{1, 2}`, and prints the whole `out` on one line.

```java SubsetDemo.java run
public class SubsetDemo {
    static void go(int[] a, int i, String path, StringBuilder out) {
        if (i == a.length) {
            if (out.length() > 0) out.append('|');
            out.append(path.isEmpty() ? "-" : path);
            return;
        }
        go(a, i + 1, path, out);
        String next = path.isEmpty() ? Integer.toString(a[i]) : path + "," + a[i];
        go(a, i + 1, next, out);
    }
    public static void main(String[] args) {
        // lesson sample
        StringBuilder out = new StringBuilder();
        go(new int[]{1, 2}, 0, "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
-|2|1|1,2
```

`go` above `main` is static, so there is no need to build an object. You have already seen `static` in the methods chapter. Here `static` is used so that `main` can call `go` directly.

### 2.2 How to read the print

The print is one line: `-|2|1|1,2`. There are four parts, with a pipe between them. The pipe is not part of a subset. The pipe only separates them. The first part was written when `out` was empty, so there is no pipe in front of it. Before every later subset, the code sees `out.length() > 0` and writes a pipe.

`-` is the empty subset. Both numbers were skipped. That is a valid subset. Forgetting it is a common mistake, because an empty group feels odd to think about. The code saves it by showing a dash.

`2` is the subset in which `1` was skipped and `2` was taken. `1` comes later because the take call for `1` runs after the skip call returns. `1,2` is last: both were taken, and the comma was added when the path was already `"1"`.

If you expect the output to start with `1,2`, you are thinking take-first. In this file the skip call is written above and the take call is written below. The call that is written above finishes completely first, and the base cases inside it print first. That is why the empty subset is first and the subset with both numbers is last.

When a new number arrives, the subset count doubles. `{1}` has two subsets: `-` and `1`. `{1, 2}` has four. `{1, 2, 3}` has eight. In the assignment you will add the third number on paper yourself. Do not change the code yet. First match this line with those four calls.

`StringBuilder` here is one box where every subset is joined. Each base case appends into that same box. That is why the output is one line from one `println`, not four separate lines. If each subset had its own `println`, the pipe would not be needed. This demo chose one line so the order is visible at a glance.

## 3. Permutations

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: outfit box kapdon ka order badal kar dekhta hai, aur pehna hua kapda dubara na le.
en: IRCTC tries clothing in different orders and mark a piece already used. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Order and undo
subtitle: Like IRCTC putting a worn piece back
nodes: Used | Order | Free
captions: flag | path | undo
pill: ok | ready
step: 1. Flag on | This piece is already in this order | focus: 0
step: 2. Flag off | After the return, that piece is free for the next order | focus: 1
step: 3. Free | In "Order and undo", Free is the last stop, after Order. The note "undo" is what you check on this stop: Free means undo at this moment. | focus: 2
:::

### 3.1 A used slot

:::steps
title: A used slot
subtitle: Like a worked trace of A used slot
nodes: A | B | AB | BA
captions: start | check | result | edge
pill: ok | trace
step: 1. A | A permutation means every letter is used, and the order can differ. | focus: 0
step: 2. B | In a subset you may leave something out. | focus: 1
step: 3. AB | In a permutation leaving a letter out is not allowed. | focus: 2
step: 4. BA | A and B have two permutations: AB and BA. | focus: 3
:::

A permutation means every letter is used, and the order can differ. In a subset you may leave something out. In a permutation leaving a letter out is not allowed. `A` and `B` have two permutations: `AB` and `BA`. With three letters the count is `3 * 2 * 1`, which is six. The count grows by factorial. With two letters there are only two pieces of the line, so the whole trace is visible.

Here `go` takes `char[] a`, `boolean[] used`, `String path`, and `StringBuilder out`. `main` gives the letters `A` and `B`. `new boolean[2]` starts both slots at `false`. In Java the default of a boolean array is `false`. `false` means this letter is not in the path yet.

The base case is when the length of the path equals the length of the array. With two letters the path must hold two characters. Then one permutation is ready. If `out` is not empty, a space is appended first, then the path. That is why both answers are on one line, with a space between them: `AB BA`.

Below the base case there is a `for` loop. The loop looks at each index once, as a choice. `if (used[i]) continue` means this letter is already in this path, so move to the next index. Otherwise set `used[i] = true`, join the letter onto the end of the path, and call `go`. The line after the call is the undo in the next subsection.

`path + a[i]` builds a new `String`. When `B` joins after `A`, the path becomes `"AB"`, and the old `"A"` stays with the caller. There is no line that cuts the letter back off the path. The thing that is shared is the `used` array. That is what asks for the undo.

### 3.2 Put the choice back

:::steps
title: Put the choice back
subtitle: Like a worked trace of Put the choice back
nodes: used[i] = false | A | B | i = 0
captions: start | check | result | edge
pill: ok | trace
step: 1. used[i] = false | As soon as the call returns, runs. | focus: 0
step: 2. A | That is "put the choice back." The letter disappears from the path because the path was a new string and the caller still holds the old path. | focus: 1
step: 3. B | The slot must be set to false because the array is shared. | focus: 2
step: 4. i = 0 | Hold both facts together: the path becomes old by itself, and the flag must be made old by hand. | focus: 3
:::

As soon as the call returns, `used[i] = false` runs. That is "put the choice back." The letter disappears from the path because the path was a new string and the caller still holds the old path. The slot must be set to false because the array is shared. Hold both facts together: the path becomes old by itself, and the flag must be made old by hand.

Here is the trace for `A` and `B`. At the start both flags are false and the path is empty.

The loop at `i = 0` takes `A`. Flag zero becomes true. The call goes with the path `"A"`. The inner loop first skips `i = 0`, because `A` has already been used. At `i = 1`, `B` is free. Flag one becomes true. The path `"AB"` reaches the base case. `AB` is written into `out`. On the way back, `B`'s flag becomes false. The loop of the `"A"` call has no other letter. That call also returns, and `A`'s flag becomes false.

The outer loop now makes `B` the first letter at `i = 1`. Flag one is true, and the path is `"B"`. Inside, at `i = 0`, `A` is free. The path `"BA"` is written at the base case, with a space before it. On the way back, `A`'s flag becomes false, then `B`'s flag becomes false. Both slots are empty again. The loop ends. `main` prints the whole `out`.

The space arrives only before the second permutation, because the first time `out.length()` is zero. This is the same idea as the pipe in the subset program. The separator is written when the box already holds an answer.

If there were a third letter `C`, then after each first letter the two remaining letters would come in two orders. On paper the order would be: `ABC`, `ACB`, `BAC`, `BCA`, `CAB`, `CBA`. The loop always tries a smaller index before a larger index, so the answers that start with `A` come first. This is not a sort. This is the left-to-right order of the loop.

```java PermDemo.java run
public class PermDemo {
    static void go(char[] a, boolean[] used, String path, StringBuilder out) {
        if (path.length() == a.length) {
            if (out.length() > 0) out.append(' ');
            out.append(path);
            return;
        }
        for (int i = 0; i < a.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            go(a, used, path + a[i], out);
            used[i] = false;
        }
    }
    public static void main(String[] args) {
        // lesson sample
        StringBuilder out = new StringBuilder();
        go(new char[]{'A', 'B'}, new boolean[2], "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
AB BA
```

`continue` skips that index. It does not end the method. This is the loop control from the operators chapter. Here its job is clear: do not explore a letter that is already used. Move to the next index. That one may be free.

Look at both programs together now. A subset makes two calls at each index, skip then take, and the index is always `i + 1`. A permutation can choose any remaining index from a loop, so it needs `used`. In a subset the index has already moved forward, so there is no question of the previous number arriving again. In a permutation the previous letter could arrive again, so the flag stops it.

The practice questions use the numbers from these same two files. Before you write a new file, try to say these traces without looking at the code. If the undo for `BA` gets stuck, run the trace in section 3.2 again with both flags.

## Complexity

Subsets are take-or-skip. With `n` elements there are `2^n` subsets. Writing each subset costs up to `O(n)`, so the time is `O(n * 2^n)`. The recursion depth is `O(n)`. The output itself is that large, so no algorithm that prints every subset is better than `O(2^n)` in the output size.

There are `n!` permutations. Writing each one is `O(n)`, so the time is `O(n * n!)`. The used array is `O(n)` space and the stack is `O(n)`. Without undo, a used slot stays true and later branches go wrong. On `n = 0` there is one empty subset, or one empty permutation. Duplicate inputs repeat the same permutation unless you sort and skip. The samples in this file have no duplicate.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Subsets | `O(n * 2^n)` | `O(n)` | Take or skip. The output size is the same class. |
| Permutations | `O(n * n!)` | `O(n)` | A used flag. Undo is required. `n = 0` is one empty answer. |
| Choose k of n | `O(k * C(n, k))` | `O(k)` | A slice of subsets. Combinations of length `k`. |
| No undo | `wrong` | `O(n)` | After a branch the state stays dirty. The bill does not shrink. The answer goes wrong. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Subsets](https://leetcode.com/problems/subsets/). `O(n * 2^n)`. An empty input is one empty subset. With duplicates, use Subsets II.

:::answer
**Answer:** The subsets of `{1, 2}` are `-|2|1|1,2`. An empty input is one dash.

Skip runs first, so the subset that drops both numbers is first and shows up as `-`. Then only `2`, then only `1`, then `1,2`. On an empty array the index is already the length, so there is a single dash.

```java Dsa19I1.java run
public class Dsa19I1 {
    static void go(int[] a, int i, String path, StringBuilder out) {
        if (i == a.length) {
            if (out.length() > 0) out.append('|');
            out.append(path.isEmpty() ? "-" : path);
            return;
        }
        go(a, i + 1, path, out);
        String next = path.isEmpty() ? Integer.toString(a[i]) : path + "," + a[i];
        go(a, i + 1, next, out);
    }
    static String subsets(int[] a) {
        StringBuilder out = new StringBuilder();
        go(a, 0, "", out);
        return out.toString();
    }
    public static void main(String[] args) {
        // skip first, then take; an empty input is one dash
        System.out.println(subsets(new int[]{1, 2}));
        System.out.println(subsets(new int[]{}));
    }
}
```

**Expected output**

```output
-|2|1|1,2
-
```

**Time and space:** `n` elements take `O(n * 2^n)` time. The recursion depth is `O(n)` space.

**Edges:** An empty input is one empty subset. One element `1` prints `-|1`. Duplicates make this code write the same subset twice, which is a Subsets II problem. Negative numbers are appended as text the same way.
:::

2. [Permutations](https://leetcode.com/problems/permutations/). `O(n * n!)`. An in-place swap version also works. Undo, or swap back, is required.

:::answer
**Answer:** The permutations of `1` and `2` are `12 21`. Three distinct numbers have count `6`.

`1` then the free `2` builds `12`. After `used[1]` and `used[0]` are cleared, `2` goes first and `21` is built. Three letters are `3 * 2 * 1 = 6`. Without the undo, the next branch still sees the flags as true.

```java Dsa19I2.java run
public class Dsa19I2 {
    static void go(int[] a, boolean[] used, String path, StringBuilder out) {
        if (path.length() == a.length) {
            if (out.length() > 0) out.append(' ');
            out.append(path);
            return;
        }
        for (int i = 0; i < a.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            go(a, used, path + a[i], out);
            used[i] = false;
        }
    }
    static int count(int n) {
        int c = 1;
        for (int i = 2; i <= n; i++) c *= i;
        return c;
    }
    public static void main(String[] args) {
        // undo the used flag or the next branch cannot reuse the letter
        StringBuilder out = new StringBuilder();
        go(new int[]{1, 2}, new boolean[2], "", out);
        System.out.println(out);
        System.out.println(count(3));
    }
}
```

**Expected output**

```output
12 21
6
```

**Time and space:** All permutations are `O(n * n!)` time. The used array and the stack are `O(n)` space.

**Edges:** An empty input is one empty permutation. One number is only that number. Duplicates repeat the same line until a sorted skip is added. An in-place swap version also needs the swap back.
:::

3. [Combination Sum](https://leetcode.com/problems/combination-sum/). The same number may be reused in this problem. Cut the unlimited branch with a sort and a start index.

:::answer
**Answer:** Target `6` has two combinations: `3,3` and `2,2,2`.

Skip tries `3` alone first. `3` may be reused, and `3+3 = 6`. Then `2` remains: `2+2+2 = 6`. The start index only moves forward on a skip, so `3,2,2` is not stored as another order. Staying on the same index is the reuse.

```java Dsa19I3.java run
public class Dsa19I3 {
    static void go(int[] a, int i, int left, String path, StringBuilder out) {
        if (left == 0) {
            if (out.length() > 0) out.append('|');
            out.append(path);
            return;
        }
        if (i == a.length || left < 0) return;
        go(a, i + 1, left, path, out);
        String next = path.isEmpty() ? Integer.toString(a[i]) : path + "," + a[i];
        go(a, i, left - a[i], next, out);
    }
    public static void main(String[] args) {
        // stay on the same index so 2 can be chosen again
        StringBuilder out = new StringBuilder();
        go(new int[]{2, 3}, 0, 6, "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
3,3|2,2,2
```

**Time and space:** The branch depends on the target and the candidates. This small input has two answers. The stack can be as deep as the amount, so space is `O(target)`.

**Edges:** Target `0` is one empty combination. If no candidate can finish the leftover target, nothing is printed. A negative candidate can make an unlimited branch. Duplicate candidates need a sorted skip.
:::

4. [Word Search](https://leetcode.com/problems/word-search/). The board is `O(rows * cols * 4^L)`. Undo the visited cell.

:::answer
**Answer:** `ab` is found, true. `ad` is a diagonal, false.

The board is `a b / c d`. From `a`, the right cell `b` is a direct neighbour, so `ab` is built. `d` is diagonal and is not a neighbour of `a` in the four directions. A visit writes `#`, and the return puts the old letter back, otherwise the next word would read a broken board.

```java Dsa19I4.java run
public class Dsa19I4 {
    static boolean exist(char[][] b, String w) {
        for (int r = 0; r < b.length; r++) {
            for (int c = 0; c < b[0].length; c++) {
                if (dfs(b, w, r, c, 0)) return true;
            }
        }
        return false;
    }
    static boolean dfs(char[][] b, String w, int r, int c, int k) {
        if (k == w.length()) return true;
        if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(k)) return false;
        char save = b[r][c];
        b[r][c] = '#';
        boolean ok = dfs(b, w, r + 1, c, k + 1) || dfs(b, w, r - 1, c, k + 1)
            || dfs(b, w, r, c + 1, k + 1) || dfs(b, w, r, c - 1, k + 1);
        b[r][c] = save;
        return ok;
    }
    public static void main(String[] args) {
        // mark the cell, then put the letter back for the next branch
        char[][] b = {{'a', 'b'}, {'c', 'd'}};
        System.out.println(exist(b, "ab"));
        System.out.println(exist(b, "ad"));
    }
}
```

**Expected output**

```output
true
false
```

**Time and space:** Each cell can branch like `4^L`. Time is `O(rows * cols * 4^L)`. The stack is `O(L)` space.

**Edges:** An empty word is true, because length `0` matches at once. One cell with that letter is true. A word longer than the board is false. The same cell cannot be reused in one path, and the undo is what frees it for a later path.
:::

5. [N-Queens](https://leetcode.com/problems/n-queens/). Row by row. Columns and diagonals are `O(n)` space. `n = 1` has one solution.

:::answer
**Answer:** `n = 1` has `1` solution. `n = 4` has `2` solutions.

One queen per row. At `n = 1` there is a single column and no clash. At `n = 4` the columns and both diagonals seat four queens in two different ways. Without the undo, the first queen would lock columns for the next row by mistake.

```java Dsa19I5.java run
public class Dsa19I5 {
    static int count(int n) {
        boolean[] col = new boolean[n];
        boolean[] d1 = new boolean[2 * n];
        boolean[] d2 = new boolean[2 * n];
        return place(0, n, col, d1, d2);
    }
    static int place(int r, int n, boolean[] col, boolean[] d1, boolean[] d2) {
        if (r == n) return 1;
        int ways = 0;
        for (int c = 0; c < n; c++) {
            int a = r - c + n, b = r + c;
            if (col[c] || d1[a] || d2[b]) continue;
            col[c] = d1[a] = d2[b] = true;
            ways += place(r + 1, n, col, d1, d2);
            col[c] = d1[a] = d2[b] = false;
        }
        return ways;
    }
    public static void main(String[] args) {
        // one queen per row, undo the column and both diagonals
        System.out.println(count(1));
        System.out.println(count(4));
    }
}
```

**Expected output**

```output
1
2
```

**Time and space:** The branch goes row by row. Columns and diagonals are `O(n)` space. Time follows the branches, roughly exponential in `n`.

**Edges:** `n = 1` is one solution. `n = 2` and `n = 3` are `0`, because two queens clash on that small board. `n = 0` is one empty placement, count `1`, and there is no board. A column flag left true kills the next solution.
:::

6. [Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/). The cuts sit near `O(n * 2^n)`. A palindrome check of the middle substring can be `O(n)`.

:::answer
**Answer:** `aab` has `2` partitions: `a|a|b` and `aa|b`.

From index `0`, `a` is a palindrome, then `a`, then `b`. The other cut takes `aa`, which is a palindrome, and leaves `b`. The whole `aab` is not a palindrome, because the first `a` and the last `b` differ. The count is `2`.

```java Dsa19I6.java run
public class Dsa19I6 {
    static int count(String s) {
        return cut(s, 0);
    }
    static int cut(String s, int i) {
        if (i == s.length()) return 1;
        int ways = 0;
        for (int j = i; j < s.length(); j++) {
            if (pal(s, i, j)) ways += cut(s, j + 1);
        }
        return ways;
    }
    static boolean pal(String s, int i, int j) {
        while (i < j) {
            if (s.charAt(i) != s.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }
    public static void main(String[] args) {
        // a|a|b and aa|b are the two cuts of aab
        System.out.println(count("aab"));
    }
}
```

**Expected output**

```output
2
```

**Time and space:** The cuts sit near `O(n * 2^n)`. Each palindrome check can be `O(n)`. The stack is `O(n)` space.

**Edges:** An empty string is one empty partition, count `1`. One letter is always `1`. All equal letters produce more cuts. Duplicate characters can form a palindrome, while different letters in the middle make the check false.
:::

7. [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/). Catalan-shaped calls. The open count must not fall behind the close count. `n = 0` is one empty string.

:::answer
**Answer:** For `n = 2` the strings are `(())` and `()()`. For `n = 0` there is one empty string, count `1`.

Two opens then two closes build `(())`. Back up, close after one open, then open, then close: `()()`. A close is added only while `close < open`. At `n = 0` the length `0` is already complete, so there is one empty answer.

```java Dsa19I7.java run
public class Dsa19I7 {
    static void go(int n, int open, int close, String path, StringBuilder out) {
        if (path.length() == 2 * n) {
            if (out.length() > 0) out.append(' ');
            out.append(path);
            return;
        }
        if (open < n) go(n, open + 1, close, path + "(", out);
        if (close < open) go(n, open, close + 1, path + ")", out);
    }
    static int emptyCount(int n) {
        return n == 0 ? 1 : 0;
    }
    public static void main(String[] args) {
        // an open may be added while opens remain; a close only after an open
        StringBuilder out = new StringBuilder();
        go(2, 0, 0, "", out);
        System.out.println(out);
        System.out.println(emptyCount(0));
    }
}
```

**Expected output**

```output
(()) ()()
1
```

**Time and space:** The calls follow a Catalan shape, and `n = 2` has two strings. The stack is `O(n)` space.

**Edges:** `n = 0` is one empty string. `n = 1` is only `()`. A close written first is illegal, and the guard blocks it. Duplicate strings appear if the open and close counts are no longer checked.
:::

## Summary

- **1. Choose, explore, undo.** Give the three steps names, and then the code is easier to read.
- **2. Subsets.** A subset is a group of some numbers from the array.
- **3. Permutations.** A permutation means every letter is used, and the order can differ.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. On `{1, 2}`, in skip-first order, which four subsets appear, and how does the empty subset show on the screen?

:::answer
**Answer:** The four subsets are `-`, `2`, `1`, and `1,2`. The empty subset shows up as `-`.

Skip `1`, skip `2`: the path is empty, so a dash. Skip `1`, take `2`: `2`. Take `1`, skip `2`: `1`. Take `1`, take `2`: `1,2`. A raw empty string would be invisible on the screen, so the dash stands in for it.

```java Dsa19Q1.java run
public class Dsa19Q1 {
    static void go(int[] a, int i, String path, StringBuilder out) {
        if (i == a.length) {
            if (out.length() > 0) out.append('|');
            out.append(path.isEmpty() ? "-" : path);
            return;
        }
        go(a, i + 1, path, out);
        String next = path.isEmpty() ? Integer.toString(a[i]) : path + "," + a[i];
        go(a, i + 1, next, out);
    }
    public static void main(String[] args) {
        // empty path prints as a dash so the blank subset is visible
        StringBuilder out = new StringBuilder();
        go(new int[]{1, 2}, 0, "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
-|2|1|1,2
```

**Time and space:** `n = 2` has `4` subsets, time `O(n * 2^n)`. The stack is `O(n)`.

**Edges:** An empty array is one dash. One number `1` prints `-|1`. A duplicate pair `1, 1` would write the same shape twice. A negative number is joined into the path with its minus sign.
:::

2. In SubsetDemo, why does the take call run after the skip call?

:::answer
**Answer:** The take call runs later because the skip call is written above it and must return before take starts.

That is why `-` and `2` print first. `1` and `1,2` arrive only after the skip-`1` branch has finished. Write the take call above the skip call and the order flips.

```java Dsa19Q2.java run
public class Dsa19Q2 {
    static void go(int[] a, int i, String path, StringBuilder out) {
        if (i == a.length) {
            if (out.length() > 0) out.append('|');
            out.append(path.isEmpty() ? "-" : path);
            return;
        }
        go(a, i + 1, path, out);
        String next = path.isEmpty() ? Integer.toString(a[i]) : path + "," + a[i];
        go(a, i + 1, next, out);
    }
    public static void main(String[] args) {
        // the skip call is written above the take call, so it finishes first
        StringBuilder out = new StringBuilder();
        go(new int[]{1, 2}, 0, "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
-|2|1|1,2
```

**Time and space:** The two calls together are `O(n * 2^n)` time. The stack is `O(n)`.

**Edges:** An empty array makes no take or skip call. It hits the base case at once. One element prints the skip dash first and the taken number later. A duplicate element does not change the order. It only repeats text.
:::

3. Why does `path + "," + a[i]` add a comma only when the path is not already empty?

:::answer
**Answer:** The comma is added only when the path is already non-empty. An empty path becomes `1`. Path `1` becomes `1,2`.

The first number stands alone. A comma in front of it would make `,1`, which does not look like the subset. The comma between the second number and the first is only a separator.

```java Dsa19Q3.java run
public class Dsa19Q3 {
    static String next(String path, int value) {
        return path.isEmpty() ? Integer.toString(value) : path + "," + value;
    }
    public static void main(String[] args) {
        // a comma is only a separator between two numbers already chosen
        System.out.println(next("", 1));
        System.out.println(next("1", 2));
    }
}
```

**Expected output**

```output
1
1,2
```

**Time and space:** Joining one string is `O(L)` time, where `L` is the path length. The new string is `O(L)` space.

**Edges:** An empty path with no value is written as a dash elsewhere, not with a comma. One number has no comma. Two equal numbers `1,1` still get a comma. A negative value is joined at the end, with the comma before it.
:::

4. In PermDemo, are both slots of `new boolean[2]` true or false at the start?

:::answer
**Answer:** Both slots are `false`. They are not `true`.

`new boolean[2]` fills the Java default `false`. `false` means that letter is not in the path yet. A start of `true` would make the first letter hit `continue` too, and `AB` would never be built.

```java Dsa19Q4.java run
public class Dsa19Q4 {
    public static void main(String[] args) {
        // a new boolean array starts false, which means not used yet
        boolean[] used = new boolean[2];
        System.out.println(used[0]);
        System.out.println(used[1]);
    }
}
```

**Expected output**

```output
false
false
```

**Time and space:** Two slots are `O(1)` time and `O(n)` space, here `n = 2`.

**Edges:** `new boolean[0]` has no slot, and the empty permutation hits the base case at once. `new boolean[1]` is one `false`. If the slots are set to `true` by hand, every letter looks used. Duplicate letters still start as `false`.
:::

5. After `AB` is printed, if you do not write `used[1] = false`, why is `BA` not built?

:::answer
**Answer:** With the undo, the print is `AB BA`. If `used[1] = false` is left out, only `AB` remains.

When `AB` is printed, the flag for `B` is true. Leave it true and the outer loop at `i = 1` cannot make `B` the first letter. It hits `continue`. The flag for `A` stays true too, so `A` is not free inside a `BA` either.

```java Dsa19Q5.java run
public class Dsa19Q5 {
    static void go(char[] a, boolean[] used, String path, StringBuilder out, boolean undo) {
        if (path.length() == a.length) {
            if (out.length() > 0) out.append(' ');
            out.append(path);
            return;
        }
        for (int i = 0; i < a.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            go(a, used, path + a[i], out, undo);
            if (undo) used[i] = false;
        }
    }
    public static void main(String[] args) {
        // without clearing used[1], B stays taken and BA never starts
        StringBuilder yes = new StringBuilder();
        go(new char[]{'A', 'B'}, new boolean[2], "", yes, true);
        StringBuilder no = new StringBuilder();
        go(new char[]{'A', 'B'}, new boolean[2], "", no, false);
        System.out.println(yes);
        System.out.println(no);
    }
}
```

**Expected output**

```output
AB BA
AB
```

**Time and space:** Two letters are a small `O(n * n!)` case with two lines. The used array is `O(n)`.

**Edges:** One letter is the same single permutation even without an undo, because there is no second branch. An empty array never touches a flag. Duplicate letters `A, A` leave both slots true without the undo. A third letter drops every line that should have started with `B` or `C`.
:::

6. The base case in a subset is `i == a.length`, and in a permutation it is `path.length() == a.length`. Say both stopping conditions in your own words.

:::answer
**Answer:** A subset stops when the index reaches the end `2`, after every number has been skipped or taken. A permutation stops when the path length is `2`, after every slot is filled.

Both numbers are `2`, and the meaning is different. In a subset, `i == a.length` can be true even though some numbers were dropped. In a permutation, the path is full only when no letter is left out.

```java Dsa19Q6.java run
public class Dsa19Q6 {
    public static void main(String[] args) {
        // subset stops when every index is decided; perm stops when the path is full
        int[] a = {1, 2};
        int i = 2;
        String path = "AB";
        System.out.println(i);
        System.out.println(path.length());
    }
}
```

**Expected output**

```output
2
2
```

**Time and space:** Both checks are `O(1)`. Subset time is `O(n * 2^n)` and permutation time is `O(n * n!)`. The stack is `O(n)` for both.

**Edges:** On an empty array the subset index is already `0` and the length is `0`, one empty subset. The permutation path already has length `0`, one empty line. One element stops both after a single decision. Duplicates do not change the stopping test.
:::

7. Two letters have two permutations. When a third letter arrives, why does the count become six?

:::answer
**Answer:** Two letters have `2` permutations. A third letter makes the count `6`.

`A` and `B` give `AB` and `BA`. A third letter `C` can sit first, in the middle, or last. Each old permutation has `3` places, `2 * 3 = 6`. That is the same as `3 * 2 * 1`. The order is `ABC`, `ACB`, `BAC`, `BCA`, `CAB`, `CBA`.

```java Dsa19Q7.java run
public class Dsa19Q7 {
    static int fact(int n) {
        int c = 1;
        for (int i = 2; i <= n; i++) c *= i;
        return c;
    }
    public static void main(String[] args) {
        // 2! is 2, and 3! is 6 because the new letter can sit in any of three places
        System.out.println(fact(2));
        System.out.println(fact(3));
    }
}
```

**Expected output**

```output
2
6
```

**Time and space:** The count itself is `O(n)`. Writing every permutation is `O(n * n!)` time and output space.

**Edges:** Zero letters is `1` empty permutation. One letter is `1`. Duplicate letters print more than the distinct factorial if each index is treated as a different letter. A large `n` can overflow `int`, and the shape of the count is still `n!`.
:::

## Assignment

On paper, write the subsets of `{1, 2, 3}` in the same skip-then-take order that `go` uses. Write the empty subset as `-`. Put a pipe between them, the way SubsetDemo builds one line. With each subset, write a short note: which number was skipped and which number was taken. There should be eight subsets, because each new number doubles the count.

After that, write the permutation trace without running the code. If the letters are `A`, `B`, and `C`, write the six permutations in the order the `for` loop gives: first those that start with `A`, then those that start with `B`, then those that start with `C`. Under each permutation, write the state of the three flags when the base case runs, and write which index becomes `false` after the return. In two or three sentences of your own, write why only `ABC` would remain if `used[i] = false` were removed. A new Java file is not part of this assignment. The paper trace is the answer.

## Q&A

:::qa
How would you explain the difference between backtracking and recursion in an interview?
---
Recursion means a method calls itself and stops at a base case. The call stack holds that work. Recursion such as factorial goes down one path and comes back up with one number. There is no list of choices there.

Backtracking sits on that recursion when each level has several choices. You choose one, explore, record the answer, then undo and try the next choice. Subsets and permutations both do this. One line is enough in an interview: recursion is the call, and backtracking is the rule that brings the state back after the call.
:::

:::qa
Why does SubsetDemo turn the empty subset into a dash?
---
An empty path is a real subset. Both numbers were skipped, and the base case still runs. If the code appends the empty string directly, that part will not be visible in the print. A reader will think there are three subsets.

The dash is a marker, not a number. The pipe comes after it when the second subset is joined. That is why the line starts with `-`. If you treat the dash as wrong output and remove it, the empty subset disappears. The count will stop matching `2` to the power `n`.
:::

:::qa
What order does writing skip first give the output?
---
Java runs a method from top to bottom. Inside `go`, the first recursive call is skip and the second is take. The take call starts only after the skip call has fully returned. That is why, on `{1, 2}`, the subsets that do not contain `1` come first.

First `-`, then `2`. After that `1` is taken, and inside it the order is skip-then-take again: `1`, then `1,2`. If you move the take line above, the order changes. The idea of the algorithm stays the same. The printed sequence does not. While you read this file, join the order to the way the code is written, not to a sorted order you memorized.
:::

:::qa
Why does a permutation need a used array, while a subset does not?
---
A subset moves the index to `i + 1` at every step. The previous index never comes back into a decision. A number cannot appear twice in one subset, because the call does not visit that index again.

A permutation can take the next letter from anywhere, from later or from earlier. The loop runs from zero to the end every time. Without a flag, `A` could be placed after `A` again. `used[i]` remembers that this index has already been taken on this path. `continue` skips that index. If you remove the flag, wrong strings with repeated letters start to appear.
:::

:::qa
Why does used[i] = false come after the call, and not before the call?
---
Before the call the flag is true, so the inner calls do not take this letter again. Explore happens with that true value. When every inner choice has returned, this letter must be free for the next outer choice.

If you write false before the call, the letter never looks used. If you forget to write false, the letter stays used. After `AB`, the slots for both `A` and `B` stay true. The outer loop cannot make `B` the first letter. This line comes immediately after the call. That is the undo step of backtracking.
:::

:::qa
Why are the states of a String path and a boolean array not the same?
---
A `String` does not change. `path + a[i]` builds a new object and gives it to the next call. The caller's variable `path` still holds the old text. When the call returns, the old text is what is present. There is no need to write a separate line that cuts it.

A `boolean[]` is one object that every call shares. `used[i] = true` writes inside that same object. Returning does not make the array old again. That is why `used[i] = false` must be written by hand. In an interview it is enough to say this difference: a value that is passed by building a new one undoes itself. A value written into a shared array must be erased again.
:::
