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

Yahan parameter aur field dono ka naam ek hi hai, aur `this` is takrav ko door karta hai. Guess karo `meera.line()` kya print karega.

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

`this.name = name` right side ke parameter se value padh kar left side ke field mein likhta hai. Agar left par `this` na ho, toh field `null` hi reh jayega aur `line()` `null 0` print karega. `line()` mein `this` lagana optional hai kyunki wahan koi parameter fields ko shadow nahi kar raha, lekin `this.name` likhne se saaf dikhta hai ki value current object se aa rahi hai.

Agle example mein ek constructor doosre constructor ko kaam aage deta hai. Dono students ke years guess karo.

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

`new Student("Meera")` ek-argument wale constructor mein jata hai, jiska akela statement `this(name, 1)` hai. Yeh do-argument wale constructor ko call karta hai jo `"Meera"` aur year `1` store karta hai, jabki `new Student("Rahul", 3)` seedha do-argument wale constructor mein jata hai. Field assignments ek hi jagah rakhne se code repeat nahi hota. Agar `this(name, 1)` se pehle `System.out.println` likh doge toh code compile nahi hoga, isliye `this(...)` ko hamesha pehli line par rakhna zaroori hai.

Teesre example mein `print()` current object ko ek doosre method mein pass karta hai. Output guess karo.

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

`meera.print()` chalne par `this` `meera` ko point karta hai, aur `label(this)` wahi reference argument ke roop mein bhejta hai. Kyunki `label` ek `static` method hai, uska apna koi `this` nahi hota, isliye use `Student` object receive karke `card.name` padhna padta hai. `this` pass karke ek instance method sirf ek field nahi, balki poora current object aage de sakta hai.

Khud try karo. Maan lo constructor `Student(String name) { name = name; }` likha hai aur aap `new Student("Meera")` ke baad field print karte ho. Field mein kya value hogi, aur ek-token fix kya hai?

:::answer
Field `null` hi rahega kyunki dono taraf bina `this` ke likha `name` parameter ko hi point karta hai, isliye assignment field ko kuch nahi karti. Ek-token fix `this.name = name;` hai, jo parameter ki value object ke field mein daal deta hai taaki usmein `"Meera"` store ho jaye.
:::

## Common mistakes

- `name = name` likh kar yeh maan lena ki field update ho gaya.
- `this(...)` se pehle koi aur statement likhna; yeh constructor ki sabse pehli line honi chahiye.
- `static` method ke andar `this` use karna, jo compile nahi hota kyunki wahan koi object nahi hota.
- `this(...)` call karne ke baad forwarding constructor mein wahi fields dobara assign karna.
- Yeh samajhna ki `this` poori class ko refer karta hai, jabki yeh sirf us ek object ko point karta hai jis par method call hua hai.
- `this(...)` aur `super(...)` ko mix karna; parent constructor call karna Inheritance chapter ka hissa hai.

## Summary

- **Current object:** `this` us specific object ko refer karta hai jis par abhi method ya constructor chal raha hai.
- **Shadowed fields:** Jab parameter aur field ka naam ek ho, toh `this.name = name` parameter ki value field mein store karta hai.
- **Bina `this` ka naam:** Jab koi parameter field ko shadow kar raha ho, toh seedha `name` likhne par woh parameter hi maana jata hai, field nahi.
- **Pehli line:** `this(...)` usi class ke doosre constructor ko call karta hai aur hamesha pehla statement hona chahiye.
- **`this` pass karna:** Aap `this` ko kisi doosre method (yahan tak ki `static` method) mein argument ki tarah bhej sakte ho.

Agla chapter `static` members par hai—aise fields aur methods jo kisi ek object ke bajay poori class ke hote hain aur sabhi objects mein share hote hain, jo `this` ka bilkul ulta hai.

## Practice

1. `Student(String name, int marks)` ke andar `this.name = name;` aur `this.marks = marks;` likha hai. `new Student("Meera", 86)` ke liye `line()` kya print karega?

:::answer
Yeh `Meera 86` print karega. `this.name` aur `this.marks` object ke fields ko target karte hain aur right side ke `name` aur `marks` parameters se value padhte hain. `line()` ke andar koi parameter un naamon ko hide nahi kar raha, isliye `this.name` aur `name` dono ek hi value denge. Bina `this` ke `name = name` field ko `null` hi chhod deta.
:::

2. `Student(String name)` ki pehli line `this(name, 1)` hai, aur do-argument wala constructor dono fields set karta hai. `new Student("Meera")` ke liye Meera ka year kya hoga, aur agar `this(name, 1)` ke upar ek print statement likh dein toh kya hoga?

:::answer
Meera ka year `1` hoga, kyunki ek-argument wala constructor `"Meera"` aur `1` ko do-argument wale constructor mein bhej deta hai, jahan assignments ek baar chalte hain. Agar `this(name, 1)` ke upar print statement likh doge toh code compile nahi hoga, kyunki `this(...)` pehli line par hona zaroori hai taaki delegated constructor pehle fields initialize kar sake.
:::

## Interview Q&A

:::qa
`this` kis taraf point karta hai?
---
`this` us current object ko point karta hai jis par abhi constructor ya instance method chal raha hai. `meera.print()` chalte waqt `this` `meera` hota hai, aur kisi doosre `Student` object par call karne par `this` us doosre object ko point karta hai. `this` class nahi hai aur na hi shared storage hai. `static` method ka koi `this` nahi hota, isliye `label(Student card)` object ko argument mein leta hai aur `print()` usmein `this` pass karta hai.
:::

:::qa
`name = name` likhne par field `null` kyun reh jata hai?
---
Jab parameter aur field ka naam ek hota hai, toh parameter field ko shadow kar deta hai, isliye assignment ki dono taraf parameter hi hota hai. Parameter ki value khud mein copy hoti rehti hai aur field apni default value (`String` ke liye `null`) par reh jata hai. `this.name = name;` likhne se left side field ko aur right side parameter ko point karti hai.
:::

:::qa
`this(...)` constructor ki pehli line kyun honi chahiye?
---
`this(...)` usi class ke doosre constructor ko call karke object ko initialize karwata hai, aur Java chahta hai ki current constructor koi bhi aur kaam karne se pehle delegated constructor apne fields set kar le. Isliye `this(...)` se upar koi bhi statement likhne par compile error aata hai.
:::

:::qa
`this` kab optional hota hai?
---
Jab koi parameter ya local variable field ko shadow na kar raha ho, toh seedha field ka naam likhna apne aap `this.field` maana jata hai—jaise `line()` mein `name` aur `this.name` dono barabar hain. `this` tab zaroori hota hai jab parameter field ko chhupa raha ho, ya jab aapko poora current object kisi method mein pass karna ho.
:::

:::qa
`this(...)` duplicate assignments ko kaise hatata hai?
---
Alag-alag constructors mein wahi field assignments baar-baar likhne ke bajay, ek chhota constructor default values ke saath `this(name, 1)` call karke kaam main constructor ko bhej deta hai. Isse saare field assignments ek hi jagah rehte hain aur code saaf rehta hai.
:::
