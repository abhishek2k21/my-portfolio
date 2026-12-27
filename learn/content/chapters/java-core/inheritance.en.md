---
title: Inheritance
slug: inheritance
section: java-core
description: A child class extends a parent class to reuse methods and add specific behavior. Constructors are not inherited, so the child calls super(...).
tags: [inheritance, extends, super]
template: concept
---

## Why it matters

Suppose you have `StudentCard` and `StaffCard`, and both need a `label()` method that returns the cardholder's name. If you copy-paste `label()` into both classes, every formatting change later has to be made twice—and sooner or later the two versions drift out of sync.

You want one shared parent (`MessCard`) holding the common behavior, while `StaffCard` inherits that behavior and adds only what makes it different, like a `desk`. That is what **inheritance** gives you.

## Definition

**Inheritance** lets a child class (`extends`) specialize a parent class—reusing the parent's `public` and `protected` methods and fields (plus package-private members if the child is in the same package; package-private members are **not** inherited by a subclass in another package) while adding its own specific fields and behavior.

Wait—two things are **not** inherited: `private` fields (the child still has to go through parent methods like `label()`) and **constructors**. When the parent has an accessible no-arg constructor, omitting the child constructor lets `javac` generate a default no-arg constructor with an implicit `super()` call, and omitting `super()` inside a written child constructor lets `javac` insert `super()` on line 1. You only have to call `super(args)` explicitly on line 1 when the parent has no accessible no-arg constructor.

## How it works

### Why `super(...)` must be line 1 and what happens if you omit it

Think about what happens in memory when you write `new StaffCard("Meera", "gate")`. Even though `StaffCard` is the child, the `MessCard` part of that object—specifically `MessCard`'s `private String name`—must be initialized *before* `StaffCard` can safely set `this.desk` or call `label()`.

```java
class StaffCard extends MessCard {
    String desk;

    StaffCard(String name, String desk) {
        super(name);       // must be line 1; runs MessCard(String) first
        this.desk = desk;
    }
}
```

If you forget to write `super(...)`, the Java compiler silently inserts `super()` (a zero-argument call) on line 1. That works only if the parent has a zero-argument constructor; if `MessCard` only defines `MessCard(String name)`, omitting `super(name)` fails to compile. Also, a constructor can put either `this(...)` or `super(...)` on line 1—never both—and `MessCard.name` stays `private`, so `StaffCard` reads it via `label()` rather than `this.name`.

### `is-a` vs `has-a`: when to extend and when to use a field

Beginners often reach for `extends` whenever they want to borrow a single helper method from another class. Do not do that—use `extends` only for a genuine **is-a** relationship (`StaffCard` *is a* `MessCard`). For a **has-a** attribute (`StaffCard` *has a* `desk`), simply store a field (`String desk;`) inside the class. Also remember that inheriting fields does **not** make them shared like `static`: every `new StaffCard(...)` still gets its own separate `name` and `desk` in memory.

| | `extends` (Inheritance) | Field (Composition) |
| --- | --- | --- |
| Relationship | **Is-a** (`StaffCard` is a `MessCard`) | **Has-a** (`StaffCard` has a `desk`) |
| Syntax | `class StaffCard extends MessCard` | `String desk;` inside the class |
| Best used when | Child must work anywhere parent works | Object just holds a value or helper |
| Common pitfall | Extending just to reuse one utility method | Forgetting `super(...)` when parent has no empty constructor |

## Example

First, `StaffCard` inherits `label()` from `MessCard` and adds its own `desk` field and `full()` method.

```java StaffDesk.java run
public class StaffDesk {
    public static void main(String[] args) {
        // the child keeps its own desk and uses the parent's label
        StaffCard card = new StaffCard("Meera", "gate");
        System.out.println(card.label());
        System.out.println(card.desk);
        System.out.println(card.full());
    }
}

class MessCard {
    private String name;

    MessCard(String name) {
        this.name = name;
    }

    String label() {
        return name;
    }
}

class StaffCard extends MessCard {
    String desk;

    StaffCard(String name, String desk) {
        super(name);
        this.desk = desk;
    }

    String full() {
        return label() + " " + desk;
    }
}
```

**Expected output**

```output
Meera
gate
Meera gate
```

Trace `new StaffCard("Meera", "gate")`: `super(name)` runs `MessCard("Meera")` to set the `private` `name` field, then `this.desk = "gate"` runs, and later `full()` calls the inherited `label()` method.

Next, two `StaffCard` instances each keep their own separate `name` and `desk` values.

```java TwoStaff.java run
public class TwoStaff {
    public static void main(String[] args) {
        // each child object has its own inherited name
        StaffCard a = new StaffCard("Meera", "north");
        StaffCard b = new StaffCard("Aman", "south");
        System.out.println(a.label());
        System.out.println(b.desk);
    }
}

class MessCard {
    private String name;

    MessCard(String name) {
        this.name = name;
    }

    String label() {
        return name;
    }
}

class StaffCard extends MessCard {
    String desk;

    StaffCard(String name, String desk) {
        super(name);
        this.desk = desk;
    }
}
```

**Expected output**

```output
Meera
south
```

`a` and `b` share the `label()` method code from `MessCard`, but each `new StaffCard(...)` allocates its own `name` and `desk` slots on the heap.

Finally, even a child class with no new fields (`Junior`) must declare a constructor calling `super(name)` when the parent has no zero-argument constructor.

```java JuniorDesk.java run
public class JuniorDesk {
    public static void main(String[] args) {
        // the child constructor must call super
        Junior card = new Junior("Rahul");
        System.out.println(card.label());
    }
}

class MessCard {
    private String name;

    MessCard(String name) {
        this.name = name;
    }

    String label() {
        return name;
    }
}

class Junior extends MessCard {
    Junior(String name) {
        super(name);
    }
}
```

**Expected output**

```output
Rahul
```

Notice that `new Junior()` would fail to compile because `MessCard` has no zero-argument constructor and constructors are not inherited.

### Try it yourself

If `StaffCard` only defines `StaffCard(String name, String desk)`, what happens on `new StaffCard("Meera")`, and what is the smallest constructor you can add to default `desk` to `"gate"`?

:::answer
`new StaffCard("Meera")` fails to compile because `StaffCard` has no one-argument constructor. Add `StaffCard(String name) { super(name); this.desk = "gate"; }` (or `this(name, "gate");`), keeping `super(name)` or `this(...)` on line 1.
:::

## Common mistakes

- Expecting `new StaffCard("Meera")` to compile automatically just because the parent `MessCard(String)` exists—constructors are never inherited.
- Omitting `super(name)` when the parent has no zero-argument constructor; the compiler inserts an implicit `super()`, which immediately fails to compile.
- Writing any statement—even a print line—above `super(...)` in a child constructor.
- Trying to read the parent's `private` field directly inside the child class instead of calling an inherited method like `label()`.
- Using `extends` for a "has-a" relationship just to borrow a helper method, which tightly couples unrelated classes instead of using a field.

## Summary

- `extends` creates an **is-a** child class that inherits the parent's `public` and `protected` members (and package-private members only in the same package; package-private members are **not** inherited across packages).
- Constructors are not inherited; if you write no constructors at all, `javac` generates a default no-arg constructor calling `super()`, and if you write a constructor without `super(...)`, `javac` inserts `super()` on line 1—so when the parent lacks an accessible no-arg constructor, you must call `super(args)` explicitly.
- A parent's `private` fields stay hidden from subclasses and must be accessed through parent methods.
- Use `extends` for **is-a** subtypes and fields (composition) for **has-a** attributes like `desk`.
- Inheriting fields shares the class structure, not the memory—each child object still holds its own separate copy of instance fields.

## Practice

1. `MessCard` defines only `MessCard(String name)`, and `Junior` calls `super(name)`. What does `new Junior("Rahul").label()` print, and why does `new Junior()` fail to compile?

:::answer
`label()` prints `Rahul`. `new Junior()` fails to compile because constructors are not inherited and `Junior` has no zero-argument constructor.
:::

2. Should `StaffCard` extend `MessCard`, or should `MessCard` hold a `String desk`? `StaffCard` must answer `label()` like any `MessCard` and also store a `desk`.

:::answer
Make `StaffCard extends MessCard` (**is-a**) and keep `String desk` as a field on `StaffCard` (**has-a**).
:::

## Interview Q&A

:::qa
What does `extends` inherit, and what does it not inherit?
---
A subclass inherits `public` and `protected` methods and fields from its parent (and package-private members only when in the same package; package-private members are **not** inherited by a subclass in another package). It does **not** inherit constructors (it chains via `super(...)`—implicitly if the parent has an accessible no-arg constructor, or explicitly otherwise) and cannot directly access the parent's `private` members.
:::

:::qa
Why must `super(...)` be the first statement in a child constructor?
---
The parent class must initialize its own state before the child constructor runs any logic or sets child fields. Putting any statement before `super(...)` fails to compile.
:::

:::qa
When should you prefer composition (a field) over inheritance (`extends`)?
---
Use inheritance only for a true **is-a** relationship where the child must be substitutable for the parent. Use composition (**has-a**) whenever a class just needs to hold or delegate to another object, avoiding tight coupling to a parent class.
:::

:::qa
Do two child objects share a parent's instance fields?
---
No. They share the parent's method definitions, but each `new` call allocates its own instance fields in memory (unless a field is `static`).
:::

### Say this in the interview:

- "Use `extends` only for genuine `is-a` relationships; prefer composition (`has-a`) whenever you simply want to reuse helper code."
- "Constructors are never inherited—every child constructor chains to a parent constructor via `super(...)` (explicitly or implicitly when a no-arg parent constructor exists)."
- "A subclass inherits accessible behavior, while `private` fields of the parent remain encapsulated inside the parent."
