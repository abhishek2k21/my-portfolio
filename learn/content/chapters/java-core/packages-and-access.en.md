---
title: Packages and Access
slug: packages-and-access
section: java-core
description: A package is the folder of the type. public, protected, package-private, and private decide who may use a member.
tags: [package, access, private]
template: concept
---

## Why it matters

If every field is left open, the desk, the receipt printer, and any stray helper can overwrite the balance. Marking fields `private` stopped that inside a single file, but a real program spans many files and folders. A package is that next boundary: a class in `campus` should not read a package-only field that lives in `library`, even if a subclass in another folder still needs one `protected` hook. Interviewers will ask you for all four access levels and the rule that the package name must match the folder path. Where you'll see this in a real job: a card class that other packages are allowed to construct, while its internal note count stays hidden inside its own package.

## Definition

A package is the folder a type lives in, with subfolders separated by dots. Access modifiers decide which other types are allowed to use a field or method. Java has four access levels: `public`, `protected`, no modifier (package-private), and `private`.

Tiny example: inside package `campus`, another class in that same package can print `card.balance` as `80`, whereas only `Wallet` itself can read `secret`.

## How it works

### The name is the folder

Writing `package campus;` on the first line means the file sits inside a folder named `campus`, so the full name of the public type is `campus.AccessDesk`. A nested name like `package campus.library;` maps directly to the folder path `campus/library`. Those dots represent actual directories, not decoration, and if the file is placed in the wrong folder, the code will not compile. As you already know, the `public` class must match the file name, while any other classes in that same file omit `public` and stay visible only inside the package.

Every example you wrote before this chapter lived in the unnamed package, which is where files with no `package` line end up. It is still a real package—just one without a name—and it is a poor place for a large program because every type shares it. Once a type is meant to be organized and found, give its folder a clear package name.

### Four doors

`private` restricts access to the declaring class alone. Even though `Staff` extends `Wallet`, it still cannot read `secret`, so a `public` method on `Wallet` must return the text instead. That is the same rule from the encapsulation chapter, now placed as the strictest of the four levels.

Leaving off a modifier gives package access, which people also call default access—though there is no `default` keyword to write. You simply declare `int balance;`, and every type in `campus` (including `AccessDesk` and `Staff`) can read it, while types in other packages cannot. Because each runnable example on this page is a single file in one package, we prove same-package access here; trying to read `balance` from another package would fail to compile. Never "fix" that error by making the field `public`; when another package truly needs the number, expose a `public` method instead.

`protected` grants package access plus access to subclasses. `Staff` can read `marks` inside `marksFromChild` because it extends `Wallet`, and a subclass sitting in a different package could read `marks` as well. A class in another package that does not extend `Wallet` cannot touch it, yet the sibling `AccessDesk` in the same package can read `marks` because `protected` includes the package. Do not confuse `protected` with "subclasses only"—it always opens the door to the entire current package too.

`public` opens access to every package. Both `label` and the constructors here are `public` so any caller that can see the type can call them. Keep in mind that the class itself has an access check too: a `public` class can be named by other packages, whereas a class with no modifier is visible only inside its own package. Another package cannot mention `Wallet` at all, even to call a `public` method on it, because both the class level and the member level must be open.

| | public | protected | no modifier | private |
| --- | --- | --- | --- | --- |
| What it is | Every package | This package, and subclasses | This package only | This class only |
| Syntax | `public int label()` | `protected int marks;` | `int balance;` | `private int secret;` |
| When to use | The action other code must call | A hook a child in another package must see | A helper shared inside one folder | Data and steps that stay in the class |
| Performance or memory | No extra cost | No extra cost | No extra cost | No extra cost |
| Common pitfall | Making the field public so a far class can cheat | Believing a non-subclass outside the package can read it | Expecting another folder to see it | Expecting a subclass to see it |

Which one should you pick? Keep fields holding balances or secrets `private`, and make the actions other packages call `public` on a `public` class. Use package access for helpers that already share a folder, and save `protected` for the rare hook meant for a subclass rather than treating it as a softer `public`.

In the library card example, the fields were `private` and the methods had no modifier, meaning "this package only." That worked fine while every class sat in one unnamed file, but the moment a second package needs to print the slip, both `slip` and the card class itself must become `public`, while `titles` stays `private`.

## Example

All classes in this file share the `campus` package. Predict the four output lines (notice `secret` is never accessed directly by `AccessDesk` or `Staff`).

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

Because `balance` has no modifier (package-private) and `AccessDesk` is in `campus`, `card.balance` and `staff.balance` both compile and print `80` and `70`. `label()` is `public` and runs inside `Wallet`, so it can read `private int secret` and return `"secret 5"`, whereas `staff.secret` would fail to compile even though `Staff` extends `Wallet`. `Staff` can read `marks` directly because `marks` is `protected`.

In the next example, a dotted package name maps to nested folders, and `Book.title()` is exposed through a `public` method.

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

The file sits in `campus/library`, matching `package campus.library;`. Because `Book` has no `public` modifier, only classes in `campus.library` can reference `Book`; another package could not use `Book` even though `title()` is `public`. Making `Book` accessible to other packages requires declaring `public class Book` (in `Book.java`).

Try it yourself. `Wallet` is in package `campus` and `balance` has no modifier. If a class in package `library` tries to print `card.balance`, what happens, and what is the proper fix?

:::answer
It fails to compile because package-private (`balance` with no modifier) is visible only within `campus`, not in `library`. Instead of making `balance` `public` (which would let any package overwrite it), make `Wallet` a `public` class and expose a `public` getter method while keeping the field `private` or package-private.
:::

## Common mistakes

- Writing `package campus;` while leaving the file in the root directory—the folder path must match the package name.
- Typing the `default` keyword on a field for default (package-private) access—package access means writing no access modifier at all.
- Assuming `protected` means "subclasses only"; classes in the same package can also access `protected` members.
- Making a field `public` just because another package needs to read it, instead of adding a `public` method.
- Marking a method `public` on a non-`public` class and wondering why other packages still cannot reference the type.
- Keeping a multi-file project in the unnamed package, which exposes every package-private member across the entire project.

## Summary

- **Folders match packages:** `package campus.library;` maps to `campus/library`, and the class's full name includes the package.
- **`private`:** Visible only inside the declaring class—not even subclasses can access it directly.
- **No modifier (package-private):** Visible only to classes in the same package; no keyword is written.
- **`protected`:** Visible to the same package and to subclasses in any package.
- **`public`:** Visible everywhere, provided the class itself is also declared `public`.

Next, you will learn how Exceptions turn failed operations—like bad input or an out-of-bounds index—into structured values you can throw and catch rather than silent crashes.

## Practice

1. In package `campus`, `Wallet.balance` has no modifier and `secret` is `private`. `AccessDesk` (also in `campus`) prints `card.balance` and `card.label()`. What are the two outputs for an opening balance of `80` and `secret` of `5`?

:::answer
`card.balance` prints `80` because `AccessDesk` is in the same package, and `card.label()` prints `secret 5` because `label()` runs inside `Wallet` where `secret` is visible. `AccessDesk` cannot access `card.secret` directly; that would fail to compile.
:::

2. `marks` is `protected` on `Wallet`, and `Staff extends Wallet` returns `marks` from `marksFromChild()`. What does it return for an opening of `70`, and could a non-subclass in another package read `marks`?

:::answer
It returns `70`, because `Staff` is a subclass of `Wallet` (and is also in the same package). A non-subclass in another package cannot read `marks`—`protected` grants access to the same package and to subclasses in other packages, not to unrelated external classes.
:::

## Interview Q&A

:::qa
What is a package in Java?
---
A package is a namespace that maps to a directory path, with dots separating subfolders—for example, `package campus.library;` corresponds to `campus/library` and gives `FolderName` the full name `campus.library.FolderName`. Files without a `package` declaration belong to the unnamed package, which works for small single-file demos but scales poorly for real applications.
:::

:::qa
What are the four access levels in Java?
---
From widest to strictest: `public` (accessible from any package), `protected` (same package plus subclasses in any package), no modifier / package-private (same package only), and `private` (declaring class only). A top-level class itself is either `public` or package-private—if a class is not `public`, other packages cannot reference it even to call its `public` methods.
:::

:::qa
Does `protected` mean "subclasses only"?
---
No. `protected` allows access from any class in the same package *as well as* subclasses in other packages. Only non-subclasses in different packages are blocked.
:::

:::qa
Why keep a field `private` if another package needs its value?
---
Making a field `public` lets any package both read and overwrite it, bypassing validation rules. Keeping the field `private` and exposing a `public` method lets you return the value safely (or validate/reject updates) without exposing the field itself.
:::

:::qa
Why did earlier single-file examples compile without a `package` line?
---
Files without a `package` declaration are placed in the unnamed package. Because all classes in a single file share that unnamed package, package-private and `public` behave the same there, while `private` still blocks access from other classes like `main`. Package boundaries matter as soon as code spans multiple packages.
:::
