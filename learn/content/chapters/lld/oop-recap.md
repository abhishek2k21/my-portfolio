---
title: "Class, object, aur encapsulation"
slug: oop-recap
section: lld
description: "Wallet ka balance private hai. spend(40) paid 60 deta hai, aur spend(80) blocked 60 deta hai."
tags: ["class", "encapsulation", "polymorphism"]
code: java
template: concept
---

## Why it matters

Agar wallet ka balance public ho, to koi bhi doosri class use zero kar sakti hai, aur spend ka check kabhi chalta hi nahi. Bike aur cab alag kiraya dete hain, lekin caller ko har jagah if likhna nahi chahiye. Interviewer class, object, encapsulation, aur polymorphism alag-alag poochta hai. Asli job mein payment code balance ko seedha field ki tarah bahar nahi deta. Woh ek method deta hai, aur wahi method mana karta hai jab paise kam hon.

## Definition

Object apna data chhupata hai aur sirf method se badalta hai. English mein is rule ko encapsulation kehte hain. Class blueprint hoti hai. `new` us blueprint se ek object banata hai. `WalletBox` ka field `paise` private hai. Caller `spend` call karta hai. Field seedha assign nahi hota.

Chhota example: wallet 100 se shuru hota hai. `spend(40)` `paid 60` deta hai. `spend(80)` `blocked 60` deta hai, kyunki 80, 60 se bada hai. Field 60 pe rehta hai.

## How it works

### Class blueprint hai, object ek sample hai

`WalletBox` class batati hai ki `paise` naam ka field hoga aur `spend` naam ka method hoga. Jab tak `new WalletBox(100)` nahi chalta, koi balance memory mein nahi hai. `new` ek object banata hai aur constructor `paise` ko 100 set karta hai. Doosra `new` doosra object hai. Dono objects class ka code share karte hain. Unke `paise` share nahi hote. Isliye ek wallet par `spend` doosre wallet ke number ko nahi chhuta. Interview mein class ko blueprint kaho. Object ko us blueprint ka ek chalta hua sample kaho. `main` ke andar jo variable `wallet` hai, woh object khud nahi hai. Woh reference hai. Reference us object ki taraf point karta hai jise `new` ne banaya.

Field tab zinda hota hai jab object banta hai. Class file disk pe rehti hai. Balance us file mein nahi rehta. Balance us object mein rehta hai jo program chalte waqt banta hai. Do wallets ek saath 100 aur 40 rakh sakte hain. Dono ka `spend` wahi source code hai. Jo number ghate, woh us object ka hai jiske reference pe aapne method call kiya. `this.paise` wahi field hai. Agar aap class ka naam bol kar ruko, aapne abhi tak koi balance nahi banaya.

### Private field rule ko compiler ke paas rakhta hai

Agar `paise` public hota, caller `wallet.paise = wallet.paise - 80` likh sakta tha jab box mein 60 hi hote. Compiler rukta nahi. Rule source mein tha, lekin caller ne use chhod diya. `private` compiler se yeh kehlwata hai ki class ke bahar se field dikhe hi nahi. Sirf `WalletBox` ke methods field ko padh ya likh sakte hain. `spend` ke andar pehla check `cost > paise` hai. Agar cost bada hai, method field ko chhod deta hai aur `"blocked "` ke saath bacha hua number return karta hai. Agar cost chhota ya barabar hai, method `paise -= cost` karta hai aur `"paid "` ke saath naya number return karta hai.

Pehla call `spend(40)` hai. 40, 100 se bada nahi hai. Field 60 ban jaata hai. Return `paid 60` hai. Doosra call `spend(80)` hai. 80, 60 se bada hai. Assignment nahi hoti. Return `blocked 60` hai. Field ab bhi 60 hai. Yeh refusal bhi design hai. Sirf happy path wala method class ko rule nahi deta. Jo caller return value chhod de, use pata hi nahi chalega ki pay ruka. Isliye `main` dono lines print karta hai. Pehli line success hai. Doosri line mana hai, aur number wahi hai jo field mein pada hai.

`cost > paise` strict hai. `spend(60)` jab field 60 ho, andar jaata hai, kyunki 60, 60 se bada nahi hai. Field 0 ho jaata hai aur return `paid 0` hota hai. Barabar cost allowed hai. Usse ek rupaya zyada blocked hai. Yeh boundary program mein likhi hai. Caller ise guess nahi karta.

### Same method name, do bodies

`RideKind` interface `fare(int km)` maangta hai. Jo class `implements RideKind` likhe, use wahi method dena padta hai. `BikeRide` `10 + 5 * km` return karta hai. `CabRide` `40 + 12 * km` return karta hai. Char kilometre pe bike `10 + 20` hai, matlab 30. Cab `40 + 48` hai, matlab 88. Caller ka variable type `RideKind` hai. Asli object `BikeRide` ya `CabRide` hai. Method call object ki body pe jaata hai, variable ke type ki khaali body pe nahi. English mein isko polymorphism kehte hain.

Caller `if` nahi likhta. Nayi ride tab aati hai jab nayi class interface implement kare. Purane caller ka source wahi rehta hai. Inheritance yahan isliye fit hai kyunki dono rides ek contract share karti hain: kilometre do, kiraya number lo. Agar do classes sirf naam se milti hon aur method ka matlab alag ho, `extends` galat tool hai. Shared helper ke liye parent mat banao. Parent tab banao jab har child wahi sawal ka jawab de sake, bina caller ko surprise diye.

Interface khud object nahi hai. `new RideKind()` compile nahi hota. `new BikeRide()` object hai, aur woh object interface ke variable mein baith sakta hai. Compiler check karta hai ki class ne `fare` diya. Runtime check karta hai ki variable ke peeche kaun sa object hai, aur usi ki body chalti hai. Isliye print badalta hai jab object badalta hai. Caller ki line `bike.fare(4)` aur `cab.fare(4)` same shape ki hai.

| | Private field | Public field |
| --- | --- | --- |
| Kya hai | Number sirf method ke andar badalta hai | Koi bhi class field ko seedha likh sakti hai |
| Syntax | `private int paise` aur `spend` | `public int paise` aur seedha assign |
| Kab use karo | Jab rule ho, jaise paise kam na hon | Jab number pe koi check na ho |
| Speed ya memory | Ek method call aur ek compare | Seedha write, check nahi |
| Common pitfall | Return chhod dena aur samajhna ki pay ho gaya | Caller balance ko negative kar de |

Rule wale number ke liye private field chuno, kyunki `spend` hi mana kar sakta hai. Public field tab chuno jab value pe koi refusal na ho.

## Example

Wallet 100 se shuru hota hai. Pehla `spend(40)` ke baad kitne paise bachte hain, aur doosra `spend(80)` field ko 20 pe le jaata hai ya 60 pe chhodta hai? Dono lines output se pehle guess karo.

```java AccountBox.java run
class WalletBox {
    private int paise;

    WalletBox(int paise) {
        this.paise = paise;
    }

    String spend(int cost) {
        if (cost > paise) {
            return "blocked " + paise;
        }
        paise -= cost;
        return "paid " + paise;
    }
}

public class AccountBox {
    public static void main(String[] args) {
        // Private balance. Callers use spend, not the field.
        WalletBox wallet = new WalletBox(100);
        System.out.println(wallet.spend(40));
        System.out.println(wallet.spend(80));
    }
}
```

**Expected output**

```output
paid 60
blocked 60
```

Pehli line `paid 60` hai. 100 mein se 40 gaya, 60 bacha. Doosri line `blocked 60` hai. 80, 60 se bada hai, isliye `paise -= cost` chala hi nahi. Print mein 60 isliye hai kyunki field ab bhi 60 hai. `blocked 20` galat hota, kyunki method ne ghataaya nahi.

Ab char kilometre pe bike aur cab. Dono ka variable type `RideKind` hai. Numbers same honge ya alag? Output se pehle dono lines guess karo.

```java RideFare.java run
interface RideKind {
    int fare(int km);
}

class BikeRide implements RideKind {
    public int fare(int km) {
        return 10 + 5 * km;
    }
}

class CabRide implements RideKind {
    public int fare(int km) {
        return 40 + 12 * km;
    }
}

public class RideFare {
    public static void main(String[] args) {
        // One RideKind reference, two classes, both quoted for 4 km.
        RideKind bike = new BikeRide();
        RideKind cab = new CabRide();
        System.out.println("bike " + bike.fare(4));
        System.out.println("cab " + cab.fare(4));
    }
}
```

**Expected output**

```output
bike 30
cab 88
```

`bike.fare(4)` object `BikeRide` pe jaata hai. `10 + 5 * 4` hai 30. `cab.fare(4)` object `CabRide` pe jaata hai. `40 + 12 * 4` hai 88. Caller ne vehicle ka naam `if` mein nahi likha. Usne method call kiya. Print isliye alag hai kyunki object alag hai.

Khud try karo. Wallet 100 hai. Pehla call `spend(100)` hai. Doosra call `spend(1)` hai. Dono lines kya hongi?

:::answer
Pehli line `paid 0` hai. 100, 100 se bada nahi hai, isliye poora balance kat ta hai. Doosri line `blocked 0` hai. 1, 0 se bada hai, isliye field 0 pe rehta hai aur method ghataata nahi.
:::

## Common mistakes

- `paise` ko public rakhna, taaki koi bhi caller use zero ya negative kar de.
- `blocked` wali line ko bhi ghatati hui samajhna. Doosra `spend(80)` field ko 60 pe chhodta hai.
- Har call site pe `if` likhna, jabki `fare` override ho sakta hai.
- Class aur object ko ek maan lena. Class blueprint hai. `main` ka wallet ek object hai.
- Return value chhod dena. Caller ko tab pata nahi chalta ki pay ruka.

## Summary

- **Private field.** `paise` sirf `spend` ke andar badalta hai, aur class ke bahar se assign nahi hota.
- **Refusal.** Doosra `spend(80)` `blocked 60` print karta hai, aur balance 60 pe hi rehta hai.
- **Class aur object.** Class blueprint hai, aur `new WalletBox(100)` ek object hai jiska balance alag hai.
- **Shared method.** Bike aur cab `fare` share karte hain, aur 4 km pe 30 aur 88 dete hain.
- **Caller.** `RideKind` variable object ka class naam `if` se nahi poochta. Body object ki chalti hai.

Agla chapter SRP aur OCP hai. Ek class ek kaam rakhegi, aur naya rule nayi class hoga.

## Practice

1. `WalletBox` 50 se shuru hota hai. `spend(20)` ke baad `spend(40)` kya return karta hai, aur field kitna rehta hai?

:::answer
Pehla call `paid 30` return karta hai, kyunki 20, 50 se chhota hai aur 30 bachta hai. Doosra call `blocked 30` return karta hai. 40, 30 se bada hai, isliye field 30 pe rehta hai. `paid 10` galat hota, kyunki assignment refusal branch mein hoti hi nahi.
:::

2. `RideKind ride = new CabRide();` hai aur aap `ride.fare(4)` call karte ho. Print kya hai, aur bike wala number kyun nahi aata?

:::answer
Print `88` hai, kyunki `40 + 12 * 4` cab ki body hai. Variable ka type `RideKind` hai, lekin object `CabRide` hai. Method object ki body chalti hai. Bike ka 30 tab aata jab object `BikeRide` ho. Type ka naam akela number nahi chunta.
:::

## Interview Q&A

:::qa
Class aur object mein kya farak hai?
---
Class blueprint hai. Woh batati hai ki field ka naam kya hoga aur method kya karega. Object `new` se banta hai, jaise `new WalletBox(100)`, aur uske paas apna balance hota hai. Do objects ek class share kar sakte hain aur alag balance rakh sakte hain. Variable object nahi hota. Woh object ka reference hota hai.
:::

:::qa
Encapsulation is wallet mein kya bachata hai?
---
Yeh rule bachata hai ki balance negative na ho. `paise` private hai, isliye caller field ko seedha assign nahi kar sakta. `spend` cost ko tabhi ghataata hai jab cost balance se bada na ho. `spend(80)` jab 60 bache hon, `blocked 60` deta hai aur field ko chhod deta hai. Bina private field ke wahi rule caller ke bharose reh jaata hai.
:::

:::qa
Ride program mein polymorphism kya hai?
---
Caller ka variable type `RideKind` hai, aur method ka naam `fare` hai. `BikeRide` 4 km pe 30 deta hai. `CabRide` 4 km pe 88 deta hai. Compiler interface check karta hai. Runtime object ki body chalta hai. Caller vehicle pe `if` nahi likhta. Nayi ride nayi class hai, purane caller ka edit nahi.
:::

:::qa
Public balance kya tod deta hai?
---
Koi bhi class `paise` ko 0 ya negative kar sakti hai aur `spend` ko chhod sakti hai. Compiler use rokta nahi, kyunki public field class ke bahar se dikhta hai. Printed line phir rule nahi rehti. Woh sirf woh number rehti hai jo kisi aur ne likh diya. Private field aur ek method is darwaze ko band karte hain.
:::
