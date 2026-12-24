---
title: "Strategy"
slug: strategy
section: java-core
description: "Strategy keeps the rule in its own object. The caller stays on apply and only the reference changes."
tags: ["strategy", "interface", "discount"]
code: java
template: concept
---

## Why it matters

When discount logic lives inside one method, adding a new rule forces you to open and edit that method every time. Callers cannot swap rules independently because the calculation and the dispatch are tangled together. Strategy puts each rule in its own object behind one interface, so the caller keeps calling `apply` and only the reference changes. Where you'll see this in a real job: a checkout service keeps a single price calculation call while the discount object passed into it changes.

## Definition

Strategy is a design pattern where each interchangeable rule lives in its own class and the caller invokes it through a shared interface. It is not a library or a new keyword—it simply organizes classes, interfaces, and methods so teammates can name the structure clearly.

Tiny example: given a price of `100`, `FlatDiscount` subtracts `15` and returns `85`, while `NoDiscount` returns `100` unchanged. The caller holds a `Discount` reference and calls `apply`: you swap the reference without editing the calling method.

## How it works

### The rule and the call stay stuck together

If a price method uses an `if` chain, every new discount forces you to edit that same method—one branch for a flat rule, one for no discount, and another for each new promotion. Over time, the caller becomes a history of every rule ever added, and swapping behavior means cutting and pasting inside that method. Strategy isolates each rule in its own class so adding a new rule means creating a new class without touching existing ones.

Here, the `Discount` interface declares `apply(int price)`. `FlatDiscount` returns `price - 15`, while `NoDiscount` returns `price`. In `main`, the concrete class name appears only on the `new` line; every call afterward uses `apply` on the `Discount` reference. Both programs pass `100` so the difference in output comes purely from the swapped object.

### The compiler sees the slot, and the object picks the body

If `main` declared its variable as `FlatDiscount`, assigning a `NoDiscount` to it would fail to compile. Typing the variable as the `Discount` interface tells the compiler that `apply` is valid, while the JVM picks which `apply` implementation runs at runtime based on the actual object.

This is ordinary method dispatch, not faster or cheaper than an `if` chain. Each rule requires a small object, which is a trade-off for flexibility rather than a performance win. Use Strategy when rules are expected to change; for a single fixed calculation, a plain `if` is simpler because a separate class adds no value.

### The minus stays outside the caller

`main` never writes `price - 15`—that subtraction lives inside `FlatDiscount.apply`, so you can read the caller without inspecting every rule's implementation. Keep each rule in its own class rather than stuffing an `if` chain inside one `Discount` class, which would bring back the original problem.

In the second program, a single `Discount rule` variable first holds a `FlatDiscount` (printing `85`) and is then reassigned to a `NoDiscount` (printing `100`). The `apply(100)` line never changes—only the object behind the reference changes.

| | Strategy | `if` chain inside the method |
| --- | --- | --- |
| What it is | The rule is a separate object, and the call stays `apply` | Each rule is a branch in that method's body |
| Syntax | `Discount` and `apply` | `if` and `else` in the same price method |
| When you use it | The rule changes and the caller's line does not | There is one rule and nothing to swap |
| Speed or memory | One small object per rule. The call is ordinary, not faster or cheaper than the chain | No extra object. Speed is not the decision |
| Common pitfall | Sticking the variable to the concrete class | Opening the same method for every new rule |

Which one should you pick? When the rule changes, pick Strategy, because the reference swaps and `apply` stays. When the rule is fixed, pick the `if`, because a separate class only adds a name.

## Example

Given a price of `100`, predict what `FlatDiscount` returns on the first line and what `NoDiscount` returns on the second.

```java PriceRule.java run
public class PriceRule {
    public static void main(String[] args) {
        // price 100, flat subtracts 15, none returns 100
        Discount flat = new FlatDiscount();
        Discount none = new NoDiscount();
        System.out.println(flat.apply(100));
        System.out.println(none.apply(100));
    }
}

interface Discount {
    int apply(int price);
}

class FlatDiscount implements Discount {
    public int apply(int price) {
        return price - 15;
    }
}

class NoDiscount implements Discount {
    public int apply(int price) {
        return price;
    }
}
```

**Expected output**

```output
85
100
```

`flat.apply(100)` runs `100 - 15` to print `85`, while `none.apply(100)` returns `100` unchanged. Both calls pass the same price, and the subtraction lives inside `FlatDiscount` rather than `main`.

The second program reassigns a single `Discount` variable. Predict whether the second line prints `100` or `85` while the `apply(100)` call stays identical.

```java SwapRule.java run
public class SwapRule {
    public static void main(String[] args) {
        // the same apply call; only the reference changes
        Discount rule = new FlatDiscount();
        System.out.println(rule.apply(100));
        rule = new NoDiscount();
        System.out.println(rule.apply(100));
    }
}

interface Discount {
    int apply(int price);
}

class FlatDiscount implements Discount {
    public int apply(int price) {
        return price - 15;
    }
}

class NoDiscount implements Discount {
    public int apply(int price) {
        return price;
    }
}
```

**Expected output**

```output
85
100
```

First `rule` holds `FlatDiscount` and prints `85`; after reassigning `rule` to `NoDiscount`, the identical `rule.apply(100)` call prints `100`. Because `rule` is typed as the `Discount` interface, swapping implementations requires no changes to the calling code—whereas typing `rule` as `FlatDiscount` would fail to compile when assigning `NoDiscount`.

Try it yourself: if you assign `NoDiscount` first and `FlatDiscount` second, what are the two printed lines?

:::answer
The first line is `100` (from `NoDiscount`) and the second line is `85` (from `FlatDiscount`). The `rule.apply(100)` call stays identical, only the reference changes, and the subtraction remains encapsulated inside `FlatDiscount`.
:::

## Common mistakes

- Mistaking the Strategy pattern for an external library or jar; it is just ordinary classes, interfaces, and method dispatch.
- Growing an `if-else` chain inside the pricing method even when rules change frequently.
- Typing the caller's variable as `FlatDiscount` instead of `Discount`, which blocks assigning `NoDiscount`.
- Claiming Strategy is faster or cheaper than an `if` chain; it is chosen for extensibility, not speed.
- Moving the subtraction back into `main`, leaving the strategy object with no real work.

## Summary

- **Encapsulated rules.** Strategy places each discount rule in its own class while the caller invokes `apply` through the `Discount` interface.
- **Swapping references.** Reassigning the `Discount` reference swaps the behavior without editing the calling method (`85` then `100` on price `100`).
- **Interface typing.** Typing the variable as `Discount` rather than a concrete class allows any implementation to fit in the same slot.
- **Flexibility over speed.** Method dispatch is ordinary and allocates a small rule object, trading that minor cost for clean separation.
- **One rule per class.** Putting an `if` chain inside one rule class brings back the original problem; each new rule belongs in its own class.

The next chapter is Builder, where size and cheese fill in their own methods and `build` joins them.

## Practice

1. With price `100`, `FlatDiscount` runs first and `NoDiscount` runs second. What are the two printed lines, and where does the subtraction live?

:::answer
The first line is `85` (`FlatDiscount` subtracts `15`) and the second is `100` (`NoDiscount` returns `price` unchanged). The subtraction lives inside `FlatDiscount.apply`, not `main`, because `main` only calls `apply` on the `Discount` interface.
:::

2. If `main` declares its variable as `FlatDiscount` and you try to assign `new NoDiscount()`, what happens at compile time, and how does `Discount` fix it?

:::answer
The code fails to compile because a `FlatDiscount` variable cannot hold a `NoDiscount` instance. Typing the variable as the `Discount` interface allows both classes to fit in the same slot while keeping the call as `apply`.
:::

## Interview Q&A

:::qa
Is Strategy a library, or a way of structuring ordinary classes?
---
Strategy is a design pattern—a named structure built from ordinary classes, interfaces, and methods rather than a jar or keyword. Naming the pattern gives teammates a shared vocabulary when a caller invokes `apply` on interchangeable rule objects.
:::

:::qa
What changes in Strategy, and why does the pricing call stay the same?
---
The `Discount` reference changes (`FlatDiscount` subtracts `15`, `NoDiscount` returns the price unchanged), while `main` keeps calling `rule.apply(100)`. Typing the variable as the `Discount` interface lets you swap implementations without editing the caller, whereas typing it as `FlatDiscount` would block assigning `NoDiscount`.
:::

:::qa
Why is Strategy not faster or cheaper than an if-else chain?
---
Calling `rule.apply(100)` is ordinary dynamic dispatch, and each rule requires a small object, so it is no faster than a short `if` chain. You choose Strategy so adding new rules does not require opening and editing the caller, not for performance.
:::

:::qa
If FlatDiscount accumulates multiple if branches inside it, does Strategy still hold?
---
While the class might still carry the name, cramming multiple rules into an `if` chain inside one class defeats the pattern's purpose. Each rule class should represent one rule so new rules are added as new classes, keeping concrete names out of the caller except at creation.
:::
