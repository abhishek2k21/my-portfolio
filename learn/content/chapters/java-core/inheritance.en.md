---
title: Inheritance
slug: inheritance
section: java-core
description: A child class is a more specific type of the parent. extends gives the parent's methods. Constructors are not inherited, so the child calls super.
tags: [inheritance, extends, super]
template: concept
---

## Why it matters

Both a staff card and a student card need a `name` and a `label()` method. If you copy `label()` into a second class, the next bug fix lands in only one file while the other stays outdated, causing the same name to format differently. Using `extends` keeps that shared method in one place while letting the child class add only what is new, such as a `desk`. Interviewers frequently ask how `super` works and expect you to know that constructors are not inherited. Where you'll see this in a real job: a specialized staff pass that must still answer the exact same name check as every other pass.

## Definition

Inheritance allows a child class to be a more specific type of a parent class using the `extends` keyword. The child automatically receives the parent's methods and can add its own fields, though it does not inherit the parent's constructors. The English term is inheritance.

For example, after `new StaffCard("Meera", "gate")`, calling `label()` prints `"Meera"`—even though `label` is written on `MessCard`, `StaffCard` can call it directly.

## How it works

### extends and super

Writing `class StaffCard extends MessCard` declares that a staff card is a mess card. Because `label()` is written once on the parent, the child can call it directly without rewriting it.

Notice that `name` on `MessCard` is `private` (from the Encapsulation chapter), so the child cannot read `name` directly and must call `label()`. The parent guards the field while the method exposes the behavior.

The parent's only constructor is `MessCard(String name)`—there is no empty constructor, because writing a parameterized constructor removed the default one. Since constructors are not inherited, `new StaffCard("Meera")` will not compile just because the parent accepts a name; the child must define its own constructor.

The first line of the child constructor must be `super(name)`, which runs the parent constructor before the child sets `desk`. Just like `this(...)`, placing any statement before `super(...)` will not compile. If you omit `super(...)`, the compiler automatically inserts `super()` with no arguments, which fails here because `MessCard` has no empty constructor.

Because both `this(...)` and `super(...)` must be on the first line, a constructor can use one or the other, never both. Here we use `super(name)` so the parent initializes `name` first.

### Is-a, not has-a

A staff card *is a* mess card, which is why `extends` fits naturally. By contrast, a `desk` name is something the card *has*, so it belongs in a field (`String desk;`), not as a subclass of `String`. Using `extends` just to borrow a single method when the child is not truly a kind of the parent ties two unrelated types together, so every future change to `MessCard` would ripple into classes that only wanted a helper.

| | extends | a field |
| --- | --- | --- |
| What it is | The child is the parent type and receives its methods | The object contains another value |
| Syntax | `class StaffCard extends MessCard` | `String desk;` inside the class |
| When to use | A staff card must work wherever a mess card works | A desk, a count, or a note the card merely holds |
| Performance or memory | One object, with the parent's fields inside it | One field, no parent constructor to call |
| Common pitfall | Extending to copy one method when the child is not that thing | Forgetting `super(name)` when the parent has no empty constructor |

Which one should you pick? If you can honestly say "a staff card is a mess card," use `extends` and call `super` with the parent's arguments. If you would say "a card has a desk," use a field instead.

Keep in mind that two child objects do not share the parent's instance fields. Even though `name` is inherited, it is still an instance field (not `static`), so Meera's card and Aman's card each run `super` with their own name and `label()` returns each object's own value.

Replacing `label()` with a child-specific version is called overriding, which you will learn in the next chapter (Polymorphism). Here, `StaffCard` simply adds `full()`, which calls the parent's `label()`.

## Example

A staff card has its own `desk`, yet it still answers `label()` from `MessCard`. Predict the three output lines.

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

`super(name)` runs the `MessCard` constructor, which stores `"Meera"` in the `private` `name` field, and then the child constructor sets `desk` to `"gate"`. Because `name` is `private`, neither `main` nor `StaffCard` can read `card.name` directly—instead, `full()` calls the inherited `label()` method inside `MessCard` and appends `desk`.

In the next example, there are two separate staff cards. Predict the first card's name and the second card's desk.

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

Each `new StaffCard(...)` call runs `super` with its own string and stores its own `desk`, so `a.label()` returns `"Meera"` and `b.desk` is `"south"`. Inheritance lets both objects share the `label()` method definition without merging their instance data.

In the third example, `Junior` adds no new fields of its own, yet it still must define a constructor that calls `super(name)`.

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

Because `MessCard` defines a parameterized constructor and no empty one, `Junior` cannot rely on a default constructor and must explicitly declare `Junior(String name)` with `super(name)`. Calling `new Junior()` with no arguments fails to compile, while `card.label()` works through inheritance without copying `label()` into `Junior`.

Try it yourself. Suppose `StaffCard` only has `StaffCard(String name, String desk)`. What happens when you call `new StaffCard("Meera")`, and what is the smallest constructor you can add to default `desk` to `"gate"`?

:::answer
`new StaffCard("Meera")` fails to compile because parent constructors are not inherited and `StaffCard` has no one-argument constructor. The smallest fix is adding `StaffCard(String name) { super(name); this.desk = "gate"; }` (or passing `"gate"` at the call site), keeping `super(name)` as the first line.
:::

## Common mistakes

- Expecting `new StaffCard("Meera")` to compile simply because `MessCard` has a one-argument constructor—constructors are not inherited.
- Omitting `super(name)` when the parent has no empty constructor, causing the compiler's implicit `super()` call to fail.
- Placing a print statement or field assignment before `super(...)`; `super(...)` must be the first statement in the constructor.
- Trying to read a parent's `private` field directly from the child class instead of calling an inherited method like `label()`.
- Using `extends` just to borrow a single helper method when the child is not actually a subtype of the parent; prefer a field or a helper call instead.
- Assuming two child objects share the same `name` value because they inherit `label()`—the method code is shared, not the instance field.

## Summary

- **Is-a relationship:** `extends` makes a child class a specialized version of the parent and gives it the parent's non-private methods.
- **Constructors are not inherited:** Every child class defines its own constructors and calls `super(...)` on the first line.
- **`private` stays hidden:** Even a child class cannot access a parent's `private` fields directly and must go through methods.
- **Has-a uses a field:** Store attributes like `desk` as a field; reserve `extends` for true parent-child types like `StaffCard extends MessCard`.
- **Per-object state:** Each child object initializes its own inherited instance fields via `super(...)`.

Next, you will see how a parent-typed variable can hold a child object and run the child's overridden method—that is Polymorphism.

## Practice

1. `MessCard` defines only `MessCard(String name)`, and `Junior` calls `super(name)`. What does `new Junior("Rahul").label()` print, and why does `new Junior()` fail to compile?

:::answer
`label()` prints `Rahul` because `super(name)` stores `"Rahul"` in `MessCard`'s `private` field and the inherited `label()` method returns it. `new Junior()` fails to compile because `Junior` has no zero-argument constructor (and even if it did, an implicit `super()` would fail since `MessCard` has no empty constructor).
:::

2. Should `StaffCard` extend `MessCard`, or should a `MessCard` simply hold a `String desk`? The staff card must answer `label()` like any other mess card and also store a desk.

:::answer
Have `StaffCard extends MessCard` and keep `String desk` as a field on `StaffCard`. A staff card *is a* mess card (so `extends` fits and inherits `label()`), while a desk is something the card *has* (so `desk` belongs in a field, not a superclass).
:::

## Interview Q&A

:::qa
What does `extends` give the child class, and what does it not give?
---
`extends` gives the child class the parent's methods and non-private members—so `StaffCard` can call `label()` without rewriting it. It does not inherit constructors, so `StaffCard` must define its own constructor and call `super(name)` on the first line. `private` fields also remain inaccessible directly, so the child uses parent methods to read or update them.
:::

:::qa
Why must `super(...)` be the first line in a child constructor?
---
The parent class must finish initializing its own fields before the child constructor runs any logic or sets child fields. Placing any statement before `super(...)` fails to compile. If you omit `super(...)`, Java inserts an implicit `super()`, which only compiles when the parent has a no-argument constructor.
:::

:::qa
When is a field a better choice than inheritance?
---
Use a field for a *has-a* relationship (a staff card has a `desk`), and reserve `extends` for an *is-a* relationship (a staff card is a `MessCard`). Extending an unrelated class just to reuse one method couples your class to every future change in that parent.
:::

:::qa
Do two child objects share the parent's instance fields?
---
No. Each `new StaffCard(...)` allocates its own instance fields and runs `super(name)` with its own value, so Meera and Aman stay completely separate. They share the method implementation of `label()`, not the stored field values (unless a field is explicitly `static`).
:::

:::qa
Why can't the child class read `name` directly if it extends `MessCard`?
---
`private` restricts visibility to the declaring class (`MessCard`), even for subclasses. Although a `StaffCard` object contains the `name` field in memory, `StaffCard`'s own code cannot reference `name` directly and must call `label()`, which executes inside `MessCard`.
:::
