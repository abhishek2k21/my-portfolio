---
title: Static Members
slug: static-members
section: java-core
description: A static field is one shared slot on the class. A static method has no instance, so it cannot use this.
tags: [static, class, fields]
template: concept
---

## Why it matters

Suppose you are tracking visitors entering a building. Every visitor has their own `name`—Meera's name must stay `"Meera"` even after Rahul walks in. If you accidentally mark `name` as `static`, Rahul's login silently wipes out Meera's name because both objects are writing to the exact same slot.

On the other hand, if you want to count *how many total visitors* have entered so far, every visitor incrementing their own private counter starting from `0` is useless—you want **one shared counter** on the class itself. Knowing what belongs to an object versus what belongs to the class prevents both bugs.

## Definition

A **`static`** member belongs to the class itself rather than to any individual object created with `new`.

When a field is `static`, Java keeps **one shared slot** on the class—whether you create zero objects or ten thousand. Its initializer (and any `static` block) runs once, when the JVM *initializes* the class on its first active use (creating an instance, calling a static method, or reading/assigning a non-constant static field)—not merely when the class is loaded. When a method is `static`, it runs on the class without an object, which means it has no `this` reference and cannot read instance fields directly.

## How it works

### One shared slot on the class vs per-object slots on the heap

Picture memory right after `Visitor a = new Visitor("Meera");` and `Visitor b = new Visitor("Rahul");` run:

```text
Visitor.inside  -->  [ 0 ]   (1 shared slot on the Visitor class)

a (Visitor)     -->  name: "Meera"  (own slot on instance a)
b (Visitor)     -->  name: "Rahul"  (own slot on instance b)
```

Notice the difference: `inside` is set up once, when the JVM initializes the `Visitor` class on its first active use—here, the first `new Visitor(...)` (it starts at `0` for `int`, `null` for `String`), while `name` is allocated fresh inside every `new Visitor(...)` object. Java lets `a.inside` compile, which tricks many beginners into thinking `a` owns its own `inside`—it does not; `a.inside` still reads `Visitor.inside`. Always write `Visitor.inside` so anyone reading your code immediately sees the state is shared.

### Why `static` methods have no `this` (and why `main` is `static`)

Ever wondered why `public static void main(String[] args)` has to be `static`? Because when your program starts, **zero objects exist yet**. The JVM needs to call `main` directly on the class without calling `new`.

Because a `static` method runs with no object, it has no `this` pointer. If you try to read an instance field like `name` directly inside a `static` method, the compiler stops you because it has no idea *which* `Visitor`'s `name` you mean:

```java
static String shout(Visitor card) {
    // return name;     // COMPILE ERROR: no 'this' in static context
    return card.name;   // OK: explicitly pass the object reference
}
```

Instance methods (`void enter()`) can freely read and update `static` fields (`inside = inside + 1`), because every object knows its class. Going the other way—from `static` to instance—only works if you pass an object reference as a parameter.

| | `static` field | Instance field |
| --- | --- | --- |
| Where it lives | One shared slot on the class | One separate slot inside each object |
| How to access | `Visitor.inside` | `a.name` |
| Good fit for | Shared counters, `static final` constants | Per-object data (`name`, `balance`, `orderId`) |
| Common pitfall | Storing per-user data that gets overwritten | Reading `a.inside` and assuming `a` owns it |

## Example

First, two visitors share one `static` counter (`inside`) while keeping separate `name` fields.

```java GateCount.java run
public class GateCount {
    public static void main(String[] args) {
        // inside is one slot on the class, not one per visitor
        Visitor a = new Visitor("Meera");
        Visitor b = new Visitor("Rahul");
        a.enter();
        b.enter();
        a.enter();
        System.out.println(Visitor.inside);
        System.out.println(a.inside);
        System.out.println(b.name);
    }
}

class Visitor {
    static int inside;
    String name;

    Visitor(String name) {
        this.name = name;
    }

    void enter() {
        inside = inside + 1;
    }
}
```

**Expected output**

```output
3
3
Rahul
```

Trace it step by step: `a.enter()` bumps `Visitor.inside` to `1`, `b.enter()` bumps that same slot to `2`, and `a.enter()` bumps it to `3`. Both `Visitor.inside` and `a.inside` print `3`, while `b.name` stays `"Rahul"`.

Next, storing per-visitor data in a `static` field silently overwrites the first value.

```java SharedName.java run
public class SharedName {
    public static void main(String[] args) {
        // one static slot, so the second write replaces the first
        Desk.current = "Meera";
        Desk.current = "Rahul";
        System.out.println(Desk.current);
    }
}

class Desk {
    static String current;
}
```

**Expected output**

```output
Rahul
```

`"Meera"` vanishes with zero warning because `Desk.current` only has one slot in memory.

Finally, a `static` method reads an instance field by accepting the object as a parameter.

```java StaticRead.java run
public class StaticRead {
    public static void main(String[] args) {
        // a static method receives the object; it has no this
        Visitor card = new Visitor("Meera");
        System.out.println(Visitor.shout(card));
    }
}

class Visitor {
    String name;

    Visitor(String name) {
        this.name = name;
    }

    static String shout(Visitor card) {
        return card.name;
    }
}
```

**Expected output**

```output
Meera
```

`shout` has no `this`, so it reads `card.name` from the `Visitor` reference passed in.

A `static { ... }` **initialization block** runs once when the JVM initializes the class on its first active use—here, the JVM calling the static method `main`—before any instance is created. Merely loading a class does not run it. It is useful for one-time setup of `static` fields.

```java StaticInitBlock.java run
public class StaticInitBlock {
    static int defaultLimit;

    // runs once when the JVM initializes StaticInitBlock
    static {
        defaultLimit = 50;
        System.out.println("static block ran");
    }

    public static void main(String[] args) {
        System.out.println("main: " + defaultLimit);
    }
}
```

**Expected output**

```output
static block ran
main: 50
```

### Try it yourself

Two `Visitor` objects (`Meera` and `Rahul`) each call `enter()` once, starting with `inside` at `0`. What does `Visitor.inside` print, and what does each object's `name` hold?

:::answer
`Visitor.inside` prints `2` because both `enter()` calls increment the same shared `static` slot. Meera's `name` stays `"Meera"` and Rahul's `name` stays `"Rahul"` because `name` is an instance field.
:::

## Common mistakes

- Storing per-user or per-request data in a `static` field—every new write silently overwrites the previous user's data.
- Writing `a.inside` and assuming `a` has its own copy; it compiles, but it still points to `Visitor.inside`. Always use the class name for `static` members.
- Trying to read an instance field directly from a `static` method without passing an object parameter.
- Making every field and method `static` just to call them from `main` without `new`, which collapses your entire program into one shared global state.

## Summary

- A `static` field has one shared slot on the class; its initializer and `static` blocks run once at class initialization (first active use), not merely at class load.
- Per-object attributes (`name`, `balance`, `orderId`) belong in instance fields, never in `static` slots.
- A `static` method has no `this` reference—it can run without any object (like stateless helpers), and only needs an object reference passed in *if* it wants to access an instance field or method.
- Always access `static` members as `ClassName.member` rather than `instance.member` so shared state is obvious.
- Use `static` for shared counters, constants (`static final`), and stateless utility helpers.

## Practice

1. `Desk.current` is `static`. The code sets it to `"Meera"` then `"Rahul"`. What prints, and how do you fix the design?

:::answer
`"Rahul"` prints because `Desk.current` has only one slot, overwriting `"Meera"`. Store `name` as an instance field on separate `Visitor` objects instead.
:::

2. `static String shout()` tries to `return name;` where `name` is an instance field. Why does it fail, and how do you keep it `static`?

:::answer
It fails to compile because `static` methods have no `this`. Pass the object explicitly: `static String shout(Visitor card) { return card.name; }`.
:::

## Interview Q&A

:::qa
What does `static` mean on a field vs a method?
---
On a field, `static` creates one shared slot on the class across all instances. On a method, `static` means the method belongs to the class and runs without an instance, so it has no `this` reference.
:::

:::qa
Why can't a `static` method access instance fields directly?
---
Because a `static` method has no `this` pointer to identify which object's field to read. You must pass an object reference as a parameter (e.g., `card.name`) or make the method non-static.
:::

:::qa
Why is `main` declared `static`?
---
The JVM calls `main` to start the application before any objects exist. Making `main` `static` lets the JVM invoke it directly on the class without calling `new`.
:::

:::qa
Does `a.inside` give object `a` its own copy of a `static` field?
---
No. Java allows `a.inside` syntactically, but it resolves to the exact same class-level `Visitor.inside` slot. Always use `Visitor.inside` for clarity.
:::

:::qa
When exactly does a `static` block or static field initializer run?
---
At class initialization, not just class loading. The JVM initializes a class on its first active use: creating an instance, calling a static method, or reading/assigning a non-constant static field. Reading a compile-time constant like `static final int MAX = 10;` does not trigger it.
:::

### Say this in the interview:

- "A `static` field belongs to the class once in memory rather than being duplicated inside every object instance."
- "Static field initializers and `static` blocks run once at class initialization—the first active use such as `new`, a static method call, or a non-constant static field access—not merely when the class is loaded."
- "Always access static members via the class name like `Visitor.inside` so readers never mistake them for per-object state."
