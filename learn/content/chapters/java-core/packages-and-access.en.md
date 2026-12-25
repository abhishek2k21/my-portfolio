---
title: Packages and Access
slug: packages-and-access
section: java-core
description: A package maps a namespace to folders. public, protected, package-private, and private control who can access a class or member.
tags: [package, access, private]
template: concept
---

## Why it matters

`private` protects fields inside one file, but real applications span dozens of packages and modules. Without package boundaries and access modifiers, a controller in `web` could reach directly into internal fields of `billing` or `auth`.

Where you'll see this in a real job: exposing a `public` service interface while keeping implementation classes and helper methods package-private inside their own package.

## Definition

A **package** is a folder-backed namespace (`package campus.library;` maps to `campus/library/`). **Access modifiers** control visibility across classes and packages:
- **`public`:** Visible everywhere (provided the class itself is also `public`).
- **`protected`:** Visible to the same package **and** subclasses in any package.
- **No modifier (package-private):** Visible only within the same package (do not write `default`).
- **`private`:** Visible only inside the declaring class.

## How it works

### 1. Package Names Match Folder Paths

Writing `package campus.library;` at the top of a file places the class in `campus/library/`, making its full name `campus.library.FolderName`. A `public` class must match its `.java` filename; non-public helper classes in the same file are visible only within that package.

Files without a `package` line land in the unnamed package—fine for tiny demos, but never for structured projects.

### 2. The Four Access Levels

| | `public` | `protected` | No modifier (package-private) | `private` |
| --- | --- | --- | --- | --- |
| Same class | Yes | Yes | Yes | Yes |
| Same package | Yes | Yes | Yes | No |
| Subclass (other package) | Yes | Yes | No | No |
| Other package (non-subclass) | Yes | No | No | No |
| Common pitfall | Making fields `public` for external reads | Thinking `protected` excludes same-package classes | Writing `default` keyword on fields | Expecting subclasses to read `private` fields |

Which one should you pick? Keep fields `private`, expose external APIs as `public` on a `public` class, use package-private for same-package helpers, and reserve `protected` for rare subclass hooks. Remember: if a class itself is package-private, other packages cannot reference it even if its methods are `public`.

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

### Try it yourself

`Wallet` is in `campus` and `balance` has no modifier. What happens if a class in `library` tries to print `card.balance`, and what is the proper fix?

:::answer
It fails to compile because package-private (`balance`) is only visible inside `campus`. Make `Wallet` a `public` class and expose a `public` getter method instead of making `balance` `public`.
:::

## Common mistakes

- **Mismatched folder and `package`:** Putting `package campus;` in a file outside a `campus/` folder fails to compile.
- **Writing `default` on a field:** Package-private access means omitting the modifier; `default` is only for interfaces and `switch`.
- **Misreading `protected`:** It grants access to the **entire same package** as well as subclasses in other packages—not subclasses alone.
- **Making a `public` method on a non-`public` class:** Other packages still cannot reference the class at all.

## Summary

- `package a.b;` maps to directory `a/b/` and namespaces every class inside it.
- `private` restricts access to the declaring class alone—not even subclasses can read it directly.
- Omitting a modifier makes a class or member package-private (visible only in the same package).
- `protected` allows access from the same package and from subclasses in any package.
- `public` opens access everywhere, as long as the enclosing class is also `public`.

Next, `Nested Classes` shows how helper classes can live inside another class—either tied to an outer instance or `static`—to keep closely related types together.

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
