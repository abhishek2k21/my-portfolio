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

Imagine you are building a checkout method and today there is only one rule: flat 15 off. Tomorrow marketing asks for a festival discount, then a student discount, then a loyalty tier. If you keep stuffing `if (type.equals("FLAT")) ... else if (type.equals("FESTIVAL")) ...` into your checkout method, every new promo forces you to reopen and risk breaking code that was already working in production.

There is a much cleaner way to think about this: why should the checkout code know *how* every discount is calculated? It only needs to ask, "Hey, give me the final price." Once you separate *what* you want done from *which rule* does it, adding a tenth discount never touches the caller.

## Definition

The **Strategy** pattern puts each interchangeable algorithm or rule into its own class, and makes all of them implement one shared interface.

Instead of branching on type strings inside a single method, the caller holds an interface reference like `Discount rule` and simply calls `rule.apply(price)`. Want a different behavior? You swap the object assigned to `rule`—the `rule.apply(price)` call itself never changes. It is a clean code-organization pattern built from plain Java interfaces, not a library or a performance trick.

## How it works

### Decoupling the caller from the rule

Picture `Discount` as a plug socket on the wall, and `FlatDiscount` or `NoDiscount` as different chargers. The socket does not care which charger you plug in, as long as it fits the interface:

```java
Discount rule = new FlatDiscount();
int total = rule.apply(100); // 85

rule = new NoDiscount();
total = rule.apply(100);     // 100 — same call, swapped reference
```

Notice two crucial things here. First, always declare the variable using the interface type (`Discount rule`), never the concrete class (`FlatDiscount rule`). If you type it as `FlatDiscount`, Java will refuse to let you reassign `new NoDiscount()` into `rule` later. Second, keep the math (`price - 15`) inside `FlatDiscount.apply` instead of leaking it into `main` or stuffing another `if-else` inside one rule class.

### When Strategy beats an `if-else` chain

| | Strategy | `if-else` chain in method |
| --- | --- | --- |
| What it is | One class per rule behind an interface | Branches inside a single method |
| Syntax | `Discount rule` + `rule.apply(100)` | `if (type.equals("FLAT")) ...` |
| Adding a new rule | Add a new class; caller untouched | Reopen and edit the pricing method |
| Common pitfall | Typing variable as `FlatDiscount` or over-engineering one fixed rule | Editing the same method for every new rule |

Use **Strategy** when rules vary or keep growing over time—like payment gateways, tax calculators, or retry policies. If you genuinely have one simple rule that will never change, a plain `if` is totally fine; do not create four files just to feel architectural.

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

Here, `FlatDiscount` subtracts `15` and returns `85`, while `NoDiscount` returns `100` untouched.

Next, watch what happens when we reuse the exact same `rule` variable and swap the object it points to—`rule.apply(100)` stays identical.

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

Changing `rule` from `FlatDiscount` to `NoDiscount` flips the output from `85` to `100` without touching `rule.apply(100)` at all.

### Try it yourself

If you assign `NoDiscount` first and `FlatDiscount` second, what are the two printed lines?

:::answer
`100` then `85`. The `rule.apply(100)` call stays identical; only the `Discount` reference changes.
:::

## Common mistakes

- Typing the variable as `FlatDiscount rule = new FlatDiscount();`—the moment you try `rule = new NoDiscount();`, the compiler rejects it because `NoDiscount` is not a `FlatDiscount`. Always program to the `Discount` interface.
- Putting an `if-else` chain inside a single strategy class, which just moves the mess into a new file instead of giving each rule its own class.
- Assuming Strategy makes your code faster; dynamic dispatch is ordinary method invocation and allocates a small object per rule. You use it for clean extensibility, not raw speed.
- Reaching for Strategy when there is only one fixed rule that never changes, where a plain `if` is much simpler.

## Summary

- Strategy puts each interchangeable rule in its own class behind a shared interface (`Discount`).
- Reassigning the `Discount` reference swaps behavior (`85` then `100` on price `100`) without editing `rule.apply(100)`.
- Typing variables as `Discount` rather than `FlatDiscount` lets any implementation fit the same slot.
- Each rule encapsulates its own logic (`price - 15` stays inside `FlatDiscount`).
- Strategy trades a small object per rule for clean extensibility, not runtime speed.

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

### Say this in the interview:

- "The Strategy pattern extracts interchangeable algorithms behind one interface so callers swap behavior via composition instead of sprawling `if/else` chains."
- "Because a single-method Strategy interface is a functional interface, callers can pass stateless strategies concisely as lambdas."
- "Adding a new pricing or validation rule becomes an open-closed win: add a new class implementing the interface without editing existing checkout code."
