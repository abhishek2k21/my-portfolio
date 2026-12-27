---
title: Recursion
slug: recursion
section: dsa
description: Stop at a base case, wait on the call stack, then build factorial and digit sum on the way back.
tags: [recursion, base-case, stack]
---

## Why it matters

Recursion means a method calls itself on a smaller input and stops at a base case. Here we cover the base case, the call stack, `O(log10 n)` digit sum, and branching `O(2^n)` Fibonacci (plus why Java has no TCO).

The samples stay small (`fact(5) = 120`, `sum(123) = 6`, `fib(6) = 8`) so every call can be traced on paper—this habit powers trees later.

## Definition

A recursive method calls itself on a smaller input and stops at a base case, while the call stack stores each waiting call until the base case returns.

The factorial of `n` is `n` times the factorial of `n - 1` (with `1` or `0` returning `1`), and the digit sum of `n` is the last digit plus the digit sum of `n / 10` (with `0` returning `0`).

As a quick example, `fact(3)` is `3 * fact(2)`, `fact(2)` is `2 * fact(1)`, and `fact(1)` is directly `1`, so on the way back the answers become `2` and then `6`.

## Example

Brute means the first slow approach—here, either a plain loop or a recursion that forgets to shrink and never returns. Better means counting the steps by naming the base case first and making smaller calls. Optimal means naming the tight family: `fact(n)` takes `O(n)` calls and `O(n)` stack frames, while digit sum on a `d`-digit number `n` takes `O(log10 n)` calls and `O(d)` (`O(log10 n)`) call-stack space—even without a loop, recursion still allocates its own stack frames. Memoization comes in a later chapter; the win here is a base case you can point to clearly.

### 1. Base case

The base case is the line that does not call again. It gives a direct answer. Without this line, recursion keeps asking the same question forever.

#### 1.1 The stop

Each call asks a slightly smaller question: `fact(5)` calls `fact(4)`, and `fact(1)` stops and returns directly. Without that stop, the calls never end.

#### 1.2 Factorial

```text
fact(5) = 5 * fact(4)
fact(4) = 4 * fact(3)
fact(3) = 3 * fact(2)
fact(2) = 2 * fact(1)
fact(1) = 1
```

`fact(1)` returns `1` directly as the second printed line. It never calls `fact(0)` because `n <= 1` catches `1` first (`fact(0)` would also return `1` in this code). Always guard `n < 0` with `IllegalArgumentException` before checking `n <= 1`—otherwise `fact(-1)` would hit `n <= 1` and silently return `1`, or if written `n == 1` it would recurse infinitely.

```java FactorialDemo.java run
public class FactorialDemo {
    static int fact(int n) {
        if (n < 0) throw new IllegalArgumentException("n must be >= 0");
        if (n <= 1) return 1;
        return n * fact(n - 1);
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(fact(5));
        System.out.println(fact(1));
        try {
            fact(-1);
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}
```

**Expected output**

```output
120
1
n must be >= 0
```

`fact(5)` is `120` and `fact(1)` is `1` because the base case returns `1` directly. The middle values `24` and `6` are not printed—they live inside the stack frames you already traced on paper.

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

`123` peels to `12`, then to `1`, then to `0`. Take the last digit, and hand the smaller number to the inner call. Dividing by `10` each time takes `O(log10 n)` calls and `O(d)` stack frames for a `d`-digit number.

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

The digits of `123` are `1 + 2 + 3`, which sums to `6`, while `9` sums to `9` because there is only one digit and `sum(0)` adds zero. The intermediate calls are not printed, so the output is only the two lines from `main`.

### 4. Branching recursion and TCO

#### 4.1 Fibonacci O(2^n)

So far each call made one smaller call in a single chain. In branching recursion, each call splits into two (or more) calls—like a rumor where each person tells two friends. `fib(n) = fib(n - 1) + fib(n - 2)` forms a call tree that recomputes the same subproblems over and over, growing to `O(2^n)` time (with `O(n)` stack depth).

```java FibDemo.java run
public class FibDemo {
    static int calls = 0;
    static int fib(int n) {
        calls++;
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }
    public static void main(String[] args) {
        // fib(6) = 8, and branching repeats work (25 calls)
        System.out.println(fib(6));
        System.out.println(calls);
    }
}
```

**Expected output**

```output
8
25
```

#### 4.2 No TCO in Java

Some languages reuse the current stack frame when the recursive call is the very last action (tail-call optimization, or TCO). Java does not have TCO on the JVM, so every recursive call still allocates a real stack frame—meaning deep recursion can still throw `StackOverflowError`.

## Dry run

`fact(5)` calls `fact(4)`, `fact(3)`, `fact(2)`, and `fact(1)`, then unwinds `1 * 2 * 3 * 4 * 5 = 120`, `fact(1)` returns `1` immediately, and `fact(-1)` throws `IllegalArgumentException` caught in `main` (`n must be >= 0`). `sum(123)` computes `3 + sum(12)`, `2 + sum(1)`, and `1 + sum(0)` to return `6`, `sum(9)` returns `9`, and `fib(6)` makes `25` calls to return `8`.

## Common mistakes

- No base case, or a base case the input never hits. The stack grows until it crashes.
- Shrinking the wrong way, such as fact(n) calling fact(n) or fact(n + 1).
- Trusting a huge n. Factorial's stack depth is n, and the int overflows long before the stack does.
- Printing only the deepest return and forgetting each caller still multiplies on the way back.

## Summary

- **1. Base case.** The base case is the line that does not call again.
- **2. The call stack.** The frame remembers its own `n`, and it also remembers what to do after the answer arrives.
- **3. Digit sum.** Digit sum is the same shape, with a different combine.
- Without a base case, recursion does not stop. Each call asks a smaller question and waits on the stack, and in a digit sum the last digit is `% 10` while the rest is `/ 10`.
- **4. Branching & TCO.** Branching calls like `fib(n)` take `O(2^n)` time, digit sum takes `O(log10 n)` (`O(d)` stack frames), and Java has no TCO so every call keeps its own stack frame.

## Practice

1. If the `fact` base case returns `0`, what does `fact(6)` become? Why?

:::answer
**Answer:** `fact(6)` becomes `0`. If the base returns `0` whenever `n <= 1`, then `fact(1)` is `0`. On the way back, `fact(2) = 2 * 0 = 0`, and every frame above it multiplies by `0`, so `fact(6)` is `0`.

```java Dsa04Q1.java run
public class Dsa04Q1 {
    static int fact(int n) {
        if (n <= 1) return 0;
        return n * fact(n - 1);
    }
    public static void main(String[] args) {
        // a zero base wipes every product above it
        System.out.println(fact(6));
    }
}
```

**Expected output**

```output
0
```
:::

2. While `sum(456)` is waiting, which values of `n` are alive on the stack, and why is that `O(log10 n)` calls?

:::answer
**Answer:** `456`, `45`, `4`, and `0` are alive on the stack—one frame per digit plus the base (`O(d)` / `O(log10 n)`).

```java Dsa04Q2.java run
public class Dsa04Q2 {
    static int[] stack = new int[8];
    static int top = 0;
    static int sum(int n) {
        stack[top++] = n;
        if (n == 0) {
            for (int i = 0; i < top; i++) System.out.println(stack[i]);
            top--;
            return 0;
        }
        int ans = (n % 10) + sum(n / 10);
        top--;
        return ans;
    }
    public static void main(String[] args) {
        // print the frames that are open when the base is reached
        sum(456);
    }
}
```

**Expected output**

```output
456
45
4
0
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
3. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy (later, after DP)
4. [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) — Easy (later, after ch10)
5. [Pow(x, n)](https://leetcode.com/problems/powx-n/) — Medium (binary exponentiation)
6. [Subsets](https://leetcode.com/problems/subsets/) — Medium (later, after Backtracking)
