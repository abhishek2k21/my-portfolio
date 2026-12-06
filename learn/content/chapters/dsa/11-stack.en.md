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
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: last action pehle undo kare, aur nested offers ko parentheses ki tarah stack pe rakhe.
en: IRCTC undoes the last action first, the same way nested offers close the latest open offer before the outer one. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Undo the latest nested offer
subtitle: Like IRCTC undoing the last action on nested offers
nodes: push ( | push ( | pop
captions: first open | latest open | close one
pill: ok | empty at end
step: 1. Two opens | Both ( characters of (()) sit on the stack, and the top one is the newer one | focus: 0
step: 2. Two closes | Each ) removes the top (, the stack is empty at the end, and the result is true | focus: 1
step: 3. pop | In "Undo the latest nested offer", pop is the last stop, after push (. The note "close one" is what you check on this stop: pop means close one at this moment. | focus: 2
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
step: 3. ( | The return value is not used in this file, because the sample has only one kind of close, ). | focus: 2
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
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: amounts ko right se scan kare aur agla bada amount stack pe rakhe, chhota candidate hata de.
en: Uber scans amounts from the right and keep the next greater amount on a stack while smaller candidates drop. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Next greater amount
subtitle: Like Uber scanning for the next greater amount
nodes: 3 | 1 | 2
captions: ans -1 | ans 3 | pop 1 keep 3
pill: ok | right to left
step: 1. Rightmost | Nothing sits to the right of 3, the answer is -1, then 3 is pushed | focus: 0
step: 1. Smaller drops | When 2 arrives, the top 1 is popped, and 3 stays as the answer | focus: 0
step: 2. 1 | In "Next greater amount", 1 sits between 3 and 2. The note "ans 3" is what you check on this stop: 1 means ans 3 at this moment. | focus: 1
step: 3. 2 | In "Next greater amount", 2 is the last stop, after 1. The note "pop 1 keep 3" is what you check on this stop: 2 means pop 1 keep 3 at this moment. | focus: 2
:::

In the next question the stack holds numbers, not characters. For each index, the first strictly larger number on the right side is required. If none is found, `-1`.

### 2.1 Scan from the right

:::steps
title: Scan from the right
subtitle: Like a worked trace of Scan from the right
nodes: 2, 1, 3 | 2 | 3 | 1
captions: start | check | result | edge
pill: ok | trace
step: 1. 2, 1, 3 | Looking from the left, the next greater of 2 is 3, even though 1 sits in between, because 1 is not larger than 2. | focus: 0
step: 2. 2 | The next greater of 1 is also 3. | focus: 1
step: 3. 3 | There is no index to the right of 3, so -1. | focus: 2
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
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: khali undo stack ko end pe success maane, aur next greater mein use -1 samjhe.
en: Google Maps treats an empty undo stack as success at the end of nested offers, and as -1 when no greater amount remains. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Empty stack, two meanings
subtitle: Like an empty Google Maps undo stack
nodes: empty | true | -1
captions: no plate | offers done | no greater
pill: warn | check before pop
step: 1. Nested offers | If the string is over and the stack is empty, every open was closed, so the result is true | focus: 0
step: 1. Amounts | If the stack is empty after smaller values drop, that index is answered with -1 | focus: 0
step: 2. true | In "Empty stack, two meanings", true sits between empty and -1. The note "offers done" is what you check on this stop: true means offers done at this moment. | focus: 1
step: 3. -1 | In "Empty stack, two meanings", -1 is the last stop, after true. The note "no greater" is what you check on this stop: -1 means no greater at this moment. | focus: 2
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
step: 3. 1 | If the array itself held -1, the sentinel and the value could get mixed up. | focus: 2
step: 4. 3 | The values in this sample are 2, 1, and 3. | focus: 3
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

:::answer
**Answer:** `([)]` is `false`. `()[]{}` is `true`.

On `([)]`, push `(`, then push `[`. The `)` sees `[` on top, not `(`. The order is wrong, so `false`. On `()[]{}` every close pops its own open. The stack is empty at the end, so `true`. The three kinds are `()`, `[]`, and `{}`. An empty string never enters the loop, the stack stays empty, and the result is `true`.

```java Dsa11I1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11I1 {
    static boolean ok(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(' || c == '[' || c == '{') stack.push(c);
            else {
                if (stack.isEmpty()) return false;
                char open = stack.pop();
                if (c == ')' && open != '(') return false;
                if (c == ']' && open != '[') return false;
                if (c == '}' && open != '{') return false;
            }
        }
        return stack.isEmpty();
    }
    public static void main(String[] args) {
        // a close must match the latest open, then the stack must be empty
        System.out.println(ok("([)]"));
        System.out.println(ok("()[]{}"));
    }
}
```

**Expected output**

```output
false
true
```

**Time and space:** Each character is handled once, `O(n)` time. The stack is `O(n)` space in the worst case.

**Edges:** An empty string is `true`. One `)` is `false`, before any pop. One leftover `(` is `false`. `([)]` is `false` even though the bracket kinds could have matched in another order.
:::

2. [Min Stack](https://leetcode.com/problems/min-stack/). Get-min is also `O(1)`. A second stack keeps the minimum. Pop on empty is illegal.

:::answer
**Answer:** `getMin` is `-3` first, `top` is `0`, then `getMin` is `-2`.

Push `-2`, `0`, `-3`. The min stack stores the minimum so far on every push: `-2`, `-2`, `-3`. `getMin` reads `-3` from the top, in `O(1)`. Pop removes `-3`, and the min stack removes `-3` too. `top` is `0`. `getMin` is now `-2`. Pop on an empty stack is illegal.

```java Dsa11I2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11I2 {
    public static void main(String[] args) {
        // the second stack stores the minimum after every push
        Deque<Integer> vals = new ArrayDeque<>();
        Deque<Integer> mins = new ArrayDeque<>();
        int[] pushes = {-2, 0, -3};
        for (int x : pushes) {
            vals.push(x);
            if (mins.isEmpty() || x < mins.peek()) mins.push(x);
            else mins.push(mins.peek());
        }
        System.out.println(mins.peek());
        vals.pop();
        mins.pop();
        System.out.println(vals.peek());
        System.out.println(mins.peek());
    }
}
```

**Expected output**

```output
-3
0
-2
```

**Time and space:** Push, pop, top, and getMin are `O(1)`. The two stacks are `O(n)` space.

**Edges:** Pop or top on empty is illegal. One value is its own minimum. On an equal minimum, push the old minimum again. A single `<=` push without that copy can drop the old minimum too early.
:::

3. [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/). This is the same next-greater `O(n)`. When no warmer day exists the answer is `0`.

:::answer
**Answer:** `1 1 4 2 1 1 0 0`.

On `73, 74, 75, 71, 69, 72, 76, 73` the stack holds indexes of colder days. `74` beats `73` in `1` day. `75` beats `74` in `1` day. `72` beats `69` in `1` day and `71` in `2` days. `76` beats `72` in `1` day and `75` in `4` days. `76` and the last `73` have no warmer day, so `0`. Each index is pushed once and popped once, `O(n)`.

```java Dsa11I3.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11I3 {
    public static void main(String[] args) {
        // pop colder days when a warmer day arrives, else leave 0
        int[] a = {73, 74, 75, 71, 69, 72, 76, 73};
        int[] ans = new int[a.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < a.length; i++) {
            while (!stack.isEmpty() && a[stack.peek()] < a[i]) {
                int j = stack.pop();
                ans[j] = i - j;
            }
            stack.push(i);
        }
        StringBuilder sb = new StringBuilder();
        for (int v : ans) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(v);
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
1 1 4 2 1 1 0 0
```

**Time and space:** The monotonic stack is `O(n)` time and `O(n)` space.

**Edges:** An empty array has no day. One day is `0`. A decreasing run is all `0`. An equal temperature is not warmer, so the wait does not grow.
:::

4. [Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/). First build the map of nums2 in `O(n)`, then answer nums1 in `O(m)`.

:::answer
**Answer:** `-1 3 -1`.

`nums2` is `1, 3, 4, 2`, scanned from the right. `2` has no next, so `-1`. `4` is larger than that `2`, `2` leaves, and the next of `4` is `-1`. `4` sits above `3`, so the next of `3` is `4`. `3` sits above `1`, so the next of `1` is `3`. The map is `1→3`, `3→4`, `4→-1`, `2→-1`. `nums1` is `4, 1, 2`, which reads `-1`, `3`, `-1`. The map is `O(n)`, and the questions are `O(m)`.

```java Dsa11I4.java run
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashMap;
import java.util.Map;
public class Dsa11I4 {
    public static void main(String[] args) {
        // build the next-greater map of nums2, then answer nums1
        int[] nums1 = {4, 1, 2};
        int[] nums2 = {1, 3, 4, 2};
        Map<Integer, Integer> next = new HashMap<>();
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = nums2.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && stack.peek() <= nums2[i]) stack.pop();
            next.put(nums2[i], stack.isEmpty() ? -1 : stack.peek());
            stack.push(nums2[i]);
        }
        StringBuilder sb = new StringBuilder();
        for (int v : nums1) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(next.get(v));
        }
        System.out.println(sb);
    }
}
```

**Expected output**

```output
-1 3 -1
```

**Time and space:** The map of `nums2` is `O(n)` time, `nums1` is `O(m)` time, and the space is `O(n)`.

**Edges:** An empty `nums1` prints no line. One element has next `-1`. An equal value is not strictly greater, so `<=` removes it. This sample has no missing key.
:::

5. [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/). One stack is `O(n)`. An operator asks for two pops. Division by zero is separate.

:::answer
**Answer:** `9`.

The tokens are `2, 1, +, 3, *`. Push `2`, push `1`. `+` pops `1` first, then `2`. The left value is `2`, the right value is `1`, the sum is `3`, and that sum is pushed. Push `3`. `*` pops both `3`s and pushes `9`. One number remains. An operator asks for two pops. Division by zero is a separate illegal case.

```java Dsa11I5.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11I5 {
    public static void main(String[] args) {
        // an operator pops the right value first, then the left value
        String[] tokens = {"2", "1", "+", "3", "*"};
        Deque<Integer> stack = new ArrayDeque<>();
        for (String t : tokens) {
            if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
                int right = stack.pop();
                int left = stack.pop();
                int value = 0;
                if (t.equals("+")) value = left + right;
                if (t.equals("-")) value = left - right;
                if (t.equals("*")) value = left * right;
                if (t.equals("/")) value = left / right;
                stack.push(value);
            } else stack.push(Integer.parseInt(t));
        }
        System.out.println(stack.pop());
    }
}
```

**Expected output**

```output
9
```

**Time and space:** One stack is `O(n)` time and `O(n)` space.

**Edges:** One number and no operator is that number. Empty tokens make pop illegal. A right value of `0` under `/` has to be rejected on its own. Java integer division truncates toward zero, so `5/2` is `2`.
:::

6. [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/). A monotonic stack is `O(n)`. A sentinel `0` at the end flushes the bars that remain.

:::answer
**Answer:** The area is `10`.

On `2, 1, 5, 6, 2, 3` a sentinel `0` sits at the end. When a shorter bar arrives, taller bars are popped. `6` and `5` together give height `5` and width `2`, area `10`. The sentinel `0` flushes the bars that remain. Without it, the last bar can sit on the stack and never enter an area. The monotonic stack is `O(n)`.

```java Dsa11I6.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11I6 {
    public static void main(String[] args) {
        // a final 0 flushes every bar that is still on the stack
        int[] h = {2, 1, 5, 6, 2, 3};
        int[] a = new int[h.length + 1];
        for (int i = 0; i < h.length; i++) a[i] = h[i];
        Deque<Integer> stack = new ArrayDeque<>();
        int best = 0;
        for (int i = 0; i < a.length; i++) {
            while (!stack.isEmpty() && a[stack.peek()] > a[i]) {
                int height = a[stack.pop()];
                int width = stack.isEmpty() ? i : i - stack.peek() - 1;
                int area = height * width;
                if (area > best) best = area;
            }
            stack.push(i);
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
10
```

**Time and space:** The monotonic stack is `O(n)` time and `O(n)` space.

**Edges:** An empty histogram is `0`. One bar has area equal to its height. A height of `0` cuts the width. Without the sentinel, the last bar can remain on the stack.
:::

7. [Decode String](https://leetcode.com/problems/decode-string/). The stack is `O(n)`. A nested `3[a2[c]]` opens from the inside outward.

:::answer
**Answer:** `accaccacc`.

On `3[a2[c]]`, `3` is a count and `[` opens a new piece, then `a` joins that piece. The inner `2[c]` opens first: `c` twice, `cc`. That joins `a` and becomes `acc`. The outer `]` repeats `acc` three times. A nested string opens from the inside outward. The stack is `O(n)`.

```java Dsa11I7.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11I7 {
    public static void main(String[] args) {
        // a closing bracket repeats the inner piece, then joins it outside
        String s = "3[a2[c]]";
        Deque<Integer> counts = new ArrayDeque<>();
        Deque<StringBuilder> parts = new ArrayDeque<>();
        parts.push(new StringBuilder());
        int num = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c >= '0' && c <= '9') num = num * 10 + (c - '0');
            else if (c == '[') {
                counts.push(num);
                parts.push(new StringBuilder());
                num = 0;
            } else if (c == ']') {
                StringBuilder inner = parts.pop();
                int times = counts.pop();
                StringBuilder outer = parts.peek();
                for (int t = 0; t < times; t++) outer.append(inner);
            } else parts.peek().append(c);
        }
        System.out.println(parts.peek());
    }
}
```

**Expected output**

```output
accaccacc
```

**Time and space:** The stack is `O(n)` time and `O(n)` space, counting the length of the output.

**Edges:** An empty string stays empty. `abc` with no brackets stays `abc`. `10[a]` must use `num * 10`, not a single digit. A count of `0` appends an empty piece.
:::
## Summary

- **1. Last in first out.** Parentheses sit on this rule, because the open that came last should be the one that closes first.
- **2. Next greater.** In the next question the stack holds numbers, not characters.
- **3. Empty stack.** Do not join the meaning with the same word.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. In `(())`, in what order do push and pop happen, and why is the stack empty at the end?

:::answer
**Answer:** The order is push, push, pop, pop. The stack is empty at the end, so `true`.

On `(())`, index `0` pushes `(`. Index `1` pushes `(`. Two opens sit on the stack. Index `2` is `)` and pops the inner open. Index `3` is `)` and pops the outer open. The size is `0`. No `(` remains.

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

**Time and space:** The character walk is `O(n)` time and the stack is `O(n)` space in the worst case.

**Edges:** An empty string has size `0` and is `true`. One `(` has size `1` and is `false`. A `)` on an empty stack crashes on `pop`, so check `isEmpty` first.
:::

2. Why is `(()` false at the end, even though one `)` did a pop?

:::answer
**Answer:** `false`, because one `(` remains. There was one pop and there were two pushes.

On `(()` the steps are push, push, pop. The size is `1`. The close had an open available, so there is no crash in the middle. The mistake is the plate left at the end. `isEmpty` is `false`.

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

**Time and space:** The walk is `O(n)` time and the leftover open is `O(1)` space on this string.

**Edges:** An empty string is `true`. On `())` the second `)` arrives on an empty stack and returns `false` before pop. One `(` is `false` with size `1`.
:::

3. When `)` arrives on an empty stack, why is `isEmpty` checked before `pop`?

:::answer
**Answer:** `isEmpty` comes first because `pop` on an empty `ArrayDeque` throws. The answer for `)` is `false`, not a crash.

`)` arrives and the stack is empty, so the method returns `false` at once. `pop` never runs. Without the check the result is `NoSuchElementException`.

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

**Time and space:** The check is `O(1)` time and `O(1)` space.

**Edges:** An empty string does not pop and is `true`. One `(` is `false` at the end, and no pop ran. On `()` the pop runs only when the stack is not empty.
:::

4. Scan `2, 1, 3` from the right. Why is the answer for `3` equal to `-1`, and when is it pushed onto the stack?

:::answer
**Answer:** The answer for `3` is `-1`, because nothing sits to its right. The push happens after that, and `3` sits on the stack.

`i = 2`, value `3`. The stack is empty, so there is no smaller candidate to remove. `ans[2] = -1`. Then `push(3)`. Later indexes on the left see this `3` as a candidate.

```java Dsa11Q4.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q4 {
    public static void main(String[] args) {
        // 3 has nothing to its right, then it becomes the candidate
        int[] a = {2, 1, 3};
        Deque<Integer> stack = new ArrayDeque<>();
        int i = 2;
        while (!stack.isEmpty() && stack.peek() <= a[i]) stack.pop();
        int ans = stack.isEmpty() ? -1 : stack.peek();
        stack.push(a[i]);
        System.out.println(ans);
        System.out.println(stack.peek());
    }
}
```

**Expected output**

```output
-1
3
```

**Time and space:** One index is `O(1)` time. The full scan is `O(n)` time and `O(n)` space.

**Edges:** An empty array has no index. One element is always `-1`, and then that same value is pushed. Do not use `0` as the sentinel. `0` can be a real array value.
:::

5. When value `2` arrives at index `0`, why does `1` leave the stack, and why does `3` stay?

:::answer
**Answer:** `1` leaves because `1 <= 2`. `3` stays because `3 <= 2` is false. The answer is `3`.

From the right, `3` was pushed first with answer `-1`. Then `1` arrived, `3` was larger, and `1` was pushed too. At index `0` the top is `1`. `1` is not strictly larger, so it pops. The top is now `3`. `3` is larger, and the peek becomes the answer. `1` is also useless for anything farther left.

```java Dsa11Q5.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q5 {
    public static void main(String[] args) {
        // 1 is not greater than 2, so it pops, and 3 stays
        int[] a = {2, 1, 3};
        int[] ans = new int[a.length];
        Deque<Integer> stack = new ArrayDeque<>();
        int popped = -1;
        for (int i = a.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && stack.peek() <= a[i]) {
                int gone = stack.pop();
                if (i == 0) popped = gone;
            }
            ans[i] = stack.isEmpty() ? -1 : stack.peek();
            stack.push(a[i]);
        }
        System.out.println(popped);
        System.out.println(ans[0]);
    }
}
```

**Expected output**

```output
1
3
```

**Time and space:** The scan is `O(n)` time and the stack is `O(n)` space.

**Edges:** An empty array has no pop. One element has no pop and the answer is `-1`. An equal number also leaves under `<=`. It is not strictly greater.
:::

6. Why does `<=` also remove an equal candidate, even though the sample has no equal numbers at all?

:::answer
**Answer:** `<=` removes an equal candidate because next greater asks for a strictly larger value. On `2, 2` both answers are `-1`. Using only `<` gives the left index the wrong answer `2`.

The sample `2, 1, 3` has no equal value, so the difference stays hidden. On `2, 2` the right answer is `-1`, then that `2` is pushed. The left `2` sees that top. `2 <= 2` is true, so it pops, the stack is empty, and the answer is `-1`. If only a smaller value is popped, the equal `2` stays on the peek and the answer becomes `2`, which is not larger.

```java Dsa11Q6.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q6 {
    static int[] nextGreater(int[] a, boolean dropEqual) {
        int[] ans = new int[a.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = a.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && (dropEqual ? stack.peek() <= a[i] : stack.peek() < a[i])) stack.pop();
            ans[i] = stack.isEmpty() ? -1 : stack.peek();
            stack.push(a[i]);
        }
        return ans;
    }
    public static void main(String[] args) {
        // equals are not strictly greater, so both answers stay -1
        int[] strict = nextGreater(new int[]{2, 2}, true);
        int[] keepEqual = nextGreater(new int[]{2, 2}, false);
        System.out.println(strict[0]);
        System.out.println(strict[1]);
        System.out.println(keepEqual[0]);
    }
}
```

**Expected output**

```output
-1
-1
2
```

**Time and space:** The scan is `O(n)` time and the stack is `O(n)` space.

**Edges:** An empty array has no candidate. One `2` is `-1`. Three equals `2, 2, 2` are also all `-1`. On `2, 3` the left answer is `3`, and `<=` does not remove it.
:::

7. Why do the empty stack of parentheses and the empty stack of next greater use the same word and still give different decisions?

:::answer
**Answer:** An empty stack at the end of parentheses is `true`. An empty stack when a close arrives is `false`. An empty stack in next greater is `-1`.

On `(())` no open remains at the end, which is success. `)` arrives on an empty stack at the start, which is failure, and there is no pop. Nothing to the right of `3` is larger, so the sentinel is `-1`. The word empty is the same. The line after it is what the question decides.

```java Dsa11Q7.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q7 {
    public static void main(String[] args) {
        // empty is success at the end, failure on a close, and -1 for next greater
        Deque<Character> parens = new ArrayDeque<>();
        String s = "(())";
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') parens.push('(');
            else parens.pop();
        }
        Deque<Character> bad = new ArrayDeque<>();
        boolean closeOnEmpty = bad.isEmpty();
        int[] a = {3};
        int next = -1;
        Deque<Integer> nums = new ArrayDeque<>();
        if (!nums.isEmpty()) next = nums.peek();
        System.out.println(parens.isEmpty());
        System.out.println(!closeOnEmpty);
        System.out.println(next);
    }
}
```

**Expected output**

```output
true
false
-1
```

**Time and space:** The three checks are `O(n)` time in the worst parentheses string, and `O(1)` extra space on these small samples.

**Edges:** An empty parentheses string is `true`. An empty array has no `-1` line for next greater. One `)` is `false`. One number is `-1`. In both questions, do not `pop` or `peek` while empty.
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
