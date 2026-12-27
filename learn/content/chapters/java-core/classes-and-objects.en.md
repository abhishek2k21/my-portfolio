---
title: Classes and Objects
slug: classes-and-objects
section: java-core
description: A class is the blueprint defining fields and methods, while each object created with new holds its own independent field values.
tags: [class, object, fields]
template: concept
---

## Why it matters

Suppose your program needs to track two students—Meera and Rahul—each with a name and a mark. If you only use local variables like `name` and `marks`, you cannot store both students at once without creating `name1`, `marks1`, `name2`, `marks2`, and so on. That falls apart the moment you have 50 students or an `Order` with ten attributes.

A **class** solves this by letting you design one blueprint for a `Student`, and then stamp out as many independent **objects** as you need with `new`. Once you picture what lives on the stack (the reference variable) versus what lives on the heap (the object's fields), aliasing bugs and `NullPointerException`s make complete sense.

## Definition

A **class** is a blueprint that declares **fields** (the data an entity holds) and **methods** (the actions it can perform). An **object** is a concrete instance of that class created in heap memory using `new`.

Every time `new Student()` runs, Java allocates a fresh block of memory with its own separate copy of the fields—and any field you do not assign immediately starts at Java's type default (`0` for numbers, `false` for `boolean`, `null` for object references like `String`).

## How it works

### References on the stack vs objects on the heap

When you write `Student meera = new Student();`, two things happen:
1. `new Student()` allocates an object on the **heap** with its own `name` (`null`) and `marks` (`0`) slots.
2. `Student meera` creates a reference variable on the **stack** that stores the memory address of that heap object.

Now watch what happens if you write `Student rahul = meera;`. There is no `new` keyword here, so **no second object is created**. Java simply copies the address from `meera` into `rahul`, meaning both variables point to the exact same `Student` on the heap. Change `rahul.marks` and `meera.marks` changes too! To get an independent student, you must call `new Student()` a second time.

### Fields vs local variables, and why `main` needs an object

| | Field | Local Variable / Parameter |
| --- | --- | --- |
| Where declared | Directly inside the class | Inside a method or parameter list |
| Lifetime | Lives as long as the object exists | Lives only for one method call |
| Default value | `0`, `false`, or `null` automatically | None—must be assigned before reading |
| Common pitfall | Expecting two `new` objects to share fields | Shadowing a field name (`name = name;`) |

Instance methods like `meera.line()` always run on the object placed before the dot—that is how `line()` knows *which* student's `name` and `marks` to read. Because `main` is `static`, it belongs to the class as a whole and has no object of its own, so you must create an instance with `new` before calling any instance method. (Also avoid naming parameters the exact same as fields like `name = name;` until you learn `this` in the next chapters.)

## Example

First, create two independent `Student` objects with `new` and verify that updating one leaves the other untouched.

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

Because `new Student()` ran twice, `meera` and `rahul` point to two separate objects on the heap. Updating `meera.marks` to `90` leaves `rahul.marks` at `71`.

Next, see what a newly allocated object holds before you assign any of its fields.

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

Notice `card.marks` starts at `0` and `card.name` starts at `null`. Concatenating `null` with `" "` in `line()` turns it into the text `"null 0"`, but calling a method on `null` like `card.name.length()` would crash with a `NullPointerException`.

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

When `card.rename("Aman")` runs, it writes `"Aman"` into `card`'s `name` field, while `card.marks` stays at its default `0`.

### Try it yourself

Suppose you write `Student a = new Student(); a.name = "Meera"; Student b = a; b.name = "Rahul";` and then print `a.name`. What prints?

:::answer
`Rahul` prints. Because `Student b = a;` only copied the reference rather than calling `new Student()`, both `a` and `b` point to the exact same object in heap memory.
:::

## Common mistakes

- Thinking `Student b = a;` clones the object, when it actually makes `b` an alias pointing to the exact same heap object as `a`.
- Expecting an unassigned `String` field to default to `""` (empty string) instead of `null`.
- Trying to call an instance method directly from `static main` without creating an object with `new` first.
- Naming a parameter the same as a field and writing `name = name;`, which assigns the parameter to itself and leaves the object's field unchanged.

## Summary

- A class is the blueprint declaring fields and methods, while `new` allocates an independent object instance on the heap.
- Calling `new` twice creates two separate objects, whereas `Student b = a;` only copies the reference to the same object.
- Unassigned fields automatically start at `0` for numbers, `false` for `boolean`, and `null` for object references.
- Fields live on the heap as long as the object exists, whereas local variables and parameters live on the stack for a single method call.
- Instance methods operate on the object before the dot, which is why `static main` needs an instance before calling them.

## Practice

1. You write `Student a = new Student(); a.marks = 70; Student b = new Student();`. What does `b.marks` print, and what would change if the second line were `Student b = a;`?

:::answer
With `new Student()`, `b.marks` prints `0` (the default for `int`) because `b` is a brand-new object. With `Student b = a;`, both variables point to the same object, so `b.marks` prints `70`.
:::

## Interview Q&A

:::qa
What is the difference between a class and an object?
---
A class is the blueprint or template that defines what fields and methods an entity has. An object is a concrete instance of that class allocated in heap memory with `new`, holding its own actual field values.
:::

:::qa
What are the default values of fields on a new object?
---
Numeric fields default to `0` (or `0.0` for floating-point), `boolean` fields default to `false`, and reference fields such as `String` or arrays default to `null`.
:::

:::qa
What is the difference between a field and a local variable?
---
A field is declared inside a class, lives on the heap with the object, and receives a default value automatically. A local variable is declared inside a method, lives on the stack only for that method call, and must be initialized before being read.
:::

:::qa
Why can't main call an instance method directly without an object?
---
Because `main` is `static`, meaning it belongs to the class itself rather than any specific object instance. Instance methods need a target object's fields to read or modify, so you must create an object with `new` first and call `obj.method()`.
:::

### Interview me ye bolo:

- "A class is a type blueprint defining fields and behavior, while each `new` call allocates an independent object instance on the heap."
- "Multiple reference variables can alias the same heap object, so mutating through one reference is visible through the other."
- "Calling a method or reading a field on a `null` reference throws `NullPointerException` at runtime."
