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

Har requirement ek simple sentence se shuru hoti hai, aur design us sentence ke nouns aur verbs se banta hai—`Manager` naam ki kisi khaali class se nahi. `quickly` jaisa word kabhi class nahi banta, kyunki uske paas na koi field hai aur na hi koi method. Interviewer aksar pehla breakdown poochta hai: kaun sa word class banega, kaun sa method, aur kaun sa skip hoga. Asli job mein ticket tab banti hai jab noun ke paas id, naam, aur price ho, aur verb unhe ek action mein jode.

## Definition

Jis noun ke paas apna data ho woh class banta hai, aur jo verb us data par kaam kare woh method banta hai—English mein is breakdown ko noun-verb analysis kehte hain. Jo words sirf kaam karne ka tarika batate hain (jaise `quickly` adverb), unhe skip kar diya jaata hai aur unke liye koi class nahi banti.

Chhota example: `customer` aur `order` class bante hain, `place` method banta hai, `quickly` skip hota hai, aur jo ticket banti hai woh `order 12 idli 40` print karti hai.

## How it works

### Pehle word ka kaam, phir class ka naam

`NounPick.kind` ek word lekar use classify karta hai: `customer`, `restaurant`, `dish`, aur `order` par `"class"`, `place`, `add`, aur `cancel` par `"method"`, aur baaki sab par `"skip"` return karta hai. `main` mein `customer`, `place`, `quickly`, aur `order` chalane par `customer class`, `place method`, `quickly skip`, aur `order class` print hota hai.

`quickly` ko isliye skip kiya gaya kyunki woh ek adverb hai—woh bas yeh batata hai ki kaam kitni tezi se hua, aur na kuch store karta hai na kuch badalta hai. Uske liye class banane par sirf ek khaali box milega jismein na field hoga na method. Notice karo ki `restaurant` bhi `kind` ki list mein hai, bhale hi `main` ne use sample array mein print nahi kiya.

Yeh pehla program sirf labels deta hai, koi object nahi banata. Pehle sahi classification zaroori hai, kyunki galat label dene par aage galat classes ban jaayengi; aur jo word `skip` mark ho uske liye kabhi `new` nahi likha jaata.

### Fields wahi hain jo sentence mein hain

`PlateItem` mein do `final` fields hain—`name` aur `price`—jo banne ke baad nahi badalte, jabki `FoodTicket` mein ek `id` aur ek `PlateItem` hota hai. `line()` method `"order "` ke saath id, dish ka naam, aur price jodta hai, isliye `new PlateItem("idli", 40)` aur `new FoodTicket(12, plate)` milkar `order 12 idli 40` print karte hain.

Yahan `id` order ki pehchan hai, `idli` dish ka naam hai, aur `40` price hai. Price alag class isliye nahi hai kyunki `40` ka apna koi method nahi hai—woh bas `PlateItem` ka ek field hai (haan, agar baad mein tax ya discount ka rule aaye to alag class ban sakti hai). Dish ek class hai kyunki naam aur price saath rehte hain, aur order ek class hai kyunki `FoodTicket` id ko us plate se jodta hai.

Pehle program mein `place` ek method label tha, jabki doosre program mein wahi kaam `main` ke andar `new FoodTicket` banakar kiya gaya hai aur `Customer` class ko chhod diya gaya hai taaki ticket ke fields seedhe dikh sakein. Interview mein aap `Customer` ko ticket ka owner bana sakte ho; yahan focus sirf order line print karne par hai.

### Verb naya noun nahi hai

Agar agla requirement kahe ki kitchen order accept karega, to `accept` purani class par ek naya method banega, naya noun nahi—bilkul waise hi jaise `cancel` pehle se ek method hai. Naya noun sirf tab banta hai jab koi naya data aaye, jaise alag payment jiska apna id ho; maujooda data par ek naya action aane se sirf ek method badhta hai.

Ek hi class ke do verbs ko alag classes mein tab baanta jaata hai jab unke badalne ki wajah alag ho. Jaise `line()` sirf print karta hai; agar wahi class payment bhi process kare, to formatting aur paise ka rule ek hi file mein chipak jaayenge. Is chhote chapter mein ticket sirf ek line format karti hai aur koi payment handle nahi karti.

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
