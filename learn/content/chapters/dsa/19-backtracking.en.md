---
title: Backtracking
slug: backtracking
section: dsa
description: Subsets by take-or-skip, and permutations with a used flag.
tags: [backtracking, subsets, permutations]
---

## Why it matters

Backtracking tries choices.
You take one choice.
You move forward with that choice.
When that path is finished, you remove the choice.
After the removal, the next choice starts from a clean state.

This chapter has two small programs.
The first builds subsets.
The second builds permutations.
You already know recursion.
Recursion means a method calls itself.
It calls itself with a smaller job.
It stops at a base case.
Backtracking is a habit on top of that recursion.
After the call returns, you put the shared state back.

`SubsetDemo` prints the subsets of the array `1, 2`.
The order is skip-first.
The empty subset shows on the screen as `-`.
After that comes `2`.
Then comes `1`.
Then comes `1,2`.
`PermDemo` prints the permutations of the letters `A` and `B`.
First comes `AB`.
Then comes `BA`.

Where you'll see this in a real job: try one letter in a search, and remove it when the path is closed.

## Definition

Backtracking tries a choice, and then it undoes that choice.
The English term is backtracking.
The undo is the point.
Subsets either skip the current value or take it.
Then they move to the next index.
Permutations mark a value used.
They go deeper.
Then they clear the mark.
The call stack holds the path.
A tiny example is `{1, 2}`.
The print is `-|2|1|1,2`.

## Example

Brute force can also be written as nested loops.
One loop sits on each position.
That shape works only when the length is fixed and tiny.

The better shape is recursive choose, explore, undo.
Give the three steps names.
Choose takes one choice.
Explore moves forward with that choice.
Undo removes the choice, so the next choice starts clean.

For subsets and permutations, that recursion is the optimal enumeration.
Each answer is built once.
A failed branch is not stored.
The time is still the number of answers times the work to copy one.
You cannot list all subsets of `n` in fewer than `O(2^n)` outputs.

#### 1.2 Why undo

> Keep this: choose, explore, undo. Writing `false` on the shared `used` array is the undo. When a new `String` is built, the caller's path stays as it was.

The subset program uses the same three steps.
There are two calls, skip and take.
The path moves forward like a copy.
Remember the order, because the print is built in that order.

#### 2.1 Skip then take

On the array `{1, 2}` the tree is this.
Start at `i = 0` with an empty path.

The first call is skip.
`i` becomes `1`, and the path is still empty.
Inside that, skip again: `i` is `2`, the path is empty, and a dash is printed.
Then take `2`: the path is `2`, and `2` is printed.

Back at `i = 0`, the take of `1` runs.
The path becomes `1`.
Skip `2`: the path `1` is printed.
Take `2`: the path `1,2` is printed.

The code below runs that same order.
`main` builds a `StringBuilder`.
It gives `go` the array `{1, 2}`.
The whole `out` prints on one line.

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

`-` is the empty subset.
Both numbers were skipped.
That is a valid subset.
Forgetting the empty group is a common mistake.
The code saves it by showing a dash.
An empty string printed directly would not be visible.

`2` is the subset in which `1` was skipped and `2` was taken.
`1` comes later because the take call for `1` runs after the skip call returns.
`1,2` is last.
Both numbers were taken.
The comma was added when the path was already `"1"`.

#### 3.2 Put the choice back

Here is the trace for `A` and `B`.
At the start both flags are false.
The path is empty.

First take index `0`, which is `A`.
`used[0]` becomes true.
The path is `A`.
Inside, `A` is used, so `continue` skips that index.
`B` is free.
The path becomes `AB`.
The length is full, so `AB` is printed.
On the way back, `used[1]` becomes false.
Then `used[0]` becomes false.

Now take index `1`, which is `B`.
`used[1]` is true.
The path is `B`.
Inside, `A` is free.
The path `BA` is printed.
Undo frees `A`.
Then undo frees `B`.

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

`continue` skips that index.
It does not end the method.
Do not explore a letter that is already used.
Move to the next index.
That one may be free.

If you forget `used[i] = false`, `A` stays used, and `BA` never starts.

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
- Copying the path at every node instead of only at a leaf. The answers do not change, and the work is wasted.
- Expecting a polynomial time for all subsets. There are `2^n` of them.

## Summary

- **Choose, explore, undo.** Try one choice, move forward, then remove it so the next choice is clean.
- **Subsets.** `{1, 2}` in skip-first order prints `-|2|1|1,2`, and the dash is the empty subset.
- **Permutations.** On `A` and `B`, `AB` is built first, and `BA` is built after the undo.
- **Used flag.** A permutation needs the flag, because the next letter can come from anywhere.
- **Index.** A subset index only moves forward, so the same number does not come back.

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

3. Why does `path + "," + a[i]` add a comma only when the path is not already empty?

:::answer
**Answer:** The comma is added only when the path is already non-empty. An empty path becomes `1`. Path `1` becomes `1,2`. A comma in front of the first number would make `,1`, which does not look like the subset.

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
