---
title: Classes and Objects
slug: classes-and-objects
section: java-core
description: A class is the blueprint defining fields and methods, while each object created with new holds its own independent field values.
tags: [class, object, fields]
template: concept
---

## Why it matters

Two orders or students cannot share one pair of local variables—the second assignment overwrites the first. A **class** acts as a blueprint so each **object** created with `new` holds its own independent state.

Where you'll see this in a real job: modeling domain entities (`Order`, `User`, `Payment`) where each request creates or loads distinct object instances.

## Definition

A **class** is a blueprint declaring fields (data) and methods (behavior); an **object** is a concrete instance created with `new`.
- Each `new Student()` allocates its own separate fields in memory.
- Unassigned fields start at type defaults (`0` for numbers, `false` for `boolean`, `null` for objects).

## How it works

### 1. References vs Separate Objects (`new`)

`Student meera = new Student();` allocates an object on the heap and stores its reference in `meera`. Writing `Student rahul = meera;` copies the **reference** so both variables point to the same object—whereas a second `new Student()` creates an independent object.

### 2. Fields vs Local Variables

| | Field | Local Variable / Parameter |
| --- | --- | --- |
| Where declared | Directly inside the class | Inside a method or parameter list |
| Lifetime | Lives as long as the object exists | Lives only for one method call |
| Default value | `0`, `false`, or `null` automatically | None—must be assigned before reading |
| Common pitfall | Expecting two `new` objects to share fields | Shadowing a field name (`name = name;`) |

Instance methods (like `meera.line()`) run on the object before the dot. Because `main` is `static`, it has no object of its own—you must create an instance with `new` before calling an instance method. (Avoid naming parameters identically to fields until you learn `this`.)

## Example

First, create two independent `Student` objects and update one without affecting the other.

```java SeatCard.java run
public class SeatCard {
    public static void main(String[] args) {
        // two objects keep their own fields
        Student meera = new Student();
        meera.name = "Meera";
        meera.marks = 86;
        Student rahul = new Student();
        rahul.name = "Rahul";
        rahul.marks = 71;
        meera.marks = 90;
        System.out.println(meera.line());
        System.out.println(rahul.line());
    }
}

class Student {
    String name;
    int marks;

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
Meera 90
Rahul 71
```

- `meera.marks = 90` leaves `rahul.marks` at `71` because `new Student()` ran twice.

Next, inspect default field values on a newly allocated object.

```java BlankCard.java run
public class BlankCard {
    public static void main(String[] args) {
        // a new object starts from the field defaults
        Student card = new Student();
        System.out.println(card.marks);
        System.out.println(card.name);
        System.out.println(card.line());
    }
}

class Student {
    String name;
    int marks;

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
0
null
null 0
```

- `marks` defaults to `0` and `name` defaults to `null`; concatenating `null` turns it into `"null"`, whereas calling `card.name.length()` would throw `NullPointerException`.

Finally, mutate an object's field through an instance method (`rename`).

```java RenameCard.java run
public class RenameCard {
    public static void main(String[] args) {
        // the method runs on the object, so it can write the field
        Student card = new Student();
        card.rename("Aman");
        System.out.println(card.line());
    }
}

class Student {
    String name;
    int marks;

    void rename(String incoming) {
        name = incoming;
    }

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
Aman 0
```

- `card.rename("Aman")` writes `"Aman"` into `card.name`, while `marks` remains `0`.

### Try it yourself

You write `Student a = new Student(); a.name = "Meera"; Student b = a; b.name = "Rahul";` and print `a.name`. What prints?

:::answer
`Rahul` prints. `b = a` copied the reference rather than creating a new object, so `a` and `b` point to the same `Student`.
:::

## Common mistakes

- **Expecting `Student b = a;` to clone the object:** It only copies the reference to the same object.
- **Expecting `""` instead of `null`:** Unassigned `String` fields default to `null`.
- **Calling an instance method from `static main` without an object:** Always call `obj.method()`.
- **Shadowing fields (`name = name;`):** Assigns the parameter to itself, leaving the field unchanged.

## Summary

- A **class** is the blueprint; `new` creates an **object** instance with its own field storage.
- Separate `new` calls create independent objects; `b = a` only aliases the same object.
- Unassigned fields default to `0` (numbers), `false` (`boolean`), and `null` (object references).
- Fields live with the object, whereas parameters and local variables exist only for one method call.
- Instance methods access the fields of the object before the dot.

Next, you will learn **Constructors** to initialize an object's fields automatically right when `new` runs.

## Practice

1. You write `Student a = new Student(); a.marks = 70; Student b = new Student();`. What does `b.marks` print, and what if the second line were `Student b = a;`?

:::answer
With `new Student()`, `b.marks` prints `0` (default) because `b` is a separate object. With `Student b = a;`, both point to the same object, so `b.marks` prints `70`.
:::

## Interview Q&A

:::qa
What is the difference between a class and an object?
---
A class is the blueprint defining fields and methods; an object is a concrete instance allocated with `new` that holds actual field values in memory.
:::

:::qa
What are the default values of fields on a new object?
---
Numeric fields default to `0` / `0.0`, `boolean` defaults to `false`, and reference fields (like `String`) default to `null`.
:::

:::qa
What is the difference between a field and a local variable?
---
A field belongs to the object, gets a default value, and lives as long as the object. A local variable lives inside a single method call and has no default value.
:::

:::qa
Why can't main call an instance method directly without an object?
---
`main` is `static` (belongs to the class, not an instance), so it has no object fields to read unless you create an instance with `new` first.
:::
