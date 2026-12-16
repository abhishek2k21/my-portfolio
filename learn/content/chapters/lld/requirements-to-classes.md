---
title: "Requirement se classes"
slug: requirements-to-classes
section: lld
description: "customer aur order class bante hain, place method banta hai, quickly skip hota hai. Ticket order 12 idli 40 hai."
tags: ["requirements", "classes", "nouns"]
code: java
template: concept
---

## Why it matters

Requirement ek sentence hai. Design us sentence ke nouns aur verbs hain, Manager naam ki khaali class nahi. `quickly` jaisa word class nahi banta, kyunki uske paas na field hai na method. Interviewer pehla kaat maangta hai: kaun sa word class hai, kaun sa method, kaun sa skip. Asli job mein ticket tab banti hai jab noun ke paas id, naam, aur price hon, aur verb unhe ek line mein jode.

## Definition

Noun jiske paas data ho class banta hai, aur verb jo us data ko badle method banta hai. English mein is kaat ko noun-verb analysis kehte hain. Jo word sirf tarika bataye, jaise `quickly`, woh skip hai. Uske liye class nahi banti. Khaali naam wala box sentence khatam nahi karta.

Chhota example: `customer` class hai, `place` method hai, `quickly` skip hai, `order` class hai. Jo ticket banti hai uski line `order 12 idli 40` hai.

## How it works

### Pehle word ka kaam, phir class ka naam

`NounPick.kind` ek word leta hai. `customer`, `restaurant`, `dish`, aur `order` `class` return karte hain. `place`, `add`, aur `cancel` `method` return karte hain. Baaki sab `skip` hai. `main` chaar words chalaata hai: `customer`, `place`, `quickly`, `order`. Print char lines hain: `customer class`, `place method`, `quickly skip`, `order class`.

`quickly` isliye skip hai kyunki woh adverb hai. Woh batata hai kaam kitni jaldi hua. Woh kuch store nahi karta aur kuch badalta nahi. Usse class banaoge to box khaali hoga: na field, na method. `restaurant` list mein class hai, lekin is `main` ne use print nahi kiya. Method tayyar hai. Sample us word ko array mein nahi daalta.

Yeh pehla program sirf label deta hai. Woh object nahi banata. Label galat ho to doosra program galat noun pakdega. Isliye kaat pehle hai, `new` baad mein. Jo word `skip` hai uske liye `new` likhna hi nahi.

### Fields wahi hain jo sentence mein hain

`PlateItem` ke paas `name` aur `price` hain. Dono `final` hain. Is sample mein plate banne ke baad badalte nahi. `FoodTicket` ke paas `id` aur ek `PlateItem` hai. `line` `"order "` + id + space + name + space + price return karti hai. `main` `new PlateItem("idli", 40)` karta hai, phir `new FoodTicket(12, plate)`. Print `order 12 idli 40` hai.

`id` order ki identity hai. `idli` dish ka naam hai. `40` price hai. Price alag class nahi hai, kyunki `40` ka koi method nahi. Woh `PlateItem` ka field hai. Agar price pe baad mein tax ka rule aaye, tab alag class ki baat hai. Is sentence mein woh ek number hai. Dish class isliye hai kyunki naam aur price ek saath rehte hain. Order class isliye hai kyunki id us plate ko ek ticket se jaanta hai.

`place` pehle program mein method label hai. Doosre program mein woh `main` ka `new FoodTicket` hai. Alag method `place` naam se is file mein nahi hai. Kaam wahi hai: ek customer ke order ko dish aur price ke saath bithana. Customer ka object is doosri file mein nahi hai. Pehli file ne `customer` ko class kaha. Doosri file ticket dikhati hai. Interview mein aap customer ko ticket ka maalik bana sakte ho. Yahan print sirf order ki line hai, taaki fields seedhe dikhein.

### Verb naya noun nahi hai

Agar agla sentence kahe ki kitchen order accept kare, `accept` ek aur method hai. Woh naya noun nahi. `kind` use tab `method` kahega jab word list mein ho. `cancel` pehle se method hai. Naya noun tab banta hai jab naya data aaye, jaise ek alag payment jiske paas apna id ho. Sirf ek aur kaam, bina naye data ke, purani class pe ek method hai.

Do verbs ek class pe tab alag hain jab unke badalne ki wajah alag ho. `line` sirf print karti hai. Agar wahi class payment bhi kaate, format aur paise ka rule ek file mein chipak jaayenge. Is chapter ka sample itna chhota hai ki ticket sirf line banati hai. Payment yahan hai hi nahi.

| | Noun | Verb | Adverb |
| --- | --- | --- | --- |
| Kya hai | Data ka maalik, class | Data badalne wala kaam, method | Tarika, skip |
| Syntax | `class FoodTicket` | `line()` ya `place` | `quickly` par koi `new` nahi |
| Kab use karo | Id, naam, ya price ho | Sentence kaam karwana chahe | Word sirf jaldi ya dheere kahe |
| Speed ya memory | Ek object, uske fields | Ek call | Kuch allocate nahi |
| Common pitfall | Price ko alag class bana dena | `quickly` ko method maan lena | Khaali Manager class bana dena |

Field ho to class chuno. Kaam ho to method chuno. Sirf tarika ho to skip karo. `quickly` ke liye box mat banao.

## Example

Chaar words class, method, ya skip mein kya girenge? Output se pehle char lines guess karo.

```java NounPick.java run
public class NounPick {
    static String kind(String word) {
        if (word.equals("customer") || word.equals("restaurant") || word.equals("dish") || word.equals("order")) {
            return "class";
        }
        if (word.equals("place") || word.equals("add") || word.equals("cancel")) {
            return "method";
        }
        return "skip";
    }

    public static void main(String[] args) {
        // Nouns become class candidates. Verbs become method candidates. Adverbs are skipped.
        String[] words = {"customer", "place", "quickly", "order"};
        for (String word : words) {
            System.out.println(word + " " + kind(word));
        }
    }
}
```

**Expected output**

```output
customer class
place method
quickly skip
order class
```

`customer` aur `order` list ke class words hain. `place` method list mein hai. `quickly` dono lists mein nahi hai, isliye `skip`. `kind` object nahi banata. Woh sirf label return karta hai.

Ab ek ticket. Id `12`, dish `idli`, price `40`. Line kya hogi? Output se pehle guess karo.

```java DeskOrder.java run
class PlateItem {
    final String name;
    final int price;

    PlateItem(String name, int price) {
        this.name = name;
        this.price = price;
    }
}

class FoodTicket {
    final int id;
    final PlateItem plate;

    FoodTicket(int id, PlateItem plate) {
        this.id = id;
        this.plate = plate;
    }

    String line() {
        return "order " + id + " " + plate.name + " " + plate.price;
    }
}

public class DeskOrder {
    public static void main(String[] args) {
        // One plate and one ticket. The price is a lesson number.
        PlateItem plate = new PlateItem("idli", 40);
        FoodTicket ticket = new FoodTicket(12, plate);
        System.out.println(ticket.line());
    }
}
```

**Expected output**

```output
order 12 idli 40
```

`line` pehle `order `, phir id `12`, phir space, phir `idli`, phir space, phir `40` jodti hai. Naam aur price plate ke fields hain. Id ticket ka field hai. Price apni class nahi hai. `quickly` is line mein kahin nahi hai, kyunki pehle program ne use skip kiya.

Khud try karo. `kind("cancel")` aur `kind("restaurant")` kya return karenge?

:::answer
`cancel` `method` hai, kyunki woh doosri `if` mein hai. `restaurant` `class` hai, kyunki woh pehli `if` mein hai. Dono words `main` ke array mein nahi hain, isliye sample unhe print nahi karta. Method unhe pehle se jaanta hai.
:::

## Common mistakes

- `quickly` ko class bana dena. Uske paas field nahi hai.
- Price `40` ko alag class bana dena, jab woh `PlateItem` ka ek number hai.
- `place` ko naya noun maan lena. Woh kaam hai, data nahi.
- Sirf class ka naam likhna aur id, naam, price na rakhna. Khaali box sentence complete nahi karta.
- `kind` ke label ko hi object samajh lena. Pehli file print karti hai. Doosri file `new` karti hai.

## Summary

- **Kaat.** `customer` aur `order` class hain. `place` method hai. `quickly` skip hai.
- **Skip.** Adverb na data rakhta hai na kaam karta hai. Uske liye `new` nahi hai.
- **Ticket.** `FoodTicket` id `12` rakhta hai aur `PlateItem` ko pakadta hai.
- **Line.** Print `order 12 idli 40` hai. Naam aur price plate ke hain.
- **Price field.** `40` ka apna method nahi hai, isliye woh class nahi bana.

Agla chapter Parking lot hai, jahan ek spot ek plate rakhta hai ya khaali rehta hai.

## Practice

1. `kind("fast")` kya return karega, aur us word ki class kyun nahi banti?

:::answer
`skip`. `fast` na pehli list mein hai na doosri mein. Woh `quickly` ki tarah tarika batata hai. Uske paas id, naam, ya price nahi. Class tab banti hai jab word data own kare. Method tab banta hai jab word `place`, `add`, ya `cancel` jaisa kaam ho. `fast` dono nahi hai.
:::

2. `new FoodTicket(7, new PlateItem("dosa", 50)).line()` kya print karega?

:::answer
`order 7 dosa 50`. `line` id, plate ka naam, aur plate ki price ko spaces se jodti hai. `7` ticket ka id hai. `dosa` aur `50` plate ke fields hain. `quickly` is string mein nahi aata. Price ab bhi field hai, alag class nahi.
:::

## Interview Q&A

:::qa
quickly class kyun nahi hai?
---
`quickly` adverb hai. Woh batata hai kaam kitni jaldi hua. Woh id, naam, ya price store nahi karta, aur woh kisi field ko badalta nahi. `kind` use `skip` deta hai. Class us word ki banti hai jiske paas data ho, jaise `customer` aur `order`. Khaali Manager box sentence ko complete nahi karta.
:::

:::qa
place method hai aur order class hai. Farq kya hai?
---
`order` data own karta hai: ek id aur ek plate. `place` woh kaam hai jo ticket banata hai. Pehli file `place` ko `method` label deti hai. Doosri file woh kaam `new FoodTicket(12, plate)` se karti hai. Verb naya noun nahi banta. Naya noun tab aata hai jab naya data aaye, sirf naya kaam nahi.
:::

:::qa
40 alag class kyun nahi hai?
---
Is sentence mein `40` ek number hai. Uska koi method nahi. Woh `PlateItem` ka `price` field hai, `name` `idli` ke saath. `line` use seedha print karti hai: `order 12 idli 40`. Alag class tab banti jab price pe apna rule ho, jaise tax. Yeh chapter woh rule nahi chalata. Number field rehta hai.
:::

:::qa
Pehli file object kyun nahi banati?
---
`NounPick` sirf label deta hai: class, method, ya skip. Galat label pe `new` galat box banata. `quickly` skip hai, isliye uska `new` hai hi nahi. `DeskOrder` tab `new` karta hai jab nouns pakke hon: plate ke paas naam aur price, ticket ke paas id. Print `order 12 idli 40` un fields ka proof hai.
:::
