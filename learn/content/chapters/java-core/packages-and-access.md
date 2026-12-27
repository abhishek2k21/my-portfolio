---
title: Packages aur access
slug: packages-and-access
section: java-core
description: Package namespace ko folders se map karta hai. public, protected, package-private, aur private control karte hain ki class ya member kaun access kar sakta hai.
tags: [package, access, private]
template: concept
---

## Why it matters

`private` ek file ke andar fields ko bacha leta hai, jo tab tak kaafi lagta hai jab tak aapka program 50 lines ka hai. Ab socho ek asli project jisme 40 files hain: `web` controller, `billing` calculator, aur `auth` service. Agar har class seedhe `Wallet.balance` ya `User.passwordHash` ko chhoo sake, to `web` ki ek galti `billing` ka data kharab kar degi.

Aur yahan do cheezein aksar logon ko confuse karti hain: modifier na likhne par member `private` nahi banta balki package-private banta hai, aur `protected` ka matlab sirf subclasses nahi hota. Ek baar aap dekh lo ki Java packages ko folders se kaise jodta hai aur compile time par visibility kaise check hoti hai, to yeh poori picture clear ho jayegi.

## Definition

**Package** Java mein ek folder-backed namespace hai—file ke top par `package campus.library;` likhne se classes ka poora naam `campus.library.FolderName` banta hai, aur unki compiled `.class` files ko classpath root ke neeche matching `campus/library/` folder mein hona chahiye. **Access modifiers** (`public`, `protected`, bina modifier ke package-private, aur `private`) woh rules hain jo decide karte hain ki kaun si class ya package kisi class, field, ya method ko dekh aur call kar sakti hai.

## How it works

### Package names folder paths se kyun match hote hain

Jab JVM ko `campus.library.Book` chahiye hoti hai, to woh har classpath root ke neeche `campus/library/Book.class` dhoondhti hai. Isliye compiled `.class` file package se match karte folder mein honi chahiye; `javac -d out` yeh package folders khud bana deta hai. `.java` source ko bhi matching `campus/library/` folder mein rakhna ek strong convention hai (build tools yahi expect karte hain), par single file ke liye compiler ise zaroori nahi maanta. Packages ki wajah se do alag teams bina clash ke apni-apni `Book` class (`campus.library.Book` aur `campus.store.Book`) rakh sakti hain.

Ek file mein zyada se zyada ek `public` class ho sakti hai, aur uska naam file ke naam se match hona chahiye (`public class FolderName` ke liye `FolderName.java`). Usi file ki baaki non-public helper classes sirf usi package mein dikhti hain. Bina `package` line wali files unnamed package mein jaati hain—chhote tests ke liye theek, par real projects ke liye nahi.

### Chaar visibility boundaries ko trace karna

Java ke chaar access levels ko chaar gheron ki tarah samjho, sabse khule se sabse tight tak:

| | `public` | `protected` | Koi modifier nahi (package-private) | `private` |
| --- | --- | --- | --- | --- |
| Same top-level class (nested classes samet) | Haan | Haan | Haan | Haan |
| Same package | Haan | Haan | Haan | Nahi |
| Subclass (doosra package) | Haan | Haan (sirf `this`/`super` ya apne subclass-type reference se) | Nahi | Nahi |
| Doosra package (non-subclass) | Haan | Nahi | Nahi | Nahi |
| Common pitfall | Mutable fields ko `public` rakhna | Sochna ki `protected` same-package ko rokta hai | Field par `default` likhna | Subclasses se `private` field padhne ki ummeed |

Ab dekho teen baatein jahan 90% log galti karte hain:
- Pehli, `protected` package-private se **zyada khula** hai, kam nahi. Same package ki har class `protected` member ko padh sakti hai—chahe woh subclass na ho—aur doosre packages ki subclasses bhi inheritance se use kar sakti hain.
- Doosri, package ke bahar subclass inherited `protected` member ko sirf `this`, `super`, ya apne (subclass) type ke reference se use kar sakti hai—parent-type reference se nahi:

```java
// File: campus/desk/Clerk.java (doosra package)
// maan lo campus.Wallet public class hai jismein protected int marks hai
package campus.desk;

public class Clerk extends campus.Wallet {
    int check(Clerk other, campus.Wallet any) {
        int a = this.marks;   // OK: apna object
        int b = other.marks;  // OK: Clerk type ka reference
        // int c = any.marks; // compile error: parent-type reference
        return a + b;
    }
}
```

- Teesri, member ki visibility class ki visibility se upar nahi jaati. Agar `Book` par `public` nahi hai, to doosra package `Book` ka naam bhi nahi le sakta, chahe `title()` method `public` hi kyun na ho.

Real code mein fields ko `private` rakho, bahar dene wali APIs ko `public` class par `public` banao, same-package helpers ko package-private chhodo, aur `protected` ko rare subclass hooks ke liye bacha kar rakho.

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

Doosre package se `Book` use karne ke liye `Book` ko `public` banao aur caller file ke top par `import campus.library.Book;` likho:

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

### Khud try karo

`Wallet` `campus` mein hai aur `balance` par koi modifier nahi hai. Agar `library` package ki class `card.balance` print kare to kya hoga, aur sahi fix kya hai?

:::answer
Compile nahi hoga kyunki package-private (`balance`) sirf `campus` mein visible hai. `balance` ko `public` karne ke bajay `Wallet` ko `public` class banao aur ek `public` getter method expose karo.
:::

## Common mistakes

- `package campus;` wali class ki compiled file ko classpath root ke neeche `campus/` folder ke bahar rakhna, jisse `java campus.AccessDesk` class dhoondh nahi paata—`javac -d out` se compile karo taaki package folders apne aap ban jaayein.
- Package-private dikhane ke liye field ya method par `default` keyword likhna; Java mein `default` sirf interfaces aur `switch` ke liye hota hai, package-private ke liye kuch nahi likhte.
- Yeh maan lena ki `protected` ka matlab "sirf subclasses" hai—jabki same package ki har class bhi use access kar sakti hai.
- Non-`public` class ke andar `public` method banana aur sochna ki doosre packages use call kar payenge.

## Summary

- `package a.b;` har class ko namespace deta hai, aur uski compiled classes classpath root ke neeche `a/b/` mein rehti hain.
- `private` access ko top-level class ki body tak limit karta hai, uski nested classes samet—subclasses ise seedhe nahi padh saktin.
- Modifier chhodne se class ya member package-private banta hai (sirf same package mein visible).
- `protected` same package aur doosre packages ki subclasses ko access deta hai (`this`/`super` ya unke apne subclass-type reference ke through).
- `public` har jagah access deta hai, basharte enclosing class bhi `public` ho.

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
`public` (koi bhi package), `protected` (same package + kisi bhi package mein subclasses), no modifier / package-private (sirf same package), aur `private` (sirf top-level class ki body ke andar, nested classes samet).
:::

:::qa
Kya `protected` ka matlab "sirf subclasses" hota hai?
---
Nahi. `protected` same package ki **saari** classes ko aur doosre packages ki subclasses ko access deta hai. Sirf doosre packages ki non-subclasses ko roka jaata hai. Ek catch: doosre package ki subclass inherited member ko sirf `this`, `super`, ya apne subclass-type reference se use kar sakti hai, parent-type reference se nahi.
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

### Interview me ye bolo:

- "Java mein narrow se wide char access levels hain: `private`, package-private (koi keyword nahi), `protected`, aur `public`."
- "Modifier na likhne par member `public` nahi balki package-private hota hai, aur `protected` same package ke saath bahar ke subclasses ko bhi milta hai."
- "`private` members usi exact class ke doosre instances aur nested classes ke andar accessible hote hain."
