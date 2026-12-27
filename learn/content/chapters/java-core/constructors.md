---
title: Constructors
slug: constructors
section: java-core
description: Constructor new par automatic chalta hai fields initialize karne ke liye—iska naam class jaisa hota hai, koi return type nahi hota, aur likhne par empty default hat jaata hai.
tags: [constructor, new, overloading]
template: concept
---

## Why it matters

Socho aapne `new Student()` se ek blank object banaya aur socha ki agli do lines mein `meera.name = "Meera"` aur `meera.marks = 86` set kar doge. Par agar kisi ne doosri line miss kar di, ya aadha-adhoora object kisi method ko pass kar diya to kya hoga? `marks` chup-chaap `0` reh jayega—jo asli zero number jaisa dikhega—aur `name` `null` reh kar aage `NullPointerException` de dega.

Humein ek aisa mechanism chahiye jo ensure kare ki koi bhi object apni zaroori starting values ke bina paida hi na ho sake. Yahi kaam constructors karte hain.

## Definition

**Constructor** class ke andar ek special initialization block hai jo `new` ke object banate hi automatic chalta hai.

Ise `new` ka setup gatekeeper samjho: iska naam **exact class jaisa** hota hai, iska **koi return type nahi hota** (`void` bhi nahi), aur `new` caller ko object ka reference lautaye usse pehle constructor poora chal chuka hota hai.

## How it works

### `new` par memory mein kya hota hai aur `void` sab kyun bigaadta hai

Jab aap `Student meera = new Student("Meera", 86);` likhte ho, to ek strict initialization order chalta hai:

1. Agar `Student` abhi tak initialize nahi hui hai, to JVM uske `static` field initializers aur `static` blocks ek baar chalata hai (class initialization par).
2. Har `new` par Java heap memory mein `Student` ke liye jagah banata hai aur default zero/`null` values (`name` ke liye `null`, `marks` ke liye `0`) rakhta hai, phir `super(...)` (parent constructor) chalta hai, phir instance field initializers aur instance initializer blocks order mein chalte hain, aur uske baad matching `Student(...)` constructor body chalti hai.
3. Constructor khatam hote hi `new` us heap address ko `meera` mein return kar deta hai.

Yahan ek bahut common galti hoti hai: agar aap galti se aage `void` laga do—`void Student(String studentName, int studentMarks)`—to Java koi error nahi deta. Woh ise ek normal method maan leta hai jiska naam class jaisa hai, aur `new` use poori tarah ignore kar deta hai.

### Compiler ka free default constructor kab gayab hota hai

Jab tak aap class mein ek bhi constructor nahi likhte, tab tak Java compiler peeche se ek khaali zero-argument constructor khud bana deta hai, isliye `new Student()` chal jaata hai. Is default constructor ka access modifier class ke access modifier jaisa hota hai: `public class` ko `public` default milta hai, aur package-private class ko package-private.

Par jaise hi aapne apna **ek bhi** constructor likh diya, woh free wala default gayab ho jaata hai. Uske baad `new Student()` compile hi nahi hoga jab tak aap khud ek zero-arg `Student()` constructor na likh do.

| | Constructor | Regular Method |
| --- | --- | --- |
| Kaam | `new` par fields initialize karna | Object banne ke baad koi action karna |
| Return type | Koi nahi (`void` bhi nahi) | Zaroori (`void`, `int`, `String`, etc.) |
| Naam | Class name se exact match | Koi bhi valid method name |
| Kab chalta hai | `new` par automatic | Jab aap explicitly call karo |

### Flexible object creation ke liye Constructor Overloading

Kai baar aap chahte ho ki `Student` sirf naam se ban jaaye (aur `year` apne aap `1` ho), aur kabhi naam aur `year` dono pass hon. Methods ki tarah aap ek class mein alag parameter lists wale multiple constructors likh sakte ho. Compiler `new Student(...)` ke arguments dekh kar compile time par hi sahi constructor chun leta hai. (Agle chapter mein aap `this(...)` se ek constructor ko doosre se chain karna seekhoge taaki assignments repeat na karne padein.)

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

Dhyan do `"ready"` pehle print hota hai kyunki `new` ke `meera` lautane se pehle constructor apna poora kaam khatam karta hai.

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

`"Meera"` pass karne par `Student(String)` chalta hai aur `"Rahul", 3` par `Student(String, int)`—yeh decision compile time par hi ho jaata hai.

Ab **copy constructor** dekho—ek object ke fields se naya independent object banane ka clean tareeka, taaki copy badalne par original na badle.

```java CopyStudent.java run
public class CopyStudent {
    public static void main(String[] args) {
        // copy constructor creates an independent object with the same initial state
        Member original = new Member("Meera", 2);
        Member copy = new Member(original);
        copy.year = 3;
        System.out.println(original.name + " " + original.year);
        System.out.println(copy.name + " " + copy.year);
    }
}

class Member {
    String name;
    int year;

    Member(String studentName, int studentYear) {
        name = studentName;
        year = studentYear;
    }

    Member(Member other) {
        name = other.name;
        year = other.year;
    }
}
```

**Expected output**

```output
Meera 2
Meera 3
```

Dhyan rahe: aisa copy constructor **shallow copy** karta hai. Yahan `name` ek immutable `String` hai aur `year` primitive hai, isliye yeh copy safe hai. Lekin agar `Member` mein koi mutable field hoti—jaise `int[]` array ya `List`—to `copy.list = other.list` sirf reference copy karta, aur dono objects ek hi array ya list share karte. Unhe truly independent banane ke liye un fields ki deep copy karni padti hai, jaise `scores = other.scores.clone();` ya `tags = new ArrayList<>(other.tags);`.

### Khud try karo

Aap `Student(String studentName, int studentMarks)` add karte ho aur phir `new Student()` likhte ho. Kya hoga, aur kaise fix karoge?

:::answer
`new Student()` compile nahi hoga kyunki apna constructor likhne se compiler ka automatic zero-arg constructor hat gaya. Ya to required arguments pass karo (`new Student("Meera", 0)`) ya khud ek `Student()` constructor add karo.
:::

## Common mistakes

- Constructor ke aage `void` laga dena—Java use normal method samajh leta hai, `new` use skip karta hai, aur aapke fields `0` ya `null` hi reh jaate hain.
- Parameterized constructor likhne ke baad `new Student()` call karna aur sochna ki compile kyun nahi ho raha; apna ek bhi constructor likhte hi compiler ka free default hat jaata hai.
- Parameter aur field ka naam same rakh kar `name = name;` likh dena, jisse parameter khud ko hi assign hota hai aur object ka field khaali rehta hai. `this` seekhne tak `studentName` jaise alag naam rakho.
- Constructor ke andar heavy kaam ya overridable methods call karna jab object abhi poori tarah bana hi na ho.
- Yeh maan lena ki copy constructor har cheez ki deep copy kar deta hai; array ya `List` jaisi mutable field assign karne par sirf reference copy hota hai, isliye deep-copy kiye bina dono objects use share karte hain.

## Summary

- Constructor `new` par automatic chalta hai aur reference lautane se pehle object ko initialize karta hai.
- Iska naam class name se exact match hona chahiye aur koi return type nahi (`void` bhi nahi) hota.
- Apna koi bhi constructor likhte hi compiler ka free zero-arg constructor gayab ho jaata hai.
- Alag parameter lists ke saath constructors overload ho sakte hain, jinhein compiler `new` ke arguments se chunta hai.
- `this` seekhne tak parameter names ko field names se alag rakho taaki shadowing na ho.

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
Compiler zero-arg constructor, jiska access modifier class jaisa hota hai, sirf tab banata hai jab aapne koi constructor na likha ho. Koi bhi constructor likhne par woh hat jaata hai, isliye `new ClassName()` fail hota hai jab tak aap khud zero-arg constructor na likho.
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

### Interview me ye bolo:

- "Constructor ka naam class ke exact barabar hota hai aur uska koi return type nahi hota—`void` likhte hi woh normal method ban jaata hai."
- "Compiler default no-arg constructor, class ke access modifier ke saath, tabhi deta hai jab class mein aapne ek bhi constructor khud na likha ho."
- "Constructor overloading se hum object banate waqt hi required fields ya clean default values set kar sakte hain."
