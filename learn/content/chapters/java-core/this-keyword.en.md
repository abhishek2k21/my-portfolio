---
title: The this Keyword
slug: this-keyword
section: java-core
description: this refers to the current object executing a method or constructor. this() delegates to another constructor and must be the first statement.
tags: [this, constructor, shadowing]
template: concept
---

## Why it matters

In the last chapter, we dodged a bug by naming parameters `studentName` instead of `name`. The moment you write `Student(String name)` and `name = name;`, your code compiles cleanly—yet every `Student` you create ends up with `name == null`.

Why? Because inside that constructor, Java sees two variables named `name`—the parameter and the object's field—and the parameter wins. To point at the object currently being constructed or called, Java gives you `this`.

## Definition

**`this`** is a keyword (a receiver expression) available inside every constructor and instance method that represents the current object—the specific instance on which the constructor or method is running. It is not a declared variable, and you cannot assign to it (`this = other;` fails to compile).

Whenever you call `meera.print()`, Java secretly passes `meera` as `this` into `print()`. That is why `this.name` reaches the field on `meera`, why `this(...)` can forward work to another constructor in the same class, and why `static` methods cannot use `this` at all (they have no object attached to them).

## How it works

### Why `name = name` fails and how `this.` fixes shadowing

When a parameter or local variable has the exact same name as an instance field, it **shadows** the field. Inside that scope, writing the bare name `name` always means the parameter:

```java
User(String email, int retries) {
    email = email;       // assigns parameter onto itself; object's field stays null
    this.email = email;  // reads parameter on right, writes into current object's field
}
```

When there is *no* parameter or local variable with the same name, bare `email` inside an instance method automatically means `this.email`. And because `this` is just a regular object reference, you can also pass `this` as an argument to another method—for example, `auditLogger.record(this)`—to hand over the current object.

### Chaining constructors with `this(...)`

Suppose your class has a full constructor `Student(String name, int year)` and a shorter one `Student(String name)` that should default `year` to `1`. Instead of copying every assignment and validation check into both constructors, the shorter one can delegate to the main one with `this(name, 1);`.

One strict rule applies here: `this(...)` **must be the very first statement** in the constructor. You cannot even put a `System.out.println` above it, because Java insists that the delegated constructor finishes setting up the object before the outer constructor runs any of its own lines. A constructor can also call `this(...)` at most once.

| | `this.name` | Parameter `name` |
| --- | --- | --- |
| What it refers to | Field living on the current object in heap | Local value passed into the call on the stack |
| Where it sits | Left side of `this.name = name;` | Right side or method body calculations |
| When `this.` is needed | When a parameter or local shadows the field | Whenever reading caller input |
| Common pitfall | Dropping `this.` and leaving the field `null` | Thinking bare `name` still reads the field |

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

`this.name = name` reads `"Meera"` from the parameter on the right and stores it inside the `meera` object's `name` field on the left.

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

Trace `new Student("Meera")`: Java enters `Student(String)`, immediately jumps to `Student(String, int)` via `this(name, 1)`, sets both fields in one place, and returns.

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

When `meera.print()` runs, `this` points to `meera`, so `label(this)` hands that exact object reference to the `static` method `label`, which has no `this` of its own.

### Try it yourself

If a constructor is written as `Student(String name) { name = name; }` and you call `new Student("Meera")`, what value does the `name` field hold, and what is the one-token fix?

:::answer
The field stays `null` because bare `name` on both sides refers to the parameter. The fix is `this.name = name;`, which writes the parameter's value into the object's field.
:::

## Common mistakes

- Writing `name = name;` inside a constructor or setter—it copies the parameter onto itself and leaves the object's field at `null` or `0`.
- Putting a log statement or validation check before `this(...)` in a constructor; `this(...)` must be line 1 or the code will not compile.
- Trying to use `this` inside a `static` method—`static` methods belong to the class, not an instance, so there is no current object for `this` to point to.
- Thinking `this` refers to the class itself rather than the specific object instance currently executing the method.

## Summary

- `this` is a keyword (receiver expression) representing the current object instance executing a constructor or instance method; it is not a declared variable and cannot be assigned to.
- Writing `this.field = field` breaks parameter shadowing and writes into the object's field.
- Inside an instance method, bare field names automatically mean `this.field` as long as no local variable shares the name.
- `this(...)` chains one constructor to another in the same class and must be the very first statement.
- You can pass `this` as an argument to other methods, including `static` helpers that need an object reference.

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

### Say this in the interview:

- "`this` refers to the current object instance, disambiguating instance fields when constructor or method parameters shadow their names."
- "Constructor chaining via `this(...)` reuses initialization logic in one primary constructor so validation is never duplicated."
- "You cannot use `this` inside a `static` method because no current instance is bound to a static call."
