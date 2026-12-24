---
title: The this Keyword
slug: this-keyword
section: java-core
description: this means the object the method or constructor is running on. this() must be the first line of a constructor.
tags: [this, constructor, shadowing]
template: concept
---

## Why it matters

A constructor written with `name = name` looks complete at first glance, yet it leaves the field `null` because the parameter hides (or shadows) the field. The assignment ends up copying the parameter onto itself, leaving the object with no name at all. Writing `this.name` explicitly targets the field on the object that `new` is building. Interviewers frequently ask about shadowing and the rule that `this(...)` must be the first statement in a constructor. Where you'll see this in a real job: constructor parameters that match the exact database or model field names, rather than artificial names like `studentName`.

## Definition

`this` refers to the current object—the specific instance on which a method or constructor is currently executing. `this.name` accesses that object's field, while `this(...)` calls another constructor in the same class. The English term is `this`.

For example, `this.name = name;` stores the incoming parameter into the object's field so the next line can print `Meera`.

## How it works

### The field and the parameter

Whenever a parameter or local variable shares the same name as a field, writing the bare name refers to the parameter. As a result, `name = name` reads from the parameter and writes right back to the parameter, leaving the field at its default (`null` or `0`). The Classes chapter avoided this by naming the parameter `incoming`, and Constructors used `studentName`, but real-world Java code usually keeps the same name for both. Writing `this.name` tells Java you mean the field on the current object, while the bare `name` on the right side still refers to the parameter.

Inside an instance method, a bare field name automatically means `this.field` as long as no parameter or local variable hides it. In `line()`, `this.name` and `name` both read the field, so `this` is only needed when a parameter shadows the name, not on every read.

Remember that `this` is a reference to one specific object, not to the class itself. Calling `meera.print()` runs with `this` pointing to `meera`, whereas a second object runs the same method with a different `this`. You cannot use `this` inside a `static` method because a `static` method has no object. In our third program, `label` is `static` and receives the card as an argument, while the instance method `print` passes `this` into it. You will learn more about `static` in the next chapter (Static Members); the key takeaway here is that `this` is an object reference you can pass around.

### this() is the first line

Calling `this(name, 1)` invokes another constructor in the same class, and it must be the very first statement in the constructor. Putting a print statement or anything else before `this(...)` will not compile, because Java requires the delegated constructor to initialize the fields before the current constructor does any other work. Here, the one-argument constructor's only job is to pick the default year (`1`) and forward to the two-argument constructor, which assigns `this.name` and `this.year` in one place instead of duplicating assignments.

You also cannot write `this()` and `super()` together in the same constructor—`super` belongs to the Inheritance chapter, and this chapter uses only `this(...)`. A constructor can call `this(...)` at most once on its first line, never after a field assignment. If the compiler rejects your `this(...)` call, move it to line one rather than assigning fields first and chaining later.

| | this.name | the parameter name |
| --- | --- | --- |
| What it is | The field on the object `this` points at | The local copy passed into this call |
| Syntax | `this.name = name;` | `name` on the right, or as the argument |
| When to use | The parameter hides the field | Reading the value the caller passed |
| Performance or memory | One field write | No extra object |
| Common pitfall | Forgetting `this` and assigning the parameter to itself | Believing the bare name still means the field |

Which one should you pick? When a parameter and field share a name, put `this.name` on the left side and the bare parameter on the right; when the names differ, `this` is optional. Use `this(...)` whenever a second constructor only needs to supply a default and forward to a fuller constructor, rather than duplicating field assignments across both bodies.

## Example

Here, the parameter and the field share the same name, and `this` resolves the conflict. Predict what `meera.line()` will print.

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

Writing `this.name = name` reads from the `name` parameter and writes to the `name` field on the current object. Without `this` on the left side, the field would remain `null` and `line()` would return `null 0`. Inside `line()`, `this` is optional because no parameter shadows the fields, though writing `this.name` makes it explicit that the value comes from the current object.

Next, one constructor delegates to another. Predict the years printed for both students.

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

`new Student("Meera")` enters the one-argument constructor, whose only statement is `this(name, 1)`. That delegates to the two-argument constructor, which stores `"Meera"` and `1`, while `new Student("Rahul", 3)` calls the two-argument constructor directly. Keeping the field assignments in a single constructor avoids duplication. Placing a `System.out.println` before `this(name, 1)` fails to compile, so `this(...)` must always stay on the first line.

In the third example, `print()` passes the current object to another method. Guess the output.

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

Calling `meera.print()` binds `this` to `meera`, and `label(this)` passes that object reference as an argument. Because `label` is `static`, it has no `this` of its own and must accept a `Student` parameter to read `card.name`. Passing `this` lets an instance method share the entire current object rather than individual fields.

Try it yourself. Suppose a constructor is written as `Student(String name) { name = name; }` and you print the field after calling `new Student("Meera")`. What value does `name` hold, and what is the one-token fix?

:::answer
The field stays `null` because the bare `name` on both sides refers to the parameter, so the assignment leaves the field untouched. The one-token fix is `this.name = name;`, which writes the parameter's value into the object's field so it holds `"Meera"`.
:::

## Common mistakes

- Writing `name = name` inside a constructor and assuming it updates the field.
- Placing any statement before `this(...)`; it must be the very first statement in the constructor.
- Using `this` inside a `static` method, which fails to compile because there is no current object.
- Calling `this(...)` and then reassigning the same fields again in the forwarding constructor instead of letting the target constructor handle all assignments.
- Assuming `this` refers to the class itself rather than the specific instance the method was called on.
- Confusing `this(...)` with `super(...)`; calling a parent constructor belongs to the Inheritance chapter.

## Summary

- **Current object:** `this` refers to the specific instance on which a method or constructor is running.
- **Shadowed fields:** `this.name = name` assigns the parameter to the field when both share the same name.
- **Bare names:** When a parameter or local variable shares a field's name, the bare name refers to the parameter, not the field.
- **Constructor chaining:** `this(...)` invokes another constructor in the same class and must be the first statement.
- **Passing `this`:** You can pass `this` as an argument to another method, including a `static` method that has no `this` of its own.

The next chapter covers `static` members—fields and methods that belong to the class itself and are shared across all instances, which is the opposite of `this`.

## Practice

1. `Student(String name, int marks)` executes `this.name = name;` and `this.marks = marks;`. What does `line()` print for `new Student("Meera", 86)`?

:::answer
It prints `Meera 86`. Because `this.name` and `this.marks` target the object's fields while `name` and `marks` read the parameters, both fields receive the passed values. Inside `line()`, no parameter hides those names, so reading `this.name` or `name` produces the same result. Without `this`, `name = name` would leave the field `null`.
:::

2. The first line of `Student(String name)` is `this(name, 1)`, and the two-argument constructor assigns both fields. What is Meera's year for `new Student("Meera")`, and what happens if you add a print statement above `this(name, 1)`?

:::answer
Meera's year is `1`, because the one-argument constructor forwards `"Meera"` and `1` to the two-argument constructor, which performs the assignments once. Adding a print statement above `this(name, 1)` causes a compile-time error because `this(...)` must be the first statement so the delegated constructor initializes the fields before anything else runs.
:::

## Interview Q&A

:::qa
What does `this` point to?
---
`this` refers to the current object on which a constructor or instance method is executing. Calling `meera.print()` runs with `this` pointing to `meera`, while calling it on another `Student` object binds `this` to that object instead. `this` is not the class and does not represent shared storage; a `static` method has no `this`, which is why `label(Student card)` takes the object as a parameter and `print()` passes `this`.
:::

:::qa
Why does `name = name` leave the field `null`?
---
When a parameter has the same name as a field, it shadows the field, so `name` on both sides refers to the parameter. The assignment copies the parameter onto itself, leaving the field at its default value (`null` for a `String`). Writing `this.name = name;` explicitly targets the field on the left while reading the parameter on the right.
:::

:::qa
Why must `this(...)` be the first line in a constructor?
---
`this(...)` delegates initialization to another constructor in the same class, and Java requires that delegated constructor to initialize the object's fields before the current constructor executes any other statements. Placing any code above `this(...)` fails to compile.
:::

:::qa
When is `this` optional?
---
When no parameter or local variable shadows the field, writing the bare field name automatically means `this.field`, so `name` and `this.name` inside `line()` behave identically. `this` is required when a parameter hides the field, or when you need to pass the current object reference itself as an argument to another method.
:::

:::qa
How does `this(...)` remove duplicated assignments?
---
Instead of repeating field assignments across multiple constructors, a simpler constructor can call `this(name, 1)` to supply default values and forward to a fuller constructor. All actual field assignments stay in that single target constructor, keeping initialization logic in one place.
:::
