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
name: Amazon
hi: Ek system jaise Amazon ek box ke andar chhota box rakh sakta hai aur sabse chhote box pe ruk jaata hai. Yeh Amazon ka warehouse code nahi hai.
en: A system like Amazon could pack a smaller box inside a box and stop when it reaches the smallest box. This is not Amazon's warehouse code.
:::

:::steps
title: Boxes inside boxes
subtitle: Like Amazon packing a smaller box inside a box and stopping at the base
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
step: 3. n | When is one or smaller, the method returns . | focus: 2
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
name: Amazon
hi: Ek system jaise Amazon har khula box stack pe yaad rakhe jab tak andar wala box apna jawab na de de. Yeh Amazon ka call stack nahi hai.
en: A system like Amazon could remember every open box on a stack until the inner box returns an answer. This is not Amazon's call stack.
:::

:::steps
title: Open boxes wait
subtitle: Like Amazon keeping every open box waiting on a stack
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
step: 4. 1 | The top one, which was built first, still remembers . | focus: 3
:::

`fact(5)` cannot multiply until `fact(4)` comes back. It waits. `fact(4)` waits too. This wait does not end until `fact(1)` gives `1` directly. At that moment five frames are alive. The top one, which was built first, still remembers `5`. The bottom one is the base.

On the way back, the lower frame finishes. Its number is handed to the one above. The one above multiplies and then finishes itself. The pile gets smaller. At the end `main` receives `120`. `main` was a frame too. It was waiting underneath the `fact` frames.

This is memory. Each frame has a cost. On `fact(5)` the cost is small. On `fact(10000)`, `int` will overflow in the middle, because the product becomes huge. The stack can also fall on a wait that long. Those are two different limits. When the depth of recursion matches the input, the fear is real on a large input. The depth of factorial is `n`, because each call reduces `n` by only one.

A loop does not build this pile. One frame keeps reducing `n`. The time of both can be `O(n)`. The space is `O(n)` frames in recursion, and `O(1)` in a loop. That is the language of the previous complexity chapter. Here it shows that a wait is not free. The stack is that bill.

A system like Amazon could leave every open box on a stack while it waits for the box inside. Frame 5 waits, frame 3 waits, frame 1 returns. The nodes are those frames. The company is the picture of the wait, not a real call stack inside Amazon.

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
name: Amazon
hi: Ek system jaise Amazon parcel id ka aakhri digit alag kare aur bachi hui chhoti id andar ke folder ko de. Yeh Amazon ka tracking code nahi hai.
en: A system like Amazon could peel the last digit of a parcel id and hand the smaller id to an inner folder. This is not Amazon's tracking code.
:::

:::steps
title: Peel one digit
subtitle: Like Amazon peeling the last digit of a parcel id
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
step: 1. n % 10 | In a decimal number the last digit is . | focus: 0
step: 2. 123 % 10 | The remaining number is , integer division. | focus: 1
step: 3. 3 | Java cuts off the fraction. | focus: 2
step: 4. 9 % 10 | That is what we want here. | focus: 3
:::

In a decimal number the last digit is `n % 10`. `123 % 10` is `3`. `9 % 10` is `9`. The remaining number is `n / 10`, integer division. `123 / 10` is `12`. Java cuts off the fraction. That is what we want here. `3` has already been saved apart. It should not remain inside `12`.

`9 / 10` is `0`. After one digit, nothing remains. That zero reaches the base. `sum(9)` still makes one recursive call. That call is `sum(0)`. Some people return `n` directly when `n < 10`. That also gives the right sum. The rule in this file is different, and it is one rule: until the number is zero, take the last digit and give the rest to a call. There is no second rule for a single digit.

`sum(0)` is `0`. There are no more digits. Their sum is zero. `return 0` is different from the `1` of multiply. The empty element of addition is `0`. The empty element of multiplication is `1`. The base case changes with the operation. Do not copy it and paste it on.

The nodes `123 | 12 | 0` are that peel. A system like Amazon could treat a parcel id the same way: take the last digit, and hand the smaller id to an inner folder. The folder does not redo the digit you already saved.

### 3.2 Trust the rest

:::steps
title: Trust the rest
subtitle: Like a worked trace of Trust the rest
nodes: sum(123) | 3 | 1 | 2
captions: start | check | result | edge
pill: ok | trace
step: 1. sum(123) | sees only in its own frame. | focus: 0
step: 2. 3 | It trusts that will bring their sum back. | focus: 1
step: 3. 1 | sees only and takes from . | focus: 2
step: 4. 2 | On the way back: , then , then . | focus: 3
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
2. [Power of Three](https://leetcode.com/problems/power-of-three/). Divide by 3 until you reach `1`. A negative and `0` are false.
3. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/). Recursion without a memo is `O(2^n)`. Two variables are `O(n)` time and `O(1)` space.
4. [Reverse Linked List recursion](https://leetcode.com/problems/reverse-linked-list/). The stack is `O(n)`. The loop reverse is `O(1)` extra space.
5. [Pow(x, n)](https://leetcode.com/problems/powx-n/). Halving is `O(log n)`. When `n` is negative, watch `1 / x`, and the smallest int can overflow.
6. [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/). The calls follow a Catalan shape. The base is the open count and the close count.
7. [Subsets](https://leetcode.com/problems/subsets/). Each element is take or skip. The time is `O(n * 2^n)` because every subset has to be written.
## Summary

- **1. Base case.** The base case is the line that does not call again.
- **2. The call stack.** The frame remembers its own `n`, and it also remembers what to do after the answer arrives.
- **3. Digit sum.** Digit sum is the same shape, with a different combine.
- without a base case, recursion does not stop. Each call asks a smaller question and waits on the stack. In a digit sum the last digit is `% 10` and the rest is `/ 10`.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. If the `fact` base case returns `0`, what does `fact(5)` become? Why?

:::answer
Start from `fact`, `0`, `fact(5)`. Making `n` smaller on every call is also part of stopping. `n - 1` is the path that leads to the door. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. While `fact(4)` is waiting, which values of `n` are alive on the stack?

:::answer
Start from `fact(4)`, `n`. `fact(5)` cannot multiply until `fact(4)` comes back. This wait does not end until `fact(1)` gives `1` directly. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. If `fact(n)` calls `fact(n)` itself, why does it still not stop even with a base case?

:::answer
Start from `fact(n)`, `fact(n)`. Making `n` smaller on every call is also part of stopping. `n - 1` is the path that leads to the door. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. On `123`, what do `n % 10` and `n / 10` give? Which call is next?

:::answer
Start from `123`, `n % 10`, `n / 10`. The frame remembers its own `n`, and it also remembers what to do after the answer arrives. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why does `sum(9)` not return `9` directly in this code? Why does the final number stay `9` anyway?

:::answer
Start from `sum(9)`, `9`, `9`. In `fact`, that line is `if (n <= 1) return 1`. When `n` is one or smaller, the method returns `1`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why are the base values `1` and `0` different in factorial recursion and digit-sum recursion?

:::answer
Start from `1`, `0`. | Operation | Time | Space | Why | | --- | --- | --- | --- | | Factorial recursion | `O(n)` | `O(n)` | One frame per call. | | Factorial loop | `O(n)` | `O(1)` | The same multiply, one frame. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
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
