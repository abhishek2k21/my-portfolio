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

If the discount sits inside one method, a new rule means you open that whole method. The caller cannot swap the rule, because the rule and the price are stuck in one place. Strategy keeps the rule in its own object, so the call stays `apply` and only the reference changes. In an interview, two people can point at this shape without a library. Where you'll see this in a real job: checkout keeps one price call and the discount object changes.

## Definition

Strategy is a shape where the rule lives in its own class and the caller only calls a method on an interface. The English name is the Strategy pattern. It is not a library, and it is not a new keyword. You already know class, interface, and method. The pattern only says how those pieces sit, so two people can point at one shape with one name.

Tiny example: the price is `100`. `FlatDiscount` subtracts `15` and returns `85`. `NoDiscount` returns the same `100`. The caller holds a `Discount` and calls `apply`. Change the reference. Do not change the method.

## How it works

### The rule and the call stay stuck together

If the price method holds an `if` chain, every new discount edits that same method. A flat rule subtracts `15`. No rule returns the price. A third rule puts a third `if` in the same body. The caller has to read the whole body, because the rule and the call are written in one place. A swap means cutting the old line and pasting a new one. The next person who reads the caller finds every rule's history in that method. Strategy keeps the rule in a separate object so that cutting stops. A new rule is a new class. The old class stays where it is.

The `Discount` interface says `apply`. `apply` takes an `int` and returns an `int`. `FlatDiscount` subtracts `15` from the price. `NoDiscount` returns the same price. `main` holds a `Discount` reference. The concrete class shows up only on the `new` line. After that, every call stays `apply`. Change the reference. Do not change the method. Both programs send the same price `100`, so the difference is the object and not the number.

### The compiler sees the slot, and the object picks the body

The interface exists because if `main` is stuck on the type `FlatDiscount`, the program stops compiling the moment you pass a `NoDiscount`. The compiler uses the variable's type to know that an `apply` call is allowed. It does not pick the body. The body comes from the object's class when the program runs. If the object is a `FlatDiscount`, `100 - 15` runs. If the object is a `NoDiscount`, the price comes back. This is an ordinary method call. An `if` chain can be short and easy to read. Do not call this call faster than an `if` chain. Do not call it cheaper either. The reason is not speed. The reason is that a new rule does not open the caller's line.

Each rule is a small object. Two rules mean two objects. That extra object is the cost of the swap, not a prize. You write Strategy when the rule is going to change. One fixed calculation is enough as a direct `if`, because a new class only sticks on a name and there is no swap left to do.

### The minus stays outside the caller

There is no minus inside `main`. The minus lives inside `FlatDiscount.apply`. You can read the caller without opening every rule's body. The first object returns `85`. The second object returns `100`. The price is the same `100`. The rule is different. If an `if` chain appears again inside one class, the name can stay Strategy and the work becomes the old work again. A rule class should hold one rule. The caller writes a concrete name only when it uses `new`. The rest of the code stays on the interface, so the second object can sit in the same variable.

The second program uses one variable twice. First it holds a `FlatDiscount`. `apply` returns `85`. Then the same variable holds a `NoDiscount`. The `apply` line stays the same and returns `100`. The method was not edited. The reference changed. That is the whole shape.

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
