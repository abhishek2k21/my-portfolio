---
title: Packages aur access
slug: packages-and-access
section: java-core
description: Package namespace ko folders se map karta hai. public, protected, package-private, aur private control karte hain ki class ya member kaun access kar sakta hai.
tags: [package, access, private]
template: concept
---

## Why it matters

`private` ek file ke andar fields ko bachata hai, lekin asli applications kai packages aur modules mein faili hoti hain. Package boundaries aur access modifiers ke bina `web` ka controller seedhe `billing` ya `auth` ke internal fields chhoo sakta hai.

Asli job mein yeh yahan dikhega: `public` service interface expose karna jabki implementation classes aur helpers apne hi package mein package-private rehte hain.

## Definition

**Package** ek folder-backed namespace hai (`package campus.library;` ka matlab `campus/library/`). **Access modifiers** classes aur packages ke beech visibility control karte hain:
- **`public`:** Har jagah visible (basharte class khud bhi `public` ho).
- **`protected`:** Same package **aur** kisi bhi package ki subclasses ko visible.
- **Koi modifier nahi (package-private):** Sirf same package mein visible (`default` keyword mat likho).
- **`private`:** Sirf declaring class ke andar visible.

## How it works

### 1. Package Names Folder Paths Se Match Hote Hain

File ke top par `package campus.library;` likhne se class `campus/library/` mein hoti hai aur uska poora naam `campus.library.FolderName` banta hai. `public` class ka naam `.java` file se match hona zaroori hai; usi file ki non-public helper classes sirf usi package mein dikhti hain.

Bina `package` line wali files unnamed package mein jaati hain—chhote demos ke liye theek, par structured projects ke liye nahi.

### 2. Chaar Access Levels

| | `public` | `protected` | Koi modifier nahi (package-private) | `private` |
| --- | --- | --- | --- | --- |
| Same class | Haan | Haan | Haan | Haan |
| Same package | Haan | Haan | Haan | Nahi |
| Subclass (doosra package) | Haan | Haan | Nahi | Nahi |
| Doosra package (non-subclass) | Haan | Nahi | Nahi | Nahi |
| Common pitfall | External reads ke liye fields `public` karna | Maanna ki `protected` same-package classes ko rokta hai | Fields par `default` keyword likhna | Subclasses se `private` fields padhne ki ummeed |

Kaun sa chunein? Fields ko `private` rakho, external APIs ko `public` class par `public` banao, same-package helpers ke liye package-private use karo, aur `protected` rare subclass hooks ke liye rakho. Yaad rakho: agar class khud package-private hai, to doosre packages use reference nahi kar sakte chahe uske methods `public` hon.

## Example

Pehle, `campus` ki classes `private`, package-private (`balance`), `protected` (`marks`), aur `public` (`label()`) dikhati hain.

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

- `AccessDesk` `card.balance` (package-private) padhta hai, `Staff` `marks` (`protected`) padhta hai, aur sirf `Wallet.label()` `secret` (`private`) padhta hai.

Agle example mein `package campus.library;` nested folders `campus/library/` se map hota hai, aur `Book.title()` `public` hai.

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

- Kyunki `Book` par `public` nahi hai, sirf `campus.library` ki classes hi `Book` ko reference kar sakti hain—chahe `title()` `public` ho.

### Khud try karo

`Wallet` `campus` mein hai aur `balance` par koi modifier nahi hai. Agar `library` package ki class `card.balance` print kare to kya hoga, aur sahi fix kya hai?

:::answer
Compile nahi hoga kyunki package-private (`balance`) sirf `campus` mein visible hai. `balance` ko `public` karne ke bajay `Wallet` ko `public` class banao aur ek `public` getter method expose karo.
:::

## Common mistakes

- **Folder aur `package` mismatch:** `package campus;` wali file ko `campus/` folder ke bahar rakhne par compile nahi hota.
- **Field par `default` likhna:** Package-private ke liye modifier chhod diya jaata hai; `default` sirf interfaces aur `switch` ke liye hota hai.
- **`protected` ko galat samajhna:** Yeh doosre packages ki subclasses ke saath-saath **poore same package** ko bhi access deta hai.
- **Non-`public` class par `public` method:** Doosre packages phir bhi class ko reference nahi kar sakte.

## Summary

- `package a.b;` `a/b/` directory se map hota hai aur usmein har class ko namespace deta hai.
- `private` access ko sirf declaring class tak limit karta hai—subclasses bhi seedhe nahi padh saktin.
- Modifier chhodne se class ya member package-private banta hai (sirf same package mein visible).
- `protected` same package aur kisi bhi package ki subclasses ko access deta hai.
- `public` har jagah access deta hai, basharte enclosing class bhi `public` ho.

Aage `Nested Classes` dikhayega ki helper classes ko doosri class ke andar—outer instance se judi hui ya `static`—kaise rakhte hain.

## Practice

1. `campus` mein `Wallet.balance` par koi modifier nahi hai aur `secret` `private` hai. `AccessDesk` (bhi `campus` mein) `card.balance` aur `card.label()` print karta hai. `opening = 80` aur `secret = 5` ke liye kya print hoga?

:::answer
`80` aur `secret 5`. `AccessDesk` package-private `balance` padh sakta hai, jabki `label()` `Wallet` ke andar chal kar `private` `secret` padhta hai.
:::

2. `Wallet` par `marks` `protected` hai, aur `Staff extends Wallet` `marksFromChild()` se `marks` return karta hai. `opening = 70` par kya return hoga, aur kya doosre package ki non-subclass `marks` padh sakti hai?

:::answer
`70` return hoga. Doosre package ki non-subclass `marks` nahi padh sakti; `protected` sirf same package aur doosre packages ki subclasses ko allow karta hai.
:::

## Interview Q&A

:::qa
Java mein widest se strictest tak chaar access modifiers kaun se hain?
---
`public` (koi bhi package), `protected` (same package + kisi bhi package mein subclasses), no modifier / package-private (sirf same package), aur `private` (sirf declaring class).
:::

:::qa
Kya `protected` ka matlab "sirf subclasses" hota hai?
---
Nahi. `protected` same package ki **saari** classes ko aur doosre packages ki subclasses ko access deta hai. Sirf doosre packages ki non-subclasses ko roka jaata hai.
:::

:::qa
Kya doosra package package-private class par `public` method call kar sakta hai?
---
Nahi. Class aur member dono accessible hone chahiye; agar class `public` nahi hai to doosre packages use reference hi nahi kar sakte.
:::

:::qa
Field ko `public` karne ke bajay `private` rakh kar `public` getter kyun dein?
---
`public` field ko koi bhi package seedhe overwrite kar sakta hai, jisse validation bypass ho jaati hai. `public` getter value safely read karne deta hai jabki writes controlled rehte hain.
:::
