---
title: Stack
slug: stack
section: dsa
description: Valid parentheses, and next greater element with a stack.
tags: [stack, parentheses, next-greater]
---

## Why it matters

A stack is not a line where you can pull something out from anywhere. It is a pile of plates. The plate you put down last is the plate that comes off first. The name of this rule is last in, first out. `push` puts a plate down. `pop` removes the top plate. `peek` looks at the top plate without removing it. A plate in the middle does not come out directly, until the plates above it leave.

This chapter asks three questions. In parentheses, why is `(` pushed and why is `)` popped? Why is the next greater element scanned from the right, and why do smaller candidates fall off the stack? Why does an empty stack hold two different meanings in the two programs, and when is `-1` written?

## Definition

A stack is last in, first out. Push adds on top. Pop removes the top. Parentheses match when every closer meets the same kind of opener on top, and the stack is empty at the end. Next greater keeps indexes whose values are still waiting for a bigger value to their right.

:::diagram
title: Last in, first out
caption: Push 1, then 2, then 3. The top is 3. pop returns 3, and 2 becomes the new top. 1 is still at the bottom.
lane: top 3
lane: 2
lane: bottom 1
:::

## Example

Brute force scans backward from each index for the next greater value, which is O(n²). The better and optimal stack stores candidates in decreasing order and pops them when the current value is greater. Each index is pushed once and popped once, so the pass is O(n) time and O(n) extra space for the stack. Checking parentheses with a counter works for one bracket kind. Mixed kinds need the stack, and that stack is the optimal tool.

### 1. Last in first out

The thing on top comes out first. Parentheses sit on this rule, because the open that came last should be the one that closes first.

#### 1.2 Parentheses

The walk of `(()` starts with two pushes. Then one `)` does one pop. One `(` remains. The string ends. `isEmpty` is false, and the method returns `false`. The mistake is the plate left at the end. There was no crash in the middle. A close arrived, and an open was there too. There were more opens.

```java ValidParens.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class ValidParens {
    static boolean ok(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(') stack.push(c);
            else {
                if (stack.isEmpty()) return false;
                stack.pop();
            }
        }
        return stack.isEmpty();
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(ok("(())"));
        System.out.println(ok("(()"));
    }
}
```

**Expected output**

```output
true
false
```

The first line is `(())`, `true`. The second line is `(()`, `false`. `(())` is valid because two opens and two closes are in the right order, and the stack is empty at the end. `(()` is not valid because one `(` remains without a close. `true` and `false` are printed without quotes.

### 2. Next greater

In the next question the stack holds numbers, not characters. For each index, the first strictly larger number on the right side is required. If none is found, `-1`.

#### 2.1 Scan from the right

The array is `2, 1, 3`. Looking from the left, the next greater of `2` is `3`, even though `1` sits in between, because `1` is not larger than `2`. The next greater of `1` is also `3`. There is no index to the right of `3`, so `-1`. These three answers are written into the `ans` array, then three `println` calls show them in order.

The scan goes from right to left. `i` shrinks from `a.length - 1` down to `0`. It goes from the right because "next" means the right side. When you stand at index `i`, the numbers to the right of `i` have already been seen. The stack keeps the candidates that can still be useful to some number on the left. Start from an empty stack, because nothing sits to the right of the rightmost index.

`1` was in the middle and smaller than `2`, so it could not become the next greater of `2`. `3` sat behind it and was larger. Because the scan is from the right, `3` was already on the stack when `2` and `1` were to its left. A scan from the left would not have seen the number on the right yet. A scan from the right puts those numbers on the stack first.

#### 2.2 Drop smaller candidates

The candidates that remain have a top that is larger than the current number, and that top is the nearest such number to the right of the current one. Other large numbers can stay below, even farther to the right. `peek` gives that nearby large number. Then the current number itself is pushed, so the numbers to its left can see it as a candidate. The small ones that were already popped do not come back.

```java NextGreater.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class NextGreater {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {2, 1, 3};
        int[] ans = new int[a.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = a.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && stack.peek() <= a[i]) stack.pop();
            ans[i] = stack.isEmpty() ? -1 : stack.peek();
            stack.push(a[i]);
        }
        System.out.println(ans[0]);
        System.out.println(ans[1]);
        System.out.println(ans[2]);
    }
}
```

**Expected output**

```output
3
3
-1
```

The next greater of `2` is `3`. The next greater of `1` is `3`. `3` has no next greater, so `-1`. The three lines are `ans[0]`, `ans[1]`, and `ans[2]`. The middle `1` does not become the answer for `2`, because `1` is smaller.

## Dry run

Walk the bracket string with the stack the program builds. An opener is pushed. A closer pops and must match. The printed boolean is true only when every closer matched and nothing is left on the stack. Next greater walks left to right, pops smaller waiting indexes, and records the current value as their answer. The printed line is that answer row. An empty stack on pop is a failure, not a zero.

## Common mistakes

- Popping an empty stack. Check isEmpty before pop.
- Forgetting the final empty check. A leftover opener means the brackets are not valid.
- Storing values when the next-greater answer needs indexes, or the other way around. Match what you will look up later.
- Using a queue here. The latest opener is the one that must close first.

## Summary

- **1. Last in first out.** Parentheses sit on this rule, because the open that came last should be the one that closes first.
- **2. Next greater.** In the next question the stack holds numbers, not characters.
- **3. Empty stack.** Do not join the meaning with the same word.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** An empty string is `true`. One `)` is `false`, before any pop. One leftover `(` is `false`. `([)]` is `false` even though the bracket kinds could have matched in another order.

## Practice

1. In `(())`, in what order do push and pop happen, and why is the stack empty at the end?

:::answer
**Answer:** The order is push, push, pop, pop. The stack is empty at the end, so `true`. On `(())`, index `0` pushes `(`. Index `1` pushes `(`. Two opens sit on the stack. Index `2` is `)` and pops the inner open.

```java Dsa11Q1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q1 {
    public static void main(String[] args) {
        // two pushes then two pops leave the stack empty
        String s = "(())";
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') stack.push('(');
            else stack.pop();
        }
        System.out.println(stack.isEmpty());
        System.out.println(stack.size());
    }
}
```

**Expected output**

```output
true
0
```
:::

2. Why is `(()` false at the end, even though one `)` did a pop?

:::answer
**Answer:** `false`, because one `(` remains. There was one pop and there were two pushes. On `(()` the steps are push, push, pop. The size is `1`. The close had an open available, so there is no crash in the middle.

```java Dsa11Q2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q2 {
    public static void main(String[] args) {
        // one open remains after a single pop
        String s = "(()";
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') stack.push('(');
            else stack.pop();
        }
        System.out.println(stack.isEmpty());
        System.out.println(stack.size());
    }
}
```

**Expected output**

```output
false
1
```
:::

3. When `)` arrives on an empty stack, why is `isEmpty` checked before `pop`?

:::answer
**Answer:** `isEmpty` comes first because `pop` on an empty `ArrayDeque` throws. The answer for `)` is `false`, not a crash. `)` arrives and the stack is empty, so the method returns `false` at once. `pop` never runs. Without the check the result is `NoSuchElementException`.

```java Dsa11Q3.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q3 {
    public static void main(String[] args) {
        // empty close returns false and never pops
        Deque<Character> stack = new ArrayDeque<>();
        String s = ")";
        boolean ok = true;
        for (int i = 0; i < s.length() && ok; i++) {
            if (s.charAt(i) == '(') stack.push('(');
            else if (stack.isEmpty()) ok = false;
            else stack.pop();
        }
        if (ok) ok = stack.isEmpty();
        System.out.println(ok);
    }
}
```

**Expected output**

```output
false
```
:::

## Interview Q&A

:::qa
How does a stack keep last in, first out?
---
`push` puts the new thing on top. `pop` removes from the top. The thing that arrived last is the thing that leaves first. A thing in the middle does not come out until the things above it leave. Parentheses need exactly this, because the newest `(` should meet `)` first. These files use `ArrayDeque`.
:::

:::qa
Why is (()) valid and why is (() not?
---
`(())` pushes twice, then pops twice. At the time of each close, one `(` is sitting on the stack. At the end no `(` remains. `isEmpty` is true. The inner open closes first, because it was on top. The outer one closes later. That is last in, first out. `(()` does two pushes and one pop.
:::

:::qa
Why is next greater scanned from the right?
---
Next means the first larger number to the right of that index. Walking from the right, those right-side numbers are seen first and remain on the stack as candidates. When a number from the left arrives, the account of its right side is already sitting there. `3` is seen first.
:::

:::qa
Why are smaller candidates removed from the stack?
---
If the top number is smaller than or equal to the current one, it cannot become the next greater of the current one. `1` was sitting in front of `2`. `1` is smaller, so it is popped. `3` is larger, so it stays. `peek` makes it the answer without removing it.
:::

:::qa
When is -1 written?
---
After the smaller candidates are removed, if the stack is empty, no strictly larger number remains to the right of the current one. The code writes `-1`. That is what happens at `3`, because it is the start of the scan and the stack is empty.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) — Easy
2. [Min Stack](https://leetcode.com/problems/min-stack/) — Medium
3. [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) — Medium
4. [Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/) — Easy
5. [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/) — Medium
6. [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) — Hard
