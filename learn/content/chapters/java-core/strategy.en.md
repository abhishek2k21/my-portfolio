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

The price is `100`. Before you look at the output, guess what `FlatDiscount` returns on the first line and what `NoDiscount` returns on the second.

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

`flat` is a `FlatDiscount`. `apply(100)` does `100 - 15`, so the first line is `85`. `none` is a second object. `NoDiscount` returns the price, so the second line is `100`. There is no minus inside `main`. The minus is inside `FlatDiscount`. Both calls use the same price, so the difference is only the object.

The second program changes one variable. Before you look at the output, guess whether the second line is `100` or `85` when the `apply` line stays the same.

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

The first line is `85`, because the first object is the flat rule. After the assignment, the same variable holds a `NoDiscount`. The second `apply` is the same method and returns `100`. The caller's method was not edited. The reference changed. Without the interface that assignment does not compile, because a `NoDiscount` does not fit in a `FlatDiscount` variable.

Try it yourself. Put a `NoDiscount` in the reference first and a `FlatDiscount` second. What are the two lines?

:::answer
The first line is `100`, because `NoDiscount` returns the price. The second line is `85`, because `FlatDiscount` subtracts `15`. The `apply` line stays the same. Only the reference changes. The minus still does not move into `main`. It stays inside `FlatDiscount`.
:::

## Common mistakes

- Treating the pattern as a library and hunting for a jar. The shape is ordinary classes.
- Growing an `if` chain in the price method even when the rule changes.
- Sticking the caller to the type `FlatDiscount`, so passing a `NoDiscount` stops the compile.
- Calling this method call faster or cheaper than an `if` chain. The reason is the swap, not speed.
- Writing the minus back in `main`, so the rule object has no work left.

## Summary

- **Separate rule.** Strategy keeps the rule in its own class, and the caller only calls `apply`.
- **Swap.** Change the reference. Do not change the method. On price `100`, flat returns `85` and none returns `100`.
- **Slot.** The variable's type is `Discount`, so the second rule sits in that variable without an edit to the caller's line.
- **Not speed.** This is an ordinary method call, and it does not promise to be faster or cheaper than an `if` chain.
- **One rule.** A new `if` chain inside the class brings the old problem back, so a new rule needs a new class.

The next chapter is Builder, where size and cheese fill in their own methods and `build` joins them.

## Practice

1. The price is `100`. `FlatDiscount` runs first, then `NoDiscount`. What do the two lines print, and where is the minus written?

:::answer
The first line is `85`, because `FlatDiscount` subtracts `15`. The second line is `100`, because `NoDiscount` returns the price. The minus is not in `main`. It is inside `FlatDiscount.apply`. `main` only calls `apply` on the interface, so the second object can be swapped in.
:::

2. The variable in `main` has type `FlatDiscount` and you pass a `NoDiscount`. What does the compile do, and how does `Discount` avoid that?

:::answer
The compile stops, because a `FlatDiscount` variable cannot hold a `NoDiscount`. `Discount` is the slot both classes sit in, because both provide `apply`. When the variable's type is `Discount`, the assignment works and the call stays `apply`. Sticking to the concrete type blocks the swap.
:::

## Interview Q&A

:::qa
Is Strategy a library, or a shape of ordinary classes?
---
Strategy is the name of a shape made from ordinary classes. It is not a jar and it is not a new keyword. Class, interface, and method already exist. The name exists so two people can point at the same shape in an interview. The rule is an object, and the caller calls apply.
:::

:::qa
What swaps in Strategy, and why does the price method stay the same?
---
The Discount reference swaps. FlatDiscount subtracts 15 in apply, and NoDiscount returns the price. main treats both as Discount, so the apply line stays the same. If main is stuck on the concrete class, the compile stops as soon as you pass the second rule. The interface is the slot the new rule sits in.
:::

:::qa
Why is this method call not faster or cheaper than an if chain?
---
This is an ordinary method call. The object's class picks the body, and the compiler only checks that apply exists on the variable. An if chain can be short too. The extra object is the cost of each rule, not a prize. You pick Strategy because a new rule does not open the caller's line. Speed is not the reason for this choice.
:::

:::qa
If FlatDiscount grows several if branches inside it, does the shape survive?
---
The name can stay Strategy, but the work turns back into a chain. A rule class should hold one rule, so a new rule is a new class. The caller writes a concrete name only at new. The rest of the code stays on the interface. If the minus moves back into main, the object has no work left.
:::
