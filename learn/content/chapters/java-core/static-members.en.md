---
title: Static Members
slug: static-members
section: java-core
description: A static field is one shared slot on the class. A static method has no instance, so it cannot use this.
tags: [static, class, fields]
template: concept
---

## Why it matters

Storing the current user in a `static` field breaks under concurrent or sequential requests—Rahul's login silently overwrites Meera's name because both share a single slot. By contrast, a global active-connections counter *should* be `static` so every instance increments the same number.

Where you'll see this in a real job: shared configuration constants (`MAX_RETRIES`), metrics counters (`activeRequests`), or stateless utility methods—never per-user or per-request state.

## Definition

A **`static`** member belongs to the class itself rather than any individual object.
- **One shared copy:** A `static` field exists once on the class, no matter how many objects `new` creates.
- **No `this`:** A `static` method runs without an instance, so it cannot access `this` or instance fields directly.
- **Class-level access:** Access static members via `ClassName.member` (e.g., `Visitor.inside`), not `instance.member`.

## How it works

### 1. One Shared Slot vs Per-Object Slots

A `static` field is allocated once when the JVM loads the class, before any `new` call. Its default value is `0` for `int` or `null` for `String`:

```text
Visitor.inside  -->  [ 3 ]   (1 shared slot on Visitor class)

a (Visitor)     -->  name: "Meera"  (own slot on instance a)
b (Visitor)     -->  name: "Rahul"  (own slot on instance b)
```

- **Avoid `a.inside`:** Java lets `a.inside` compile, but it still reads `Visitor.inside`. Always write `Visitor.inside` so readers know the state is shared.
- **Never store per-user state in `static`:** Writing `Desk.current = "Meera"` then `Desk.current = "Rahul"` erases `"Meera"` with zero warning.

### 2. Why `static` Methods Have No `this`

`main` is `static` because the JVM calls it before any object exists. Inside any `static` method, referencing an instance field directly fails to compile:

```text
static String shout(Visitor card) {
    // return name;     // COMPILE ERROR: no 'this' in static context
    return card.name;   // OK: explicitly pass the object reference
}
```

- **Instance -> static:** Instance methods can freely read and update `static` fields (like `enter()` incrementing `inside`).
- **Static -> instance:** A `static` method can only touch instance fields through an object parameter you pass to it.

### 3. `static` Field vs Instance Field

| | `static` field | Instance field |
| --- | --- | --- |
| What it is | One slot on the class | One slot per object |
| Syntax | `static int inside;` (`Visitor.inside`) | `String name;` (`a.name`) |
| When to use | Shared counter, limit, or `static final` constant | Per-object state (user name, order ID, balance) |
| Common pitfall | Storing per-request/user data that gets overwritten | Reading `a.inside` and assuming `a` owns it |

Which one should you pick? If different objects need different values, use an instance field; if the entire class shares one value or constant, make it `static`.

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

- All three `enter()` calls increment the same `Visitor.inside` slot, while `b.name` stays `"Rahul"`.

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

- `"Meera"` is lost without any error because `Desk.current` has only one slot.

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

- `shout` has no `this`, so it reads `card.name` from the passed `Visitor` argument.

### Try it yourself

Two `Visitor` objects (`Meera` and `Rahul`) each call `enter()` once, starting with `inside` at `0`. What does `Visitor.inside` print, and what does each object's `name` hold?

:::answer
`Visitor.inside` prints `2` because both `enter()` calls increment the same shared `static` slot. Meera's `name` stays `"Meera"` and Rahul's `name` stays `"Rahul"` because `name` is an instance field.
:::

## Common mistakes

- **Storing per-user state in `static`:** Overwrites earlier users' data in single-threaded or concurrent flows.
- **Misreading `a.inside`:** Compiles, but still points to `Visitor.inside`; always use the class name.
- **Accessing instance fields from `static`:** Fails to compile without an explicit object reference.
- **Making everything `static` for `main`:** Forces all instances to share one state instead of instantiating objects with `new`.

## Summary

- A `static` field has one shared copy on the class, allocated when the class loads.
- Per-object attributes (`name`, `balance`, `orderId`) belong in instance fields, not `static` slots.
- A `static` method has no `this` and must receive an object parameter to read instance fields.
- Prefer `ClassName.field` over `instance.field` for `static` members to make shared state obvious.
- Reserve `static` for shared counters, constants (`static final`), and stateless utility helpers.

Next, `Encapsulation` shows how `private` fields and validation methods protect each object's state from invalid writes.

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
