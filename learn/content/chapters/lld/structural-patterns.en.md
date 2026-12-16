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

The old till asks for rupees, not paise, and the new caller sends paise. Rewriting the till breaks the old callers that already pass rupees. A wrap is a different question: the price should rise without touching the shirt class. An interviewer asks why the wrap is not a subclass. Where you'll see this in a real job: a small class stands in front of an old API, and the old file stays closed.

## Definition

A structural pattern places a new class in front of an object you already have, so the old class is not edited. The English term is structural pattern. An adapter converts between two method shapes. A decorator keeps the same interface and adds extra work.

Tiny example: `250` paise become `rupees 2`. `99` paise become `rupees 0`, because integer division drops the remainder. The shirt is `800`. After the wrap the line is `shirt+wrap 840`.

## How it works

### The adapter changes the unit, not the till

`LegacyTill.collectRupees` returns the rupees it was given. It does not know paise. `PaisePay` is the new interface. `pay` takes paise and returns a string. `TillAdapter` holds the till in a field. `pay` first does `paise / 100`, then calls `till.collectRupees`, then joins `"rupees "`.

`250 / 100` is `2` in integer division. The remainder `50` is dropped. `99 / 100` is `0`, because `99` is less than `100`. For positive integers Java cuts toward zero. Both values here are positive, so `99` does not become one rupee. Rounding up would add `50` before the division. This file does not do that. The print for `99` is `rupees 0`. The wrong expectation is `rupees 1`.

The adapter exists because the other class has a different contract. The old method is `collectRupees(int rupees)`. The new method is `pay(int paise)`. The caller holds the new interface: `PaisePay pay = new TillAdapter(new LegacyTill())`. The word paise never enters the till file. The new caller does not write `/ 100` at every site. The conversion lives in one class. If you edit the till, old code that calls `collectRupees(2)` suddenly sits on the wrong unit and treats `2` as `2` paise. The adapter keeps the two worlds apart.

### A decorator is a wrapper, not a subclass

`PricedItem` asks for `price()` and `label()`. `PlainShirt` returns `800` and `shirt`. `WrapFee` holds a `PricedItem` inside. `price` is `inner.price() + 40`. `label` is `inner.label() + "+wrap"`. The number `40` is nowhere in the shirt class. The number `800` is nowhere in the wrap class. `800` comes from the shirt. `40` comes from the wrap.

`main` first prints the plain shirt: `shirt 800`. Then it prints `new WrapFee(plain)`: `shirt+wrap 840`. `840` is `800 + 40`. The wrap did not replace `800`. It added. The plain variable still shows `800`, because the wrap is a different object. The shirt inside is the same one.

This is not a subclass, because a second extra, such as gift and express, would demand a new child of shirt, then a third child for both extras together. The wrapper is the same interface. A second wrap can wrap `new WrapFee` again. This file wraps once. The shape is the same: the outer object asks the inner one, then adds its own part. The shirt does not know it was wrapped.

### Both sit in front, and the jobs differ

An adapter changes the interface the caller sees. `PaisePay` and `LegacyTill` do not share a method. A decorator does not change the caller's interface. The plain shirt and the wrap are both `PricedItem`. The caller calls `price()` and `label()` on both. That difference picks the tool. When the unit or the method name must change, use an adapter. When you add a fee or a word on the same methods, use a decorator.

Inside the adapter the conversion is one number, `100`. Inside the decorator the extra is one number, `40`. Both numbers are written in the class, not in the caller. The caller sends `250` and `99`, or holds the shirt. A rule change edits one class.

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
