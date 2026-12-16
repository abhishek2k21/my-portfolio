---
title: "Adapter aur decorator"
slug: structural-patterns
section: lld
description: "250 paise rupees 2 bante hain, aur 99 paise rupees 0. Wrap shirt 800 mein 40 jodta hai."
tags: ["adapter", "decorator", "structural"]
code: java
template: concept
---

## Why it matters

Purana till paise nahi, seedha rupees maangta hai, aur naya caller paise bhejta hai. Till ko dubara likhoge to purane caller tootenge jo pehle se rupees dete hain. Wrap alag sawal hai: shirt ki class ko chhue bina price badhani hai. Interviewer yeh poochta hai ki wrap shirt ka subclass kyun nahi hai. Asli job mein purani API ke aage ek chhoti class khadi hoti hai, aur purani file band rehti hai.

## Definition

Structural pattern nayi class ko purane object ke aage rakhta hai, taaki purani class edit na ho. English term structural pattern hai. Adapter do method shapes ke beech convert karta hai. Decorator wahi interface rakhta hai aur extra kaam jodta hai.

Chhota example: `250` paise `rupees 2` bante hain. `99` paise `rupees 0` bante hain, kyunki integer division remainder gira deta hai. Shirt `800` hai. Wrap ke baad `shirt+wrap 840` hai.

## How it works

### Adapter units badalta hai, till nahi

`LegacyTill.collectRupees` jo rupees aaye wahi return karta hai. Woh paise nahi jaanta. `PaisePay` naya interface hai. `pay` paise leta hai aur string deta hai. `TillAdapter` till ko field mein rakhta hai. `pay` pehle `paise / 100` karta hai, phir `till.collectRupees` call karta hai, phir `"rupees "` jodta hai.

`250 / 100` integer division mein `2` hai. Remainder `50` gir jaata hai. `99 / 100` `0` hai, kyunki `99` `100` se chhota hai. Java positive integers pe remainder ko neeche ki taraf nahi, zero ki taraf kaat-ti hai. Yahan dono positive hain, isliye `99` ek rupee nahi banta. Round up chahiye hota to `50` jod kar divide karte. Yeh file woh nahi karti. `99` ka print `rupees 0` hai. Galat ummeed `rupees 1` hai.

Adapter isliye hai kyunki doosri class ka contract alag hai. Purana method `collectRupees(int rupees)` hai. Naya method `pay(int paise)` hai. Caller naya interface pakadta hai: `PaisePay pay = new TillAdapter(new LegacyTill())`. Till ki file mein paise ka shabd nahi aata. Naye caller ko `/ 100` har jagah nahi likhna. Conversion ek class mein hai. Till ko edit karoge to jo purana code `collectRupees(2)` likhta hai, woh achanak paise samajh baithega aur `2` ko `2` paise maan lega. Adapter dono duniya ko alag rakhta hai.

### Decorator subclass nahi, wrapper hai

`PricedItem` `price()` aur `label()` maangta hai. `PlainShirt` `800` aur `shirt` deta hai. `WrapFee` andar ek `PricedItem` rakhta hai. `price` `inner.price() + 40` hai. `label` `inner.label() + "+wrap"` hai. Shirt class mein `40` kahin nahi hai. Wrap class mein `800` kahin nahi hai. `800` shirt se aata hai, `40` wrap se.

`main` pehle plain shirt print karta hai: `shirt 800`. Phir `new WrapFee(plain)` print karta hai: `shirt+wrap 840`. `840` `800 + 40` hai. Wrap ne `800` replace nahi kiya. Usne joda. Plain variable ab bhi `800` dikhata hai, kyunki wrap alag object hai. Andar wahi shirt hai.

Subclass se yeh isliye nahi banta kyunki doosra extra, jaise gift aur express, shirt ki nayi child class maangega, phir dono extras ke liye teesri child. Wrapper same interface hai. Doosra wrap `new WrapFee` ko phir se wrap kar sakta hai. Yeh file ek baar wrap karti hai. Shape wahi hai: bahar wala object andar wale se poochhta hai, phir apna hissa jodta hai. Shirt ko pata nahi ki use wrap kiya gaya.

### Dono wrap hain, kaam alag hai

Adapter caller ka interface badalta hai. `PaisePay` aur `LegacyTill` same method nahi hain. Decorator caller ka interface nahi badalta. Plain shirt aur wrap dono `PricedItem` hain. Caller `price()` aur `label()` dono pe call karta hai. Is farak se tool chunta hai. Units ya method ka naam badalna ho to adapter. Same methods pe extra fee ya extra shabd jodna ho to decorator.

Adapter ke andar conversion ek number hai, `100`. Decorator ke andar extra ek number hai, `40`. Dono numbers class mein likhe hain, caller mein nahi. Caller `250` aur `99` bhejta hai, ya shirt pakadta hai. Rule badle to ek class badalti hai.

| | Adapter | Decorator |
| --- | --- | --- |
| Kya hai | Doosre method shape mein convert karta hai | Same interface pe extra jodta hai |
| Syntax | `pay(int paise)` se `collectRupees` | `inner.price() + 40` |
| Kab use karo | Purani class ki unit alag ho | Caller pehle se wahi methods maangta ho |
| Speed ya memory | Ek divide, ek call | Ek extra object, ek jod |
| Common pitfall | `99` ko `1` rupee round samajhna | Shirt ka subclass bana kar wrap jodna |

Unit badalti ho to adapter chuno. Method same rahe aur sirf fee jude to decorator chuno. Shirt ko wrap ke liye extend mat karo.

## Example

`250` paise aur `99` paise adapter se kya banenge? Dono lines output se pehle guess karo.

```java RupeeAdapter.java run
class LegacyTill {
    int collectRupees(int rupees) {
        return rupees;
    }
}

interface PaisePay {
    String pay(int paise);
}

class TillAdapter implements PaisePay {
    private final LegacyTill till;

    TillAdapter(LegacyTill till) {
        this.till = till;
    }

    public String pay(int paise) {
        int rupees = paise / 100;
        return "rupees " + till.collectRupees(rupees);
    }
}

public class RupeeAdapter {
    public static void main(String[] args) {
        // Adapter turns paise into rupees. 99 paise becomes 0 rupees.
        PaisePay pay = new TillAdapter(new LegacyTill());
        System.out.println(pay.pay(250));
        System.out.println(pay.pay(99));
    }
}
```

**Expected output**

```output
rupees 2
rupees 0
```

`250 / 100` `2` hai. Till wahi `2` lautata hai. Line `rupees 2` hai. `99 / 100` `0` hai. Line `rupees 0` hai. Remainder print nahi hota. Till ne divide nahi kiya. Adapter ne kiya.

Shirt akeli kya bolegi, aur wrap ke baad price kya hogi? Output se pehle dono lines guess karo.

```java GiftWrap.java run
interface PricedItem {
    int price();

    String label();
}

class PlainShirt implements PricedItem {
    public int price() {
        return 800;
    }

    public String label() {
        return "shirt";
    }
}

class WrapFee implements PricedItem {
    private final PricedItem inner;

    WrapFee(PricedItem inner) {
        this.inner = inner;
    }

    public int price() {
        return inner.price() + 40;
    }

    public String label() {
        return inner.label() + "+wrap";
    }
}

public class GiftWrap {
    public static void main(String[] args) {
        // Decorator adds 40 and keeps the shirt label. The shirt class stays as it was.
        PricedItem plain = new PlainShirt();
        PricedItem gift = new WrapFee(plain);
        System.out.println(plain.label() + " " + plain.price());
        System.out.println(gift.label() + " " + gift.price());
    }
}
```

**Expected output**

```output
shirt 800
shirt+wrap 840
```

Plain object `shirt` aur `800` deta hai. Wrap usi object se `800` maangta hai, `40` jodta hai, aur label ke end mein `+wrap` lagata hai. `840` replace nahi, jod hai. Plain line wrap ke baad bhi `shirt 800` rehti, kyunki pehla print plain reference pe hai.

Khud try karo. `pay(100)` is adapter pe kya print karega?

:::answer
`rupees 1`. `100 / 100` `1` hai. Remainder `0` hai. `99` isliye `0` tha kyunki woh `100` se ek kam hai. `100` poora ek rupee hai. Till sirf woh `1` lautata hai jo adapter ne diya.
:::

## Common mistakes

- `LegacyTill` ko paise sikhana, taaki purana caller jo rupees bhejta hai galat unit pe chala jaaye.
- Wrap ke liye `PlainShirt` ka subclass banana. Doosra extra phir ek aur subclass maangega.
- `99` paise ko `1` rupee maan lena. Integer division `0` deti hai.
- Andar ki `800` ko hata kar sirf `40` rakhna. Wrap jodta hai, replace nahi karta.
- Adapter aur decorator ko ek naam de dena. Ek interface badalta hai, doosra wahi interface rakhta hai.

## Summary

- **Adapter.** Paise ko `100` se divide karke till ko rupees deta hai. `250` se `rupees 2` banta hai.
- **Remainder.** `99 / 100` `0` hai. Yeh file round up nahi karti.
- **Decorator.** `WrapFee` shirt se price maangta hai aur `40` jodta hai.
- **Do lines.** `shirt 800` andar hai. `shirt+wrap 840` bahar hai. Shirt class edit nahi hoti.
- **Same type.** Wrap `PricedItem` hai, shirt ka subclass nahi. Caller `price` aur `label` pe hi rehta hai.

Agla chapter Strategy aur observer hai, jahan fare plan swap hota hai aur ek drop kai listeners ko batata hai.

## Practice

1. `pay(150)` kya return karega, aur remainder kahan gaya?

:::answer
`rupees 1`. `150 / 100` integer division `1` hai. `50` remainder gir jaata hai. Till ko `1` milta hai, `150` nahi. Line `rupees 1` hai. `rupees 2` tab hota jab paise `200` ya usse zyada hote, `250` ki tarah.
:::

2. `WrapFee` ko `PlainShirt` ka subclass bana doge to doosra wrap, express fee, code mein kahan phaslega?

:::answer
Shirt ki family mein ek aur class chahiye, phir gift aur express dono ke liye teesri class. `WrapFee` ab `PricedItem` hai aur andar koi bhi `PricedItem` rakh sakta hai. Doosra extra usi wrap ko phir se wrap kar sakta hai. Shirt ki file band rehti hai. `price` andar se number lekar `40` jodti hai.
:::

## Interview Q&A

:::qa
Adapter till ko edit karne se behtar kyun hai?
---
`LegacyTill.collectRupees` rupees leta hai aur wahi number lautata hai. Naya caller paise bhejta hai. Till ko paise sikhaoge to purana caller jo `2` rupees bhejta hai galat unit pe chala jaayega. `TillAdapter` `paise / 100` karta hai aur till ko rupees deta hai. `250` `rupees 2` hai. `99` `rupees 0` hai. Conversion ek class mein hai.
:::

:::qa
99 paise 1 rupee kyun nahi hai?
---
Java integer division remainder gira deti hai. `99 / 100` `0` hai, kyunki `99` ek poora `100` nahi banata. Round up ke liye divide se pehle `50` jodna padta. Yeh `pay` method woh jod nahi karta. Print `rupees 0` hai. `100` paise `rupees 1` hote, kyunki remainder `0` hai aur quotient `1` hai.
:::

:::qa
Decorator shirt ke subclass se kaise alag hai?
---
`WrapFee` `PlainShirt` ko extend nahi karta. Woh `PricedItem` implement karta hai aur andar ek `PricedItem` rakhta hai. `price` `inner.price() + 40` hai. Label `shirt+wrap` hai. Subclass har naye extra ke liye nayi child class maangta hai. Wrapper same interface pe stack ho sakta hai. Shirt ki file mein `40` nahi hai.
:::

:::qa
Adapter aur decorator ka farak interface pe kya hai?
---
Adapter caller ko naya method deta hai. `PaisePay.pay` aur `LegacyTill.collectRupees` same signature nahi hain. Decorator caller ka method nahi badalta. Plain shirt aur wrap dono `price` aur `label` dete hain. Unit badalni ho to adapter. Same calls pe fee jodni ho to decorator. Dono purani class ko edit nahi karte.
:::
