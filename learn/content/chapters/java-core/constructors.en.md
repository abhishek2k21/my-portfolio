---
title: Constructors
slug: constructors
section: java-core
description: A constructor runs on new and sets the fields. It has no return type, and writing one removes the empty default.
tags: [constructor, new, overloading]
template: concept
---

## Why it matters

An object whose fields are filled only after `new` can easily be left half-initialized if one code path sets the name and forgets the marks, making `0` look like a real score. A constructor prevents this by running automatically at the moment the object is born, ensuring a card never exists without its starting values. Interviewers commonly ask why constructors have no return type, when the default constructor disappears, and how constructor overloading works. Where you'll see this in a real job: an order object that must receive its order ID at creation time rather than through a patch later.

## Definition

A constructor is a special block of code that runs automatically when `new` creates an object, sharing the exact same name as the class and having no return type. Its job is to place starting values into the object's fields. The English term is constructor.

For example, `new Student("Meera", 86)` runs the constructor first and then `main` prints the line, so the word `ready` appears first because the constructor finishes printing before `new` returns.

## How it works

### Not a method

Although a constructor looks similar to a method, it is not one—there is no `void`, `int`, or `String` before its name. `Student(String studentName, int studentMarks)` is a constructor, whereas `void Student(...)` is just an ordinary method that happens to share the class name, so `new` will not call it. To fix a broken constructor declaration, simply remove the return type.

The compiler automatically generates a public empty constructor only when you have not written any constructor at all, which is what the previous chapter relied on. The moment you write any constructor of your own, that empty default disappears, so `new Student()` no longer compiles because no zero-argument constructor remains. You must either pass the arguments your constructor expects or explicitly write a second constructor that takes none.

A constructor always finishes running before `new` hands the object reference back to the caller. In our first program, `"ready"` is printed inside the constructor, while `"Meera 86"` is printed after `new` returns, ensuring `main` never holds a half-built object while the constructor is still waiting.

### Overloading, still without this

Constructors can be overloaded in the exact same way as methods. Having both `Student(String)` and `Student(String, int)` gives you two constructors: `new Student("Meera")` matches the first and stores year `1`, while `new Student("Rahul", 3)` matches the second, with the compiler choosing based on the arguments passed. Using a boolean flag inside a single constructor to switch behavior would be the same mistake as putting a flag inside `fee`.

Notice that both constructor bodies in this chapter assign `name` and `year`. That repetition is intentional for now; in the next chapter (The this Keyword), you will learn how `this(...)` lets one constructor call another so assignments live in one place. We also keep parameter names as `studentName` and `studentYear` here so they do not shadow the fields.

| | Constructor | Method |
| --- | --- | --- |
| What it is | The block `new` runs to start the fields | A block you call later by name |
| Syntax | `Student(String studentName, int studentMarks)` with no return type | `String line()` or `void rename(String incoming)` |
| When to use | Values the object must have at birth | Work that happens after the object exists |
| Performance or memory | Once per `new` | Every call |
| Common pitfall | `void` in front turns it into a method the `new` ignores, and your own constructor deletes the empty default | Expecting a method to run just because you wrote `new` |

Which one should you pick? Starting values belong in the constructor so an incomplete object cannot escape into the program, while later updates like `rename` belong in methods. Avoid using a constructor to print reports the caller did not ask for, aside from the single `ready` line in our first example that demonstrates execution order.

While a constructor can call other methods, those methods run before the object is fully constructed. Keeping the constructor body limited to field assignments ensures nothing runs on a half-initialized object, and any fields you leave unassigned keep their normal defaults (`0`, `false`, or `null`).

## Example

Here a constructor sets both fields and prints `"ready"` before `main` moves on. Guess the order of the two output lines.

```java NewStudent.java run
public class NewStudent {
    public static void main(String[] args) {
        // the constructor finishes before main uses the object
        Student meera = new Student("Meera", 86);
        System.out.println(meera.line());
    }
}

class Student {
    String name;
    int marks;

    Student(String studentName, int studentMarks) {
        name = studentName;
        marks = studentMarks;
        System.out.println("ready");
    }

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
ready
Meera 86
```

`new` invokes the constructor first, storing `"Meera"` and `86` and printing `"ready"` before returning the reference to `meera`. Then `meera.line()` reads those stored fields. Notice that `new Student()` no longer compiles here because writing a custom constructor removed the compiler's empty default.

Next, two overloaded constructors handle one argument (defaulting `year` to `1`) or two arguments. Guess the output lines.

```java TwoGates.java run
public class TwoGates {
    public static void main(String[] args) {
        // one name sets year 1; two arguments set the year you pass
        Student meera = new Student("Meera");
        Student rahul = new Student("Rahul", 3);
        System.out.println(meera.line());
        System.out.println(rahul.line());
    }
}

class Student {
    String name;
    int year;

    Student(String studentName) {
        name = studentName;
        year = 1;
    }

    Student(String studentName, int studentYear) {
        name = studentName;
        year = studentYear;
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

The compiler chooses which constructor runs based on the argument count at `new` (in the next chapter, `this(...)` will remove the repeated `name = ...` assignment).

### Try it yourself

You add `Student(String studentName, int studentMarks)` and then write `new Student()`. What happens, and what is the smallest fix that still sets a name?

:::answer
`new Student()` fails to compile because adding your own constructor removed the compiler's automatic empty constructor. The smallest fix is either passing both arguments (`new Student("Meera", 0)`) or adding a second one-argument constructor that takes the name and sets a default for marks.
:::

## Common mistakes

- Putting `void` or `int` in front of a constructor: that turns it into a regular method that `new` will never call.
- Expecting `new Student()` to keep compiling after you write a constructor with parameters.
- Assigning fields in `main` after `new` and calling that a constructor: a constructor has the exact class name and runs automatically on `new`.
- Copying assignments across overloaded constructors instead of chaining with `this(...)` (covered next).
- Naming parameters `name` and `marks` and writing `name = name;`, which leaves the fields at their defaults.
- Doing heavy work or calling methods in a constructor that assume all fields are already initialized.

## Summary

- **Runs on `new`:** A constructor sets starting fields and finishes before `new` returns the object reference.
- **No return type:** Adding a return type (even `void`) turns a constructor into a regular method ignored by `new`.
- **Default disappears:** The compiler generates an empty constructor only when you write no constructors at all.
- **Overloading:** Multiple constructors with different parameter lists let callers initialize objects in different ways.
- **Parameter names:** Using distinct names like `studentName` avoids shadowing the field (until you learn `this`).

Next, you will learn **`this`**, which refers to the current object and lets one constructor call another via `this(...)`.

## Practice

1. A class has only `Student(String studentName, int studentMarks)`. What does `new Student("Meera", 86)` print if the constructor prints `ready` and `main` then prints `line()`, and why is `ready` first?

:::answer
It prints `ready` first and `Meera 86` second. `new` finishes running the entire constructor before returning the object reference to `main`, so the constructor's print happens before `main` calls `line()`.
:::

2. `Student(String studentName)` sets `year` to `1`, and `Student(String studentName, int studentYear)` stores the passed year. What do `new Student("Meera")` and `new Student("Rahul", 3)` store in `year`?

:::answer
Meera's `year` is `1` (from the one-argument constructor) and Rahul's `year` is `3` (from the two-argument constructor)—chosen by the compiler from the argument count without needing any boolean flag.
:::

## Interview Q&A

:::qa
How is a constructor different from a method?
---
A constructor has the exact same name as the class, has no return type (not even `void`), and runs automatically on `new` to initialize fields. A method has a return type (including `void`) and is called explicitly later—putting `void` on `Student(...)` turns it into a method that `new` ignores.
:::

:::qa
When does the default constructor disappear?
---
The compiler provides a public zero-argument constructor only when you write **no** constructors at all. The moment you define any constructor of your own, that default disappears and `new Student()` fails to compile unless you also write a zero-argument constructor yourself.
:::

:::qa
Can constructors be overloaded, and how does Java choose?
---
Yes—just like methods, a class can have multiple constructors with different parameter lists (e.g., `Student(String)` and `Student(String, int)`), and the compiler picks the matching one at compile time from the arguments passed to `new`.
:::

:::qa
Why shouldn't you write name = name without this?
---
When a parameter and a field share the same name `name`, writing `name = name;` assigns the parameter to itself and leaves the object's field at its default (`null`). Until you use `this.name = name;`, giving the parameter a distinct name like `studentName` keeps the field assignment unambiguous.
:::

:::qa
Why not just set fields in main after an empty new?
---
An empty `new` lets a half-initialized object (`marks == 0`, `name == null`) escape into the program, where a forgotten assignment makes `0` look like a real score. A constructor enforces starting values at the moment the object is created.
:::
