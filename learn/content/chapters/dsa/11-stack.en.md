---
title: Stack
slug: stack
section: dsa
description: Valid parentheses, and next greater element with a stack.
tags: [stack, parentheses, next-greater]
---

## Why it matters

A stack does not open from the middle. You add at one end. You remove from that same end.

A pile of plates shows the same rule. Put the new plate on top. Take the plate from that same top. A plate in the middle stays until the plates above it are gone. The name of this rule is last in, first out.

`push` puts a value on top. `pop` removes the top value. `peek` reads the top and does not remove it.

Three questions sit in this chapter. Why does `(` push and `)` pop? Why does next greater scan from the right, and why do smaller candidates fall? Why does an empty stack mean two different things in the two programs?

In `(())` every open meets a close. The stack is empty at the end, so the print is `true`. In `(()` one `(` remains, so the print is `false`. The array is `2, 1, 3`. The answers are `3`, `3`, and `-1`.

## Definition

A stack is last in, first out. Push adds at the same end that pop removes from. You do not pull from the middle.

Parentheses are fine when each closer finds an opener on top, and the stack is empty at the end. This file pushes only `(`. Any other character asks for a pop, like a closer.

Next greater keeps the numbers that are still waiting for a bigger number on their right. When none remains, the answer is `-1`.

:::diagram
title: Last in, first out
caption: Push 1, then 2, then 3. The top is 3. pop returns 3, and 2 becomes the new top. 1 is still at the bottom.
lane: top 3
lane: 2
lane: bottom 1
:::

## Example

There are three ways. Brute means the direct way that still gives the right answer, even when it is slow or uses extra memory. Better means a cheaper step toward that same answer. Optimal means the cheapest correct way for this problem.

The brute next greater scans to the right from every index. That is O(n²). The better and optimal stack keeps candidates in decreasing order. When the current value is larger, the smaller candidates pop. Each index is pushed once and popped once. The time is O(n). The extra stack space is O(n).

A counter is enough for one bracket kind. Mixed kinds need the opener saved on a stack. That stack is the optimal tool for this check.

### 1. Last in first out

The top value leaves first. The latest `(` must meet the next `)`.

#### 1.2 Parentheses

`(())` pushes the first `(`. It pushes the second `(`. Two opens sit on the stack. The top one is the new one. The first `)` pops. One `(` remains. The second `)` pops. The stack is empty. `isEmpty` returns `true`.

`(()` starts with two pushes. One `)` pops once. One `(` remains when the string ends. `isEmpty` is false. Nothing crashed in the middle, because an open was present for that close. The mistake is the value left at the end.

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

The first line is `(())`, and it is `true`. The second line is `(()`, and it is `false`. `true` and `false` print without quotes.

An empty string never enters the loop. `isEmpty` is `true`. A lone `)` sees an empty stack and returns `false` before `pop`.

### 2. Next greater

Here the stack does not store characters. It stores numbers. Each index wants the first strictly bigger number on its right. When none exists, the answer is `-1`.

#### 2.1 Scan from the right

The array is `2, 1, 3`. The next greater of `2` is `3`. The `1` in the middle is smaller, so it is not the answer for `2`. The next greater of `1` is also `3`. Nothing sits to the right of `3`, so the answer is `-1`. Three prints show that order.

#### 2.2 Drop smaller candidates

The scan starts at the right. `3` is pushed first. Its answer is `-1`, because the stack was empty.

Then `1` arrives. The top is `3`. `3` is bigger, so the answer for `1` is `3`. Then `1` itself is pushed.

Then `2` arrives. The top is `1`. `1` is smaller, so it pops. The top is now `3`. `3` is bigger, so the answer for `2` is `3`. `peek` reads it without removing it. A smaller value that already popped does not come back.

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

`ans[0]` is `3`. `ans[1]` is `3`. `ans[2]` is `-1`. An `int` cannot hold `null`. "Not found" is written as `-1`.

## Dry run

Walk `(())` with the stack. An opener is pushed. A closer pops. The stack is empty at the end, so the first line is `true`. `(()` ends with one `(` left, so the second line is `false`.

Next greater walks `2, 1, 3` from the right. The answer for `3` is `-1`. `1` finds `3`. Before `2` is answered, the smaller `1` falls, and then `3` becomes its answer. The printed lines are `3`, `3`, and `-1`. A pop on an empty stack is a failure, not zero.

## Common mistakes

- Calling `pop` on an empty stack. Check `isEmpty` before `pop`.
- Forgetting the final empty check. A leftover `(` means the brackets are not valid.
- Storing a value when the later read needs that same peeked number, or storing an index when this code reads a value. Keep what you will read next.
- Using a queue here. The newest opener is the one that must close first.

## Summary

- **Same end.** Push and pop use the same top end. You do not pull from the middle.
- **Parentheses.** `(` is pushed. Any other character asks for a pop. The stack must be empty at the end.
- **Next greater.** The scan runs from the right. A smaller or equal candidate pops. A bigger `peek` is the answer.
- **Empty stack.** An empty stack on a closer means `false`. In next greater, an empty stack means `-1`.
- **Sample.** `(())` is `true`. `(()` is `false`. The answers for `2, 1, 3` are `3`, `3`, and `-1`.

The next chapter is the queue. There, the one who came first leaves first.

## Practice

1. In what order do push and pop happen for `(())`, and why is the stack empty at the end?

:::answer
**Answer:** The order is push, push, pop, pop. The stack is empty at the end, so the result is `true`. The first `(` is pushed. The second `(` is pushed. The first `)` removes the inner open. The second `)` removes the outer open. The size is `0`.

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

2. Why is `(()` false at the end, even though one `)` already popped?

:::answer
**Answer:** It is `false` because one `(` remains. There were two pushes and one pop. The close had an open in the middle, so nothing crashed. The mistake is the value left at the end. `isEmpty` is `false`.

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

3. When `)` arrives on an empty stack, why do you check `isEmpty` before `pop`?

:::answer
**Answer:** `isEmpty` comes first because `pop` on an empty `ArrayDeque` throws. The answer for `)` is `false`, not a crash. The method returns `false` at once. `pop` never runs.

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
`push` puts the new value on the same end that `pop` removes from. The value that arrived last leaves first. A middle value stays until the ones above it are gone. In parentheses, the newest `(` must meet the next `)`. These files use `ArrayDeque`.
:::

:::qa
Why is (()) valid and (() not valid?
---
`(())` pushes twice and then pops twice. Each close finds a `(` on the stack. Nothing is left at the end, so `isEmpty` is true. `(()` pushes twice and pops once, so one `(` remains and the result is `false`.
:::

:::qa
Why does next greater scan from the right?
---
Next means the first bigger number to the right of that index. Scanning from the right stores those right-hand numbers as candidates first. When a left-hand number arrives, its right side is already on the stack. `3` is seen first, and its answer is `-1`.
:::

:::qa
Why do smaller candidates leave the stack?
---
If the top number is smaller than or equal to the current number, it cannot be the next greater. `1` sat above `3` when `2` arrived. `1` is smaller, so it pops. `3` is bigger, so it stays. `peek` turns it into the answer without removing it.
:::

:::qa
When do you write -1?
---
After the smaller candidates are gone, an empty stack means no strictly bigger number remains on the right. The code writes `-1`. That happens for `3`, because the stack is empty at the start of the scan. An `int` cannot hold `null`.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) — Easy
2. [Min Stack](https://leetcode.com/problems/min-stack/) — Medium
3. [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) — Medium
4. [Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/) — Easy
5. [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/) — Medium
6. [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) — Hard
