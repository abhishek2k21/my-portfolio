---
title: Classes aur objects
slug: classes-and-objects
section: java-core
description: Class blueprint hai, aur object us blueprint se bana ek cheez hai jiske apne fields hote hain.
tags: [class, object, fields]
template: concept
---

## Why it matters

Do students ek hi pair of variables pe nahi reh sakte. Doosri assignment pehli ki jagah le leti hai. Attendance list pehle wale ko bhool jati hai. Blueprint se do objects bante hain. Har object apna naam aur marks rakhta hai. Interviewer class aur object ka farak chahta hai. Woh yeh bhi chahta hai ki do objects fields share kyun nahi karte. Asli job mein ek order type hoti hai. Desk pe har order id ka alag object hota hai.

## Definition

Class ek blueprint hai. Object us blueprint se `new` karke bana ek asli cheez hai. Class fields aur methods batati hai. Object values rakhta hai. English mein inhe class aur object kehte hain.

Chhota example: `Student meera = new Student();` phir `meera.name = "Meera";` ek object bharta hai. Doosra `new Student()` alag object hai.

## How it works

### new kya karta hai

`new Student()` object maangta hai. Woh khali constructor chalata hai jo compiler likhta hai jab aap khud nahi likhte. Constructor likhna agle chapter mein seekhoge. Agle chapter ka naam Constructors hai. Yeh chapter wahi khali wala rakhta hai. Isliye `new Student()` legal hai. Fields apne defaults se shuru hote hain. Number field `0` se shuru hota hai. `boolean` `false` se shuru hota hai. `String` jaisa reference `null` se shuru hota hai. Wahi default array slot use karta hai.

Variable `meera` reference rakhta hai. Poora object nahi. `Student rahul = meera;` dono naam ek object pe point kara deta hai. Is chapter ke programs do `new` calls use karte hain taaki objects alag hon. `meera.marks = 90` ek object ka field likhta hai. `rahul.marks` `71` rehta hai.

### Fields aur locals

Field class pe declare hota hai. Woh tab tak rehta hai jab tak object rehe. Local variable method ke andar declare hota hai. Woh us call tak rehta hai. `rename` mein `String incoming` local hai. `Student` pe `name` field hai. Parameter `incoming` bhi local slot hai. Woh argument ki copy se shuru hota hai. Yeh Methods chapter ka rule hai. Method ki body use field mein copy karti hai: `name = incoming`. Parameter ka naam jaan boojh kar `name` nahi hai. Isliye is chapter ko `this` nahi chahiye. `this` yahan se do chapter baad seekhoge. Us chapter ka naam this hai.

Instance method, `line` ya `rename`, ek object pe chalti hai. Call `meera.line()` Meera ke fields padhti hai. `rahul.line()` Rahul ke fields padhti hai. Method ka code har object ke paas copy nahi hota. Code class pe hai. Jo fields woh dekhti hai, woh object ke hain. `main` ab bhi `static` hai. Uska apna object nahi. Isliye woh object banati hai aur phir us object pe method call karti hai. `main` se bina object `line()` call karna compile nahi hota. Fix programs mein jo `new` dikhta hai wahi hai.

| | Field | Local variable |
| --- | --- | --- |
| Kya hai | Har object pe ek slot | Ek method call ke andar slot |
| Syntax | Class pe `String name;` | Method pe `String incoming` |
| Kab use karo | Data jo card ko call ke baad bhi rakhna hai | Sirf is call ki scratch value |
| Speed ya memory | Object ke saath rehti hai | Call return pe chhoot jati hai |
| Common pitfall | Do objects se ek naam share karne ki ummeed | Ummeed ki `incoming` `main` mein ab bhi hai |

Kaun sa chunoon? Naam jo object ko yaad rakhna hai, field hai. `rename` ke dauran ka temporary shabd local hai. Do students ko do objects chahiye. `main` ke ek pair of locals mein do writes kaafi nahi.

### Yeh chapter kya chhodta hai

Fields yahan `main` ko dikhte hain. Pehle programs unhe set karte hain. Unhe methods ke peeche chhupana Encapsulation chapter hai. `private` wahan seekhoge. Yeh chapter field ko `private` nahi karta. Constructor bhi nahi likhta. Method `rename` setter ki pehli shakal hai. Object apna field tab badalta hai jab aap use call karte ho.

`null` naam print karne se apne aap throw nahi hota. `System.out.println(card.name)` shabd `null` print karta hai. Concatenation bhi wahi karti hai. Khali object pe `name + " " + marks` text `null 0` hai. Us `null` pe method call, jaise `card.name.length()`, throw karti hai. Woh call programs mein nahi hai.

## Example

Do objects. Rahul ke baad Meera ke marks badalte hain. Dono lines guess karo.

```java SeatCard.java run
public class SeatCard {
    public static void main(String[] args) {
        // two objects keep their own fields
        Student meera = new Student();
        meera.name = "Meera";
        meera.marks = 86;
        Student rahul = new Student();
        rahul.name = "Rahul";
        rahul.marks = 71;
        meera.marks = 90;
        System.out.println(meera.line());
        System.out.println(rahul.line());
    }
}

class Student {
    String name;
    int marks;

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
Meera 90
Rahul 71
```

`meera` aur `rahul` do objects hain kyunki do `new` calls hain. `line` dot se pehle wale object ke fields padhti hai. `meera.marks` ko `90` karne se `rahul` nahi chhuta. Agar dono variables ek hi `new` se aate, dono lines Meera kehti. Shared object ka fix doosra `new` hai.

Ek object jise kisi ne bhara nahi. Teen lines guess karo, us shabd samet jo khali naam ban jata hai.

```java BlankCard.java run
public class BlankCard {
    public static void main(String[] args) {
        // a new object starts from the field defaults
        Student card = new Student();
        System.out.println(card.marks);
        System.out.println(card.name);
        System.out.println(card.line());
    }
}

class Student {
    String name;
    int marks;

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
0
null
null 0
```

`marks` `int` hai, isliye default `0` hai. Error nahi. `name` reference hai, isliye default `null` hai. Teesri line concatenation hai. Java `null` reference ko letters n-u-l-l bana deti hai. Space aur `0` jodti hai. Object maujood hai. Name field khali hai. Us `null` pe `length` call karna woh crash hai jo yeh program nahi karta.

Object apna field method se badalta hai. Parameter ka naam `name` nahi hai.

```java RenameCard.java run
public class RenameCard {
    public static void main(String[] args) {
        // the method runs on the object, so it can write the field
        Student card = new Student();
        card.rename("Aman");
        System.out.println(card.line());
    }
}

class Student {
    String name;
    int marks;

    void rename(String incoming) {
        name = incoming;
    }

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
Aman 0
```

`rename` `card` pe chalti hai. `name = incoming` us object ka field likhti hai. `incoming` `"Aman"` ki copy hai. Call return pe chhoot jati hai. `marks` kabhi set nahi hua, isliye `0` rehta hai. Khali marks slot ka fix assignment hai, `card.marks = 86`. Ya method jo use set kare. Agla chapter dono ko `new` pe set karega.

Khud try karo. Aap `Student a = new Student(); a.name = "Meera"; Student b = a; b.name = "Rahul";` karte ho aur `a.name` print karte ho. Line kya hai?

:::answer
Line Rahul hai. b = a reference copy karta hai, isliye dono variables ek object pe point karte hain. b.name = "Rahul" usi ek field ko likhta hai, aur a.name use padhta hai. Doosra new Student() Meera ko rakhta. Do variables do objects nahi hain.
:::

## Common mistakes

- `main` mein har student ke liye ek hi pair of variables, isliye doosra naam pehle ki jagah le leta hai.
- `Student b = a` likh kar samajhna ki doosra object ban gaya.
- Naye object ke `String` field se `""` ki ummeed. Jab tak assign na karo, woh `null` hai.
- `main` se instance method bina object ke, dot ke aage kuch na ho.
- Parameter ko `name` kehna aur `name = name` likhna, jo field set nahi karta. Yeh chapter jaan boojh kar `incoming` use karta hai.
- Class ko aise treat karna jaise usme Meera ke marks pade hon. Object rakhta hai. Class slots batati hai.

## Summary

- **Blueprint aur object.** Class fields aur methods batati hai. `new` ek object banata hai jo values rakhta hai.
- **Do objects.** Do `new` calls ka matlab do sets of fields. Ek ko likhne se doosra nahi likhta.
- **Defaults.** Number field `0` se shuru hota hai. Reference field `null` se shuru hota hai.
- **Field aur local.** Field object ke saath rehta hai. Parameter call ke liye rehta hai. Card ko rakhna ho to use field mein copy karo.
- **Object pe call.** `meera.line()` Meera ke fields padhti hai. `main` ke apne fields nahi hain.

Agla chapter Constructors hai. Wahan aap object ko `new` ke waqt bharoge, baad mein fields assign karne ki jagah.

## Practice

1. `Student a = new Student(); a.marks = 70; Student b = new Student();` `b.marks` kya print karta hai? Kya print hota agar doosri line `Student b = a` hoti?

:::answer
Doosre new ke saath b.marks 0 print karta hai, default, kyunki b alag object hai aur kisi ne uske marks assign nahi kiye. Agar line Student b = a ho, dono naam ek object pe point karte hain, isliye b.marks 70 print karta hai. Assignment reference copy karti hai. Woh fields ko naye object mein copy nahi karti.
:::

2. Khali `Student` pe `name == null` hai. `card.line()` kya print karta hai jab `line` `name + " " + marks` return kare? Kaun si call throw karti hai?

:::answer
Yeh null 0 print karta hai. Concatenation null reference ko shabd null banati hai aur default marks jodti hai, jo 0 hai. Object khud null nahi hai. card.name.length() throw karti hai, kyunki method call null reference pe hai. Programs field print karte hain aur uspe method nahi call karte.
:::

## Interview Q&A

:::qa
Class aur object mein farak kya hai?
---
Class blueprint hai: field ke naam, unke types, aur methods. Object new se bana ek asli cheez hai, aur woh values rakhta hai. Class Meera ke marks store nahi karti. Meera ka object karta hai. Doosra new fields ka doosra set banata hai. Ek variable ko doosre mein assign karna reference copy karta hai. Woh doosra set nahi banata.
:::

:::qa
Do Student objects naam share kyun nahi karte?
---
Har new apne fields banata hai. meera.name aur rahul.name alag slots hain jin ki declaration class pe same hai. meera.marks ko 90 karne se rahul.marks 71 rehta hai. Woh naam tab share karte jab dono variables ek object pe point karein. Student b = a wahi karta hai. Method ka code share hota hai. Field ki values nahi.
:::

:::qa
Assign karne se pehle field mein kya hota hai?
---
Number field 0 hota hai, boolean false, aur reference null. new Student() in defaults ke liye kaafi hai kyunki yeh chapter compiler wala khali constructor use karta hai. null khali string nahi hai. Use print karne pe shabd null dikhta hai. Uspe method call throw karti hai. Woh call yahan nahi chalti.
:::

:::qa
Field aur parameter mein farak kya hai?
---
Field class pe declare hota hai aur object ke saath rehta hai. Parameter local copy hai jo call ke dauran rehti hai. rename incoming ko field mein copy karti hai taaki call ke baad bhi object ke paas naam ho. Yeh chapter parameter ko incoming kehta hai taaki assignment saaf field ho. Keyword this, jab naam mil jaayein, this wale chapter ka topic hai.
:::

:::qa
main bina object line kyun nahi call kar sakti?
---
line instance method hai. Woh fields padhti hai. main static hai, isliye uske fields nahi. Call ko dot ke aage object chahiye: meera.line(). Bina object ki call compile nahi hoti. Fix new hai, phir call. main pe static ab bhi Methods chapter ka shabd hai. Static fields static wale chapter mein aate hain. Yeh chapter koi static field nahi jodta.
:::
