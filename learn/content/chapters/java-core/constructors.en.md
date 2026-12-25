---
title: Constructors
slug: constructors
section: java-core
description: A constructor runs automatically on new to initialize fields—it has the class name, no return type, and removes the empty default once written.
tags: [constructor, new, overloading]
template: concept
---

## Why it matters

Creating a blank object and filling its fields later risks half-initialized objects—where a missed assignment leaves `0` looking like a real score or `null` crashing downstream. A **constructor** enforces valid starting state at creation time.

Where you'll see this in a real job: ensuring domain objects (like `Order` with an `orderId`) can never exist without their required fields, and explaining constructor rules in interviews.

## Definition

A **constructor** is a special initialization block that runs automatically when `new` creates an object.
- It must share the **exact class name** and have **no return type** (not even `void`).
- It finishes executing before `new` returns the object reference to the caller.

## How it works

### 1. Constructor vs Method & The Default Constructor

Adding `void` in front (`void Student(...)`) turns it into an ordinary method that `new` ignores.

The compiler generates a public zero-argument constructor **only when you write zero constructors**. The moment you define any constructor of your own, that empty default disappears—so `new Student()` stops compiling unless you explicitly define a zero-arg constructor too.

| | Constructor | Method |
| --- | --- | --- |
| Purpose | Initialize fields when `new` runs | Behavior called after object exists |
| Return type | None (not even `void`) | Required (`void`, `int`, `String`, etc.) |
| Name | Exact match to class name | Any valid method name |
| Common pitfall | Adding `void` turns it into a method; custom ctor deletes default | Expecting a method to run on `new` |

### 2. Constructor Overloading

Just like methods, constructors can be **overloaded** with different parameter lists (e.g., `Student(String)` and `Student(String, int)`). The compiler picks the matching constructor at compile time. (Chaining constructors with `this(...)` comes in the next chapter.)

## Example

First, run a constructor that initializes both fields and prints `"ready"` before `new` returns.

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

- `"ready"` prints first because the constructor completes before `new` returns `meera`.

Next, overload constructors so 1 argument defaults `year` to `1` while 2 arguments set `year` explicitly.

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

- Argument count selects `Student(String)` or `Student(String, int)` at compile time.

### Try it yourself

You add `Student(String studentName, int studentMarks)` and then write `new Student()`. What happens, and how do you fix it?

:::answer
`new Student()` fails to compile because adding your own constructor removed the compiler's automatic zero-arg constructor. Either pass the required arguments (`new Student("Meera", 0)`) or explicitly add a `Student()` constructor.
:::

## Common mistakes

- **Putting `void` before a constructor:** Turns it into a regular method that `new` never calls.
- **Expecting `new Student()` after adding a parameterized constructor:** The compiler's default disappears once you write any constructor.
- **Shadowing fields (`name = name;`):** Without `this.`, use distinct parameter names like `studentName`.
- **Doing heavy work in constructors:** Keep constructors focused on field initialization rather than calling overridable methods on half-built objects.

## Summary

- A constructor runs automatically on `new` and finishes before returning the object reference.
- It must match the class name exactly and have **no return type** (not even `void`).
- The compiler's zero-arg default constructor disappears as soon as you write any constructor of your own.
- Constructors can be overloaded with different parameter lists, chosen by argument types at compile time.
- Use distinct parameter names (until you learn `this`) so you don't accidentally assign a parameter to itself.

Next, you will learn **`this`**, which refers to the current object and lets one constructor chain to another via `this(...)`.

## Practice

1. A class defines `Student(String studentName)` (`year = 1`) and `Student(String studentName, int studentYear)`. What does `new Student("Meera")` set `year` to?

:::answer
It sets `year` to `1` by matching the one-argument constructor `Student(String)` at compile time.
:::

## Interview Q&A

:::qa
How is a constructor different from a method?
---
A constructor has the exact class name, has no return type (not even `void`), and runs automatically on `new` to initialize fields. A method has a return type and is called explicitly later.
:::

:::qa
When does the default constructor disappear?
---
The compiler generates a public zero-arg constructor only when you write no constructors at all. Defining any constructor removes it, so `new ClassName()` fails unless you write a zero-arg constructor yourself.
:::

:::qa
Can constructors be overloaded?
---
Yes. A class can define multiple constructors with different parameter lists, and the compiler selects the matching one based on the arguments passed to `new`.
:::

:::qa
Why shouldn't you write name = name in a constructor without this?
---
If the parameter and field share the same name `name`, `name = name;` assigns the parameter to itself and leaves the object's field at `null`. Use `this.name = name;` or a distinct parameter name like `studentName`.
:::
