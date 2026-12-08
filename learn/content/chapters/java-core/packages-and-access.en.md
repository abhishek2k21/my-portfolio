---
title: Packages and Access
slug: packages-and-access
section: java-core
description: A package is the folder of the type. public, protected, package, and private decide who may use a member.
tags: [package, access, private]
template: concept
---

## Why it matters

A wallet with every field open lets the desk, the receipt printer, and a stray helper all write the balance. `private` stopped that inside one file. A real program is many files. The folder is the next boundary. A type in `campus` should not read a package-only field that lives in `library`, and a subclass in another folder may still need one protected hook. Interviewers want the four levels and the rule that the package name is the folder. Where you'll see this in a real job: a card type that other packages may construct, while the note count stays inside its own package.

## Definition

A package is the folder a type lives in, written as a dotted name. Access modifiers decide which other types may use a field or a method: `public`, `protected`, no modifier, or `private`.

Think of the library building. `public` is the front door. No modifier is the staff corridor, only people already in that wing. `protected` is the corridor plus a child office in another wing. `private` is the lockbox in one room.

Tiny example: in package `campus`, another class in that same package prints `card.balance` as `80`, and only `Wallet` itself can read `secret`.

## How it works

### The name is the folder

The first line `package campus;` means the file sits in a folder named `campus`, and the full name of the public type is `campus.AccessDesk`. A deeper name `package campus.library;` means the folders `campus/library`. The dots are folders, not a decoration. If the file is in the wrong folder, it does not compile. The class that is `public` must match the file name, which you already follow. Other classes in the same file have no `public` and are visible only inside the package.

You have been in the unnamed package until now, the files with no `package` line. That is a real package, the one with no name, and it is a poor place for a big program because every type shares it. Name the folder once the type is meant to be found.

### Four doors

`private` is the class only. `Staff` extends `Wallet` and still cannot read `secret`. A public method on `Wallet` can, and it returns the text. That is the encapsulation chapter, now stated as one of four levels.

No modifier is package access. People also call it default access. There is no keyword `default` for this. You simply write `int balance;`. Every type in `campus` can read it, including `AccessDesk` and `Staff`. A type in another package cannot. This chapter's runnable proof is the same package, because each program is one file and one package. The other-package use does not compile. Do not "fix" that by making the field public. The fix, when another package truly needs the number, is a public method.

`protected` is package access plus subclasses. `Staff` reads `marks` through `marksFromChild` even though `marks` is declared on `Wallet`. A subclass in another package could also read `marks`. A class in another package that does not extend `Wallet` could not. Same package, the sibling `AccessDesk` could read `marks` too, because protected includes the package. Do not hear "protected means subclasses only". It also means the package.

`public` is every package. `label` and the constructors used here are public so any caller who can see the type can call them. A public class is the type other packages may name. A class with no modifier is visible only in its package, so another package cannot mention `Wallet` at all, even to call a public method on it. The class door and the member door are two checks. Both must be open.

| | public | protected | no modifier | private |
| --- | --- | --- | --- | --- |
| What it is | Every package | This package, and subclasses | This package only | This class only |
| Syntax | `public int label()` | `protected int marks;` | `int balance;` | `private int secret;` |
| When to use | The action other code must call | A hook a child in another package must see | A helper shared inside one folder | Data and steps that stay in the class |
| Performance or memory | No extra cost | No extra cost | No extra cost | No extra cost |
| Common pitfall | Making the field public so a far class can cheat | Believing a non-subclass outside the package can read it | Expecting another folder to see it | Expecting a subclass to see it |

Which one should you pick? The field that holds the notes or the secret is `private`. The action another package calls is `public` on a `public` type. Package access is for types that already share the folder. `protected` is the rare hook for a child, not a softer public.

The library card's fields were private and the methods had no modifier, which meant "this package". That was enough while every class sat in one unnamed file. The moment a second package prints the slip, `slip` must be public and the card's class must be public. `titles` stays private.

## Example

Same package. Guess the four lines. `secret` is not printed by the other classes.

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

`balance` has no modifier, and `AccessDesk` is in `campus`, so the first line is 80. `label` is public and runs inside `Wallet`, so it may read `secret` and print `secret 5`. `Staff` reads `marks` because it is a subclass and `marks` is protected. The last line is `staff.balance`, again the same package. `staff.secret` does not compile, subclass or not. The fix is `label`, which already returns the secret in a form the outside is allowed to see.

A dotted package is two folders. The book title leaves through a public method.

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

The file lives in `campus/library`, matching the `package` line. `Book` has no `public`, so only this package can name it. `name` is private. `title` is public, and `FolderName` is in the same package, so the call is legal for both reasons. Another package could not write `Book` even though `title` is public, because the class itself is not public. The fix, when the book must be mentioned elsewhere, is `public class Book`.

Try it yourself. `Wallet` is in `campus`, `balance` has no modifier, and a class in package `library` tries to print `card.balance`. What happens, and what is the honest door?

:::answer
It does not compile. No modifier means this package only, and library is a different package. Making the field public would compile and would also let anyone write it. The honest door is a public method on a public Wallet that returns the number the other package is allowed to see, while the field stays private or package-private.
:::

## Common mistakes

- Writing `package campus;` and leaving the file in the top folder. The name and the folder must match.
- Hearing "default" and typing the keyword `default` on a field. Package access is the absence of a modifier.
- Believing `protected` is subclasses only. The same package can read it too.
- Making a field public because a far class needs one number. Add a method.
- Marking a method public on a class that is not public, then wondering why another package still cannot name the type.
- Leaving a big program in the unnamed package so every type can see every package-level member.

## Summary

- **The folder.** `package campus.library` is the path `campus/library`. The public type's full name includes it.
- **private.** Only the class. A subclass does not inherit the right to read it.
- **No modifier.** Only the same package. There is no keyword to write.
- **protected.** The package, and subclasses even in other packages.
- **public.** Every package, and only if the class itself is public can other packages mention the type.

Next, a failed borrow or a bad index becomes a value you can catch instead of a crash you only describe. That is an exception.

## Practice

1. In package `campus`, `Wallet.balance` has no modifier and `secret` is private. `AccessDesk` in `campus` prints `balance`, and `label` prints the secret. What are those two results for an opening of 80 and a secret of 5?

:::answer
balance prints 80 because AccessDesk is in the same package. label prints secret 5 because the method runs inside Wallet, where private is visible. AccessDesk cannot print secret directly. That call does not compile. The public method is the door.
:::

2. `marks` is protected on `Wallet`. `Staff extends Wallet` and returns `marks`. What does that return for an opening of 70, and would a class in another package that does not extend `Wallet` be allowed to read `marks`?

:::answer
It returns 70. The subclass may read protected marks, and this subclass is also in the same package. A class in another package that does not extend Wallet may not read marks. Protected is not a quieter public. The other package needs a subclass, or a public method.
:::

## Interview Q&A

:::qa
What is a package?
---
A package is the folder of the type, written with dots for each folder. package campus.library means the file is in campus/library, and the full name of a public class FolderName there is campus.library.FolderName. The package line and the folders must match or the file does not compile. Types with no package line share the unnamed package, which is fine for one example and a poor home for a real program.
:::

:::qa
What are the four access levels?
---
public is every package. protected is the same package and subclasses anywhere. No modifier is the same package only, and you do not write a keyword for it. private is the declaring class only, so a subclass cannot read a private field. The class itself also has an access level. A class that is not public cannot be named from another package, even to call a public method.
:::

:::qa
Does protected mean subclasses only?
---
No. Types in the same package can read a protected member even when they do not extend the class. Subclasses in other packages can also read it. A non-subclass in another package cannot. People hear protected as a mild private and then let the whole package in without meaning to, or they expect a far class to work and it does not compile. Say the rule as package plus subclasses.
:::

:::qa
Why keep a field private if another package needs the number?
---
A public field lets any package write it, which drops the rule the encapsulation chapter put in the method. A public method can return the number, check it, or refuse a change. The field stays private. Package access is the middle choice when only types in the same folder should see the member. The library card's shelf stays private. If a second package must print the slip, the method slip becomes public and the class becomes public.
:::

:::qa
Why did earlier chapters compile with no package line?
---
A file with no package line is in the unnamed package. Every example until now shared that one package, so package access and public access looked the same inside a single file. private was still real, which is why main could not read a private balance. The folder boundary shows up when a second package exists. This chapter is that boundary. The next chapter is what a method does when the operation fails.
:::
