---
title: Backtracking
slug: backtracking
section: dsa
description: Subsets by take-or-skip, and permutations with a used flag.
tags: [backtracking, subsets, permutations]
---

## Why it matters

Backtracking is a way to try choices. You take one choice, move forward with that choice, and when that path is finished you remove the choice. After the removal, the next choice starts from a clean state. This chapter has two small programs. The first builds subsets. The second builds permutations.

Abhishek, you already know basic Java: a class, `main`, an array, `if`, and a method call. Recursion is here too. Recursion means a method calls itself with a smaller job and stops at a base case. Backtracking is a habit on top of recursion. After the call returns, you bring the shared state back to the state it had before that choice.

SubsetDemo prints the subsets of the array `1, 2`. The order is skip-first. The empty subset shows on the screen as `-`. After that comes `2`, then `1`, then `1,2`. PermDemo prints the permutations of the letters `A` and `B`. First `AB`, then `BA`. Both files are complete. The output is written below each program. First walk the order by hand, then match it with the print.

## Definition

Backtracking builds an answer one choice at a time, explores, then undoes that choice before the next one. The undo is the point. Subsets either skip the current value or take it, then move to the next index. Permutations mark a value used, go deeper, then clear the mark. The call stack holds the path.

## Example

Brute force can also be written as nested loops, one loop per position, which only works when the length is fixed and tiny. The better shape is the recursive choose, explore, undo. For subsets and permutations that recursion is the optimal enumeration: you generate each answer once, and you do not store every failed branch. The time is still proportional to the number of answers times the work to copy one. You cannot enumerate all subsets of n in less than O(2^n) outputs.

#### 1.1 Three steps

Give the three steps names, and then the code is easier to read. Each step can be said in one sentence.

#### 1.2 Why undo

> Remember this: choose, explore, undo. Writing `false` on the shared `used` array is the undo. When a new `String` is built, the caller's path stays as it was.

#### 2.1 Skip then take

On the array `{1, 2}` the tree looks like this. Start at `i = 0` with an empty path.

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

#### 2.2 How to read the print

`-` is the empty subset. Both numbers were skipped. That is a valid subset. Forgetting it is a common mistake, because an empty group feels odd to think about. The code saves it by showing a dash.

`2` is the subset in which `1` was skipped and `2` was taken. `1` comes later because the take call for `1` runs after the skip call returns. `1,2` is last: both were taken, and the comma was added when the path was already `"1"`.

#### 3.2 Put the choice back

Here is the trace for `A` and `B`. At the start both flags are false and the path is empty.

The space arrives only before the second permutation, because the first time `out.length()` is zero. This is the same idea as the pipe in the subset program. The separator is written when the box already holds an answer.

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

The practice questions use the numbers from these same two files. Before you write a new file, try to say these traces without looking at the code. If the undo for `BA` gets stuck, run the trace in section 3.2 again with both flags.

## Dry run

Subsets of {1, 2} print -|2|1|1,2. The dash is the empty subset. Then the branch that takes only 2, the branch that takes only 1, and the branch that takes 1 then 2. Permutations of A and B print AB BA. Each path adds a letter, and the undo lets the other letter use that slot. If you forget the undo, the second permutation never starts.

## Common mistakes

- Forgetting to undo. The used mark or the path stays dirty, and later branches are wrong.
- Taking and skipping in an order you cannot explain. This subset code skips first, then takes, so the printed order is fixed.
- Copying the path at every node instead of only at a leaf. That does not change the answers, and it wastes work.
- Expecting a polynomial time for all subsets. There are 2^n of them.

## Summary

- **1. Choose, explore, undo.** Give the three steps names, and then the code is easier to read.
- **2. Subsets.** A subset is a group of some numbers from the array.
- **3. Permutations.** A permutation means every letter is used, and the order can differ.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** An empty input is one empty subset. One element `1` prints `-|1`. Duplicates make this code write the same subset twice, which is a Subsets II problem. Negative numbers are appended as text the same way.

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
**Answer:** The take call runs later because the skip call is written above it and must return before take starts. That is why `-` and `2` print first. `1` and `1,2` arrive only after the skip-`1` branch has finished.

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

3. Why does `path + "," + a[i]` add a comma only when the path is not already empty?

:::answer
**Answer:** The comma is added only when the path is already non-empty. An empty path becomes `1`. Path `1` becomes `1,2`. The first number stands alone. A comma in front of it would make `,1`, which does not look like the subset.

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
:::

## Interview Q&A

:::qa
How would you explain the difference between backtracking and recursion in an interview?
---
Recursion means a method calls itself and stops at a base case. The call stack holds that work. Recursion such as factorial goes down one path and comes back up with one number. There is no list of choices there. Backtracking sits on that recursion when each level has several choices.
:::

:::qa
Why does SubsetDemo turn the empty subset into a dash?
---
An empty path is a real subset. Both numbers were skipped, and the base case still runs. If the code appends the empty string directly, that part will not be visible in the print. A reader will think there are three subsets. The dash is a marker, not a number.
:::

:::qa
What order does writing skip first give the output?
---
Java runs a method from top to bottom. Inside `go`, the first recursive call is skip and the second is take. The take call starts only after the skip call has fully returned. That is why, on `{1, 2}`, the subsets that do not contain `1` come first. First `-`, then `2`.
:::

:::qa
Why does a permutation need a used array, while a subset does not?
---
A subset moves the index to `i + 1` at every step. The previous index never comes back into a decision. A number cannot appear twice in one subset, because the call does not visit that index again. A permutation can take the next letter from anywhere, from later or from earlier.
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
