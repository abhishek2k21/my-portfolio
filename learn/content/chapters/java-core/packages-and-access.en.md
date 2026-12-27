---
title: Packages and Access
slug: packages-and-access
section: java-core
description: A package maps a namespace to folders. public, protected, package-private, and private control who can access a class or member.
tags: [package, access, private]
template: concept
---

## Why it matters

`private` protects a field inside one file, which feels enough when your entire program is fifty lines long. Now picture a real codebase with forty files: a `web` controller, a `billing` calculator, and an `auth` service. If every class can reach straight into `Wallet.balance` or `User.passwordHash`, one careless line in `web` silently corrupts `billing` state.

Even worse, Java has a subtle trap that surprises almost everyone at first: if you omit an access modifier, you do not get `private`—you get package-private, and if you write `protected`, you are not restricting access to subclasses alone. Once you see how Java ties packages to folders and checks visibility at compile time, those boundaries become crystal clear.

## Definition

A **package** is a folder-backed namespace in Java—declaring `package campus.library;` at the top of a file places its classes inside the `campus/library/` directory and gives them a full name like `campus.library.FolderName`. **Access modifiers** (`public`, `protected`, no modifier for package-private, and `private`) are the visibility rules that decide which classes and packages are allowed to see or call a class, field, or method.

## How it works

### Why package names mirror your folder tree

When the compiler sees `package campus.library;`, it expects that `.java` file to live in a matching `campus/library/` folder. Why? Because the JVM locates classes on disk using that exact path, and two teams can both have a `Book` class (`campus.library.Book` vs `campus.store.Book`) without colliding.

Inside a file, at most one class can be `public`, and its name must match the filename (`FolderName.java` for `public class FolderName`). Any extra helper classes in that same file without `public` stay visible only inside that package. Files with no `package` declaration at all fall into the unnamed default package—fine for quick scratchpad tests, never for real projects.

### Tracing the four visibility boundaries

Think of Java's four access levels as concentric rings, from widest to narrowest:

| | `public` | `protected` | No modifier (package-private) | `private` |
| --- | --- | --- | --- | --- |
| Same class | Yes | Yes | Yes | Yes |
| Same package | Yes | Yes | Yes | No |
| Subclass (other package) | Yes | Yes | No | No |
| Other package (non-subclass) | Yes | No | No | No |
| Common pitfall | Exposing mutable fields as `public` | Assuming `protected` blocks same-package classes | Typing `default` on a field | Expecting subclasses to read `private` fields |

Two rules catch people off guard here:
- First, `protected` is **wider** than package-private, not narrower. Every class in the same package can read a `protected` member—even if it does not extend your class—plus subclasses in other packages can reach it through inheritance.
- Second, member visibility never overrides class visibility. If `Book` has no `public` modifier, a class in another package cannot even name `Book`, let alone call `book.title()`, even though `title()` itself is `public`.

In practice, keep fields `private`, expose your external API on `public` classes with `public` methods, leave internal helpers package-private so other packages cannot depend on them, and save `protected` for intentional subclass hooks.

## Example

First, classes in `campus` demonstrate `private`, package-private (`balance`), `protected` (`marks`), and `public` (`label()`).

```java AccessDesk.java run
package campus;

public class AccessDesk {
    public static void main(String[] args) {
        // same package can read the unmarked field; private stays inside
        Wallet card = new Wallet(80);
        System.out.println(card.balance);
        System.out.println(card.label());
        Staff staff = new Staff(70);
        System.out.println(staff.marksFromChild());
        System.out.println(staff.balance);
    }
}

class Wallet {
    private int secret = 5;
    int balance;
    protected int marks;

    public Wallet(int opening) {
        balance = opening;
        marks = opening;
    }

    public String label() {
        return "secret " + secret;
    }
}

class Staff extends Wallet {
    public Staff(int opening) {
        super(opening);
    }

    public int marksFromChild() {
        return marks;
    }
}
```

**Expected output**

```output
80
secret 5
70
70
```

- `AccessDesk` reads `card.balance` (package-private), `Staff` reads `marks` (`protected`), and only `Wallet.label()` reads `secret` (`private`).

Next, `package campus.library;` maps to nested folders `campus/library/`, with `Book.title()` exposed as `public`.

```java FolderName.java run
package campus.library;

public class FolderName {
    public static void main(String[] args) {
        // campus.library is the folders campus and library
        System.out.println("campus.library");
        Book book = new Book("Java");
        System.out.println(book.title());
    }
}

class Book {
    private String name;

    Book(String name) {
        this.name = name;
    }

    public String title() {
        return name;
    }
}
```

**Expected output**

```output
campus.library
Java
```

- Because `Book` has no `public` modifier, only classes inside `campus.library` can reference `Book`—even though `title()` is `public`.

To use `Book` from a **second package**, make `Book` `public` and add `import campus.library.Book;` at the top of the file in the other package:

```java
// File: campus/library/Book.java
package campus.library;

public class Book {
    public String title() { return "Java"; }
}

// File: campus/desk/DeskApp.java
package campus.desk;

import campus.library.Book;

public class DeskApp {
    public static void main(String[] args) {
        System.out.println(new Book().title());
    }
}
```

### Try it yourself

`Wallet` is in `campus` and `balance` has no modifier. What happens if a class in `library` tries to print `card.balance`, and what is the proper fix?

:::answer
It fails to compile because package-private (`balance`) is only visible inside `campus`. Make `Wallet` a `public` class and expose a `public` getter method instead of making `balance` `public`.
:::

## Common mistakes

- Putting `package campus;` at the top of a file that does not sit inside a `campus/` folder, which fails compilation or class loading.
- Writing the keyword `default` on a field or method to mean package-private; Java only uses `default` in interfaces and `switch`, while package-private means writing no modifier at all.
- Assuming `protected` means "only subclasses"—in reality, every class in the same package can access it too.
- Marking a method `public` on a non-`public` class and wondering why another package still cannot call it.

## Summary

- `package a.b;` maps to directory `a/b/` and namespaces every class inside it.
- `private` restricts access to the declaring class alone—not even subclasses can read it directly.
- Omitting a modifier makes a class or member package-private (visible only in the same package).
- `protected` allows access from the same package and from subclasses in any package.
- `public` opens access everywhere, as long as the enclosing class is also `public`.

## Practice

1. In `campus`, `Wallet.balance` has no modifier and `secret` is `private`. `AccessDesk` (also in `campus`) prints `card.balance` and `card.label()`. What prints for `opening = 80` and `secret = 5`?

:::answer
`80` and `secret 5`. `AccessDesk` can read package-private `balance`, while `label()` runs inside `Wallet` to read `private` `secret`.
:::

2. `marks` is `protected` on `Wallet`, and `Staff extends Wallet` returns `marks` from `marksFromChild()`. What does it return for `opening = 70`, and could a non-subclass in another package read `marks`?

:::answer
It returns `70`. A non-subclass in another package cannot read `marks`; `protected` only allows the same package and subclasses in other packages.
:::

## Interview Q&A

:::qa
What are the four access modifiers in Java from widest to strictest?
---
`public` (any package), `protected` (same package + subclasses in any package), no modifier / package-private (same package only), and `private` (declaring class only).
:::

:::qa
Does `protected` mean "subclasses only"?
---
No. `protected` grants access to **all** classes in the same package as well as subclasses in other packages. Only non-subclasses in different packages are excluded.
:::

:::qa
Can another package call a `public` method on a package-private class?
---
No. Both the class and the member must be accessible; if the class lacks `public`, other packages cannot reference it at all.
:::

:::qa
Why keep a field `private` and expose a `public` getter instead of making the field `public`?
---
A `public` field lets any package overwrite it directly, bypassing validation. A `public` getter lets external packages read the value safely while keeping writes controlled.
:::

### Interview me ye bolo:

- "Java's four access levels from narrowest to widest are `private`, package-private (no keyword), `protected`, and `public`."
- "Omitting an access modifier makes a member package-private, NOT `public`, and `protected` also grants access to same-package classes plus subclasses outside the package."
- "Nested classes and other instances of the exact same class can access `private` members of that class."
