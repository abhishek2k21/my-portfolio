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

A bill split that hides the leftover rupee short-changes someone, because dividing `100` by `3` cannot give everyone `33` and still account for the full bill. Interviewers often ask why three shares of `33` do not add up to `100`, who actually paid, and why the payer never owes themselves. In real systems, both the per-person share and the remainder are surfaced explicitly rather than settling integer bills with floating-point numbers.

## Definition

An equal integer split reports both each person's share and any leftover remainder: `share` is `total / people`, `remainder` is `total % people`, and `share * people + remainder` must always equal the original total.

As a quick example, splitting `300` across `3` people yields share `100` and remainder `0`, while splitting `100` across `3` yields share `33` and remainder `1` (since `33` three times is `99`, not `100`).

## How it works

### Integer division does not make a fraction

`ShareMath.split` starts by checking `people <= 0` and returning `"no people"` to guard against division by zero (and negative counts). Next, it computes `share = total / people` and `remainder = total % people` as `int` values: for `300` and `3`, `share` is `100` and `remainder` is `0`; for `100` and `3`, `share` is `33` and `remainder` is `1`. Because Java truncates integer division toward zero, the remainder captures the exact amount that could not divide evenly.

Notice that `33 + 33 + 33` equals `99`, leaving `1` as the remainder so `share * people + remainder` reconstructs `100`. Omitting the remainder would make the ledger sum to `99` on a `100` bill, silently losing a rupee. Reporting the remainder keeps the ledger honest without deciding whether B or C pays the extra rupee—that tie-breaking rule belongs to a separate policy.

Using `double` (`100 / 3.0 = 33.333...`) does not settle cleanly in integer paise without introducing a separate rounding rule, whereas `int` arithmetic keeps the leftover visible as a whole number.

### The payer does not pay themselves

`GroupBill.settle` takes a stricter policy: if `total % people != 0`, it refuses with `"uneven " + total`, and otherwise returns `"share " + (total / people)`. In `main`, `settle(300, 3)` prints `share 100`, followed by three fixed narrative lines (`A paid 300`, `B owes A 100`, `C owes A 100`) illustrating that A paid the full `300` for three people.

A never owes A `100` because A's own `100` share is already part of the `300` A paid upfront. B and C each owe `100`, returning `200` to A—which together with A's `100` accounts for `300`. Charging A another `100` would double-count A's share.

If `settle(100, 3)` were called, it would return `"uneven 100"` rather than a partial share, whereas `ShareMath.split(100, 3)` returns both `share 33` and `remainder 1`. Those are two distinct policies—refusing uneven bills versus reporting the remainder—so in an interview, state clearly which policy you are implementing instead of mixing both into one inconsistent method.

### Do not divide when there are zero people

Both classes guard `people <= 0` first because zero or negative people cannot divide a bill. Returning `"no people"` instead of `0` lets callers distinguish an invalid headcount from a valid `0` bill split across `3` people (which legitimately gives share `0`, remainder `0`).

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
