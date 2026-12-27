---
title: Backtracking
slug: backtracking
section: dsa
description: Subsets by take-or-skip, permutations with a used flag, duplicate skipping, and N-Queens pruning.
tags: [backtracking, subsets, permutations]
---

## Why it matters

Backtracking tries choices one by one: you pick a choice, move forward with it, and when that path finishes, remove it so the next choice starts from a clean state.

This chapter has two small programs: the first builds subsets, and the second builds permutations. You already know recursion, where a method calls itself on a smaller job until it hits a base case. Backtracking builds on top of recursion by restoring the shared state after each call returns.

`SubsetDemo` prints the subsets of `1, 2` in skip-first order, showing the empty subset as `-`, followed by `2`, `1`, and `1,2`. `PermDemo` prints the permutations of `A` and `B`: first `AB`, then `BA`.

Where you'll see this in a real job: try one character in a search, and remove it when that path closes.

## Definition

Backtracking tries a choice and then undoes it—the undo is the whole point. Subsets either skip or take the current value before moving to the next index, while permutations mark a value as used, recurse deeper, and clear the mark on return. The call stack holds the current path; on `{1, 2}`, the output is `-|2|1|1,2`.

## Example

Brute force can also be written as nested loops—one loop per position—but that works only when the length is fixed and tiny.

A better pattern is recursive choose, explore, undo: choose picks an option, explore moves forward with it, and undo removes it so the next option starts clean.

For subsets and permutations, that recursion is optimal enumeration: each answer is built once, and failed branches are never stored. The time still equals the number of answers times the work to copy each one, since you cannot list all subsets of `n` in fewer than `O(2^n)` outputs.

#### 1.1 Why undo

> Keep this: choose, explore, undo. Writing `false` on the shared `used` array is the undo. When a new `String` is built, the caller's path stays as it was.

The subset program uses the same three steps with two calls, skip and take, passing the path forward as a copy. Keep this order in mind, because the output is built in that exact sequence.

#### 2.1 Skip then take

On `{1, 2}`, we start at `i = 0` with an empty path. The first call skips `1` (`i` becomes `1`, path still empty), and skipping `2` inside it reaches `i = 2` and prints `-`. Taking `2` instead prints `2`.

Back at `i = 0`, taking `1` sets the path to `1`: skipping `2` prints `1`, and taking `2` prints `1,2`.

The code below follows that exact order: `main` creates a `StringBuilder`, passes `{1, 2}` to `go`, and prints `out` on one line.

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

#### 2.2 How to read the print

`-` represents the empty subset where both numbers were skipped. It is a valid subset, and forgetting the empty group is a common mistake; the code prints a dash because an empty string would be invisible.

`2` is the subset where `1` was skipped and `2` was taken. `1` appears later because the take call for `1` runs after its skip call returns, and `1,2` comes last with both numbers taken (adding a comma only when the path is already `"1"`).

#### 3.1 Put the choice back

For `A` and `B`, both `used` flags start as `false` with an empty path. First, we take index `0` (`A`), set `used[0] = true`, and build path `A`. Inside the call, `A` is already used so `continue` skips it, leaving `B` free to form `AB`; once full length is reached, `AB` is printed, and on return `used[1]` and `used[0]` are reset to `false`.

Next, we take index `1` (`B`) with `used[1] = true` and path `B`. Now `A` is free, so `BA` is printed, and undoing frees `A` and then `B`.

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

`continue` skips that index without ending the method, so you avoid exploring an already-used letter and move on to the next free index. If you forget `used[i] = false`, `A` stays marked as used and `BA` never starts.

#### 4.1 Duplicates and pruning (N-Queens)

Think of handling duplicates like packing two identical white shirts—sort the array first so identical items sit side by side, then skip the second white shirt at the same decision level whenever the first was just skipped. For subsets, sorting and checking `if (i > start && a[i] == a[i - 1]) continue;` avoids duplicate subsets; for permutations, `if (i > 0 && a[i] == a[i - 1] && !used[i - 1]) continue;` avoids duplicate branches.

Pruning means cutting off a doomed branch before filling the rest of it, like N-Queens: the moment a queen shares a column or diagonal with an earlier queen, stop exploring that branch. Using `col[c]`, `diag1[r - c + n]`, and `diag2[r + c]` makes each safety check `O(1)`; on `n = 4`, pruning finds the `2` valid boards without testing all `256` placements.

```java NQueensCount.java run
public class NQueensCount {
    static int solve(int r, int n, boolean[] col, boolean[] d1, boolean[] d2) {
        if (r == n) return 1;
        int ways = 0;
        for (int c = 0; c < n; c++) {
            int id1 = r - c + n;
            int id2 = r + c;
            if (col[c] || d1[id1] || d2[id2]) continue; // prune attacked square
            col[c] = d1[id1] = d2[id2] = true;
            ways += solve(r + 1, n, col, d1, d2);
            col[c] = d1[id1] = d2[id2] = false;
        }
        return ways;
    }
    public static void main(String[] args) {
        int n = 4;
        System.out.println(solve(0, n, new boolean[n], new boolean[2 * n], new boolean[2 * n]));
    }
}
```

**Expected output**

```output
2
```

## Dry run

Subsets of `{1, 2}` print `-|2|1|1,2`.
The dash is the empty subset.
Then the branch that takes only `2`.
Then the branch that takes only `1`.
Then the branch that takes `1` and then `2`.
Permutations of `A` and `B` print `AB BA`.
Each path adds a letter.
The undo lets the other letter use that slot.
If you forget the undo, the second permutation never starts.

## Common mistakes

- Forgetting to undo. The used mark or the path stays dirty, and later branches are wrong.
- Taking and skipping in an order you cannot explain. This subset code skips first, then takes, so the printed order is fixed.
- Copying an immutable `String` at every node (like `path + a[i]` in small demos) works for tiny inputs, but on larger inputs you should mutate a shared `StringBuilder` or `List` and copy it only at a leaf to avoid `O(n)` extra copying per call.
- Expecting a polynomial time for all subsets. There are `2^n` of them.

## Summary

- **Choose, explore, undo.** Try one choice, move forward, then remove it so the next choice is clean.
- **Subsets.** `{1, 2}` in skip-first order prints `-|2|1|1,2`, and the dash is the empty subset.
- **Permutations.** On `A` and `B`, `AB` is built first, and `BA` is built after the undo.
- **Used flag.** A permutation needs the flag, because the next letter can come from anywhere.
- **Duplicates and pruning.** Sort and skip same-level duplicates, and prune invalid branches early as in N-Queens (`2` solutions for `n = 4`).

The next chapter is dynamic programming.
There a smaller answer is stored, so you do not count it again.

## Practice

1. On `{1, 2}`, in skip-first order, which four subsets appear, and how does the empty subset show on the screen?

:::answer
**Answer:** The four subsets are `-`, `2`, `1`, and `1,2`. The empty subset shows up as `-`. Skip `1`, skip `2`: the path is empty, so a dash. Skip `1`, take `2`: `2`. Take `1`, skip `2`: `1`. Take `1`, take `2`: `1,2`.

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
:::

2. In SubsetDemo, why does the take call run after the skip call?

:::answer
**Answer:** The take call runs later because the skip call is written above it. Take starts only after that call has fully returned. That is why `-` and `2` print first. `1` and `1,2` arrive after them.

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
:::

3. On a new input `{1, 2, 2}`, how many unique subsets exist without duplicates?

:::answer
**Answer:** There are `6` unique subsets: `[]`, `[1]`, `[1,2]`, `[1,2,2]`, `[2]`, and `[2,2]`. After sorting, skipping `i > start && a[i] == a[i - 1]` at the same level prevents `[1,2]` and `[2]` from being generated twice.

```java Dsa19Q3.java run
import java.util.Arrays;

public class Dsa19Q3 {
    static int countUnique(int[] a, int start) {
        int total = 1; // count current subset
        for (int i = start; i < a.length; i++) {
            if (i > start && a[i] == a[i - 1]) continue;
            total += countUnique(a, i + 1);
        }
        return total;
    }
    public static void main(String[] args) {
        // new input with duplicates: sort first, then skip same-level repeats
        int[] a = {2, 1, 2};
        Arrays.sort(a);
        System.out.println(countUnique(a, 0));
    }
}
```

**Expected output**

```output
6
```
:::

## Interview Q&A

:::qa
How would you explain the difference between backtracking and recursion in an interview?
---
Recursion means a method calls itself and stops at a base case. Recursion such as factorial goes down one path and comes back with one number. There is no list of choices there. Backtracking is the case where each level has several choices, and the call is followed by an undo.
:::

:::qa
Why does SubsetDemo turn the empty subset into a dash?
---
An empty path is a real subset. Both numbers were skipped, and the base case still runs. If the code appends the empty string directly, that part will not be visible in the print. A reader will think there are three subsets. The dash is a marker, not a number.
:::

:::qa
What order does writing skip first give the output?
---
A method runs from top to bottom. Inside `go`, the first recursive call is skip and the second is take. The take call starts only after the skip call has fully returned. That is why, on `{1, 2}`, the subsets that do not contain `1` come first. First `-`, then `2`.
:::

:::qa
Why does a permutation need a used array, while a subset does not?
---
A subset moves the index to `i + 1` at every step. The previous index never comes back into a decision. A number cannot appear twice in one subset. A permutation can take the next letter from anywhere, from later or from earlier. The flag says whether that letter is already used.
:::

:::qa
Why does used[i] = false come after the call, and not before the call?
---
Before the call the flag is true, so the inner calls do not take this letter again. Explore happens with that true value. When every inner choice has returned, this letter must be free for the next outer choice. If you write false before the call, the letter never looks used.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Subsets](https://leetcode.com/problems/subsets/) — Medium
2. [Permutations](https://leetcode.com/problems/permutations/) — Medium
3. [Combination Sum](https://leetcode.com/problems/combination-sum/) — Medium
4. [Word Search](https://leetcode.com/problems/word-search/) — Medium
5. [Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/) — Medium
6. [Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) — Medium
