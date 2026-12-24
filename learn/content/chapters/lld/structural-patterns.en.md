---
title: "Adapter and decorator"
slug: structural-patterns
section: lld
description: "250 paise become rupees 2, and 99 paise become rupees 0. A wrap adds 40 to a shirt of 800."
tags: ["adapter", "decorator", "structural"]
code: java
template: concept
---

## Why it matters

An old till expects rupees while a new caller sends paise, and rewriting the till directly would break every existing caller that still passes rupees. A gift wrap raises a different question: how do you increase the price of a shirt without editing the `PlainShirt` class? Interviewers often ask why a wrap should not simply be a subclass of the shirt. In real production code, a thin wrapper class sits in front of an existing API so the original file stays untouched.

## Definition

A structural pattern places a new class in front of an existing object so you never have to edit the original class. An adapter converts between two incompatible method signatures or units, whereas a decorator keeps the same interface and layers extra behaviour on top.

As a quick example, `250` paise convert to `rupees 2`, `99` paise convert to `rupees 0` because integer division drops the remainder, and wrapping an `800` shirt prints `shirt+wrap 840`.

## How it works

### The adapter changes the unit, not the till

`LegacyTill.collectRupees` simply returns the rupees it receives and knows nothing about paise. `PaisePay` is the new interface whose `pay(int paise)` method accepts paise and returns a string. `TillAdapter` holds a `LegacyTill` reference: inside `pay`, it computes `paise / 100`, passes the result to `till.collectRupees`, and prepends `"rupees "`.

In integer division, `250 / 100` evaluates to `2` with the remainder `50` discarded, and `99 / 100` evaluates to `0` because `99` is less than `100`. Because Java truncates positive integers toward zero, `99` paise never rounds up to one rupee (rounding up would require adding `50` before dividing, which this code does not do), so `pay(99)` prints `rupees 0` rather than `rupees 1`.

An adapter is necessary here because the two contracts do not match: the legacy method is `collectRupees(int rupees)` while the new one is `pay(int paise)`. Callers code against `PaisePay pay = new TillAdapter(new LegacyTill())`, keeping paise out of the till class and avoiding `/ 100` at every call site. If you edited `LegacyTill` instead, existing callers passing `collectRupees(2)` would suddenly have their `2` treated as `2` paise—so the adapter keeps both contracts safely separated.

### A decorator is a wrapper, not a subclass

`PricedItem` defines `price()` and `label()`, which `PlainShirt` implements by returning `800` and `"shirt"`. `WrapFee` also implements `PricedItem` and wraps an inner `PricedItem`, returning `inner.price() + 40` and `inner.label() + "+wrap"`. Neither class knows about the other's details: `40` appears nowhere in `PlainShirt`, and `800` appears nowhere in `WrapFee`.

In `main`, printing the plain shirt first outputs `shirt 800`, and printing `new WrapFee(plain)` outputs `shirt+wrap 840`. The wrap adds `40` on top of `800` rather than replacing it, while the `plain` variable still prints `800` because `WrapFee` is a separate outer object holding the same shirt inside.

Using a subclass here breaks down quickly: adding a second option like express shipping would require another subclass of `PlainShirt`, and supporting both together would require a third combined subclass. Because `WrapFee` implements the same `PricedItem` interface, another decorator can wrap `new WrapFee(plain)` just as easily. Even though this example wraps only once, the pattern scales cleanly—each outer wrapper delegates to the inner item and adds its own layer, while `PlainShirt` remains unaware it was wrapped.

### Both sit in front, and the jobs differ

An adapter changes the interface the caller uses, because `PaisePay` and `LegacyTill` have different method signatures. A decorator preserves the interface, so both `PlainShirt` and `WrapFee` are `PricedItem` instances exposing `price()` and `label()`. That distinction tells you which pattern to pick: use an adapter when the unit or method signature must change, and use a decorator when the interface stays the same and you want to layer on extra behaviour.

In both cases, the rule lives in one dedicated class—`100` inside the adapter and `40` inside the decorator—while callers simply pass `250`, `99`, or the shirt. When a rate or fee changes, only one class opens.

| | Adapter | Decorator |
| --- | --- | --- |
| What it is | Converts into another method shape | Adds extra work on the same interface |
| Syntax | `pay(int paise)` into `collectRupees` | `inner.price() + 40` |
| When to use | The old class uses a different unit | The caller already asks for those methods |
| Speed or memory | One division, one call | One extra object, one addition |
| Common pitfall | Treating `99` as `1` rupee by rounding | Subclassing the shirt to add a wrap |

Pick an adapter when the unit changes. Pick a decorator when the method stays and only a fee is added. Do not extend the shirt just to wrap it.

## Example

What will `250` paise and `99` paise become through the adapter? Guess both lines before the output.

```java RupeeAdapter.java run
class LegacyTill {
    int collectRupees(int rupees) {
        return rupees;
    }
}

interface PaisePay {
    String pay(int paise);
}

class TillAdapter implements PaisePay {
    private final LegacyTill till;

    TillAdapter(LegacyTill till) {
        this.till = till;
    }

    public String pay(int paise) {
        int rupees = paise / 100;
        return "rupees " + till.collectRupees(rupees);
    }
}

public class RupeeAdapter {
    public static void main(String[] args) {
        // Adapter turns paise into rupees. 99 paise becomes 0 rupees.
        PaisePay pay = new TillAdapter(new LegacyTill());
        System.out.println(pay.pay(250));
        System.out.println(pay.pay(99));
    }
}
```

**Expected output**

```output
rupees 2
rupees 0
```

`250 / 100` is `2`. The till returns that same `2`. The line is `rupees 2`. `99 / 100` is `0`. The line is `rupees 0`. The remainder is not printed. The till did not divide. The adapter did.

What will the shirt say alone, and what will the price be after the wrap? Guess both lines before the output.

```java GiftWrap.java run
interface PricedItem {
    int price();

    String label();
}

class PlainShirt implements PricedItem {
    public int price() {
        return 800;
    }

    public String label() {
        return "shirt";
    }
}

class WrapFee implements PricedItem {
    private final PricedItem inner;

    WrapFee(PricedItem inner) {
        this.inner = inner;
    }

    public int price() {
        return inner.price() + 40;
    }

    public String label() {
        return inner.label() + "+wrap";
    }
}

public class GiftWrap {
    public static void main(String[] args) {
        // Decorator adds 40 and keeps the shirt label. The shirt class stays as it was.
        PricedItem plain = new PlainShirt();
        PricedItem gift = new WrapFee(plain);
        System.out.println(plain.label() + " " + plain.price());
        System.out.println(gift.label() + " " + gift.price());
    }
}
```

**Expected output**

```output
shirt 800
shirt+wrap 840
```

The plain object returns `shirt` and `800`. The wrap asks that same object for `800`, adds `40`, and puts `+wrap` at the end of the label. `840` is an addition, not a replacement. The plain line stays `shirt 800` after the wrap, because the first print uses the plain reference.

Try it yourself. What does `pay(100)` print on this adapter?

:::answer
`rupees 1`. `100 / 100` is `1`. The remainder is `0`. `99` was `0` because it is one less than `100`. `100` is one whole rupee. The till only returns the `1` the adapter gave it.
:::

## Common mistakes

- Teaching `LegacyTill` about paise, so an old caller that sends rupees runs on the wrong unit.
- Making a subclass of `PlainShirt` for the wrap. A second extra then demands yet another subclass.
- Treating `99` paise as `1` rupee. Integer division returns `0`.
- Dropping the inner `800` and keeping only `40`. The wrap adds. It does not replace.
- Giving the adapter and the decorator one name. One changes the interface. The other keeps it.

## Summary

- **Adapter.** It divides paise by `100` and gives rupees to the till. `250` becomes `rupees 2`.
- **Remainder.** `99 / 100` is `0`. This file does not round up.
- **Decorator.** `WrapFee` asks the shirt for the price and adds `40`.
- **Two lines.** `shirt 800` is the inside. `shirt+wrap 840` is the outside. The shirt class is not edited.
- **Same type.** The wrap is a `PricedItem`, not a subclass of the shirt. The caller stays on `price` and `label`.

The next chapter is Strategy and observer, where a fare plan is swapped and one drop tells many listeners.

## Practice

1. What does `pay(150)` return, and where did the remainder go?

:::answer
`rupees 1`. `150 / 100` in integer division is `1`. The remainder `50` is dropped. The till receives `1`, not `150`. The line is `rupees 1`. `rupees 2` happens when the paise are `200` or more, as with `250`.
:::

2. If you make `WrapFee` a subclass of `PlainShirt`, where does a second wrap, an express fee, get stuck?

:::answer
The shirt family needs another class, then a third class for gift and express together. `WrapFee` is a `PricedItem` and can hold any `PricedItem` inside. A second extra can wrap that wrap again. The shirt file stays closed. `price` takes the inner number and adds `40`.
:::

## Interview Q&A

:::qa
Why keep the adapter instead of editing the till?
---
`LegacyTill.collectRupees` takes rupees and returns that same number. The new caller sends paise. Teaching the till about paise sends an old caller that passes `2` rupees onto the wrong unit. `TillAdapter` does `paise / 100` and gives rupees to the till. `250` is `rupees 2`. `99` is `rupees 0`. The conversion lives in one class.
:::

:::qa
Why is 99 paise not 1 rupee?
---
Java integer division drops the remainder. `99 / 100` is `0`, because `99` does not make one whole `100`. Rounding up would add `50` before the division. This `pay` method does not add that. The print is `rupees 0`. `100` paise would be `rupees 1`, because the remainder is `0` and the quotient is `1`.
:::

:::qa
How is a decorator different from a subclass of the shirt?
---
`WrapFee` does not extend `PlainShirt`. It implements `PricedItem` and holds a `PricedItem` inside. `price` is `inner.price() + 40`. The label is `shirt+wrap`. A subclass demands a new child class for every new extra. A wrapper can stack on the same interface. The number `40` is not in the shirt file.
:::

:::qa
What is the interface difference between an adapter and a decorator?
---
An adapter gives the caller a new method. `PaisePay.pay` and `LegacyTill.collectRupees` are not the same signature. A decorator does not change the caller's method. The plain shirt and the wrap both offer `price` and `label`. Change the unit with an adapter. Add a fee on the same calls with a decorator. Neither one edits the old class.
:::
