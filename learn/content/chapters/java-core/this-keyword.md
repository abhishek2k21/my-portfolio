---
title: this
slug: this-keyword
section: java-core
description: this us object ko kehta hai jispe method ya constructor chal rahi hai. this() constructor ki pehli line honi chahiye.
tags: [this, constructor, shadowing]
template: concept
---

## Why it matters

Agar constructor mein `name = name` likha ho, toh code dekhne mein sahi lagta hai lekin field `null` hi reh jata hai kyunki parameter field ko chhupa deta hai (jise shadowing kehte hain). Assignment parameter ki value ko khud parameter mein hi copy kar deti hai, aur object ke paas naam aata hi nahi. `this.name` batata hai ki humein us object ke field mein value rakhni hai jise `new` bana raha hai. Interview mein shadowing ke saath-saath yeh rule bhi poochha jata hai ki `this(...)` constructor ki pehli line kyun honi chahiye. Asli job mein constructor parameters ke naam wahi rakhe jate hain jo field ya column ke hote hain, na ki `studentName` jaise alag naam.

## Definition

`this` us current object ko refer karta hai jis par abhi method ya constructor chal raha hai. `this.name` us object ka field access karta hai, jabki `this(...)` usi class ke doosre constructor ko call karta hai. English mein ise `this` kehte hain.

Chhota sa example: `this.name = name;` parameter ki value ko field mein store karta hai, taaki agli line `Meera` print kar sake.

## How it works

### Field aur parameter

Jab kisi parameter ya local variable ka naam bilkul field jaisa hota hai, toh bina `this` ke likha gaya naam parameter ko hi point karta hai. Isliye `name = name` likhne par value parameter se padh kar parameter mein hi likhi jati hai, aur field apni default value (`null` ya `0`) par hi rehta hai. Classes wale chapter mein humne parameter ko `incoming` aur Constructors mein `studentName` bol kar is takrav ko bachaya tha, lekin asli code mein dono ka naam ek hi rakha jata hai. `this.name` likhne ka matlab hai current object ka field, jabki right side par bina `this` ke `name` ab bhi parameter hi hai.

Instance method ke andar, jab koi parameter ya local variable field ka naam na chhupa raha ho, tab seedha `name` likhna bhi `this.name` hi hota hai. Jaise `line()` mein aap `this.name` likho ya `name`, dono field hi padhte hain; `this` ki zaroorat tab padti hai jab parameter naam ko shadow kar le, har read par nahi.

Dhyaan rakho ki `this` poori class nahi hai, balki ek specific object hai. `meera.print()` chalte waqt `this` `meera` hota hai, aur doosre object par wahi method alag `this` ke saath chalta hai. Aap `static` method ke andar `this` use nahi kar sakte kyunki `static` method ka koi object nahi hota. Teesre program mein `label` `static` hai aur card ko argument mein leta hai, jabki instance method `print` usmein `this` pass karta hai. `static` ke baare mein aap agle chapter (Static Members) mein detail se padhoge; yahan main baat yeh hai ki `this` ek object reference hai jise aap argument ki tarah pass bhi kar sakte ho.

### this() pehli line honi chahiye

`this(name, 1)` usi class ke doosre constructor ko call karta hai, aur yeh constructor ka sabse pehla statement hona chahiye. Agar aap `this(...)` se pehle `System.out.println` ya koi bhi statement likhoge, toh code compile nahi hoga, kyunki doosre constructor ko pehle fields set karne hote hain usse pehle ki current constructor koi aur kaam kare. Yahan ek-argument wale constructor ka kaam sirf default year (`1`) chun kar do-argument wale constructor ko aage dena hai, jo `this.name` aur `this.year` ek hi jagah set karta hai.

Aap ek hi constructor mein `this()` aur `super()` saath nahi likh sakte—`super` Inheritance chapter ka hissa hai, jabki yahan hum sirf `this(...)` use karte hain. Constructor `this(...)` ko sirf ek baar pehli line par call kar sakta hai, kabhi field assignment ke baad nahi. Agar compiler is line par error de, toh fix yahi hai ki `this(...)` ko upar pehli line par le jao.

| | this.name | parameter name |
| --- | --- | --- |
| Kya hai | Us object ka field jise `this` point karta hai | Is call mein aayi local copy |
| Syntax | `this.name = name;` | Right side par `name`, ya argument mein |
| Kab use karo | Jab parameter field ko chhupa raha ho | Caller ne jo value di use padhne ke liye |
| Speed ya memory | Ek field write | Koi extra object nahi |
| Common pitfall | `this` bhool kar parameter ko khud par assign karna | Yeh samajhna ki seedha `name` ab bhi field hai |

Kaun sa chunna chahiye? Jab parameter aur field ke naam ek hon, toh left side `this.name` aur right side parameter rakho; jab naam alag hon toh `this` optional hai. `this(...)` tab use karo jab doosre constructor ko sirf ek default value dekar kaam aage badhana ho, taaki assignments do jagah copy na karne padein.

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

`this.name = name` field likhta hai aur parameter padhta hai. Left pe `this` na ho to field `null` rehta hai. `line` `null 0` print karti. Woh tooti assignment run nahi hoti. `line` bhi `this` use karti hai. Wahan optional hai kyunki fields ko kuch nahi chhupa raha. Yeh dikhata hai read kis object ki hai.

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

`new Student("Meera")` ek-argument wale constructor mein jata hai. Uska pehla aur akela statement `this(name, 1)` hai. Woh do-argument wala constructor chalata hai. Woh naam aur year `1` rakhta hai. `new Student("Rahul", 3)` seedha do-argument wale mein jata hai. Assignments ek jagah hain. `this(name, 1)` se pehle `System.out.println` compile nahi hota. Fix `this(...)` ko line ek pe rakhna hai.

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

`meera.print()` `this` ko `meera` banata hai. `label(this)` woh reference bhejta hai. `label` `static` hai. Uska apna `this` nahi. Use card lena padta hai. Woh `card.name` padhti hai, jo Meera ka field hai. `this` pass karna instance method ka tareeka hai poore object ki baat karne ka. Sirf ek field ki nahi.

Khud try karo. Constructor `Student(String name) { name = name; }` hai. Aap `new Student("Meera")` karke field print karte ho. Naam kya hai? Ek-token fix kya hai?

:::answer
Field null rehta hai. Dono taraf ka nanga naam parameter hai, isliye assignment field ko kuch nahi karti. Ek-token fix this.name = name hai. Right side parameter rehti hai. Object phir Meera rakhta hai.
:::

## Common mistakes

- `name = name` likh kar samajhna ki field badal gaya.
- `this(...)` se pehle koi statement. Woh pehli line honi chahiye.
- `static` method mein `this`. Wahan object nahi, isliye compile nahi hota.
- `this(...)` call karke usi constructor mein wahi fields phir assign karna jo aage bhej raha ho. Forward hi poori body hai.
- Samajhna ki `this` class hai, isliye har object ek naam share karta hai. `this` woh ek object hai jispe method call hui.
- Is chapter mein `super` chain karna. Parent constructors Inheritance chapter ke hain.

## Summary

- **Object.** `this` woh object hai jispe method ya constructor chal rahi hai.
- **Field.** `this.name = name` parameter ko field mein rakhta hai jab naam milen.
- **Nanga naam.** Same naam ka parameter ho to nanga shabd parameter hai, field nahi.
- **Pehli line.** `this(...)` doosra constructor call karta hai aur pehla statement hona chahiye.
- **Reference.** `this` method ko de sakte ho. `static` method use argument se leti hai kyunki uska `this` nahi hota.

Agla chapter `static` hai. `static` ka matlab class pe ek slot hai, har object ka share. Woh `this` ka ulta hai.

## Practice

1. `Student(String name, int marks)` `this.name = name` aur `this.marks = marks` karta hai. `new Student("Meera", 86)` ke liye `line()` kya print karti hai?

:::answer
Yeh Meera 86 print karti hai. this.name field hai aur name parameter, isliye field ko Meera milta hai. Wahi farq marks ko 86 deta hai. line this.name ya nanga naam padh sakti hai, kyunki wahan koi parameter chhupa nahi raha. name = name, bina this, field ko null chhodta.
:::

2. `Student(String name)` ki pehli line `this(name, 1)` hai, aur doosra constructor dono fields rakhta hai. `new Student("Meera")` se Meera ka year kya hai? Kya bigadta hai agar `this(name, 1)` ke upar print likhi ho?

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
