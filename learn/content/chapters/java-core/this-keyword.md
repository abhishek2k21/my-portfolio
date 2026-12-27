---
title: this
slug: this-keyword
section: java-core
description: this us current object ko point karta hai jis par method ya constructor chal raha hai. this() constructor ki pehli line honi chahiye.
tags: [this, constructor, shadowing]
template: concept
---

## Why it matters

Pichhle chapter mein humne parameter ka naam `studentName` rakh kar ek bug bacha liya tha. Par jaise hi aap `Student(String name)` likh kar andar `name = name;` likhte ho, code bina kisi error ke compile ho jaata hai—aur har naye `Student` ka `name` field `null` reh jaata hai.

Kyun? Kyunki constructor ke andar Java ko do `name` dikhte hain—ek parameter aur ek object ka field—aur parameter jeet jaata hai. Us object ko point karne ke liye jis par abhi kaam chal raha hai, Java aapko `this` deta hai.

## Definition

**`this`** ek keyword (receiver expression) hai jo har constructor aur instance method ke andar current object ko represent karta hai—yani woh specific instance jis par abhi constructor ya method chal raha hai. Yeh koi declared variable nahi hai, aur aap is par assignment nahi kar sakte (`this = other;` compile nahi hota).

Jab bhi aap `meera.print()` call karte ho, Java chupke se `meera` ko `this` bana kar `print()` mein bhej deta hai. Isi wajah se `this.name` `meera` ke field tak pahunchta hai, `this(...)` usi class ke doosre constructor ko kaam forward kar sakta hai, aur `static` methods mein `this` bilkul nahi chalta (kyunki unke paas koi object hota hi nahi).

## How it works

### `name = name` kyun fail hota hai aur `this.` shadowing kaise todta hai

Jab parameter ya local variable ka naam instance field jaisa hota hai, to woh field ko **shadow** (chhupa) kar deta hai. Us block ke andar seedha `name` likhne par Java hamesha parameter ko hi pakadta hai:

```java
User(String email, int retries) {
    email = email;       // parameter khud par hi copy hota hai; object ka field null rehta hai
    this.email = email;  // right side se parameter padh kar current object ke field mein rakhta hai
}
```

Agar koi parameter ya local variable naam na chhupa raha ho, to instance method ke andar seedha `email` likhna bhi `this.email` hi hota hai. Aur kyunki `this` ek normal object reference hai, aap `this` ko kisi doosre method mein argument ki tarah bhi bhej sakte ho—jaise `auditLogger.record(this)`.

### `this(...)` se constructor chaining

Maan lo aapki class mein ek full constructor `Student(String name, int year)` hai aur ek chhota constructor `Student(String name)` jo `year` ko `1` default karna chahta hai. Dono jagah same assignments likhne ke bajay, chhota constructor `this(name, 1);` likh kar kaam main constructor ko bhej sakta hai.

Bas ek pakka rule yaad rakho: `this(...)` constructor ka **sabse pehla statement** hona chahiye. Aap usse upar ek `System.out.println` bhi nahi likh sakte, kyunki Java chahta hai ki delegated constructor pehle object ko poora set up kare. Ek constructor mein `this(...)` sirf ek baar call ho sakta hai.

| | `this.name` | Parameter `name` |
| --- | --- | --- |
| Kis taraf point karta hai | Heap mein current object ka field | Stack par call mein aayi local value |
| Kahan likhte hain | `this.name = name;` ki left side | Right side ya method calculations mein |
| `this.` kab zaroori hai | Jab parameter ya local field ko shadow kare | Caller ka input padhne ke liye |
| Common pitfall | `this.` chhod kar field ko `null` chhodna | Maanna ki seedha `name` ab bhi field hai |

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

`this.name = name` right side ke parameter se `"Meera"` padh kar left side par `meera` object ke `name` field mein store karta hai.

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

`new Student("Meera")` ko trace karo: Java `Student(String)` mein aata hai, `this(name, 1)` se turant `Student(String, int)` par jump karta hai, ek hi jagah dono fields set karta hai, aur wapas laut aata hai.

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

Jab `meera.print()` chalta hai, `this` `meera` ko point karta hai, isliye `label(this)` wahi object reference `static` method `label` ko de deta hai—jiska apna koi `this` nahi hota.

### Khud try karo

Agar constructor `Student(String name) { name = name; }` likha ho aur aap `new Student("Meera")` call karo, to `name` field mein kya value hogi aur ek-token fix kya hai?

:::answer
Field `null` rahega kyunki dono taraf seedha `name` parameter ko point karta hai. Fix `this.name = name;` hai, jo parameter ki value object ke field mein store karta hai.
:::

## Common mistakes

- Constructor ya setter mein `name = name;` likh dena—yeh parameter ko khud par copy karta hai aur object ka field `null` ya `0` hi reh jaata hai.
- `this(...)` se pehle koi log ya validation line likh dena; `this(...)` line 1 par nahi hua to code compile nahi hoga.
- `static` method ke andar `this` use karne ki koshish karna—`static` methods class ke hote hain, kisi instance ke nahi, isliye wahan `this` ke paas point karne ke liye koi object nahi hota.
- `this` ko current object instance ke bajay poori class samajh lena.

## Summary

- `this` ek keyword (receiver expression) hai jo current object instance ko represent karta hai jis par constructor ya instance method chal raha hai; yeh koi declared variable nahi hai aur is par assignment nahi ho sakta.
- `this.field = field` parameter shadowing ko todta hai aur value object ke field mein likhta hai.
- Instance method ke andar unshadowed field ka seedha naam bhi `this.field` hi hota hai.
- `this(...)` usi class ke doosre constructor ko chain karta hai aur sabse pehla statement hona chahiye.
- Aap `this` ko doosre methods (yahan tak ki `static` helpers) mein argument ki tarah pass kar sakte ho.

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

### Interview me ye bolo:

- "`this` current object ko point karta hai aur jab parameter ka naam field jaisa ho tab `this.field = field` se shadowing solve karta hai."
- "`this(...)` se ek constructor doosre constructor ko chain karta hai taaki initialization aur validation ek hi jagah rahe."
- "`static` method kisi instance par nahi chalta, isliye uske andar `this` use karne par compile error aata hai."
