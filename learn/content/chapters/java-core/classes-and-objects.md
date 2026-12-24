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

Yahan hum do `Student` objects banate hain aur Rahul ke banne ke baad Meera ke marks update karte hain. Dono output lines guess karo.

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

`meera` aur `rahul` do alag objects hain kyunki `new Student()` do baar chala hai, isliye `meera.marks` ko `90` karne se `rahul.marks` `71` hi rehta hai. Agar aapne `Student rahul = meera;` likha hota, to dono variables ek hi object pe point karte aur dono lines `Meera 90` print kartin.

Agle example mein ek naya `Student` object hai jismein abhi koi field set nahi kiya gaya. Teeno lines guess karo—yeh bhi ki concatenation mein `null` naam kya banta hai.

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

`marks` default mein `0` aur `name` default mein `null` hota hai. Jab `line()` `name + " " + marks` concatenate karta hai, to Java `null` reference ko text `"null"` mein badal deta hai aur `"null 0"` print hota hai. (Us `null` field pe method call karne par, jaise `card.name.length()`, `NullPointerException` aata hai.)

Is teesre example mein `rename` instance method object ke apne `name` field ko update karta hai. Dhyaan do ki parameter ka naam `incoming` rakha gaya hai taaki `name` se clash na ho.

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

`card.rename("Aman")` `card.name` ko `"Aman"` set karta hai, jabki `marks` assign hone tak apne default `0` pe rehta hai. Agle chapter mein aap constructors ki madad se `new` ke waqt hi dono fields ek saath set karoge.

### Khud try karo

Aap `Student a = new Student(); a.name = "Meera"; Student b = a; b.name = "Rahul";` likh kar `a.name` print karte ho. Kya print hoga?

:::answer
`Rahul` print hoga. `b = a` naya object nahi banata balki sirf reference copy karta hai, isliye `a` aur `b` dono ek hi `Student` pe point karte hain. `b.name` badalne se wahi shared field overwrite hoti hai jise `a.name` padhta hai.
:::

## Common mistakes

- `main` mein har student ke liye ek hi pair of variables use karna, jisse naya naam pichle student ka data overwrite kar de.
- `Student b = a;` likh kar yeh samajhna ki object ki ek alag copy ban gayi.
- Naye object ke `String` field mein `""` ki ummeed karna—assign hone se pehle reference fields `null` hote hain.
- `main` se bina object reference ke seedha instance method call karna.
- Parameter ka naam `name` rakh kar `name = name;` likhna, jo field ke bajaye parameter ko khud hi assign kar deta hai.
- Yeh sochna ki class khud Meera ke marks store karti hai—class sirf blueprint hai, values har object alag rakhta hai.

## Summary

- **Blueprint and object:** Class fields aur methods define karti hai; `new` ek real object instance banata hai jo values store karta hai.
- **Independent objects:** Har `new` call apne alag fields allocate karta hai, isliye ek object badalne se doosre pe farak nahi padta.
- **Defaults:** Unassigned numeric fields `0`, `boolean` `false`, aur object references `null` se shuru hote hain.
- **Field vs local:** Fields object ke saath rehte hain, jabki parameters aur local variables sirf ek method call tak rehte hain.
- **Calling on an object:** `meera.line()` jaise instance methods dot se pehle wale object pe chalte hain; `static` `main` ke apne fields nahi hote.

Agle chapter mein aap **Constructors** seekhoge, jinse aap `new` ke time par hi object ke fields initialise kar sakte ho.

## Practice

1. Aap `Student a = new Student(); a.marks = 70; Student b = new Student();` likhte ho. `b.marks` kya print karega, aur agar doosri line `Student b = a;` ho to kya badlega?

:::answer
Doosre `new Student()` ke saath `b.marks` `0` (default) print karega kyunki `b` ek bilkul naya object hai. `Student b = a;` likhne par dono variables ek hi object pe point karenge, isliye `b.marks` `70` print karega.
:::

2. Ek khali `Student` mein `name == null` hai. Jab `line` `name + " " + marks` return kare to `card.line()` kya print karega, aur kis call se `NullPointerException` aayega?

:::answer
`card.line()` `null 0` print karega kyunki string concatenation `null` ko `"null"` bana kar `0` se jod deti hai. `NullPointerException` tab aayega jab aap khud `null` field pe koi method call karoge—jaise `card.name.length()`.
:::

## Interview Q&A

:::qa
Class aur object mein kya farak hai?
---
Class ek blueprint hai jo field names, types, aur methods define karti hai, jabki object `new` se bana ek concrete instance hai jo memory mein actual values store karta hai. Ek variable ko doosre mein assign karna (`b = a`) sirf reference copy karta hai, jabki `new` dubara call karne par apne fields wala naya object banta hai.
:::

:::qa
Do Student objects naam share kyun nahi karte?
---
Har `new Student()` memory mein apne alag field slots allocate karta hai—method ka code class pe share hota hai, par field values har instance ki apni hoti hain. Do variables naam tabhi share karte hain jab woh ek hi object pe point karein (`Student b = a;`).
:::

:::qa
Assign karne se pehle field mein kya hota hai?
---
Java unassigned fields ko default values deta hai: numeric types ke liye `0`, `boolean` ke liye `false`, aur `String` jaise reference types ke liye `null`. `null` empty string `""` nahi hai—ise print karne par `null` dikhta hai aur ispe method call karne par `NullPointerException` aata hai.
:::

:::qa
Field aur parameter mein kya farak hai?
---
Field class pe declare hota hai aur tab tak rehta hai jab tak object zinda hai, jabki parameter ek local variable hai jo sirf ek method call tak rehta hai. `rename` jaisa method incoming parameter ko field mein copy karta hai taaki call khatam hone ke baad bhi object value yaad rakhe.
:::

:::qa
main bina object banaye line() ko seedha call kyun nahi kar sakta?
---
`line()` ek instance method hai jo object ke fields padhta hai, jabki `main` `static` hai aur uska apna koi object nahi hota. Pehle `new` se object banana padta hai aur phir us par method call karni hoti hai (`meera.line()`).
:::
