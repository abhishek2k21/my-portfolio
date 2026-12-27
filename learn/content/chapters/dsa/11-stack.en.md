---
title: Stack
slug: stack
section: dsa
description: Valid parentheses, next greater element, and monotonic stack variants.
tags: [stack, parentheses, next-greater]
---

## Why it matters

A stack does not open from the middle: you add at one end and remove from that same end.

A pile of plates follows the same rule—you place a new plate on top and take from that same top, while any plate in the middle waits until the plates above it are gone. That rule is called last in, first out (LIFO).

`push` places a value on top, `pop` removes the top value, and `peek` reads the top without removing it.

Three questions sit in this chapter: why openers `(`, `[`, `{` push and closers `)`, `]`, `}` must match the top, why next greater scans from the right and drops smaller candidates, and why an empty stack means two different things in the two programs.

In `({[]})`, every closer matches the opener on top and the stack ends empty, printing `true`; in `(]`, the closer `]` does not match `(`, printing `false`. On `{2, 1, 3}`, the next greater answers are `3`, `3`, and `-1`.

## Definition

A stack is last in, first out. Push adds at the same end that pop removes from. You do not pull from the middle.

Parentheses are fine when each closer `)`, `]`, `}` finds its matching opener `(`, `[`, `{` on top of the stack, and the stack is empty at the end. Pushing only `(` and popping on any other character would wrongly accept `(]`.

Next greater keeps the numbers that are still waiting for a bigger number on their right. When none remains, the answer is `-1`.

:::diagram
title: Last in, first out
caption: Push 1, then 2, then 3. The top is 3. pop returns 3, and 2 becomes the new top. 1 is still at the bottom.
lane: top 3
lane: 2
lane: bottom 1
:::

## Example

Brute means the direct approach that gets the right answer even if it is slow or uses extra memory—here, scanning right from every index in `O(n²)` time for next greater. Better and optimal use a stack to keep candidates in decreasing order: when the current value is larger, smaller candidates pop, so each index is pushed and popped at most once for `O(n)` time and `O(n)` extra space.

For parentheses, a simple counter works for a single bracket type, whereas mixed bracket types need the opener saved on a stack—making a stack the optimal tool for this check.

### 1. Last in first out

The top value leaves first. The latest opener must match the next closer.

#### 1.1 Parentheses

`({[]})` pushes `(`, `{`, `[`, then each closer matches and pops the top opener so `isEmpty` returns `true`.

By contrast, `(]` pushes `(`, then `]` sees `(` on top instead of `[` and immediately returns `false`—a naive check that only pushes `(` and pops on any other character would wrongly return `true` here. Similarly, `(()` leaves one `(` on the stack at the end, so `isEmpty` returns `false`.

```java ValidParens.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class ValidParens {
    static boolean ok(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(' || c == '[' || c == '{') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if ((c == ')' && top != '(')
                        || (c == ']' && top != '[')
                        || (c == '}' && top != '{')) {
                    return false;
                }
            }
        }
        return stack.isEmpty();
    }
    public static void main(String[] args) {
        // valid mixed brackets, mismatched closer (], and leftover opener (()
        System.out.println(ok("({[]})"));
        System.out.println(ok("(]"));
        System.out.println(ok("(()"));
    }
}
```

**Expected output**

```output
true
false
false
```

The first line is `({[]})`, and it is `true`. The second line is `(]`, and it is `false`. The third line is `(()`, and it is `false`. `true` and `false` print without quotes.

An empty string never enters the loop. `isEmpty` is `true`. A lone `)` sees an empty stack and returns `false` before `pop`.

### 2. Next greater

Here the stack does not store characters. It stores numbers. Each index wants the first strictly bigger number on its right. When none exists, the answer is `-1`.

#### 2.1 Scan from the right

The array is `2, 1, 3`. The next greater of `2` is `3`. The `1` in the middle is smaller, so it is not the answer for `2`. The next greater of `1` is also `3`. Nothing sits to the right of `3`, so the answer is `-1`. Three prints show that order.

#### 2.2 Drop smaller candidates

The scan starts at the right: `3` is pushed first with answer `-1` because the stack is empty. Next, `1` arrives and sees `3` on top—since `3` is bigger, `1` gets `3` and is pushed onto the stack. Finally, `2` arrives and sees `1` on top: `1` is smaller so it pops, revealing `3` which is bigger, so `2` gets `3` via `peek` without removing `3`. Any smaller value that already popped never comes back.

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

### 3. Monotonic stack variants

Think of a row of buildings: a taller building blocks every shorter building behind it from view, so you only keep heights in decreasing order on the stack. Flipping the comparison (`>=` instead of `<=`) keeps an increasing stack for **next smaller element**, and storing **indexes** instead of values lets you compute distances such as `j - i` (Daily Temperatures).

## Dry run

Walk `({[]})` with the stack: each opener pushes and each closer matches the top opener before popping, leaving the stack empty so the first line prints `true`, whereas `(]` fails the match check (`(` vs `]`) and `(()` ends with one `(` left, printing `false` and `false`.

Next greater walks `2, 1, 3` from the right: `3` gets `-1`, `1` sees `3`, and before `2` is answered the smaller `1` pops so `3` becomes its answer as well, printing `3`, `3`, and `-1`. Note that popping an empty stack is a failure, not zero.

## Common mistakes

- Calling `pop` on an empty stack. Check `isEmpty` before `pop`.
- Treating any non-`(` character as a valid closer without checking the matching pair (`(]` must return `false`).
- Forgetting the final empty check. A leftover opener means the brackets are not valid.
- Storing values when you need index distances (like Daily Temperatures), or pushing before popping smaller candidates in a monotonic stack.
- Using a queue here. The newest opener is the one that must close first.

## Summary

- **Parentheses.** Openers `(`, `[`, `{` push; each closer must match the top opener, and the stack must be empty at the end.
- **Next greater.** The scan runs from the right. A smaller or equal candidate pops. A bigger `peek` is the answer.
- **Monotonic variants.** Flipping `<=` to `>=` gives next smaller, and storing indexes gives distances (`j - i`).
- **Empty stack.** An empty stack on a closer means `false`. In next greater, an empty stack means `-1`.
- **Sample.** `({[]})` is `true`, `(]` and `(()` are `false`, and next greater for `2, 1, 3` is `3`, `3`, `-1`.

The next chapter is the queue. There, the one who came first leaves first.

## Practice

1. On a new input `"{[()]}"` vs `"(]"`, why does the first return `true` while the second returns `false`?

:::answer
**Answer:** `"{[()]}"` pushes `{`, `[`, `(`, then each closer matches and pops the exact opener on top, leaving the stack empty (`true`). In `"(]"`, `(` is pushed, then `]` does not match `(`, so it returns `false` immediately.

```java Dsa11Q1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q1 {
    static boolean ok(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(' || c == '[' || c == '{') stack.push(c);
            else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if ((c == ')' && top != '(') || (c == ']' && top != '[') || (c == '}' && top != '{')) return false;
            }
        }
        return stack.isEmpty();
    }
    public static void main(String[] args) {
        // matching mixed brackets vs mismatched (]
        System.out.println(ok("{[()]}"));
        System.out.println(ok("(]"));
    }
}
```

**Expected output**

```output
true
false
```
:::

2. On a new input `((()`, why is it `false` at the end, even though one `)` already popped?

:::answer
**Answer:** It is `false` because two `(` remain. There were three pushes and one pop. The close had an open before it, so nothing crashed. The mistake is the leftover opens at the end: `isEmpty` is `false` and `size` is `2`.

```java Dsa11Q2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q2 {
    public static void main(String[] args) {
        // two opens remain after a single pop
        String s = "((()";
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
2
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
Why is ({[]}) valid and (] not valid?
---
`({[]})` pushes `(`, `{`, `[`, and each closer matches the opener on top, leaving the stack empty at the end. In `(]`, `]` pops `(`, sees a mismatch, and returns `false` right away.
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
