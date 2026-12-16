---
title: "Design patterns"
slug: design-patterns
section: java-core
description: "A design pattern is a named shape of ordinary classes. It is not a library."
tags: ["pattern", "strategy", "builder"]
code: java
template: concept
---

## Why it matters

A discount written inside one method has to be opened again every time a new rule arrives. The caller cannot swap the rule, because the rule and the price sit in one place. A design pattern is the name of a shape made from ordinary classes, so in an interview two people can point at that shape without a library. Where you'll see this in a real job: a checkout keeps one price call and swaps the discount object, and a label fills its fields one by one. The shared object in an eager Singleton shows every test the same state, so the cost of that shape is on this page too.

## Definition

A design pattern is a named shape of ordinary classes. It is not a library, and it is not a new keyword. The English term is design pattern. You already know class, interface, and method. A pattern only says how those pieces sit, and the name lets an interview point at the shape.

Tiny example: the price is `100`, and the rule subtracts `15`. The rule has its own class, `FlatDiscount`. A second class, `NoDiscount`, returns `100`. The caller holds the interface and calls `apply`. The name of that shape is Strategy. The name is the whole idea.

## How it works

### Strategy turns the rule into an object

If the price method holds a chain of `if`, every new discount edits that same method. A flat rule subtracts `15`. No rule returns the price. A third rule adds a third `if` in the same body. The caller has to read the body, because the rule and the call sit in one place. A swap means cutting the old line. Strategy keeps the rule in its own object so that cutting stops.

The `Discount` interface says `apply`. `apply` takes an `int` and returns an `int`. `FlatDiscount` subtracts `15` from the price. `NoDiscount` returns the same price. `main` holds a `Discount` reference. The concrete class shows only on the `new` line. After that the call stays `apply`. Change the reference, not the method. The interface exists because if `main` were stuck on the type `FlatDiscount`, passing `NoDiscount` would stop the compile. A virtual call is a small call. It costs less than a wrong `if` chain. Each rule is one small object.

### A builder fills fields by name

A constructor takes `size` and `cheese` together. With two fields that is easy to read. When the fields grow, the call site shows only position, and you have to remember which argument is the size. A builder keeps a method for each field. The method returns `this`, so the next call lands on the same object. `build` returns the finished `String` at the end: `size`, one space, then `cheese`.

Until `build` runs, you hold the builder, not the label. An unfinished result does not leave the call site. The setter name is written on the call, so `size("medium")` shows the field as you read it. Call order is not join order. `cheese` can run first and `size` second, and `build` still writes size first, because the fields are already stored. The builder itself is not printed. A constructor is fine for two fields. Take a builder when each field name should show on the call. A builder for one field is only a name stuck on a simple object.

### An eager Singleton is one shared object

An eager Singleton is one shared object created at class load, and it is a hidden global that makes tests share state. Class load means the JVM brings the class into memory the first time something uses it. Eager means the instance is created at that moment, with no wait for a first call. It is often a `new` in a `static` field. Every caller gets that same object.

A hidden global means any method can touch the object without a parameter. Test A changes a field. Test B reads the same object, so the first value shows up in the second test. Memory is small, because there is one object, and it is created even when this run never uses it. Speed is not the question here. Shared state is the question. This page has no Singleton program. In new code, pass the object as a parameter. Take one shared object only when the problem truly needs one instance, and when tests reset that state.

Two more names appear on this page with no code. A Factory is a method that hides which concrete class was created, and hands the caller a ready object. An Observer tells the objects that already joined, when the source value changes.

| | Strategy | Builder | Eager Singleton |
| --- | --- | --- | --- |
| What it is | The rule is its own object, and the call stays | Fields fill in steps, and `build` returns the result | One shared object, created at class load |
| Syntax | `Discount` and `apply` | `size`, `cheese`, then `build` | `static` field, `new` at class load |
| When to use | The rule changes, and the price method does not | Each field name should show at the call site | You truly need one instance, and tests know how to reset |
| Performance or memory | One small virtual call, one object per rule | A small builder that can be dropped after `build` | One object, even when this run never needs it |
| Common pitfall | Sticking to the concrete class, so the swap is gone | Forgetting `build`, or reading call order as join order | Tests all see one state |

Which one should you pick? Pick Strategy when the rule changes, because the call stays `apply` and the object swaps, and pick Builder when the fields should be filled by name. Do not pick an eager Singleton when tests need separate state, because it is a hidden global.

## Example

The price is `100`. Guess before the output: what does the first line from `FlatDiscount` say, and what does the second line from `NoDiscount` say?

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

`flat` is a `FlatDiscount`. `apply(100)` does `100 - 15`, so the first line is `85`. `none` is a different object. `NoDiscount` returns the price, so the second line is `100`. The minus is not inside `main`. The minus is inside `FlatDiscount`. Changing the reference changes the rule. Both calls use one price, so the difference you see is the object.

The second program stores size and cheese. Guess before the output: which two words will `build` join?

```java DeskLabel.java run
public class DeskLabel {
    public static void main(String[] args) {
        // builder stores size and cheese, then joins the two words
        String line = new LabelBuilder().size("medium").cheese("cheese").build();
        System.out.println(line);
    }
}

class LabelBuilder {
    private String size;
    private String cheese;

    LabelBuilder size(String size) {
        this.size = size;
        return this;
    }

    LabelBuilder cheese(String cheese) {
        this.cheese = cheese;
        return this;
    }

    String build() {
        return size + " " + cheese;
    }
}
```

**Expected output**

```output
medium cheese
```

`size` stores the word `medium` and returns the builder. `cheese` stores the word `cheese`. `build` joins them with one space. The print is `medium cheese`. The builder itself was not printed. `line` is the `String` that `build` returned. `this.size = size` fills the field from the parameter. You already met `this` in an earlier chapter. Here it lets the setters chain.

Try it yourself. What does `new LabelBuilder().cheese("cheese").size("medium").build()` print?

:::answer
The print is still `medium cheese`. `cheese` runs first and `size` runs second, but `build` always writes size, then a space, then cheese. Call order is not join order. The fields are already stored. If you forget `build`, you still hold the builder, not the finished string.
:::

## Common mistakes

- Treating a pattern as a library and hunting for a jar. The shape is ordinary classes.
- Growing an `if` chain inside the price method when the thing that changes is the rule.
- Forgetting `build` on a builder, and treating the builder as the finished label.
- Adding an eager Singleton because the name sounds solid, then sharing one state across tests.
- Looking on this page for Factory or Observer code. Each name is one sentence here.

## Summary

- **Named shape.** A design pattern is a name for ordinary classes, not a jar, and the name points at the shape.
- **Strategy.** The rule is its own object, the call stays `apply`, and on `100` the flat rule prints `85` while none prints `100`.
- **Builder.** `size` and `cheese` are stored in separate methods, and `build` joins `medium cheese`.
- **Eager Singleton.** One shared object is created at class load, and that hidden global ties test state together.
- **Two names.** A Factory hides the concrete class, and an Observer tells joined objects when a value changes.

The next chapter is Java 8 to 21, where each tool sits on the release that added it.

## Practice

1. The price is `100`. `FlatDiscount` runs first, then `NoDiscount`. What do the two lines print, and where is the minus written?

:::answer
The first line is `85`, because `FlatDiscount` subtracts `15`. The second line is `100`, because `NoDiscount` returns the price. The minus is not in `main`. It is inside `FlatDiscount.apply`. `main` only calls `apply` on the interface, so the second object can be swapped in.
:::

2. Two tests share one eager Singleton. The first test changes a field. The second test reads that field. Which value does the second test get, and why?

:::answer
The second test gets the value written by the first test. An eager Singleton creates one object at class load, and both tests point at it. It is a hidden global, so state stays shared when the parameter is not separate. When you need separate state, give each test its own object and do not use the shared field.
:::

## Interview Q&A

:::qa
Is a design pattern a library, or a shape of ordinary classes?
---
A design pattern is the name of a shape made from ordinary classes. It is not a jar, and it is not a new keyword. Class, interface, and method were already there. The name exists so two people in an interview can point at one shape. Strategy is one such shape: the rule is an object, and the call stays apply.
:::

:::qa
What swaps in Strategy, and why does the price method stay?
---
The Discount reference is what swaps. FlatDiscount subtracts 15 inside apply, and NoDiscount returns the price. main treats both as Discount, so the apply line stays. If main were stuck on the concrete class, the compile would stop when you passed the other rule. The interface is the slot a new rule sits in.
:::

:::qa
What does a builder do that a constructor does not?
---
A constructor takes every argument at once, and the call site shows only position. A builder keeps a method per field, returns this, and build returns the finished value. On this page build joins size, a space, and cheese. The order of the setter calls is not the join order. If you forget build, you still hold the builder, not the string.
:::

:::qa
What harm does an eager Singleton do to tests?
---
An eager Singleton is one shared object created at class load. It is a hidden global, so any method can touch it without a parameter. When test A changes a field, test B reads the same object. The two tests share state. In new code, passing the object is the direct path, unless the problem truly needs one instance.
:::
