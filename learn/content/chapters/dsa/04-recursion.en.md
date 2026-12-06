---
title: Recursion
slug: recursion
section: dsa
description: The base case, the call stack, factorial, and the sum of digits.
tags: [recursion, base-case, stack]
---

## Introduction

Recursion means a method calls itself. You have already built methods. You have called one method from another. Here the caller and the method being called share a name. The only difference is that each call takes a slightly smaller question with it.

This chapter asks three questions. Why does this call never stop without a base case? How does the call stack remember every wait? Why does a digit sum separate the last digit from the number that remains, and why do we trust the smaller call?

There are two programs. `fact(5)` is `120`. `fact(1)` is `1`. The sum of the digits of `123` is `6`. The sum of `9` is `9`. These numbers are small so you can write every call on paper. Do not take a large input yet. The depth of the stack is also a limit. That point will arrive in the middle.

A loop can also compute a factorial and a digit sum. This chapter did not come to defeat the loop. It came so you learn "a smaller question, then combine." Later trees will run on this habit. Practice on a number is cheap. The same mistake on a tree is expensive.

A system like Amazon can make the picture concrete: a smaller box inside a box, or a folder inside a folder. The smallest box is the base case. Each open box waits on a stack until the inner one answers. That is an analogy, not Amazon's warehouse code.

## 1. Base case

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: ek request ko tab rokta hai jab sabse chhota case mil jaaye, aur uske baad aur request na khole.
en: Swiggy stops a request when the smallest case is reached, and not open another request after that. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Boxes inside boxes
subtitle: Like Swiggy packing a smaller box inside a box and stopping at the base
nodes: Box 5 | Box 2 | Box 1
captions: 5 times rest | smaller | stop
pill: ok | base case
step: 1. Outer box | Its number times the inner answer | focus: 0
step: 2. Shrink | Each call opens one smaller box | focus: 1
step: 3. Smallest box | Return 1, and make no further call | focus: 2
:::

The base case is the line that does not call again. It gives a direct answer. Without this line, recursion keeps asking the same question forever.

### 1.1 The stop

:::steps
title: The stop
subtitle: Like a worked trace of The stop
nodes: fact | if (n <= 1) return 1 | n | 1
captions: start | check | result | edge
pill: ok | trace
step: 1. fact | It is like telling a smaller cousin, "work out this slightly smaller sum and hand it back." That cousin says the same thing to an even smaller cousin. | focus: 0
step: 2. if (n <= 1) return 1 | Someone has to say, "there is nothing smaller now, here is the answer." That cousin is the base case. | focus: 1
step: 3. n | When n is one or smaller, the method returns 1. | focus: 2
step: 4. 1 | Stopping is the job of this line. | focus: 3
:::

It is like telling a smaller cousin, "work out this slightly smaller sum and hand it back." That cousin says the same thing to an even smaller cousin. Someone has to say, "there is nothing smaller now, here is the answer." That cousin is the base case. That cousin stops.

In `fact`, that line is `if (n <= 1) return 1`. When `n` is one or smaller, the method returns `1`. It does not call `fact(n - 1)`. Stopping is the job of this line. The `return 1` is there because a multiply comes later. If you return `0` here, the whole product becomes `0`. `5 * 4 * 3 * 2 * 0` is not one hundred twenty. It is `0`. Multiplying by `1` does not change a number. That is why the small factorials are `1`. `1!` is also `1`. Mathematics treats `0!` as `1` as well. This code gives both of them `1` through `n <= 1`.

Write the base case first, and the recursive call after it. Keep that habit. Otherwise the eye sticks on the call and forgets to stop. The compiler does not catch this forgetfulness. The program runs, then falls when the stack runs out. A `StackOverflowError` arrives. The chapter on exceptions comes later. For now, know this: infinite recursion is a crash, not a wrong number.

Making `n` smaller on every call is also part of stopping. The base case is a door. `n - 1` is the path that leads to the door. If the door exists and the path does not, you never arrive. A `fact(n)` that calls `fact(n)` itself will not stop even with a base case. The input is the same. The condition never becomes true if the starting `n` is large.

A system like Amazon can pack a box inside a box. Box 5 holds a smaller box, that box holds a smaller one, and the smallest box is closed and does not open another. The nodes `Box 5 | Box 2 | Box 1` are that shrink. The smallest box is the stop. This is not Amazon's packing software.

### 1.2 Factorial

`fact(5)` means `5 * fact(4)`. `fact(4)` means `4 * fact(3)`. In the same way, `fact(2)` means `2 * fact(1)`. `fact(1)` is the base. It gives `1`. Now we climb back. `2 * 1 = 2`. `3 * 2 = 6`. `4 * 6 = 24`. `5 * 24 = 120`. That is the first line.

```text
fact(5) = 5 * fact(4)
fact(4) = 4 * fact(3)
fact(3) = 3 * fact(2)
fact(2) = 2 * fact(1)
fact(1) = 1
```

`fact(1)` is directly `1`. The second line is that. It does not call `fact(0)`, because `n <= 1` catches it first. `fact(0)` would also be `1` in this code, but this `main` does not call it. Both calls are deliberately small.

Why is the multiply by `n`, and not by `n - 1`? This frame's job is to apply its own `n`. The cousin has already given the smaller factorial. In a line of `5` people, the last person can sit in `5` places, and the remaining line is `fact(4)`. That story is there so you remember. In the code the story is one line: `return n * fact(n - 1)`.

A negative `n` is not a promise of this method. `n <= 1` would give that a `1` as well. `-3` is not a factorial. In an interview, say: "I am assuming non-negative." Otherwise the base case walks off into infinite negatives if you stop only at `n == 0` and the caller sends a negative. `<=` is a safety here for the small positive side. Really rejecting a negative needs a separate check. This file does not have it.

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

## 2. The call stack

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: har khula box stack pe yaad rakhe jab tak andar wala box apna jawab na de de.
en: Netflix remembers every open box on a stack until the inner box returns an answer. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Open boxes wait
subtitle: Like Netflix keeping every open box waiting on a stack
nodes: Frame 5 | Frame 3 | Frame 1
captions: waits | waits | returns 1
pill: warn | depth n
step: 1. Outer wait | Frame 5 waits until 4 comes back | focus: 0
step: 2. Middle | Each frame remembers its own n | focus: 1
step: 3. Return | Multiply from the bottom back to the top | focus: 2
:::

Each call is a frame. The frame remembers its own `n`, and it also remembers what to do after the answer arrives. The pile of frames is the stack.

### 2.1 Each call waits

:::steps
title: Each call waits
subtitle: Like a worked trace of Each call waits
nodes: fact(5) | fact(4) | fact(1) | 1
captions: start | check | result | edge
pill: ok | trace
step: 1. fact(5) | cannot multiply until comes back. | focus: 0
step: 2. fact(4) | This wait does not end until gives directly. | focus: 1
step: 3. fact(1) | At that moment five frames are alive. | focus: 2
step: 4. 1 | The top one, which was built first, still remembers 5. | focus: 3
:::

`fact(5)` cannot multiply until `fact(4)` comes back. It waits. `fact(4)` waits too. This wait does not end until `fact(1)` gives `1` directly. At that moment five frames are alive. The top one, which was built first, still remembers `5`. The bottom one is the base.

On the way back, the lower frame finishes. Its number is handed to the one above. The one above multiplies and then finishes itself. The pile gets smaller. At the end `main` receives `120`. `main` was a frame too. It was waiting underneath the `fact` frames.

This is memory. Each frame has a cost. On `fact(5)` the cost is small. On `fact(10000)`, `int` will overflow in the middle, because the product becomes huge. The stack can also fall on a wait that long. Those are two different limits. When the depth of recursion matches the input, the fear is real on a large input. The depth of factorial is `n`, because each call reduces `n` by only one.

A loop does not build this pile. One frame keeps reducing `n`. The time of both can be `O(n)`. The space is `O(n)` frames in recursion, and `O(1)` in a loop. That is the language of the previous complexity chapter. Here it shows that a wait is not free. The stack is that bill.

Amazon leaves every open box on a stack while it waits for the box inside. Frame 5 waits, frame 3 waits, frame 1 returns. The nodes are those frames. The company is the picture of the wait, not a real call stack inside Amazon.

### 2.2 A smaller problem

You can write the recursive call only when you trust the smaller question. The frame of `fact(5)` does not have to write the whole table of `fact(4)`. It only knows this: whatever number comes back, multiply it by `5`. If the smaller answer is right, this answer is right too. The base case makes the smallest question right. Each layer above adds one more right layer.

This trust breaks when the smaller question is not actually smaller. `n - 1` is smaller. Handing `n` back to `n` is not smaller. `n - 2` is also smaller, but then you skip a value. A skip is wrong in factorial, because the middle multiply disappears. Shrink by only as much as the rule asks. Here the rule is one less.

Two recursive calls are also possible. Merge in sorting will do that: half on the left, half on the right. There too, each call makes the range smaller, and the base stops at one element. Today one call is enough. The habit is the same. Make it smaller. Trust it. Combine on the way back.

```text
fact(1) returns 1
fact(2) waits, then 2 * 1
fact(3) waits, then 3 * 2
fact(4) waits, then 4 * 6
fact(5) waits, then 5 * 24
```

The call goes from the top downward. The number comes from the bottom upward. Do not treat those two directions as one. On paper, write down to the bottom first. Then multiply upward. People who write `120` immediately are not seeing the stack. Writing the whole pile on a small `n` is the practice.

## 3. Digit sum

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: parcel id ka aakhri digit alag kare aur bachi hui chhoti id andar ke folder ko de.
en: IRCTC peels the last digit of a parcel id and hand the smaller id to an inner folder. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Peel one digit
subtitle: Like IRCTC peeling the last digit of a parcel id
nodes: 123 | 12 | 0
captions: plus 3 | plus 2 | base 0
pill: ok | digit sum
step: 1. Last digit | 3 from 123, and 12 remains | focus: 0
step: 2. Inner folder | The smaller id brings back its sum | focus: 1
step: 3. Empty id | The sum of 0 is 0, and there is no further call | focus: 2
:::

Digit sum is the same shape, with a different combine. Instead of multiply, it is the last digit plus the number that remains. The base is now `0`, because the answer of an empty sum is `0`.

### 3.1 Last digit

:::steps
title: Last digit
subtitle: Like a worked trace of Last digit
nodes: n % 10 | 123 % 10 | 3 | 9 % 10
captions: start | check | result | edge
pill: ok | trace
step: 1. n % 10 | In a decimal number the last digit is n % 10. | focus: 0
step: 2. 123 % 10 | The remaining number is n / 10, integer division. | focus: 1
step: 3. 3 | Java cuts off the fraction. | focus: 2
step: 4. 9 % 10 | That is what we want here. | focus: 3
:::

In a decimal number the last digit is `n % 10`. `123 % 10` is `3`. `9 % 10` is `9`. The remaining number is `n / 10`, integer division. `123 / 10` is `12`. Java cuts off the fraction. That is what we want here. `3` has already been saved apart. It should not remain inside `12`.

`9 / 10` is `0`. After one digit, nothing remains. That zero reaches the base. `sum(9)` still makes one recursive call. That call is `sum(0)`. Some people return `n` directly when `n < 10`. That also gives the right sum. The rule in this file is different, and it is one rule: until the number is zero, take the last digit and give the rest to a call. There is no second rule for a single digit.

`sum(0)` is `0`. There are no more digits. Their sum is zero. `return 0` is different from the `1` of multiply. The empty element of addition is `0`. The empty element of multiplication is `1`. The base case changes with the operation. Do not copy it and paste it on.

The nodes `123 | 12 | 0` are that peel. Amazon treats a parcel id the same way: take the last digit, and hand the smaller id to an inner folder. The folder does not redo the digit you already saved.

### 3.2 Trust the rest

:::steps
title: Trust the rest
subtitle: Like a worked trace of Trust the rest
nodes: sum(123) | 3 | 1 | 2
captions: start | check | result | edge
pill: ok | trace
step: 1. sum(123) | sees only in its own frame. | focus: 0
step: 2. 3 | It trusts that will bring their sum back. | focus: 1
step: 3. 1 | sum(1) sees only 1 and takes 0 from sum(0). | focus: 2
step: 4. 2 | On the way back: 1 + 0 = 1, then 2 + 1 = 3, then 3 + 3 = 6. | focus: 3
:::

`sum(123)` sees only `3` in its own frame. It leaves `1` and `2` to `sum(12)`. It trusts that `sum(12)` will bring their sum back. `sum(12)` sees only `2` and trusts `sum(1)`. `sum(1)` sees only `1` and takes `0` from `sum(0)`. On the way back: `1 + 0 = 1`, then `2 + 1 = 3`, then `3 + 3 = 6`. The first line of the program is `6`.

`sum(9)` is `9 + sum(0)`. `sum(0)` is `0`. The total is `9`. The second line is that. A single digit is its own sum. The extra call added `0`. The number did not change. This is not waste. It stops one rule from becoming two rules.

```text
sum(123) = 3 + sum(12)
sum(12)  = 2 + sum(1)
sum(1)   = 1 + sum(0)
sum(0)   = 0
```

A loop produces the same result. In a `while`, add `% 10` and keep doing `/ 10` until the number is finished. The time of both matches the number of digits. Recursion keeps as many frames on the stack as there are digits. On `123` there are three or four frames. No fear. A number with a hundred thousand digits will not fit in an `int` here. The size of `int` will run out first. This example is here so you can see the stack, not so you can set a speed record.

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

## Complexity

Factorial drops one call from `n` down to `1`. There are `n` calls, so the time is `O(n)`. Each call leaves a frame on the stack until the base returns, so the space is `O(n)`. The same work in one loop is `O(n)` time and `O(1)` space. Both can print the same number. The difference in the bill is the stack.

Digit sum drops one digit per call. The digits are near `log10(n)`, so the time and the stack are `O(log n)`. The base case stops on one digit when `n < 10`. Remove the base case and the stack does not grow with `n`. It never ends. On `n = 0` the factorial base is `1`, and no further call runs. On a negative input this code does not stop if the base only checks zero. The caller should reject a negative first.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Factorial recursion | `O(n)` | `O(n)` | One frame per call. The base returns `1` at `0` or `1`. |
| Factorial loop | `O(n)` | `O(1)` | The same multiply, one frame. The stack does not grow. |
| Digit sum | `O(log n)` | `O(log n)` | Each call does `n / 10`. The digits are the length. |
| Missing base case | `unbounded` | `unbounded` | The input never gets smaller. It runs until the stack overflows. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/). Plain recursion is `O(2^n)`. A memo or a loop is `O(n)`. `F(0)` and `F(1)` are the bases.

:::answer
**Answer:** `F(6)` is `8`.

Plain recursion splits every number into two calls, near `O(2^n)` calls. A loop keeps two variables: `0` and `1`, then `1, 1, 2, 3, 5, 8`. `F(0)` and `F(1)` are the bases, and the loop does not split them again. A memo also writes each number once, in `O(n)`.

```java Dsa04I1.java run
public class Dsa04I1 {
    public static void main(String[] args) {
        // two rolling numbers, not a tree of calls
        int n = 6;
        int a = 0;
        int b = 1;
        for (int i = 2; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        System.out.println(b);
    }
}
```

**Expected output**

```output
8
```

**Time and space:** The loop is `O(n)` time and `O(1)` space. Recursion without a memo is `O(2^n)` time.

**Edges:** `F(0)` is `0` and `F(1)` is `1`. A negative index is not in this sequence. The duplicate subproblems are exactly what a memo cuts away.
:::

2. [Power of Three](https://leetcode.com/problems/power-of-three/). Divide by 3 until you reach `1`. A negative and `0` are false.

:::answer
**Answer:** `true`. `27` is a power of three.

`27 / 3 = 9`, `9 / 3 = 3`, `3 / 3 = 1`. Stop at `1`. `1` itself is `3^0`, so it is `true`. `10` does not fall apart this way: integer division does not land on `1`, so it is `false`. A negative and `0` are `false` at the start.

```java Dsa04I2.java run
public class Dsa04I2 {
    public static void main(String[] args) {
        // divide by 3 until 1 remains
        int n = 27;
        boolean ok = n > 0;
        while (ok && n % 3 == 0) n /= 3;
        System.out.println(ok && n == 1);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** The divisions are `O(log n)` time and `O(1)` space.

**Edges:** `1` is `true`. `0` and a negative are `false`. `3` is `true`. A second factor, such as `6`, is `false`.
:::

3. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/). Recursion without a memo is `O(2^n)`. Two variables are `O(n)` time and `O(1)` space.

:::answer
**Answer:** `5` stairs have `8` ways.

`n = 1` has `1` way and `n = 2` has `2`. Each later step is the sum of the two before it: `3`, `5`, `8`. Plain recursion without a memo gives every branch two calls, `O(2^n)`. Two variables keep that sum in `O(n)` time and `O(1)` space.

```java Dsa04I3.java run
public class Dsa04I3 {
    public static void main(String[] args) {
        // each step is the sum of the two steps before it
        int n = 5;
        int a = 1;
        int b = 1;
        for (int i = 2; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        System.out.println(b);
    }
}
```

**Expected output**

```output
8
```

**Time and space:** The loop is `O(n)` time and `O(1)` space.

**Edges:** `n = 1` is `1`. `n = 2` is `2`. `n = 0` is not a normal input here. Order matters: two single steps and one double step are different ways even when the step sizes repeat.
:::

4. [Reverse Linked List recursion](https://leetcode.com/problems/reverse-linked-list/). The stack is `O(n)`. The loop reverse is `O(1)` extra space.

:::answer
**Answer:** `3, 2, 1`.

The list is `1 → 2 → 3`. The deepest call stops on `3`, and that node is the new head. On the way back, point `2.next` at `2`, then clear `2.next`. Do the same with `1`. The stack holds `n` frames. A loop with a previous pointer gives the same order in `O(1)` extra space.

```java Dsa04I4.java run
public class Dsa04I4 {
    static class Node {
        int v;
        Node next;
        Node(int v, Node next) {
            this.v = v;
            this.next = next;
        }
    }
    static Node rev(Node n) {
        if (n == null || n.next == null) return n;
        Node head = rev(n.next);
        n.next.next = n;
        n.next = null;
        return head;
    }
    public static void main(String[] args) {
        // the deepest node becomes the new head
        Node head = rev(new Node(1, new Node(2, new Node(3, null))));
        System.out.println(head.v);
        System.out.println(head.next.v);
        System.out.println(head.next.next.v);
    }
}
```

**Expected output**

```output
3
2
1
```

**Time and space:** The recursive reverse is `O(n)` time and `O(n)` stack space.

**Edges:** An empty list stays a null head. One node stays the head. A cycle is outside this code.
:::

5. [Pow(x, n)](https://leetcode.com/problems/powx-n/). Halving is `O(log n)`. When `n` is negative, watch `1 / x`, and the smallest int can overflow.

:::answer
**Answer:** `2^10` is `1024`.

Keep halving the exponent. `10` is even, so the base becomes `4` and the exponent becomes `5`. `5` is odd, so multiply `4` into the answer, square the base to `16`, and the exponent becomes `2`. Then the base is `256` and the exponent is `1`. The odd step multiplies `256` in. `1 * 4 * 256 = 1024`. Each step halves the exponent, `O(log n)`. A negative `n` needs `1 / x^|n|`, and the smallest int overflows when you negate it.

```java Dsa04I5.java run
public class Dsa04I5 {
    static long pow(long x, int e) {
        long ans = 1;
        while (e > 0) {
            if ((e & 1) == 1) ans *= x;
            x *= x;
            e >>= 1;
        }
        return ans;
    }
    public static void main(String[] args) {
        // square the base, halve the exponent
        System.out.println(pow(2, 10));
    }
}
```

**Expected output**

```output
1024
```

**Time and space:** Halving is `O(log n)` time and `O(1)` space in this loop.

**Edges:** Exponent `0` answers `1` for a non-zero base. A negative exponent is a fraction. `x = 0` with a negative exponent divides by zero.
:::

6. [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/). The calls follow a Catalan shape. The base is the open count and the close count.

:::answer
**Answer:** For `n = 2` the strings are `(())` and `()()`.

Place an open only while opens are below `n`. Place a close only while closes are below opens, so a close never runs ahead. For `n = 2` the first branch is two opens then two closes: `(())`. The other branch closes one pair and then writes the second pair: `()()`. The calls follow a Catalan shape. The base is the moment the string length is `2n`.

```java Dsa04I6.java run
public class Dsa04I6 {
    static void build(String cur, int open, int close, int n) {
        if (cur.length() == n * 2) {
            System.out.println(cur);
            return;
        }
        if (open < n) build(cur + "(", open + 1, close, n);
        if (close < open) build(cur + ")", open, close + 1, n);
    }
    public static void main(String[] args) {
        // open stays ahead of close, and both end equal
        build("", 0, 0, 2);
    }
}
```

**Expected output**

```output
(())
()()
```

**Time and space:** The calls track the size of the output. Time sits near the Catalan bound `O(4^n / sqrt(n))`, and the depth is `O(n)` space.

**Edges:** `n = 0` is one empty string. `n = 1` is only `()`. Letting a close get ahead of an open builds invalid lines.
:::

7. [Subsets](https://leetcode.com/problems/subsets/). Each element is take or skip. The time is `O(n * 2^n)` because every subset has to be written.

:::answer
**Answer:** Four subsets: `[1, 2]`, `[1]`, `[2]`, and `[]`.

Take `1` and take `2`. Take `1` and skip `2`. Skip `1` and take `2`. Skip both. Each element has two choices, so there are `2^n` subsets. Writing each subset costs up to `n`, so the time is `O(n * 2^n)`. An empty input has one subset, the empty list.

```java Dsa04I7.java run
public class Dsa04I7 {
    static void pick(int[] a, int i, java.util.List<Integer> cur) {
        if (i == a.length) {
            System.out.println(cur);
            return;
        }
        cur.add(a[i]);
        pick(a, i + 1, cur);
        cur.remove(cur.size() - 1);
        pick(a, i + 1, cur);
    }
    public static void main(String[] args) {
        // take this element, or skip it
        pick(new int[]{1, 2}, 0, new java.util.ArrayList<>());
    }
}
```

**Expected output**

```output
[1, 2]
[1]
[2]
[]
```

**Time and space:** Time is `O(n * 2^n)` and the recursion depth is `O(n)`. Output space is `O(n * 2^n)`.

**Edges:** An empty array yields one empty subset. One element yields two subsets: that element, and the empty list. Duplicates make this same code emit repeated subsets.
:::
## Summary

- **1. Base case.** The base case is the line that does not call again.
- **2. The call stack.** The frame remembers its own `n`, and it also remembers what to do after the answer arrives.
- **3. Digit sum.** Digit sum is the same shape, with a different combine.
- without a base case, recursion does not stop. Each call asks a smaller question and waits on the stack. In a digit sum the last digit is `% 10` and the rest is `/ 10`.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. If the `fact` base case returns `0`, what does `fact(5)` become? Why?

:::answer
**Answer:** `fact(5)` becomes `0`.

If the base returns `0` whenever `n <= 1`, then `fact(1)` is `0`. On the way back, `fact(2) = 2 * 0 = 0`, `fact(3) = 3 * 0 = 0`, `fact(4)` is `0`, and `fact(5)` is `0`. One zero in a product wipes the whole line. The base needs to be `1` because multiplying by `1` leaves a number unchanged. `5 * 4 * 3 * 2 * 1` is the `120`.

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

**Time and space:** The calls are `O(n)` time and `O(n)` stack space, even after the answer has become `0`.

**Edges:** Both `n = 0` and `n = 1` would return `0` from this base, which is not the `1` of `0!` and `1!`. A negative input also returns `0` here, and that is not a factorial.
:::

2. While `fact(4)` is waiting, which values of `n` are alive on the stack?

:::answer
**Answer:** `4`, `3`, `2`, and `1` are alive on the stack.

`fact(4)` waits on `fact(3)`. `fact(3)` waits on `fact(2)`. `fact(2)` waits on `fact(1)`. Before the base returns `1`, all four frames are open. Each frame keeps its own `n`. The frame for `4` is still `4` while `1` is running below it. After the return, the lower frame goes away and the upper frame multiplies.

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

**Time and space:** The depth is `O(n)` time and `O(n)` stack space.

**Edges:** `fact(1)` has only `1` on the stack, and it does not wait. `fact(0)` is also one frame on this base. A very large `n` can pass the stack limit.
:::

3. If `fact(n)` calls `fact(n)` itself, why does it still not stop even with a base case?

:::answer
**Answer:** It still does not stop, because `n` never gets smaller. The demo returns `-1` after four calls so it can finish. The real call never arrives at the base.

`fact(4)` calls `fact(4)` again. `n` stays `4`. `n <= 1` is true only when the input is already `1` or smaller. A larger start never walks to that line, even though the line exists. The shrink `n - 1` is the path. Remove the guard and the stack keeps growing.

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

**Time and space:** A real shrink is `O(n)` time and `O(n)` space. Without a shrink, time and space are both unbounded.

**Edges:** A start that is already `n <= 1` hits the base if it does not call itself. A negative input and a same-`n` call both stay away from the base.
:::

4. On `123`, what do `n % 10` and `n / 10` give? Which call is next?

:::answer
**Answer:** `n % 10` gives `3`, and `n / 10` gives `12`. The next call is `sum(12)`.

The last digit of `123` is `3`, the remainder by `10`. Integer division leaves `12` and cuts off the fraction. The frame adds `3` and hands `12` to the next frame. That next frame will peel `2` and then call `sum(1)`.

```java Dsa04Q4.java run
public class Dsa04Q4 {
    public static void main(String[] args) {
        // last digit, then the smaller integer
        int n = 123;
        System.out.println(n % 10);
        System.out.println(n / 10);
    }
}
```

**Expected output**

```output
3
12
```

**Time and space:** One peel is `O(1)` time. A full digit sum is `O(log n)` time and `O(log n)` stack space.

**Edges:** On `0`, `% 10` is `0` and `/ 10` is `0`, which is where the base stops. On the single digit `9`, `% 10` is `9` and `/ 10` is `0`. A negative remainder is outside this method.
:::

5. Why does `sum(9)` not return `9` directly in this code? Why does the final number stay `9` anyway?

:::answer
**Answer:** It does not return `9` on the first line because the base is `n == 0`, not `n < 10`. The final number stays `9` because `sum(0)` adds `0`.

`sum(9)` is call `1`. `9` is not zero, so the line is `9 + sum(0)`. `sum(0)` is call `2` and returns `0`. `9 + 0 = 9`. That is why there are two calls. The number did not change. A second rule, "return a single digit as itself," would also give `9`. This file keeps one rule and peels until zero.

```java Dsa04Q5.java run
public class Dsa04Q5 {
    static int calls = 0;
    static int sum(int n) {
        calls++;
        if (n == 0) return 0;
        return (n % 10) + sum(n / 10);
    }
    public static void main(String[] args) {
        // 9 is not the base, the extra call adds 0
        System.out.println(sum(9));
        System.out.println(calls);
    }
}
```

**Expected output**

```output
9
2
```

**Time and space:** The calls match the digits: `O(log n)` time and `O(log n)` space.

**Edges:** `sum(0)` is `0` in one call. `sum(10)` is `1 + sum(1)` and then `1 + sum(0)`, ending at `1`. The empty number here is `0`.
:::

6. Why are the base values `1` and `0` different in factorial recursion and digit-sum recursion?

:::answer
**Answer:** The factorial base is `1` because the empty product is `1`. The digit-sum base is `0` because the empty sum is `0`.

`fact(3) = 3 * 2 * 1 = 6` when the base is `1`. A base of `0` would make that `0`. `sum(123)` with the right base is `1 + 2 + 3 = 6`. The same sum, if `sum(0)` returned `1`, would be `6 + 1 = 7`. The extra `1` is a bug in the base value. Pick the operation first, then pick the empty value.

```java Dsa04Q6.java run
public class Dsa04Q6 {
    static int fact(int n) {
        if (n <= 1) return 1;
        return n * fact(n - 1);
    }
    static int sumRight(int n) {
        if (n == 0) return 0;
        return (n % 10) + sumRight(n / 10);
    }
    static int sumWrong(int n) {
        if (n == 0) return 1;
        return (n % 10) + sumWrong(n / 10);
    }
    public static void main(String[] args) {
        // multiply wants 1, addition wants 0
        System.out.println(fact(3));
        System.out.println(sumRight(123));
        System.out.println(sumWrong(123));
    }
}
```

**Expected output**

```output
6
6
7
```

**Time and space:** Factorial is `O(n)` time and `O(n)` space. Digit sum is `O(log n)` time and `O(log n)` space.

**Edges:** Both `fact(0)` and `fact(1)` should be `1`. `sum(0)` is `0`. A wrong base shifts every input, including a one-element input.
:::

## Assignment

Write `SmallRecursion.java`. Write a `static` method `fact`. Return `1` when `n <= 1`. Otherwise return `n * fact(n - 1)`. From `main`, print `fact(4)`. That should be `24`. Also print `fact(0)`. On this same base it should be `1`.

Then write a `static` method `sum`. On `n == 0`, return `0`. Otherwise return `(n % 10) + sum(n / 10)`. Print `sum(405)`. The digits are `4 + 0 + 5`, so the line should be `9`. Print `sum(10)`. That is `1 + 0`, so the line should be `1`.

Do not send a negative. In both methods, write the base case first, then the smaller call. Keep the file name and the public class the same. Write the whole pile on paper, then the code. Peel `405` yourself instead of copying the method body from here.

```text
24
1
9
1
```

## Q&A

:::qa
What is the difference between recursion and a loop when both can give the same answer?
---
A loop changes the value inside one frame. Recursion builds a new frame for every smaller question and waits. Factorial and digit sum can both be done with a loop. The answer can be the same. The stack bill is not the same.

We are learning recursion because later trees and subsets do not fall into one clean loop. There, "the left is smaller, the right is smaller" is naturally two calls. On a number that habit is cheap. Do not forget the loop. Choose the tool from the shape of the question.
:::

:::qa
Why does StackOverflowError not arrive on a small factorial, and when will it arrive?
---
`fact(5)` builds five frames. Java's stack gives that much room easily. The output reaches `120`. The depth is small.

When each call reduces by only one, the depth is `n`. When `n` is very large, the frame limit can break, before or after the number's own limit. The samples in this chapter do not go near that limit. In production, a long chain is safer as a loop, or as recursion that cuts the input in half. Merge sort will do that halving.
:::

:::qa
Why does the base-case return value depend on the operation?
---
The number that belongs in an empty calculation is the base. In multiply, the empty product is `1`. Multiply anything by `1` and it stays itself. In addition, the empty sum is `0`. Add `0` to anything and it stays itself. That is why `fact` gives `1`. That is why `sum` gives `0`.

If you start a digit sum from `1`, every number's sum will be one too high. The answer for `123` will become `7`. That bug is the value of the base case, not the loop. Say the operation first. Then choose the empty value.
:::

:::qa
How would you write the full stack of fact(5) in an interview?
---
First write the calls on the way down: `5` waits, `4` waits, `3` waits, `2` waits, `1` returns `1`. Then write the multiply on the way up: `2`, `6`, `24`, `120`. Each frame has its own `n`. The `n` of `fact(5)` is still `5` while `1` is running below.

Writing only the final `120` is unfinished. The interviewer wants to see that you understand both directions, the wait and the return. They give a small `n` so this table can be built in a minute.
:::

:::qa
Why are n % 10 and n / 10 written together?
---
`% 10` pulls out the last digit without damaging the number, if you keep it in a separate expression. `/ 10` removes that digit and gives the remaining number, as an integer. Together they peel one digit. The next call is on that smaller number.

If you only do `%`, the number never gets smaller. The base case never arrives. If you only do `/`, the digit is not saved. The sum is wrong. Both jobs sit in one return line: `(n % 10) + sum(n / 10)`. The order matters in this sense: the digit should enter the expression first, then the call.
:::

:::qa
Why are trusting the smaller call and writing the base case two different jobs?
---
Trust says: assume the answer of the smaller input is right, and combine it with your own `n`. The base case says: on the smallest input, do not trust, give a direct number. Without a base, the trust is in the air. No frame gives a direct answer. The stack keeps growing.

Without a shrink, the base does not help either. The door is there, but you do not move toward it. Both lines are required. First the stop. Then the smaller question. Then the combine. Read the method in that order, even if the code shows a single `return` line.
:::
