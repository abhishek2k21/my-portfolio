---
title: "Strategy"
slug: strategy
section: java-core
description: "The Strategy pattern encapsulates interchangeable rules behind an interface so callers swap behavior by changing a reference, not editing if-else chains."
tags: ["strategy", "interface", "discount"]
code: java
template: concept
---

## Why it matters

Packing pricing or routing rules into a growing `if-else` chain forces you to edit the same core method every time a new promotion or rule arrives. Strategy isolates each rule in its own class behind an interface so the caller never changes.

Where you'll see this in a real job: swapping discount engines, tax calculators, retry backoff policies, or sorting strategies via Spring dependency injection without touching checkout code.

## Definition

The **Strategy** pattern encapsulates each interchangeable algorithm or rule in its own class implementing a shared interface.
- The caller holds an interface reference (`Discount`) and invokes `apply(price)`.
- Swapping behavior means changing the `Discount` reference—never editing the caller's `apply` call.
- It is a clean code organization pattern, not a framework or performance optimization.

## How it works

### 1. Decoupling Callers from Rules

```text
Discount rule = new FlatDiscount();
int total = rule.apply(100); // 85

rule = new NoDiscount();
total = rule.apply(100);     // 100 — same call, swapped reference
```

- **Interface typing:** Always type the variable as `Discount` (not `FlatDiscount`) so any implementation fits in the same slot.
- **One rule per class:** Keep `price - 15` inside `FlatDiscount.apply` instead of leaking math into `main` or stuffing an `if-else` chain inside one rule class.

### 2. Strategy vs `if-else` Chain

| | Strategy | `if-else` chain in method |
| --- | --- | --- |
| What it is | One class per rule behind an interface | Branches inside a single method |
| Syntax | `Discount rule` + `rule.apply(100)` | `if (type.equals("FLAT")) ...` |
| Adding a new rule | Add a new class; caller untouched | Reopen and edit the pricing method |
| Common pitfall | Typing variable as `FlatDiscount` | Over-engineering a single fixed rule |

Which one should you pick? Use **Strategy** when rules vary or grow over time; use a plain **`if`** when there is only one simple, fixed rule.

## Example

First, apply two different `Discount` implementations (`FlatDiscount` and `NoDiscount`) to `100`.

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

- `FlatDiscount` subtracts `15` (`85`), and `NoDiscount` returns `100`.

Next, swap the `Discount` reference on the same variable while keeping `rule.apply(100)` identical.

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

- Changing `rule` from `FlatDiscount` to `NoDiscount` changes the output from `85` to `100` without altering `rule.apply(100)`.

### Try it yourself

If you assign `NoDiscount` first and `FlatDiscount` second, what are the two printed lines?

:::answer
`100` then `85`. The `rule.apply(100)` call stays identical; only the `Discount` reference changes.
:::

## Common mistakes

- **Typing the variable as `FlatDiscount`:** Prevents reassigning `NoDiscount` into the same variable.
- **Putting an `if-else` chain inside one strategy class:** Defeats the pattern; keep one rule per class.
- **Claiming Strategy is faster:** Dynamic dispatch is ordinary method invocation; the benefit is extensibility, not speed.
- **Overusing Strategy for one fixed rule:** A single `if` is simpler if rules never change.

## Summary

- Strategy puts each interchangeable rule in its own class behind a shared interface (`Discount`).
- Reassigning the `Discount` reference swaps behavior (`85` then `100` on price `100`) without editing `rule.apply(100)`.
- Typing variables as `Discount` rather than `FlatDiscount` lets any implementation fit the same slot.
- Each rule encapsulates its own logic (`price - 15` stays inside `FlatDiscount`).
- Strategy trades a small object per rule for clean extensibility, not runtime speed.

Next, `Builder` shows how fluent named setters prevent positional argument bugs when constructing objects.

## Practice

1. With price `100`, `FlatDiscount` runs first and `NoDiscount` runs second. What prints, and where does the subtraction live?

:::answer
`85` then `100`. The subtraction (`price - 15`) lives inside `FlatDiscount.apply`, not `main`.
:::

2. If `main` declares `FlatDiscount rule = new FlatDiscount();` and then `rule = new NoDiscount();`, what happens?

:::answer
It fails to compile because a `FlatDiscount` variable cannot hold a `NoDiscount`. Typing `rule` as `Discount` fixes it.
:::

## Interview Q&A

:::qa
Is Strategy a library or a code organization pattern?
---
Strategy is a design pattern built from standard Java interfaces and classes—not an external library. It gives teams a shared structure for swapping interchangeable algorithms behind one interface.
:::

:::qa
What changes in Strategy, and why does the caller stay the same?
---
Only the object reference (`Discount rule`) changes; the caller keeps invoking `rule.apply(100)`. Typing against the `Discount` interface decouples the caller from concrete rules.
:::

:::qa
Is Strategy faster than an if-else chain?
---
No. Dynamic method dispatch has normal call cost and allocates a small rule object. You use Strategy for maintainability and open/closed extensibility, not performance.
:::

:::qa
What happens if one strategy class accumulates multiple if branches?
---
It defeats the pattern and brings back the monolithic `if-else` problem. Each rule should live in its own class implementing the strategy interface.
:::
