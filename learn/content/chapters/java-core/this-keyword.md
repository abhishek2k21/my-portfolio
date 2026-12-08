---
title: this
slug: this-keyword
section: java-core
description: this us object ko kehta hai jispe method ya constructor chal rahi hai. this() constructor ki pehli line honi chahiye.
tags: [this, constructor, shadowing]
template: concept
---

## Why it matters

Constructor `name = name` khatam sa dikhta hai aur field `null` chhod deta hai. Parameter ne field chhupa di, assignment ne parameter ko khud pe copy kiya, aur card ke paas ab bhi naam nahi. `this.name` us object ka field hai jise `new` bana raha hai. Interviewer woh shadow chahta hai, aur yeh rule ki `this(...)` pehli line ho. Asli job mein constructor ka parameter wahi shabd use karta hai jo column ka hai, `studentName` nahi.

## Definition

`this` woh object hai jispe abhi method ya constructor chal rahi hai. `this.name` us object ka field hai. `this(...)` usi class ke doosre constructor ki call hai.

Desk clerk socho jo haath wale card ki taraf ishara kare. "Is card ka naam" field hai. Jo shabd student ne abhi bola, woh parameter hai. Bina ishare ke dono shabd "name" hain aur clerk bole hue shabd pe likhta hai, card pe nahi.

Chhota example: `this.name = name;` parameter ko field mein rakhta hai. Agli line `Meera` print kar sakti hai.

## How it works

### Field aur parameter

Jab parameter ya local ka naam field jaisa ho, nanga naam parameter ko kehta hai. `name = name` parameter padhta hai aur parameter likhta hai. Field default pe rehta hai, `null` ya `0`. Classes wale chapter ne parameter ko `incoming` keh kar yeh bacha tha. Constructors wale chapter ne `studentName` use kiya. Asli code aksar ek hi shabd rakhta hai. `this.name` field hai, kyunki `this` object hai. Right side `name`, bina `this`, ab bhi parameter hai. Fix itna hi hai.

Instance method ke andar, jab kuch chhupa na raha ho, nanga field naam bhi `this.field` hai. `line` `this.name` ya `name` keh sakti hai aur dono field padhte hain. Keyword tab maayne rakhta hai jab parameter naam chheen le. Har read pe zaroori nahi.

`this` class nahi hai. Yeh ek object hai. `meera.print()` tab chalti hai jab `this` `meera` ho. Doosra object wahi method alag `this` ke saath chalayega. `static` method mein `this` nahi chalega, kyunki `static` method ka object nahi hota. Teesre program ki `label` `static` hai aur card argument se leti hai. Instance method `print` `this` us argument mein bhejti hai. `static` agle chapter mein seekhoge. Yahan point yeh hai ki `this` ek reference hai jise aap bhej sakte ho.

### this() pehli line hai

`this(name, 1)` usi class ke doosre constructor ko call karta hai. Yeh pehla statement hona chahiye. `this(...)` se pehle print, ya koi aur statement, compile nahi hoti. Wajah order hai: doosra constructor fields set kare usse pehle yeh constructor kuch aur kare. Ek-argument wale constructor ka kaam sirf default year chunna aur aage dena hai. Do-argument wala `this.name` aur `this.year` assign karta hai. Constructors wale chapter ki dohri assignments ab ek body mein hain.

`this()` aur `super()` saath nahi likhte. `super` inheritance ka hai, aage ka chapter. Yeh chapter sirf `this(...)` call karta hai. Constructor `this(...)` ek baar call karta hai, pehli line pe, ya bilkul nahi. Field assignment ke baad nahi. Us line ki compiler error ka fix call ko upar le jana hai, pehle assign karke baad mein chain nahi.

| | this.name | parameter name |
| --- | --- | --- |
| Kya hai | Us object ka field jise `this` point karta hai | Is call mein aayi local copy |
| Syntax | `this.name = name;` | Right side pe `name`, ya argument |
| Kab use karo | Parameter field ko chhupa raha ho | Caller ne jo value di use padhna |
| Speed ya memory | Ek field write | Extra object nahi |
| Common pitfall | `this` bhool kar parameter ko khud pe assign karna | Samajhna ki nanga naam ab bhi field hai |

Kaun sa chunoon? Jab naam milen, left side `this.name` hai aur right side parameter. Jab naam alag hon, `this` optional hai. `this(...)` tab use karo jab doosra constructor sirf default chune aur aage de. Assignments dono bodies mein phir se copy mat karo.

## Example

Parameter aur field ka naam ek hai. Fix `this` hai. Line guess karo.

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

`this.name = name` field likhta hai aur parameter padhta hai. Left pe `this` na ho to field `null` rehta aur `line` `null 0` print karti. Woh tooti assignment run nahi hoti. `line` bhi `this` use karti hai, jo wahan optional hai kyunki fields ko kuch nahi chhupa raha, aur yeh dikhata hai read kis object ki hai.

Ek constructor doosre ko aage deta hai. Years guess karo.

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

`new Student("Meera")` ek-argument wale constructor mein jata hai, jiska pehla aur akela statement `this(name, 1)` hai. Woh do-argument wala constructor chalata hai, jo naam aur year `1` rakhta hai. `new Student("Rahul", 3)` seedha do-argument wale mein jata hai. Assignments ek jagah hain. `this(name, 1)` se pehle `System.out.println` compile nahi hota. Fix `this(...)` ko line ek pe rakhna hai.

`print` current object method ko deti hai. Line guess karo.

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

`meera.print()` `this` ko `meera` banata hai. `label(this)` woh reference bhejta hai. `label` `static` hai, isliye uska apna `this` nahi aur use card lena padta hai. Woh `card.name` padhti hai, jo Meera ka field hai. `this` pass karna instance method ka tareeka hai poore object ki baat karne ka, sirf ek field ki nahi.

Khud try karo. Constructor `Student(String name) { name = name; }` hai aur aap `new Student("Meera")` karke field print karte ho. Naam kya hai, aur ek-token fix kya hai?

:::answer
Field null rehta hai. Dono taraf ka nanga naam parameter hai, isliye assignment field ko kuch nahi karti. Ek-token fix this.name = name hai. Right side parameter rehti hai. Card phir Meera rakhta hai.
:::

## Common mistakes

- `name = name` likh kar samajhna ki field badal gaya.
- `this(...)` se pehle koi statement. Woh pehli line honi chahiye.
- `static` method mein `this`. Wahan object nahi, isliye compile nahi hota.
- `this(...)` call karke usi constructor mein wahi fields phir assign karna jo aage bhej raha ho. Forward hi poori body hai.
- Samajhna ki `this` class hai, isliye har object ek naam share karta hai. `this` woh ek object hai jispe method call hui.
- Is chapter mein `super` chain karna. Parent constructors inheritance wale chapter ke hain.

## Summary

- **Object.** `this` woh object hai jispe method ya constructor chal rahi hai.
- **Field.** `this.name = name` parameter ko field mein rakhta hai jab naam milen.
- **Nanga naam.** Same naam ka parameter ho to nanga shabd parameter hai, field nahi.
- **Pehli line.** `this(...)` doosra constructor call karta hai aur pehla statement hona chahiye.
- **Reference.** `this` method ko de sakte ho. `static` method use argument se leti hai kyunki uska `this` nahi hota.

Aage `static` ka matlab class pe ek slot hai, har object ka share, jo `this` ka ulta hai.

## Practice

1. `Student(String name, int marks)` `this.name = name` aur `this.marks = marks` karta hai. `new Student("Meera", 86)` ke liye `line()` kya print karti hai?

:::answer
Yeh Meera 86 print karti hai. this.name field hai aur name parameter, isliye field ko Meera milta hai. Wahi baant marks ko 86 karti hai. line this.name ya nanga naam padh sakti hai, kyunki wahan koi parameter chhupa nahi raha. name = name, bina this, field ko null chhodta.
:::

2. `Student(String name)` ki pehli line `this(name, 1)` hai, aur doosra constructor dono fields rakhta hai. `new Student("Meera")` se Meera ka year kya hai, aur kya bigadta hai agar `this(name, 1)` ke upar print likhi ho?

:::answer
Meera ka year 1 hai, kyunki ek-argument wala constructor do-argument wale ko 1 ke saath aage deta hai. Assignments ek baar chalte hain, doosre constructor mein. this(name, 1) ke upar print compile nahi hoti. this(...) pehla statement hona chahiye taaki doosra constructor fields set kare kisi aur kaam se pehle. Print ko neeche lao, ya hata do.
:::

## Interview Q&A

:::qa
this kis taraf point karta hai?
---
this woh object hai jispe abhi constructor ya instance method chal rahi hai. meera.print() tab chalti hai jab this Meera wale object ke barabar ho. Doosre object ko usi method body mein alag this milta hai. this class nahi hai, aur shared storage nahi. static method ka this nahi hota, isliye label Student argument leti hai aur print this bhejti hai.
:::

:::qa
name = name field ko null kyun chhodta hai?
---
Parameter field ko chhupa leta hai, isliye assignment ki dono taraf parameter hai. Field apne default pe rehta hai, String ke liye null. this.name = name field likhta hai aur parameter padhta hai. Constructors wale chapter ne naam studentName se yeh takrav bachi thi. this tab fix hai jab aap jaan boojh kar ek shabd rakho.
:::

:::qa
this() pehli line kyun honi chahiye?
---
this(...) usi class ka doosra constructor chalata hai, aur us constructor ko fields set karne chahiye usse pehle ke yeh constructor kuch aur kare. Uske upar statement compile nahi hoti. ChainStart ka ek-argument wala constructor sirf this(name, 1) hai. Do-argument wala assignments karta hai. Pehle assign karke baad mein chain nahi karte.
:::

:::qa
this kab optional hai?
---
Jab koi parameter ya local field ko na chhupaye, nanga naam pehle se field hai, yani this.field. line name ya this.name print kar sakti hai aur output milta hai. this assignment ke left pe tab zaroori hai jab parameter wahi shabd use kare. Yahi tareeka hai poora object doosri method ko dene ka.
:::

:::qa
this(...) dohri assignments kaise hatata hai?
---
Constructors wale chapter ne name = studentName do bodies mein likha tha. Yahan ek-argument wala constructor this(name, 1) call karta hai aur assign nahi karta. Do-argument wala this.name aur this.year ek baar assign karta hai. new Student("Meera") aur new Student("Rahul", 3) dono usi ek body mein khatam hote hain. Year 1 woh default hai jo aage bhejne wala constructor chunta hai.
:::
