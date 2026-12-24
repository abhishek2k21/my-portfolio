---
title: Classes aur objects
slug: classes-and-objects
section: java-core
description: Class blueprint hai, aur object us blueprint se bana ek cheez hai jiske apne fields hote hain.
tags: [class, object, fields]
template: concept
---

## Why it matters

Do students ka data ek hi pair of variables mein nahi reh sakta, kyunki doosri assignment pehle wale ki value overwrite kar deti hai aur list pehle student ko bhool jati hai. Class ek blueprint ki tarah kaam karti hai jisse aap alag-alag objects bana sakte ho, aur har object apna naam aur marks alag rakhta hai. Interview mein aksar class aur object ka farak poochha jata hai, aur yeh bhi ki do objects apne fields share kyun nahi karte. Asli job mein aap ek `Order` class banate ho, aur system mein aane wale har order id ke liye ek alag object banta hai.

## Definition

Class ek blueprint hai jo batati hai ki kisi cheez ke paas kaun se fields aur methods honge, jabki object us blueprint se `new` karke banaya gaya ek asli instance hai jo actual values store karta hai. English mein inhe class aur object kehte hain.

Chhota sa example dekho: `Student meera = new Student();` likhne ke baad `meera.name = "Meera";` ek object ko bharta hai, aur doosra `new Student()` ek bilkul naya aur alag object banata hai.

## How it works

### new kya karta hai

Jab aap `new Student()` likhte ho, toh Java memory mein ek naya object banata hai aur woh khali constructor chalata hai jo compiler khud likh deta hai jab aapne koi constructor na likha ho. Apna constructor likhna aap agle chapter (Constructors) mein seekhoge, isliye is chapter mein hum compiler ke khali constructor pe hi kaam kar rahe hain taaki `new Student()` valid rahe. Naye object ke saare fields apni default values se shuru hote hain: number fields `0` se, `boolean` `false` se, aur `String` jaise reference fields `null` se—bilkul waise hi jaise array ke slots shuru hote hain.

Dhyaan rakho ki variable `meera` poora object nahi rakhta, balki us object ka reference rakhta hai. Agar aap `Student rahul = meera;` likh doge, toh dono variables ek hi object ki taraf point karne lagenge. Is chapter ke programs do alag `new` calls use karte hain taaki dono objects alag rahein; `meera.marks = 90` likhne par sirf Meera ka field badalta hai aur `rahul.marks` ab bhi `71` hi rehta hai.

### Fields aur locals

Field seedhe class ke andar declare hota hai aur jab tak object zinda rehta hai tab tak bana rehta hai, jabki local variable kisi method ke andar declare hota hai aur sirf us ek call tak hi rehta hai. `rename` method mein `String incoming` ek local parameter hai jo passed argument ki copy se shuru hota hai (yeh Methods chapter ka rule hai), jabki `Student` par `name` ek field hai. Method ki body is parameter ko `name = incoming` se field mein copy kar deti hai. Yahan parameter ka naam jaan-boojh kar `incoming` rakha gaya hai, `name` nahi, taaki humein abhi `this` keyword ki zaroorat na pade—`this` aap yahan se do chapter baad The this Keyword mein seekhoge.

Ek instance method, jaise `line` ya `rename`, hamesha kisi ek object par chalti hai. `meera.line()` call karne par Meera ke fields padhe jate hain, aur `rahul.line()` call karne par Rahul ke. Method ka code har object ke liye alag se copy nahi hota, balki class par hi rehta hai, lekin woh jis object ke dot ke pehle laga hai usi ke fields dekhta hai. Kyunki `main` ek `static` method hai, uska apna koi object nahi hota, isliye `main` se bina object banaye seedhe `line()` call karna compile nahi hoga. Iska sahi tarika yahi hai ki pehle `new` se object banao aur phir us par method call karo.

| | Field | Local variable |
| --- | --- | --- |
| Kya hai | Har object par ek slot | Ek method call ke andar ka slot |
| Syntax | Class par `String name;` | Method par `String incoming` |
| Kab use karo | Aisa data jo call khatam hone ke baad bhi object ko yaad rakhna hai | Sirf us ek call ke liye temporary value |
| Speed ya memory | Object ke saath rehti hai | Call return hote hi khatam ho jati hai |
| Common pitfall | Yeh ummeed karna ki do objects ek hi naam share karenge | Yeh samajhna ki `incoming` `main` mein bhi milega |

Kaun sa chunna chahiye? Jo value object ko method khatam hone ke baad bhi yaad rakhni hai woh field hoti hai, aur jo temporary value sirf `rename` chalte waqt chahiye woh local variable hoti hai. Do students ka data rakhne ke liye do alag objects chahiye, na ki `main` ke ek hi pair of local variables ko baar-baar overwrite karna.

### Yeh chapter kya chhodta hai

Is chapter mein fields `main` ko seedhe dikhte hain taaki shuruaati programs unhe aasani se set kar sakein. Unhe `private` bana kar methods ke peeche chhupana aap Encapsulation chapter mein seekhoge. Is chapter mein humne na toh kisi field ko `private` kiya hai aur na hi koi constructor likha hai. `rename` method ek setter ki shuruaati shakal hai, jise call karne par object apna field khud update karta hai.

Agar kisi field mein `null` ho toh use print karne se error nahi aata; `System.out.println(card.name)` bas shabd `null` print kar deta hai. Concatenation bhi aise hi kaam karti hai, isliye khali object par `name + " " + marks` text `"null 0"` ban jata hai. Haan, agar aap us `null` reference par koi method call karoge, jaise `card.name.length()`, toh exception throw hoga—isliye hamare programs aisi call nahi karte.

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
