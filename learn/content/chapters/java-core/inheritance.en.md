---
title: Inheritance
slug: inheritance
section: java-core
description: A child class extends a parent class to reuse methods and add specific behavior. Constructors are not inherited, so the child calls super(...).
tags: [inheritance, extends, super]
template: concept
---

## Why it matters

Copying `label()` across both `StudentCard` and `StaffCard` means every formatting fix must be duplicated—or the two drift out of sync. Using `extends` keeps shared behavior in one parent class while each child adds only what is specific to it, like a `desk`.

Where you'll see this in a real job: base entity classes (`BaseEntity` with `id` and `createdAt`), shared exception hierarchies, or specialized domain models.

## Definition

**Inheritance** lets a child class (`extends`) specialize a parent class and reuse its non-private methods.
- **Inherited:** Public/protected/package-private methods and fields from the parent.
- **Not inherited:** Constructors and `private` fields (the child accesses `private` state through parent methods).
- **`super(...)`:** Calls the parent constructor and must be the first statement in the child constructor.

## How it works

### 1. `extends` and `super(...)`

When `StaffCard extends MessCard`, `StaffCard` automatically gets `label()`. However, because `MessCard` defines `MessCard(String name)` and no zero-argument constructor, `StaffCard` must define its own constructor and call `super(name)` on line 1:

```text
class StaffCard extends MessCard {
    String desk;

    StaffCard(String name, String desk) {
        super(name);       // must be line 1; runs MessCard(String)
        this.desk = desk;
    }
}
```

- **Implicit `super()`:** If you omit `super(...)`, the compiler inserts `super()`, which fails to compile unless the parent has a zero-argument constructor.
- **One first-line call:** A constructor can call either `this(...)` or `super(...)` on line 1, never both.
- **`private` stays hidden:** `MessCard.name` is `private`, so `StaffCard` cannot read `name` directly—it calls `label()`.

### 2. Is-a vs Has-a

Use `extends` only for a true **is-a** relationship (`StaffCard` *is a* `MessCard`). For a **has-a** attribute (`StaffCard` *has a* `desk`), use a field (`String desk;`) instead of inheritance.

| | `extends` (Inheritance) | Field (Composition) |
| --- | --- | --- |
| Relationship | **Is-a** (`StaffCard` is a `MessCard`) | **Has-a** (`StaffCard` has a `desk`) |
| Syntax | `class StaffCard extends MessCard` | `String desk;` inside the class |
| When to use | Child must work wherever parent works | Object merely holds another value or helper |
| Common pitfall | Extending just to borrow one helper method | Forgetting `super(...)` when parent has no empty constructor |

Which one should you pick? Prefer composition (fields) unless the child truly is a specialized subtype of the parent. Also remember that inherited instance fields are **per object**, not shared across instances.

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

- `super(name)` initializes `MessCard`'s `private` `name`, and `full()` calls the inherited `label()` method.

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

- Inheriting `label()` shares the method code, while each `new StaffCard(...)` allocates its own instance fields.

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

- `new Junior()` would fail to compile because constructors are not inherited and `MessCard` has no no-arg constructor.

### Try it yourself

If `StaffCard` only defines `StaffCard(String name, String desk)`, what happens on `new StaffCard("Meera")`, and what is the smallest constructor you can add to default `desk` to `"gate"`?

:::answer
`new StaffCard("Meera")` fails to compile because `StaffCard` has no one-argument constructor. Add `StaffCard(String name) { super(name); this.desk = "gate"; }` (or `this(name, "gate");`), keeping `super(name)` or `this(...)` on line 1.
:::

## Common mistakes

- **Expecting inherited constructors:** `new StaffCard("Meera")` does not compile just because `MessCard(String)` exists.
- **Omitting `super(args)`:** Causes an implicit `super()` call that fails if the parent has no zero-argument constructor.
- **Code before `super(...)`:** Placing any statement above `super(...)` causes a compile-time error.
- **Reading parent `private` fields directly:** Fails to compile; use inherited methods like `label()` instead.
- **Using `extends` for "has-a":** Extending a class just to reuse one helper couples unrelated types; use composition (a field) instead.

## Summary

- `extends` creates an **is-a** subtype that inherits the parent's non-private methods.
- Constructors are not inherited; child constructors must call `super(...)` on the first line.
- A parent's `private` fields stay hidden from subclasses and must be accessed through methods.
- Use fields (**has-a**) for attributes like `desk`, and `extends` (**is-a**) for true subtypes.
- Each child instance holds its own separate copy of inherited instance fields.

Next, `Polymorphism` shows how a parent-typed variable can hold a child object and execute the child's overridden method at runtime.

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
A subclass inherits non-private methods and fields from its parent. It does **not** inherit constructors (it must define its own and invoke `super(...)`) and cannot directly access the parent's `private` members.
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
