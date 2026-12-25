---
title: this
slug: this-keyword
section: java-core
description: this us current object ko point karta hai jis par method ya constructor chal raha hai. this() constructor ki pehli line honi chahiye.
tags: [this, constructor, shadowing]
template: concept
---

## Why it matters

Constructor mein `name = name` likhne par code sahi lagta hai, lekin field `null` reh jaata hai kyunki parameter field ko shadow (chhupa) kar deta hai. `this.name = name` batata hai ki value us object ke field mein store karni hai jise `new` bana raha hai.

Asli job mein yeh yahan dikhega: DTOs, entity constructors, aur setters jahan parameter ke naam database columns (`userId`, `status`, `createdAt`) se match karte hain.

## Definition

**`this`** current object ka reference hai—woh specific instance jis par abhi method ya constructor chal raha hai.
- `this.field` current object ka field access karta hai (aur **shadowing** resolve karta hai).
- `this(...)` usi class ke doosre constructor ko call karke initialization logic reuse karta hai.
- `static` method ke andar `this` use nahi ho sakta kyunki uska koi instance nahi hota.

## How it works

### 1. Field Shadowing Resolve Karna

Jab parameter ya local variable ka naam field jaisa hota hai, to seedha naam parameter ko point karta hai:

```text
User(String email, int retries) {
    email = email;       // BUG: parameter khud ko assign hota hai; field null rehta hai
    this.email = email;  // FIX: parameter ki value object ke field mein jaati hai
}
```

- **Fields padhna:** Instance method ke andar, jab koi parameter naam na chhupa raha ho, to seedha `email` bhi `this.email` hi hota hai.
- **`this` pass karna:** `this` ek normal object reference hai, isliye aap ise helper ya `static` methods mein argument ki tarah bhej sakte ho (jaise `auditLogger.record(this)`).

### 2. `this(...)` se Constructor Chaining

Ek chhota constructor default values dekar `this(...)` se main constructor ko kaam forward kar sakta hai:

```text
Order(String id) {
    this(id, "PENDING"); // pehli line honi chahiye
}
```

- **First-line rule:** `this(...)` constructor ka sabse pehla statement hona chahiye. Isse pehle ek log line bhi likhne par code compile nahi hoga.
- **Single chain:** Ek constructor `this(...)` ko sirf ek baar call kar sakta hai, taaki saare field assignments ek hi jagah rahein.

### 3. `this.field` vs Parameter

| | `this.name` | Parameter `name` |
| --- | --- | --- |
| Kya hai | Current object ka field | Call mein aayi local copy |
| Typical usage | `this.name = name;` ki left side | Right side ya method arguments |
| Kab zaroori hai | Jab parameter field ko shadow kare | Caller ka input padhne ke liye |
| Common pitfall | `this.` bhool kar field ko `null` chhodna | Maanna ki seedha `name` ab bhi field hai |

Kaun sa use karein? Naam match hone par hamesha `this.field = field` likho; overloaded constructors mein logic share karne ke liye `this(...)` use karo.

## Example

Pehle, `this` constructor mein parameter shadowing solve karta hai.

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

- `this.name = name` right side ke parameter se padh kar left side ke object field mein likhta hai.

Agle example mein ek-argument constructor `this(name, 1)` se do-argument constructor ko call karta hai.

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

- `new Student("Meera")` `"Meera"` aur default `1` ko main constructor mein bhejta hai, jisse duplicate assignments nahi karne padte.

Aakhiri example mein instance method `this` ko ek `static` helper method mein pass karta hai.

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

- `meera.print()` mein `this` `meera` ko point karta hai aur use `label(Student card)` ko deta hai, jiska `static` hone ke kaaran apna koi `this` nahi hota.

### Khud try karo

Agar constructor `Student(String name) { name = name; }` likha ho aur aap `new Student("Meera")` call karo, to `name` field mein kya value hogi aur ek-token fix kya hai?

:::answer
Field `null` rahega kyunki dono taraf seedha `name` parameter ko point karta hai. Fix `this.name = name;` hai, jo parameter ki value object ke field mein store karta hai.
:::

## Common mistakes

- **Self-assignment (`name = name`):** Parameter khud ko assign hota hai aur field `null` ya `0` reh jaata hai.
- **`this(...)` se pehle code:** `this(...)` se upar log ya validation likhne par compile error aata hai.
- **`static` method mein `this`:** Compile nahi hota kyunki `static` methods class ke hote hain, kisi instance ke nahi.
- **`this` ko class samajhna:** `this` ek specific object instance ko point karta hai, shared class storage ko nahi.

## Summary

- `this` us current object ko point karta hai jis par instance method ya constructor chal raha hai.
- `this.field = field` shadowing solve karta hai jab parameter aur field ka naam ek ho.
- Instance method mein unshadowed field ka seedha naam bhi `this.field` hi hota hai.
- `this(...)` usi class ke doosre constructor ko call karta hai aur pehla statement hona chahiye.
- Aap `this` ko doosre methods (yahan tak ki `static` helpers) mein argument ki tarah pass kar sakte ho.

Aage `Static Members` chapter un fields aur methods ko cover karega jo kisi ek object ke bajay poori class ke hote hain.

## Practice

1. `Student(String name, int marks)` ke andar `this.name = name;` aur `this.marks = marks;` chalta hai. `new Student("Meera", 86)` ke liye `line()` kya print karega?

:::answer
Yeh `Meera 86` print karega. `this.name` aur `this.marks` object ke fields ko target karte hain aur right side ke names parameters se padhte hain.
:::

2. `Student(String name)` `this(name, 1)` se shuru hota hai. Agar aap `this(name, 1)` ke upar `System.out.println("init");` likh do to kya hoga?

:::answer
Code compile nahi hoga. Java mein `this(...)` constructor ka sabse pehla statement hona zaroori hai taaki delegated constructor pehle fields initialize kar sake.
:::

## Interview Q&A

:::qa
Java mein `this` kis taraf point karta hai?
---
`this` us current object instance ko point karta hai jis par abhi instance method ya constructor chal raha hai. `a.print()` par `this` `a` hota hai aur `b.print()` par `b`. `static` methods ka koi `this` nahi hota kyunki woh kisi instance se jude nahi hote.
:::

:::qa
`name = name` likhne par field `null` kyun reh jaata hai?
---
Jab parameter aur field ka naam ek hota hai, to parameter field ko shadow kar deta hai. `name = name` ke dono taraf parameter hi hota hai, isliye field apni default value (`null` ya `0`) par rehta hai. `this.name = name;` left side par field ko target karta hai.
:::

:::qa
`this(...)` constructor ka pehla statement kyun hona chahiye?
---
`this(...)` initialization ko usi class ke doosre constructor ko delegate karta hai. Java rule ke mutabik delegated constructor pehle chalna zaroori hai taaki baaki statements chalne se pehle fields set ho chuke hon.
:::

:::qa
`this` kab optional aur kab zaroori hota hai?
---
Jab koi parameter field ko shadow na kar raha ho, tab `this` optional hai (`name` aur `this.name` barabar hain). Jab parameter field ko chhupaye, `this(...)` se constructor chain karni ho, ya current object ko argument mein pass karna ho, tab `this` zaroori hai.
:::
