---
title: The this Keyword
slug: this-keyword
section: java-core
description: this refers to the current object executing a method or constructor. this() delegates to another constructor and must be the first statement.
tags: [this, constructor, shadowing]
template: concept
---

## Why it matters

Writing `name = name` inside a constructor leaves the field `null` because the parameter shadows the field—copying the parameter onto itself. Writing `this.name = name` explicitly targets the field on the object being constructed.

Where you'll see this in a real job: DTOs, entity constructors, and builder-style setters where parameter names match database columns (`userId`, `status`, `createdAt`).

## Definition

**`this`** is a reference to the current object—the specific instance executing a method or constructor.
- `this.field` accesses the current object's field (resolving **shadowing** when a parameter has the same name).
- `this(...)` invokes another constructor in the same class to reuse initialization logic.
- `this` cannot be used inside a `static` method because `static` methods have no instance.

## How it works

### 1. Resolving Field Shadowing

When a parameter or local variable shares a field's name, the bare name refers to the parameter:

```text
User(String email, int retries) {
    email = email;       // BUG: assigns parameter to itself; field stays null
    this.email = email;  // FIX: writes parameter into the current object's field
}
```

- **Reading fields:** Inside an instance method, bare `email` means `this.email` whenever no local variable or parameter shadows it.
- **Passing `this`:** Because `this` is a regular object reference, you can pass it as an argument to helper or `static` methods (e.g., `auditLogger.record(this)`).

### 2. Constructor Chaining with `this(...)`

A simpler constructor can supply defaults and forward to a fuller constructor using `this(...)`:

```text
Order(String id) {
    this(id, "PENDING"); // must be line 1
}
```

- **First-line rule:** `this(...)` must be the very first statement in the constructor. Putting any statement (even a log line) before it fails to compile.
- **Single chain:** A constructor can call `this(...)` at most once, keeping all field assignments in one target constructor.

### 3. `this.field` vs Parameter

| | `this.name` | Parameter `name` |
| --- | --- | --- |
| What it is | Field on the current object | Local copy passed into the call |
| Typical usage | Left side of `this.name = name;` | Right side or method arguments |
| When needed | Parameter shadows the field | Reading caller input |
| Common pitfall | Omitting `this.` and leaving field `null` | Assuming bare `name` still reads the field |

Which one should you use? Always write `this.field = field` when names match; use `this(...)` when overloaded constructors share initialization logic.

## Example

First, `this` resolves parameter shadowing in a constructor.

```java ShadowFix.java run
public class ShadowFix {
    public static void main(String[] args) {
        // this.name is the field; name is the parameter
        Student meera = new Student("Meera", 86);
        System.out.println(meera.line());
    }
}

class Student {
    String name;
    int marks;

    Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }

    String line() {
        return this.name + " " + this.marks;
    }
}
```

**Expected output**

```output
Meera 86
```

- `this.name = name` reads the parameter on the right and writes to the object's field on the left.

Next, a one-argument constructor delegates to a two-argument constructor via `this(name, 1)`.

```java ChainStart.java run
public class ChainStart {
    public static void main(String[] args) {
        // the one-argument constructor calls the other one first
        Student meera = new Student("Meera");
        Student rahul = new Student("Rahul", 3);
        System.out.println(meera.line());
        System.out.println(rahul.line());
    }
}

class Student {
    String name;
    int year;

    Student(String name) {
        this(name, 1);
    }

    Student(String name, int year) {
        this.name = name;
        this.year = year;
    }

    String line() {
        return name + " " + year;
    }
}
```

**Expected output**

```output
Meera 1
Rahul 3
```

- `new Student("Meera")` forwards `"Meera"` and default `1` to the main constructor, avoiding duplicate assignments.

Finally, an instance method passes `this` to a `static` helper method.

```java HandCard.java run
public class HandCard {
    public static void main(String[] args) {
        // this is the object print is running on
        Student meera = new Student("Meera");
        meera.print();
    }
}

class Student {
    String name;

    Student(String name) {
        this.name = name;
    }

    void print() {
        System.out.println(label(this));
    }

    static String label(Student card) {
        return card.name;
    }
}
```

**Expected output**

```output
Meera
```

- `meera.print()` binds `this` to `meera` and hands that reference to `label(Student card)`, which has no `this` of its own because it is `static`.

### Try it yourself

If a constructor is written as `Student(String name) { name = name; }` and you call `new Student("Meera")`, what value does the `name` field hold, and what is the one-token fix?

:::answer
The field stays `null` because bare `name` on both sides refers to the parameter. The fix is `this.name = name;`, which writes the parameter's value into the object's field.
:::

## Common mistakes

- **Self-assignment (`name = name`):** Assigns the parameter to itself and leaves the field `null` or `0`.
- **Code before `this(...)`:** Placing a log or validation line before `this(...)` causes a compile-time error.
- **Using `this` in `static` methods:** Fails to compile because `static` methods belong to the class, not an instance.
- **Assuming `this` is the class:** `this` points to one specific object instance, not shared class storage.

## Summary

- `this` refers to the current object executing an instance method or constructor.
- `this.field = field` resolves shadowing when a parameter has the same name as a field.
- Bare field names inside instance methods mean `this.field` unless shadowed by a local variable or parameter.
- `this(...)` chains to another constructor in the same class and must be the very first statement.
- You can pass `this` as an argument to other methods, including `static` helpers.

Next, `Static Members` covers fields and methods that belong to the class itself rather than any individual instance.

## Practice

1. `Student(String name, int marks)` runs `this.name = name;` and `this.marks = marks;`. What does `line()` print for `new Student("Meera", 86)`?

:::answer
It prints `Meera 86`. `this.name` and `this.marks` target the object's fields while the right-hand names read the parameters.
:::

2. `Student(String name)` starts with `this(name, 1)`. What happens if you add `System.out.println("init");` above `this(name, 1)`?

:::answer
It fails to compile. Java requires `this(...)` to be the very first statement in a constructor so the delegated constructor initializes the object before anything else runs.
:::

## Interview Q&A

:::qa
What does `this` point to in Java?
---
`this` points to the current object instance on which an instance method or constructor is running. Calling `a.print()` binds `this` to `a`; calling `b.print()` binds `this` to `b`. `static` methods have no `this` because they are not tied to an instance.
:::

:::qa
Why does `name = name` leave the field `null`?
---
When a parameter shares a field's name, it shadows the field. Both sides of `name = name` refer to the parameter, leaving the field at its default value (`null` or `0`). Writing `this.name = name;` targets the field on the left.
:::

:::qa
Why must `this(...)` be the first statement in a constructor?
---
`this(...)` delegates object initialization to another constructor in the same class. Java enforces that the delegated constructor runs first so fields are initialized before any remaining constructor statements execute.
:::

:::qa
When is `this` optional vs required?
---
`this` is optional when reading or writing an unshadowed field inside an instance method (`name` vs `this.name`). It is required when a parameter or local variable shadows the field, when chaining constructors with `this(...)`, or when passing the current object reference to another method.
:::
