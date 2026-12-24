---
title: Static Members
slug: static-members
section: java-core
description: A static field is one slot on the class. A static method has no object, so it cannot read a field of this.
tags: [static, class, fields]
template: concept
---

## Why it matters

A gate that stores the current student in a single `static` name forgets Meera the moment Rahul arrives, because both visitors share that one slot and the second write overwrites the first. A count of people inside is the exact opposite case, where you actually want one shared number for the entire gate. Interviewers often ask which data belongs on the class versus the object, and why a `static` method cannot access `this`. Where you'll see this in a real job: a shared counter of open requests, never the name of the specific user who sent one.

## Definition

A `static` member belongs to the class itself rather than to any individual object. There is only one copy of a `static` field no matter how many objects `new` creates, and a `static` method runs without an object, so it has no `this`. The English term is `static`.

For example, after three `enter` calls, `Visitor.inside` becomes `3`, while `b.name` remains `"Rahul"`.

## How it works

### One slot

A `static` field like `static int inside` is created when Java loads the class for the first time, before any `new` is called. Its default value is `0` (just like an instance `int`), while `static String current` starts as `null`. Every object reads and writes that single shared slot: `a.enter()` increments `inside`, and `b.enter()` adds to the exact same `inside`, so three enters print `3` whether you check `Visitor.inside` or `a.inside`.

Although `a.inside` compiles, it is a common trap because it looks like `inside` belongs to `a`, when Rahul's object does not actually own its own `inside`. Always prefer `Visitor.inside` so the code clearly shows it belongs to the class. By contrast, the instance field `name` is allocated separately on each `new`, so `a.name` stays `"Meera"` and `b.name` stays `"Rahul"`.

In the Methods chapter, we put `static` on helper methods simply because `main` had no object, and now you can see why: `main` is `static` because the JVM (the program that runs your class file) calls it before any object exists. A helper that only depends on its arguments can stay `static`, whereas one that needs an object's fields should either be an instance method or a `static` method that takes the object as a parameter.

### No this

Because a `static` method has no `this`, writing `return name;` inside `shout` will not compile—`name` is an instance field and the method has no idea which visitor you mean. The fix is to pass the object explicitly: `static String shout(Visitor card) { return card.name; }`, called as `Visitor.shout(card)`. While an instance method like `enter` can freely read and update `static` fields, a `static` method cannot touch instance fields unless you hand it an object reference.

Never store the current user in a `static` field. Setting `Desk.current = "Meera"` and then `Desk.current = "Rahul"` erases Meera completely—our second program prints that bug on purpose. The fix is an instance field `name` on `Visitor` (one per object), as `GateCount` does. Reserve `static` fields for values that truly have only one copy across the class, such as a count, a limit, or a shared constant (`static final`, where `final` means the value cannot change). Our `inside` counter stays mutable (meaning it can change) because it updates as visitors enter.

| | static field | instance field |
| --- | --- | --- |
| What it is | One slot on the class | One slot on each object |
| Syntax | `static int inside;` and `Visitor.inside` | `String name;` and `a.name` |
| When to use | A count or a limit there is only one of | The name or marks of this card |
| Performance or memory | One slot, however many objects | A slot per `new` |
| Common pitfall | The current user's name, which the next user overwrites | Reading `a.inside` and believing `a` owns that number |

Which one should you pick? Whenever two objects need to hold different values, use an instance field; whenever the entire class shares a single value, make it `static`. A user, an order, or a student's name should never live in a shared `static` slot.

## Example

Three `enter` calls across two visitors. Predict what the count and the name will print.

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

`inside` starts at `0`, and all three `enter()` calls increment that same shared slot, so both `Visitor.inside` and `a.inside` print `3`. By contrast, `b.name` prints `"Rahul"` because `name` is an instance field set separately on each object by `this.name = name` in the constructor. The count is shared across the class; the name belongs to each visitor.

In the next example, the desk stores the current visitor's name in a `static` field. Guess the single output line.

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

Because `current` is a single `static` slot, the second assignment overwrites `"Meera"` with `"Rahul"` without throwing any error. That silent overwrite is the bug. To keep both visitors intact, each object needs its own instance field like `name` in `GateCount`.

In the third example, a `static` method needs to read an instance field, so it must receive the object as an argument. Predict the output.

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

`shout` cannot refer to `name` or `this.name` directly because it is `static` and has no `this`. Instead, it reads `card.name` from the `Visitor` reference passed to `Visitor.shout(card)`. Calling `card.shout()` with no arguments would not compile for this signature, nor would trying to access a bare `name` inside `shout`.

Try it yourself. Two `Visitor` objects (`Meera` and `Rahul`) each call `enter()` once, starting with `inside` at `0`. What does `Visitor.inside` print, and what does each object's `name` hold?

:::answer
`Visitor.inside` prints `2` (and `a.inside` also prints `2`) because both `enter()` calls increment the same shared `static` slot. Meera's `name` stays `"Meera"` and Rahul's `name` stays `"Rahul"`, because `name` is an instance field initialized separately on each object.
:::

## Common mistakes

- Storing the current user or student in a `static` field, causing the next write to overwrite the previous one.
- Reading `a.inside` and assuming `a` owns its own separate copy of `inside`.
- Accessing an instance field directly inside a `static` method without passing an object reference.
- Marking every field `static` just so `main` can reach it without creating an object, which forces all instances to share one value.
- Forgetting that a `static int` starts at `0` (and `static String` at `null`) when the class loads, even before `new` is called.
- Calling an instance method from `main` without an object reference, which still fails to compile.

## Summary

- **Class-level storage:** A `static` field has one shared copy on the class, so every object sees the same value.
- **Instance-level data:** Names, scores, and per-object attributes belong in instance fields so each object holds its own state.
- **No `this` in `static`:** A `static` method has no current object, so it must take an object as a parameter to read instance fields.
- **Syntax trap:** `a.inside` compiles, but it still accesses `Visitor.inside`; prefer writing the class name for clarity.
- **Avoid overwriting state:** Never store per-request or per-user data in a `static` field, because later writes overwrite earlier ones.

The next chapter covers Encapsulation, where you will hide fields with `private` so external code like `main` cannot assign invalid values directly.

## Practice

1. `Desk.current` is `static`. The program sets it to `"Meera"` and then to `"Rahul"`. What gets printed, and where should both names live instead?

:::answer
`"Rahul"` is printed because a single `static` slot holds only one reference, so the second assignment overwrites `"Meera"`. Both names should be stored in instance fields on separate `Visitor` objects, each set by its constructor. Use `static` for a shared counter like total visitors, not for who each visitor is.
:::

2. `static String shout()` tries to execute `return name;`, where `name` is an instance field. What does the compiler do, and how can you fix it while keeping `shout` `static`?

:::answer
It fails to compile because a `static` method has no `this` reference and cannot resolve a bare instance field. To keep `shout` `static`, pass the object explicitly as `static String shout(Visitor card) { return card.name; }` and call `Visitor.shout(card)` (or make `shout()` an instance method if it will always be called on an object).
:::

## Interview Q&A

:::qa
What does `static` mean on a field?
---
It means the field belongs to the class rather than any individual object—created once when the class loads and shared across all instances. For example, `static int inside` starts at `0`, and three `enter()` calls from any visitors increment that single slot to `3`, so `a.inside` and `Visitor.inside` return the same value. Instance fields like `name` are allocated per `new`, allowing each object to hold its own value.
:::

:::qa
Why can't a `static` method read an instance field directly?
---
A `static` method runs on the class without an object, so there is no `this` reference to tell Java which instance's field to read. Writing `return name;` fails to compile. Either pass the object as an argument (`shout(Visitor card)` returning `card.name`) or make the method non-static. Instance methods, by contrast, can freely access `static` fields.
:::

:::qa
When is a `static` field the right design?
---
Use a `static` field when a single value truly applies to the entire class, such as a shared counter, a limit, or a constant (`static final`). It is the wrong choice for per-object data: as `SharedName` demonstrates, storing `"Meera"` and then `"Rahul"` in a `static` field silently erases `"Meera"` with no exception.
:::

:::qa
Does `a.inside` mean the object `a` has its own `inside`?
---
No. Java allows `a.inside` as a shorthand for `Visitor.inside`, but both refer to the exact same class-level slot. After three `enter()` calls, both print `3`. Always write `Visitor.inside` so readers do not mistakenly assume `a` and `b` have separate counts.
:::

:::qa
Why is `main` declared `static`?
---
The JVM invokes `main` to start the program before any objects have been created. Making `main` `static` lets the JVM run it without instantiating the class first. From inside `main`, you create objects with `new` and call their instance methods—you should never make fields `static` just to avoid creating an object.
:::
