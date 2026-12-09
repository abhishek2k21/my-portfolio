---
title: Recursion
slug: recursion
section: dsa
description: Stop at a base case, wait on the call stack, then build factorial and digit sum on the way back.
tags: [recursion, base-case, stack]
---

## Why it matters

Recursion means a method calls itself. You have already built methods, and you have called one method from another. Here the caller and the called method share a name. Each call takes a slightly smaller question with it.

This chapter asks three questions. Why does the call never stop without a base case? How does the call stack remember every wait? Why does a digit sum split off the last digit, and why do we trust the smaller call?

There are two programs. `fact(5)` is `120`. `fact(1)` is `1`. The digits of `123` sum to `6`. The sum of `9` is `9`. The numbers are small so you can write every call on paper. Do not take a large input yet. Stack depth is also a limit. That point arrives in the middle.

A loop can also compute a factorial and a digit sum. This chapter does not replace the loop. It teaches a smaller question, then a combine. Later trees use this habit. Practice on a number is cheap. The same mistake on a tree is expensive.

## Definition

A recursive method calls itself on a smaller input and stops at a base case. The call stack stores each waiting call until the base case returns.

Factorial of `n` is `n` times factorial of `n - 1`. Factorial of `1` or `0` is `1`. The digit sum of `n` is the last digit plus the digit sum of `n / 10`. The sum of `0` is `0`.

A tiny example: `fact(3)` is `3 * fact(2)`. `fact(2)` is `2 * fact(1)`. `fact(1)` is directly `1`. On the way back that is `2`, then `6`.

## Example

Brute means the first slow way. Here brute can be a loop, or a recursion that forgets to shrink and never returns. Better means you count the steps. Name the base case first, then one smaller call. Optimal means you name the tight family. For these two problems that is one smaller call, such as `O(n)` calls. Factorial does not need a stored list of every `n`. The digit sum does not need a loop plus an extra stack. Memoization is a later chapter. The win here is a base case you can point at.

### 1. Base case

The base case is the line that does not call again. It gives a direct answer. Without this line, recursion keeps asking the same question forever.

#### 1.2 Factorial

```text
fact(5) = 5 * fact(4)
fact(4) = 4 * fact(3)
fact(3) = 3 * fact(2)
fact(2) = 2 * fact(1)
fact(1) = 1
```

`fact(1)` is directly `1`. The second line is that. It does not call `fact(0)`, because `n <= 1` catches it first. `fact(0)` would also be `1` in this code, but this `main` does not call it. Both calls are deliberately small.

```java FactorialDemo.java run
public class FactorialDemo {
    static int fact(int n) {
        if (n <= 1) return 1;
        return n * fact(n - 1);
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(fact(5));
        System.out.println(fact(1));
    }
}
```

**Expected output**

```output
120
1
```

`fact(5)` is `120`. `fact(1)` is `1`, because the base case returns that. The middle `24` and `6` are not printed. They are answers inside the stack. You have already written them on paper.

### 2. The call stack

Each call is a frame. The frame remembers its own `n`, and it also remembers what to do after the answer arrives. The pile of frames is the stack.

#### 2.1 Each call waits

Each waiting call stays on the stack while the smaller call is still open. Frame `5` waits. Frame `3` waits. Frame `1` returns.

#### 2.2 A smaller problem

```text
fact(1) returns 1
fact(2) waits, then 2 * 1
fact(3) waits, then 3 * 2
fact(4) waits, then 4 * 6
fact(5) waits, then 5 * 24
```

### 3. Digit sum

Digit sum is the same shape, with a different combine. Instead of multiply, it is the last digit plus the number that remains. The base is now `0`, because the answer of an empty sum is `0`.

#### 3.1 Last digit

`123` peels to `12`, then to `0`. Take the last digit, and hand the smaller number to the inner call. The inner call does not redo the digit you already saved.

#### 3.2 Trust the rest

```text
sum(123) = 3 + sum(12)
sum(12)  = 2 + sum(1)
sum(1)   = 1 + sum(0)
sum(0)   = 0
```

A negative number is not a promise of this method. In Java, a negative `% 10` can give a negative digit. The sum would look strange. Take a non-negative from the caller. `main` sends `123` and `9`. Both are safe.

> Remember: without a base case, recursion does not stop. Each call asks a smaller question and waits on the stack. In a digit sum the last digit is `% 10` and the rest is `/ 10`.

```java DigitSum.java run
public class DigitSum {
    static int sum(int n) {
        if (n == 0) return 0;
        return (n % 10) + sum(n / 10);
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(sum(123));
        System.out.println(sum(9));
    }
}
```

**Expected output**

```output
6
9
```

The digits of `123` are `1 + 2 + 3`. The sum is `6`. The digit sum of `9` is `9`, because there is one digit and `sum(0)` adds zero. The middle calls are not printed. The output is only the two lines from `main`.

## Dry run

fact(5) waits on fact(4), which waits on fact(3), then fact(2), then fact(1). fact(1) returns 1. Then 2 * 1 is 2, 3 * 2 is 6, 4 * 6 is 24, and 5 * 24 is 120. That is the first line. fact(1) prints 1 and makes no further call. sum(123) adds 3 + sum(12), then 2 + sum(1), then 1 + sum(0). sum(0) is 0, so the way back is 1, then 3, then 6. sum(9) is 9 + sum(0), which prints 9.

## Common mistakes

- No base case, or a base case the input never hits. The stack grows until it crashes.
- Shrinking the wrong way, such as fact(n) calling fact(n) or fact(n + 1).
- Trusting a huge n. Factorial's stack depth is n, and the int overflows long before the stack does.
- Printing only the deepest return and forgetting each caller still multiplies on the way back.

## Summary

- **1. Base case.** The base case is the line that does not call again.
- **2. The call stack.** The frame remembers its own `n`, and it also remembers what to do after the answer arrives.
- **3. Digit sum.** Digit sum is the same shape, with a different combine.
- without a base case, recursion does not stop. Each call asks a smaller question and waits on the stack. In a digit sum the last digit is `% 10` and the rest is `/ 10`.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. If the `fact` base case returns `0`, what does `fact(5)` become? Why?

:::answer
**Answer:** `fact(5)` becomes `0`. If the base returns `0` whenever `n <= 1`, then `fact(1)` is `0`. On the way back, `fact(2) = 2 * 0 = 0`, `fact(3) = 3 * 0 = 0`, `fact(4)` is `0`, and `fact(5)` is `0`.

```java Dsa04Q1.java run
public class Dsa04Q1 {
    static int fact(int n) {
        if (n <= 1) return 0;
        return n * fact(n - 1);
    }
    public static void main(String[] args) {
        // a zero base wipes every product above it
        System.out.println(fact(5));
    }
}
```

**Expected output**

```output
0
```
:::

2. While `fact(4)` is waiting, which values of `n` are alive on the stack?

:::answer
**Answer:** `4`, `3`, `2`, and `1` are alive on the stack. `fact(4)` waits on `fact(3)`. `fact(3)` waits on `fact(2)`. `fact(2)` waits on `fact(1)`. Before the base returns `1`, all four frames are open. Each frame keeps its own `n`.

```java Dsa04Q2.java run
public class Dsa04Q2 {
    static int[] stack = new int[8];
    static int top = 0;
    static int fact(int n) {
        stack[top++] = n;
        if (n <= 1) {
            for (int i = 0; i < top; i++) System.out.println(stack[i]);
            top--;
            return 1;
        }
        int ans = n * fact(n - 1);
        top--;
        return ans;
    }
    public static void main(String[] args) {
        // print the frames that are open when the base is reached
        fact(4);
    }
}
```

**Expected output**

```output
4
3
2
1
```
:::

3. If `fact(n)` calls `fact(n)` itself, why does it still not stop even with a base case?

:::answer
**Answer:** It still does not stop, because `n` never gets smaller. The demo returns `-1` after four calls so it can finish. The real call never arrives at the base. `fact(4)` calls `fact(4)` again. `n` stays `4`.

```java Dsa04Q3.java run
public class Dsa04Q3 {
    static int calls = 0;
    static int fact(int n) {
        calls++;
        if (calls > 4) return -1;
        if (n <= 1) return 1;
        return fact(n);
    }
    public static void main(String[] args) {
        // same n forever, so the base line is never the reason we stop
        System.out.println(fact(4));
        System.out.println(calls);
    }
}
```

**Expected output**

```output
-1
5
```
:::

## Interview Q&A

:::qa
What is the difference between recursion and a loop when both can give the same answer?
---
A loop changes the value inside one frame. Recursion builds a new frame for every smaller question and waits. Factorial and digit sum can both be done with a loop. The answer can be the same. The stack bill is not the same.
:::

:::qa
Why does StackOverflowError not arrive on a small factorial, and when will it arrive?
---
`fact(5)` builds five frames. Java's stack gives that much room easily. The output reaches `120`. The depth is small. When each call reduces by only one, the depth is `n`. When `n` is very large, the frame limit can break, before or after the number's own limit.
:::

:::qa
Why does the base-case return value depend on the operation?
---
The number that belongs in an empty calculation is the base. In multiply, the empty product is `1`. Multiply anything by `1` and it stays itself. In addition, the empty sum is `0`. Add `0` to anything and it stays itself. That is why `fact` gives `1`. That is why `sum` gives `0`.
:::

:::qa
How would you write the full stack of fact(5) in an interview?
---
First write the calls on the way down: `5` waits, `4` waits, `3` waits, `2` waits, `1` returns `1`. Then write the multiply on the way up: `2`, `6`, `24`, `120`. Each frame has its own `n`. The `n` of `fact(5)` is still `5` while `1` is running below. Writing only the final `120` is unfinished.
:::

:::qa
Why are n % 10 and n / 10 written together?
---
`% 10` pulls out the last digit without damaging the number, if you keep it in a separate expression. `/ 10` removes that digit and gives the remaining number, as an integer. Together they peel one digit. The next call is on that smaller number. If you only do `%`, the number never gets smaller.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) — Easy
2. [Power of Two](https://leetcode.com/problems/power-of-two/) — Easy
3. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
4. [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) — Easy
5. [Pow(x, n)](https://leetcode.com/problems/powx-n/) — Medium
6. [Subsets](https://leetcode.com/problems/subsets/) — Medium
