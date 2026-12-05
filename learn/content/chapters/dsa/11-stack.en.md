---
title: Stack
slug: stack
section: dsa
description: Valid parentheses, and next greater element with a stack.
tags: [stack, parentheses, next-greater]
---

## Introduction

A stack is not a line where you can pull something out from anywhere. It is a pile of plates. The plate you put down last is the plate that comes off first. The name of this rule is last in, first out. `push` puts a plate down. `pop` removes the top plate. `peek` looks at the top plate without removing it. A plate in the middle does not come out directly, until the plates above it leave.

This chapter asks three questions. In parentheses, why is `(` pushed and why is `)` popped? Why is the next greater element scanned from the right, and why do smaller candidates fall off the stack? Why does an empty stack hold two different meanings in the two programs, and when is `-1` written?

The first string is `(())`. Every open finds its close, and the stack is empty at the end, so `true`. The second string is `(()`. One `(` remains without a close, so `false`. The array is `2, 1, 3`. The first number to the right of `2` that is larger than it is `3`. To the right of `1`, it is also `3`. To the right of `3` there is nothing, so `-1`. The program gives three lines: `3`, `3`, `-1`.

In Java these files use `ArrayDeque` for a stack. The old `Stack` class is not here. `ArrayDeque` is a deque, but `push` and `pop` turn it into a stack from one side. `push` puts something on top. `pop` removes it from the top. The next chapter will run this same class as a queue, with other method names. Here the method names hold last in, first out. Calling `pop` on an empty deque is a crash. Both programs first check that the stack is not empty.

## 1. Last in first out

:::company
name: Zomato
hi: Ek system jaise Zomato last action pehle undo kare, aur nested offers ko parentheses ki tarah stack pe rakhe. Yeh Zomato ka private button nahi hai.
en: A system like Zomato could undo the last action first, the same way nested offers close the latest open offer before the outer one. This is not Zomato's private button.
:::

:::steps
title: Undo the latest nested offer
subtitle: Like Zomato undoing the last action on nested offers
nodes: push ( | push ( | pop
captions: first open | latest open | close one
pill: ok | empty at end
step: 1. Two opens | Both ( characters of (()) sit on the stack, and the top one is the newer one | focus: 0
step: 2. Two closes | Each ) removes the top (, the stack is empty at the end, and the result is true | focus: 1
step: 3. pop | This node is pop. Its role in the picture is close one. | focus: 2
:::

The thing on top comes out first. Parentheses sit on this rule, because the open that came last should be the one that closes first.

### 1.1 Push and pop

:::steps
title: Push and pop
subtitle: Like a worked trace of Push and pop
nodes: Deque<Character> | stack.push(c) | ( | stack.pop()
captions: start | check | result | edge
pill: ok | trace
step: 1. Deque<Character> | holds characters in the parentheses program. | focus: 0
step: 2. stack.push(c) | removes the top character and also returns it. | focus: 1
step: 3. ( | The return value is not used in this file, because the sample has only one kind of close, . | focus: 2
step: 4. stack.pop() | Pop means "the account of one open has been settled." is not in this program. | focus: 3
:::

`Deque<Character>` holds characters in the parentheses program. `stack.push(c)` puts the current `(` on top. `stack.pop()` removes the top character and also returns it. The return value is not used in this file, because the sample has only one kind of close, `)`. Pop means "the account of one open has been settled." `peek` is not in this program. The next-greater program will use `peek`, because it needs to see the top number without removing it, for as long as that number is useful.

Picture two plates. First a `(` was put down, then another `(`. The top plate is the second one. The first `)` removes the top plate. Now the first plate, which was below, has come to the top. The second `)` removes it. The pile is empty. That is the story of `(())`. If you took the first plate out first, the way a queue does, the inner open would close first, which is not the order of parentheses. Last in, first out fits here.

In `(()` there are two pushes and only one pop. One plate remains at the end. It did not become empty, so the string is wrong. A string that starts with `)`, such as `)(`, asks for a pop while the pile is still empty. The code looks at `isEmpty` before pop. If it is empty, it returns `false`. Without the check, `pop` throws an exception. The sample strings are not `)(`. The check is still in the code, because the first character can be a close.

This method treats every character as either an open or a close. If `c == '('`, push. Any other character is a pop. In the sample that "any other" is only `)`. If a letter arrived, the code would read it as a close too. Both strings in this chapter are only parentheses, so there are two cases: push, or a safe pop. Different brackets, such as `[]` and `{}`, are not in this file. There is one pair, so there is no extra check that matches a character on the stack. A pop happened, so one `(` was settled.

### 1.2 Parentheses

The walk of `(())` runs character by character. The first `(` is a push. The stack holds one `(`. The second `(` is a push. The stack holds two `(`, and the top one is the new one. The first `)` finds a stack that is not empty, and pops. One `(` remains. The second `)` pops again. The stack is empty. The loop ends. `return stack.isEmpty()` gives `true`. Every open found its close, and no close arrived without an open.

The walk of `(()` starts with two pushes. Then one `)` does one pop. One `(` remains. The string ends. `isEmpty` is false, and the method returns `false`. The mistake is the plate left at the end. There was no crash in the middle. A close arrived, and an open was there too. There were more opens.

A string is wrong in two ways. One, a close arrives while the stack is empty. Two, the string ends and a `(` is still on the stack. The first mistake is an early `false`. The second mistake is `isEmpty` at the end. `(())` passes both tests. `(()` fails the second test. A lone `)` fails the first test. `()` would push and pop and become empty, and it would be `true`, but that string is not a print in this file.

An empty stack at the end is the success. Being empty in the middle is not success, if the next character is `)`. On `()()` a push and a pop empty it first, then the second `(` is pushed, then `)` pops and empties it again. The empty moment in the middle is fine because the next character is a new open, not a close. The code checks empty on every close, and once more after the whole string. The meaning of the two places is different.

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

## 2. Next greater

:::company
name: Zomato
hi: Ek system jaise Zomato amounts ko right se scan kare aur agla bada amount stack pe rakhe, chhota candidate hata de. Yeh Zomato ka bill nahi hai.
en: A system like Zomato could scan amounts from the right and keep the next greater amount on a stack while smaller candidates drop. This is not a Zomato bill.
:::

:::steps
title: Next greater amount
subtitle: Like Zomato scanning for the next greater amount
nodes: 3 | 1 | 2
captions: ans -1 | ans 3 | pop 1 keep 3
pill: ok | right to left
step: 1. Rightmost | Nothing sits to the right of 3, the answer is -1, then 3 is pushed | focus: 0
step: 2. Smaller drops | When 2 arrives, the top 1 is popped, and 3 stays as the answer | focus: 0
step: 3. 1 | This node is 1. Its role in the picture is ans 3. | focus: 1
step: 4. 2 | This node is 2. Its role in the picture is pop 1 keep 3. | focus: 2
:::

In the next question the stack holds numbers, not characters. For each index, the first strictly larger number on the right side is required. If none is found, `-1`.

### 2.1 Scan from the right

:::steps
title: Scan from the right
subtitle: Like a worked trace of Scan from the right
nodes: 2, 1, 3 | 2 | 3 | 1
captions: start | check | result | edge
pill: ok | trace
step: 1. 2, 1, 3 | Looking from the left, the next greater of is , even though sits in between, because is not larger than . | focus: 0
step: 2. 2 | The next greater of is also . | focus: 1
step: 3. 3 | There is no index to the right of , so . | focus: 2
step: 4. 1 | These three answers are written into the array, then three calls show them in order. | focus: 3
:::

The array is `2, 1, 3`. Looking from the left, the next greater of `2` is `3`, even though `1` sits in between, because `1` is not larger than `2`. The next greater of `1` is also `3`. There is no index to the right of `3`, so `-1`. These three answers are written into the `ans` array, then three `println` calls show them in order.

The scan goes from right to left. `i` shrinks from `a.length - 1` down to `0`. It goes from the right because "next" means the right side. When you stand at index `i`, the numbers to the right of `i` have already been seen. The stack keeps the candidates that can still be useful to some number on the left. Start from an empty stack, because nothing sits to the right of the rightmost index.

At `i = 2`, the value is `3`. The stack is empty. There is no larger candidate. `ans[2] = -1`. Then `3` is pushed. The top of the stack is `3`. At `i = 1`, the value is `1`. The top is `3`. `3 <= 1` is false, so `3` does not leave. The candidate larger than `1` is `3`. `ans[1] = 3`. Then `1` is pushed. The top is `1`, and `3` is below it. At `i = 0`, the value is `2`. The top is `1`. `1 <= 2` is true, so `1` is popped. Now the top is `3`. `3 <= 2` is false. `ans[0] = 3`. Then `2` is pushed. The loop ends.

`1` was in the middle and smaller than `2`, so it could not become the next greater of `2`. `3` sat behind it and was larger. Because the scan is from the right, `3` was already on the stack when `2` and `1` were to its left. A scan from the left would not have seen the number on the right yet. A scan from the right puts those numbers on the stack first.

### 2.2 Drop smaller candidates

The `while` pops until the stack is empty or the top number is no longer smaller than or equal to `a[i]`. `peek` does not remove. It only shows the top. `<=` means this candidate is not strictly larger. Next greater asks for strictly larger. Equal does not help either. This array has no equal numbers at all. The rule is still `<=`, so that between two equal numbers the one on the right does not become the greater of the one on the left.

`1` was removed on the lap of `2`. `1` is to the right of `2` and smaller than `2`. There is no index to the left of `2` in this array, but the rule is general. A number on the left needs its next greater toward the right. It will meet `2` before it meets `1`, because `2` is in between. `1` cannot become a next greater beyond that `2`. If the number on the left is smaller than `2`, its next greater can be `2` itself, not `1`. If the number on the left is larger than or equal to `2`, then `1` is small for it as well. In both cases `1` is useless. Remove it from the stack.

The candidates that remain have a top that is larger than the current number, and that top is the nearest such number to the right of the current one. Other large numbers can stay below, even farther to the right. `peek` gives that nearby large number. Then the current number itself is pushed, so the numbers to its left can see it as a candidate. The small ones that were already popped do not come back.

In this sample the pop happens only once, when `2` removes `1`. `3` is never popped, because `3` is larger than `1` and larger than `2`. So `ans[0]` and `ans[1]` are both `3`. If the array were `5, 4, 3`, every new number would keep removing the smaller top, the stack would become empty again and again, and every answer would be `-1`. No number is larger than itself on its right. That array is not in this file. In the sample only the last index is `-1`.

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

## 3. Empty stack

:::company
name: Zomato
hi: Ek system jaise Zomato khali undo stack ko end pe success maane, aur next greater mein use -1 samjhe. Yeh Zomato ka error code nahi hai.
en: A system like Zomato could treat an empty undo stack as success at the end of nested offers, and as -1 when no greater amount remains. This is not a Zomato error code.
:::

:::steps
title: Empty stack, two meanings
subtitle: Like an empty Zomato undo stack
nodes: empty | true | -1
captions: no plate | offers done | no greater
pill: warn | check before pop
step: 1. Nested offers | If the string is over and the stack is empty, every open was closed, so the result is true | focus: 0
step: 2. Amounts | If the stack is empty after smaller values drop, that index is answered with -1 | focus: 0
step: 3. true | This node is true. Its role in the picture is offers done. | focus: 1
step: 4. -1 | This node is -1. Its role in the picture is no greater. | focus: 2
:::

An empty stack appears in both programs. Do not join the meaning with the same word. First look at what the question is asking.

### 3.1 No match

:::steps
title: No match
subtitle: Like a worked trace of No match
nodes: false | true | isEmpty | stack.isEmpty() ? -1 : stack
captions: start | check | result | edge
pill: ok | trace
step: 1. false | In parentheses an empty stack shows up in two places. | focus: 0
step: 2. true | A close arrived and the stack is empty, so that close found no open. | focus: 1
step: 3. isEmpty | The method returns at once. | focus: 2
step: 4. stack.isEmpty() ? -1 : stack | The string ended and the stack is empty, so no open remains. | focus: 3
:::

In parentheses an empty stack shows up in two places. A close arrived and the stack is empty, so that close found no open. That is failure. The method returns `false` at once. The string ended and the stack is empty, so no open remains. That is success. The method returns `true`. One `isEmpty`, two times. The time tells you whether empty is good or bad.

In next greater, an empty stack means there is no remaining candidate to the right of the current number that is larger than it. The smaller candidates have already been popped. If none remain, choosing a larger one among them is impossible. This is not a crash. This is the answer. The code writes `stack.isEmpty() ? -1 : stack.peek()`. If it is empty, `-1`. If it is not empty, the top number is the answer, without removing it.

In both, you do not `pop` or peek blindly on empty. Parentheses look at `isEmpty` before `pop`. Next greater looks at `isEmpty` first in the `while` as well, because of `&&`, and looks again when choosing the answer. `peek` is not fine on an empty deque. The check turns that crash into an answer.

`(())` is empty at the end, so the match is complete. `(()` is not empty at the end, so one open still needs a match. In `2, 1, 3` the stack is empty from the start at index `2`, so `3` has no match. At indexes `0` and `1` the stack does not stay empty, and `3` is found sitting there. Being empty is sometimes a decision about the whole string, and sometimes a decision about one index. The programs are separate, so do not mix both into one `if`.

### 3.2 -1 means none

:::steps
title: -1 means none
subtitle: Like a worked trace of -1 means none
nodes: -1 | 2 | 1 | 3
captions: start | check | result | edge
pill: ok | trace
step: 1. -1 | It means the next greater of this index does not exist. | focus: 0
step: 2. 2 | Do not read it as a value of the array. | focus: 1
step: 3. 1 | If the array itself held , the sentinel and the value could get mixed up. | focus: 2
step: 4. 3 | The values in this sample are , , and . | focus: 3
:::

`-1` is a sentinel. It means the next greater of this index does not exist. Do not read it as a value of the array. If the array itself held `-1`, the sentinel and the value could get mixed up. The values in this sample are `2`, `1`, and `3`. `-1` is none of them. It arrives only in `ans`, and only at the index whose right side never found a larger number. Here that index is `2`.

The rightmost index always sees an empty stack at the start of this scan. So `ans[2]` is `-1`, and then `3` is pushed so the left can see it. `-1` does not mean the whole array is useless. The answer of the other indexes is `3`. The three lines belong to three different indexes. Do not look at the first line and say that everyone's answer is `3`. The third line is `-1`.

The parentheses program does not print `-1`. It prints a `boolean`. There, "no match" is `false`, not a number. In next greater every index needs an answer, whether that is a number or "not found." "Not found" is written as `-1` so that `ans` can stay an `int` array. `null` does not go into an `int`. The sentinel does that job.

If you write `0` in place of `-1`, the sample would still look different, but `0` can be a real array value and it would get mixed up with "not found." `-1` is far from this sample. Read the print `3`, `3`, `-1` together with this sentinel. The top plate is a large candidate. An empty pile means no plate, so `-1`.

> Remember this: in parentheses an empty stack at the end is success, and an empty stack when a close arrives is failure. In next greater an empty stack means `-1`. The answers for `2, 1, 3` are `3`, `3`, and `-1`.

## Complexity

Push, pop, and peek at the end of an array are `O(1)` while capacity remains. `ArrayDeque` is also amortized `O(1)`. A full copy happens only when the inner array grows, not on every call.

A parentheses string has length `n`. Each character is one push or one pop. Time is `O(n)`. Open brackets sit on the stack. The worst space is `O(n)` when every character is an open, as in `(((` . A close on an empty stack is immediately false. That character is `O(1)` work. An empty stack at the end is true. One open left behind is false.

On next greater for `2, 1, 3`, each index is pushed once and popped once. Time is `O(n)`. Space is `O(n)` in the worst case when the sequence is decreasing. The inner loop does not pop more than `n` times in total, so it is not `O(n^2)`. An empty array has no answer. One element has no next greater, so the answer is `-1`.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Push, pop, peek | `O(1) amortized` | `O(n)` | Work at the end. A grow sometimes copies `O(n)`. |
| Valid parentheses | `O(n)` | `O(n)` | Each character once. A close on an empty stack is false. |
| Next greater | `O(n)` | `O(n)` | Each index is one push and one pop. A decreasing run fills the stack up to `n`. |
| Empty check | `O(1)` | `O(1)` | The same check has two meanings: failure in the middle, success at the end. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/). Three kinds of brackets. A wrong order such as `([)]` is false. An empty string is true.
2. [Min Stack](https://leetcode.com/problems/min-stack/). Get-min is also `O(1)`. A second stack keeps the minimum. Pop on empty is illegal.
3. [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/). This is the same next-greater `O(n)`. When no warmer day exists the answer is `0`.
4. [Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/). First build the map of nums2 in `O(n)`, then answer nums1 in `O(m)`.
5. [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/). One stack is `O(n)`. An operator asks for two pops. Division by zero is separate.
6. [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/). A monotonic stack is `O(n)`. A sentinel `0` at the end flushes the bars that remain.
7. [Decode String](https://leetcode.com/problems/decode-string/). The stack is `O(n)`. A nested `3[a2[c]]` opens from the inside outward.
## Summary

- **1. Last in first out.** Parentheses sit on this rule, because the open that came last should be the one that closes first.
- **2. Next greater.** In the next question the stack holds numbers, not characters.
- **3. Empty stack.** Do not join the meaning with the same word.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. In `(())`, in what order do push and pop happen, and why is the stack empty at the end?

:::answer
Start from `(())`. In Java these files use `ArrayDeque` for a stack. `ArrayDeque` is a deque, but `push` and `pop` turn it into a stack from one side. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why is `(()` false at the end, even though one `)` did a pop?

:::answer
Start from `(()`, `)`. Looking from the left, the next greater of `2` is `3`, even though `1` sits in between, because `1` is not larger than `2`. There is no index to the right of `3`, so `-1`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. When `)` arrives on an empty stack, why is `isEmpty` checked before `pop`?

:::answer
Start from `)`, `isEmpty`, `pop`. One, a close arrives while the stack is empty. Two, the string ends and a `(` is still on the stack. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Scan `2, 1, 3` from the right. Why is the answer for `3` equal to `-1`, and when is it pushed onto the stack?

:::answer
Start from `2, 1, 3`, `3`, `-1`. In parentheses, why is `(` pushed and why is `)` popped? Why is the next greater element scanned from the right, and why do smaller candidates fall off the stack? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. When value `2` arrives at index `0`, why does `1` leave the stack, and why does `3` stay?

:::answer
Start from `2`, `0`, `1`, `3`. `3 <= 1` is false, so `3` does not leave. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why does `<=` also remove an equal candidate, even though the sample has no equal numbers at all?

:::answer
Start from `<=`. The `while` pops until the stack is empty or the top number is no longer smaller than or equal to `a[i]`. `<=` means this candidate is not strictly larger. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. Why do the empty stack of parentheses and the empty stack of next greater use the same word and still give different decisions?

:::answer
Start from the sample in the question. In parentheses, why is `(` pushed and why is `)` popped? Why is the next greater element scanned from the right, and why do smaller candidates fall off the stack? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `StackPractice.java`. Match the public class to the file, and use `ArrayDeque` for the stack. The first method should check parentheses, in the same way as this chapter: push `(`, and on any other character return `false` if empty, otherwise pop, and return `true` if empty at the end. `main` should print `true` for `()()`. That one empties itself with two pushes and two pops. Then print `false` for `())`. After the second `(`, there are two `)` characters, and the second `)` arrives on an empty stack.

The second part is next greater. Keep the array `4, 5, 2`. Walk from the right. Nothing is to the right of `2`, so the answer is `-1`, then push `2`. `5` is larger than that `2`, `2` leaves, the stack is empty, the answer is `-1`, then push `5`. Above `4` sits `5`, `5` is larger, and the answer is `5`. The three lines should be `5`, `-1`, `-1`. Recognize smaller or equal candidates with `peek` and `pop` them. On an empty stack write `-1`, and do not `peek`. `main` should print the two boolean lines first, then these three numbers.

## Q&A

:::qa
How does a stack keep last in, first out?
---
`push` puts the new thing on top. `pop` removes from the top. The thing that arrived last is the thing that leaves first. A thing in the middle does not come out until the things above it leave. Parentheses need exactly this, because the newest `(` should meet `)` first.

These files use `ArrayDeque`. `push` and `pop` turn it into a stack. The next chapter will turn this same class into a queue with `addLast` and `removeFirst`. The class can be the same. The method names choose the rule. On an empty deque, look at `isEmpty` before `pop`.
:::

:::qa
Why is (()) valid and why is (() not?
---
`(())` pushes twice, then pops twice. At the time of each close, one `(` is sitting on the stack. At the end no `(` remains. `isEmpty` is true. The inner open closes first, because it was on top. The outer one closes later. That is last in, first out.

`(()` does two pushes and one pop. One `(` remains. There is no crash in the middle, because the one close that arrived had an open available. The mistake is the plate left at the end. The method returns `false`. A lone `)` would have brought a close onto an empty stack at the start, and the method would return `false` without a `pop`.
:::

:::qa
Why is next greater scanned from the right?
---
Next means the first larger number to the right of that index. Walking from the right, those right-side numbers are seen first and remain on the stack as candidates. When a number from the left arrives, the account of its right side is already sitting there.

`3` is seen first. Nothing is to its right, so `-1`, and then it is pushed itself. `1` is to its left and `3` is larger than it, so the answer is `3`. `2` also reaches `3`, after removing `1`. A scan from the left would not have seen the number on the right yet.
:::

:::qa
Why are smaller candidates removed from the stack?
---
If the top number is smaller than or equal to the current one, it cannot become the next greater of the current one. `1` was sitting in front of `2`. `1` is smaller, so it is popped. `3` is larger, so it stays. `peek` makes it the answer without removing it.

That small number also becomes useless for the indexes on the left. The current number sits between them and that small number, and the current number is larger than or equal to it. Whatever larger value the left side needs can stop at the current number, or it will look even farther than the current number. The small candidate in the middle will not become a next greater before that. It is not left back on the stack.
:::

:::qa
When is -1 written?
---
After the smaller candidates are removed, if the stack is empty, no strictly larger number remains to the right of the current one. The code writes `-1`. That is what happens at `3`, because it is the start of the scan and the stack is empty. `null` does not go into an `int`, so "not found" is written as a number.

The real values in the sample are `2`, `1`, and `3`. `-1` is not among them. It is only an answer. Making `0` the sentinel is risky, because `0` can appear in an array. The parentheses program does not use `-1`. There, failure is `false`. The two sentinels belong to different questions.
:::

:::qa
Why is an empty stack different in parentheses and in next greater?
---
In parentheses, an empty stack at the end means every open found its close. That is `true`. An empty stack when a close arrives means a close came without an open. That is `false`. `isEmpty` is in both places. The time changes the decision.

In next greater an empty stack is not a failure exception. It is the answer of that index: no larger number was found. Then `-1` is written. At `2` and `1` the stack does not stay empty, so their answer is `3`. The method `isEmpty` is the same. What you write after it is decided by the question.
:::
