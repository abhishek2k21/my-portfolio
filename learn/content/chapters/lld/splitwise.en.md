---
title: "Splitting a bill"
slug: splitwise
section: lld
description: "300 split across 3 people is share 100, remainder 0. 100 split across 3 is share 33, remainder 1."
tags: ["split", "bill", "remainder"]
code: java
template: concept
---

## Why it matters

A split that hides the leftover rupee short-changes someone. Dividing `100` by `3` cannot give everyone `33` and still use the whole bill. An interviewer asks why `33` three times is not `100`, who paid, and why the payer does not pay themselves again. Where you'll see this in a real job: the share and the remainder are both on the line. An integer bill is not settled with a float.

## Definition

An equal split reports each person's share and the leftover remainder. This chapter keeps the numbers as integers. The English term for the leftover is remainder. The share is `total / people`. The remainder is `total % people`. Adding them back should produce the total again.

Tiny example: `300` and `3` give share `100` and remainder `0`. `100` and `3` give share `33` and remainder `1`. `33` three times is `99`, not `100`.

## How it works

### Integer division does not make a fraction

`ShareMath.split` first checks `people <= 0`. When that is true it returns `"no people"`. Division by zero is an exception. The method does not let it run. The sample does not pass zero people. Then `share = total / people` and `remainder = total % people`. Both are `int`. `300 / 3` is `100`. `300 % 3` is `0`. `100 / 3` is `33`. `100 % 3` is `1`. For positive integers Java cuts division toward zero. The remainder is the part that did not fit in the share.

`33 + 33 + 33` is `99`. The leftover `1` is the remainder. `share * people + remainder` comes back to `100`. If you drop the remainder from the print, the book shows `99` while the bill was `100`. One rupee disappears. This file reports the remainder. It does not choose whether the extra rupee goes to B or to C. That choice is a separate rule. Hiding the number makes the choice vanish.

With `double`, `100 / 3.0` becomes `33.333...`. Paise do not settle on that fraction. A rounding rule would be another chapter's work. `int` is here so the leftover shows up as one number, instead of spinning as a tiny fraction.

### The payer does not pay themselves

`GroupBill.settle` refuses an uneven bill with `"uneven "` plus the total, when `total % people != 0`. An even bill returns `"share "` plus `total / people`. `main` prints `settle(300, 3)`. That is `share 100`. Then it writes three lines itself: `A paid 300`, `B owes A 100`, `C owes A 100`. The method did not calculate those three lines. The story is fixed in this `main`: A paid the whole bill, there are three people, and the share is `100`.

A does not pay A, because A already paid `300`. Each person's part is `100`. A's `100` is inside that `300`. B owes `100`. C owes `100`. `100 + 100` is `200`, which comes back to A. A's own `100` plus that `200` is `300` again. If you also take `100` from A, A pays twice. The sample does not give A an owes line.

`settle(100, 3)` does not run in this file. It would return `"uneven 100"`, because `100 % 3` is not `0`. `GroupBill` does not hand back a partial share. `ShareMath` gives both the share and the remainder for those same numbers. There are two policies. One refuses to settle until the bill divides fully. The other shows the leftover rupee. In an interview, say which policy you mean. Do not build one method that sometimes says `uneven` and sometimes hides the remainder.

### Do not divide when there are zero people

`people <= 0` comes first in both classes. `3` is the sample count. A negative count also breaks division. The return is `"no people"`, not a number. The caller can tell that a share of `0` did not appear because the bill was `0`, but because there were no people. A `0` bill and `3` people is a different question: share `0`, remainder `0`. That is a valid split. The sample does not run it. Zero people is invalid input.

| | Exact divide | Leftover |
| --- | --- | --- |
| What it is | The remainder is `0` | The remainder is not `0` |
| Syntax | `settle` returns `share 100` | `split` returns the share and the remainder |
| When to use | The bill divides across the people | The book must show the leftover rupee |
| Speed or memory | One `/` and one `%` | The same two operators, and the leftover is visible |
| Common pitfall | Asking A for the share again | Dropping the remainder and calling the bill settled |

Pick `settle`'s share when the bill divides fully. Pick `split` when the leftover must show. Do not drop the remainder from the print.

## Example

A paid `300`. There are three people. What is the first share line, and what do B and C owe? Guess the four lines before the output.

```java SplitBill.java run
class GroupBill {
    String settle(int total, int people) {
        if (people <= 0) {
            return "no people";
        }
        if (total % people != 0) {
            return "uneven " + total;
        }
        return "share " + (total / people);
    }
}

public class SplitBill {
    public static void main(String[] args) {
        // A paid 300. Three people share it equally, so B and C each owe A 100.
        GroupBill bill = new GroupBill();
        System.out.println(bill.settle(300, 3));
        System.out.println("A paid 300");
        System.out.println("B owes A 100");
        System.out.println("C owes A 100");
    }
}
```

**Expected output**

```output
share 100
A paid 300
B owes A 100
C owes A 100
```

`300 % 3` is `0`, so the uneven branch does not run. `300 / 3` is `100`. The next three prints are fixed strings in `main`. A is the payer. B and C each owe `100`. There is no owes line for A.

Now two splits. `300` by three, and `100` by three. Guess both lines before the output.

```java ShareMath.java run
public class ShareMath {
    static String split(int total, int people) {
        if (people <= 0) {
            return "no people";
        }
        int share = total / people;
        int remainder = total % people;
        return "share " + share + " remainder " + remainder;
    }

    public static void main(String[] args) {
        // 300 divides by 3. 100 does not, so the remainder is the edge.
        System.out.println(split(300, 3));
        System.out.println(split(100, 3));
    }
}
```

**Expected output**

```output
share 100 remainder 0
share 33 remainder 1
```

The first line divides fully. The second is `100 / 3` equals `33` and `100 % 3` equals `1`. `33` three times is `99`. The leftover `1` is the remainder. The method does not say who receives that `1`.

Try it yourself. From the numbers in `split(100, 3)`, what is `share * people + remainder`?

:::answer
`33 * 3 + 1` is `100`. That is the total coming back. `33` three times is only `99`, so hiding the remainder makes the bill one rupee smaller. The method does not choose a person. It only prints `share 33 remainder 1`.
:::

## Common mistakes

- Calling a `double` such as `33.33` a settled rupee. This chapter stays on `int`.
- Dropping the remainder and saying the bill was fully split. `99` is not `100`.
- Taking another `100` from A after A already paid `300`.
- Giving the extra rupee to someone without saying that you chose. `ShareMath` does not choose.
- Pulling a partial share out of `settle` for an uneven bill. That method says `"uneven 100"`.

## Summary

- **Even bill.** `300 / 3` is share `100`. `300 % 3` is remainder `0`.
- **Who pays.** A paid `300`. B and C each give A `100`. A does not pay A.
- **Uneven bill.** `100 / 3` is share `33`. The remainder is `1`.
- **The sum.** `33` three times is `99`. The leftover rupee is the remainder, not a hidden part.
- **Two policies.** `settle` refuses an uneven bill. `split` shows both the share and the remainder.

The next chapter is LRU cache, where a get also counts as use and a full box drops the oldest key.

## Practice

1. What does `GroupBill.settle(100, 3)` return? What does `ShareMath.split(100, 3)` do with the same input?

:::answer
`settle` returns `"uneven 100"`, because `100 % 3` is not `0`. It does not return a share. `split` returns `"share 33 remainder 1"`. Both look at `100` and `3`. One policy stops the settle. The other shows the leftover rupee. `33` three times is `99`.
:::

2. There are `0` people and the total is `300`. What does `split` return, and why is there no division?

:::answer
`"no people"`. `people <= 0` is the first check. `300 / 0` does not run, because division by zero is an exception. A share of `0` does not mean this. A share of `0` happens when the bill is `0` and there are `3` people. Zero people is invalid input, not a zero bill.
:::

## Interview Q&A

:::qa
Why is 33 not enough when 100 is divided by 3?
---
Integer division turns `100 / 3` into `33`. `100 % 3` is `1`. `33 + 33 + 33` is `99`, not `100`. The leftover rupee is the remainder. `share * people + remainder` returns the total. Drop the remainder and the book looks one rupee short. `ShareMath` prints `share 33 remainder 1` and does not choose who receives the extra rupee.
:::

:::qa
Why does A not owe A 100?
---
A already paid the whole `300`. Each person's share is `100`, and A's part is inside that payment. B gives A `100`. C gives A `100`. The `200` that comes back plus A's own `100` is `300` again. Taking another `100` from A makes A pay twice. The sample does not print an owes line for A.
:::

:::qa
Why are the settle and split policies different?
---
`GroupBill.settle` says `"uneven "` plus the total when the remainder is not `0`. It does not return a partial share. For `300` and `3` it returns `share 100`. `ShareMath.split` always prints both the share and the remainder, `share 100 remainder 0` and `share 33 remainder 1`. One method will not settle until the bill divides. The other shows the leftover.
:::

:::qa
Why not a float such as 33.33?
---
`100 / 3.0` is a long fraction. Paise do not settle directly on that fraction. A rounding rule is a separate decision, and this chapter does not run one. `int` division shows the remainder as one number. The `1` does not vanish. The book can check the total with `share * people + remainder`. A float hides that check.
:::
