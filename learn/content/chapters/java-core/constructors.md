---
title: Constructors
slug: constructors
section: java-core
description: Constructor new par automatic chalta hai fields initialize karne ke liye—iska naam class jaisa hota hai, koi return type nahi hota, aur likhne par empty default hat jaata hai.
tags: [constructor, new, overloading]
template: concept
---

## Why it matters

Blank object bana kar baad mein fields bharne se half-initialized objects ka risk rehta hai—ek bhoola assignment `0` ko asli score dikha deta hai ya `null` crash kar deta hai. **Constructor** creation ke waqt hi valid starting state pakki karta hai.

Asli job mein yeh yahan dikhega: domain objects (jaise `orderId` ke saath `Order`) bina required fields ke kabhi na ban sakein, aur interviews mein constructor rules samjhana.

## Definition

**Constructor** ek special initialization block hai jo `new` ke object banate waqt automatic chalta hai.
- Iska naam **exact class name** jaisa hota hai aur **koi return type nahi hota** (`void` bhi nahi).
- `new` caller ko object reference lautane se pehle yeh poora chal chuka hota hai.

## How it works

### 1. Constructor vs Method aur Default Constructor

Aage `void` lagane (`void Student(...)`) se woh ek normal method ban jaata hai jise `new` ignore karta hai.

Compiler zero-argument constructor **sirf tab banata hai jab aapne koi constructor na likha ho**. Jaise hi aap apna ek constructor likhte ho, empty default gayab ho jaata hai—isliye `new Student()` compile nahi hota jab tak aap khud zero-arg constructor na likho.

| | Constructor | Method |
| --- | --- | --- |
| Kaam | `new` chalte hi fields initialize karna | Object banne ke baad call hone wala behavior |
| Return type | Koi nahi (`void` bhi nahi) | Zaroori (`void`, `int`, `String`, etc.) |
| Naam | Class name se exact match | Koi bhi valid method name |
| Common pitfall | `void` lagane se method ban jaana; custom ctor se default hatna | `new` par method chalne ki ummeed |

### 2. Constructor Overloading

Methods ki tarah constructors bhi alag parameter lists ke saath **overload** ho sakte hain (jaise `Student(String)` aur `Student(String, int)`). Compiler compile time par sahi constructor chunta hai. (`this(...)` se chaining agle chapter mein aayegi.)

## Example

Pehle ek constructor chalao jo dono fields set kare aur `new` return hone se pehle `"ready"` print kare.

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

- `"ready"` pehle print hota hai kyunki `new` ke `meera` lautane se pehle constructor poora chalta hai.

Ab constructors overload karo taaki 1 argument `year` ko `1` set kare aur 2 arguments explicit `year` lein.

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

- Argument count compile time par `Student(String)` ya `Student(String, int)` select karta hai.

### Khud try karo

Aap `Student(String studentName, int studentMarks)` add karte ho aur phir `new Student()` likhte ho. Kya hoga, aur kaise fix karoge?

:::answer
`new Student()` compile nahi hoga kyunki apna constructor likhne se compiler ka automatic zero-arg constructor hat gaya. Ya to required arguments pass karo (`new Student("Meera", 0)`) ya khud ek `Student()` constructor add karo.
:::

## Common mistakes

- **Constructor ke aage `void` lagana:** Woh ek normal method ban jaata hai jise `new` kabhi call nahi karta.
- **Parameterized constructor ke baad `new Student()` expect karna:** Koi bhi constructor likhne par compiler ka default hat jaata hai.
- **Fields shadow karna (`name = name;`):** Bina `this.` ke `studentName` jaise alag parameter names use karo.
- **Constructors mein heavy kaam karna:** Constructors ko field initialization tak rakho taaki half-built object par methods na chalein.

## Summary

- Constructor `new` par automatic chalta hai aur object reference lautane se pehle poora hota hai.
- Iska naam class name se exact match hona chahiye aur **koi return type nahi** (`void` bhi nahi) hona chahiye.
- Apna koi bhi constructor likhte hi compiler ka zero-arg default constructor hat jaata hai.
- Constructors ko alag parameter lists se overload kar sakte hain, jo compile time par choose hote hain.
- Alag parameter names use karo (`this` seekhne tak) taaki parameter khud ko assign na ho jaaye.

Aage aap **`this`** seekhoge, jo current object ko refer karta hai aur `this(...)` se ek constructor ko doosre se chain karne deta hai.

## Practice

1. Ek class mein `Student(String studentName)` (`year = 1`) aur `Student(String studentName, int studentYear)` hain. `new Student("Meera")` `year` ko kya set karega?

:::answer
Woh compile time par one-argument constructor `Student(String)` match karke `year` ko `1` set karega.
:::

## Interview Q&A

:::qa
Constructor aur method mein kya farak hai?
---
Constructor ka naam exact class name hota hai, koi return type nahi hota (`void` bhi nahi), aur woh `new` par fields initialize karne ke liye automatic chalta hai. Method ka return type hota hai aur use baad mein explicitly call karte hain.
:::

:::qa
Default constructor kab gayab hota hai?
---
Compiler zero-arg constructor sirf tab banata hai jab aapne koi constructor na likha ho. Koi bhi constructor likhne par woh hat jaata hai, isliye `new ClassName()` fail hota hai jab tak aap khud zero-arg constructor na likho.
:::

:::qa
Kya constructors overload ho sakte hain?
---
Haan. Ek class mein alag parameter lists ke saath multiple constructors ho sakte hain, aur compiler `new` mein diye arguments se matching constructor chunta hai.
:::

:::qa
Bina this ke constructor mein name = name kyun nahi likhna chahiye?
---
Agar parameter aur field dono ka naam `name` ho, to `name = name;` parameter ko khud par assign kar deta hai aur object ki field `null` reh jaati hai. `this.name = name;` ya `studentName` jaise alag naam use karo.
:::
