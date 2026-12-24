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

Agar wallet ka balance public ho, to koi bhi doosri class use zero kar sakti hai aur `spend` ka check kabhi chalega hi nahi. Isi tarah, bike aur cab ka kiraya alag hota hai, lekin caller ko har jagah `if` likhne ki zaroorat nahi padni chahiye. Interviewer class, object, encapsulation, aur polymorphism ko alag-alag concepts ke roop mein poochta hai. Asli job mein payment code kabhi bhi balance ko raw field ki tarah bahar expose nahi karta; balki ek method deta hai jo paise kam hone par transaction ko mana kar deta hai.

## Definition

Object apna data chhupata hai aur usmein badlaav sirf apne methods ke through hone deta hai—English mein is rule ko encapsulation kehte hain. Class ek blueprint hoti hai, aur `new` us blueprint se ek object banata hai. `WalletBox` ka `paise` field `private` hai, isliye caller seedha field assign karne ke bajaye `spend` call karta hai.

Chhota example: maan lo wallet 100 se shuru hota hai. `spend(40)` call karne par `paid 60` milta hai, aur uske baad `spend(80)` call karne par `blocked 60` milta hai kyunki 80, 60 se bada hai—aur field 60 par hi rehta hai.

## How it works

### Class blueprint hai, object ek sample hai

`WalletBox` class yeh define karti hai ki har object mein `paise` naam ka field aur `spend` naam ka method hoga. Jab tak `new WalletBox(100)` nahi chalta, memory mein koi balance nahi hota. `new` ek object banata hai aur constructor `paise` ko 100 set kar deta hai. Doosra `new` ek naya object banata hai: dono objects class ka code share karte hain, lekin unka `paise` alag-alag hota hai, isliye ek wallet par `spend` karne se doosre wallet ka balance nahi badalta. Interview mein class ko blueprint aur object ko us blueprint ka ek chalta hua instance kaho. Dhyan rahe ki `main` ke andar `wallet` variable khud object nahi hai—woh bas ek reference hai jo `new` se bane object ki taraf point karta hai.

Field tabhi banta hai jab object banta hai. Class file disk par rehti hai, lekin balance us file mein nahi rehta; woh us object mein rehta hai jo program chalte waqt memory mein banta hai. Do wallets ek saath 100 aur 40 rakh sakte hain aur dono ek hi `spend` code chalate hain, lekin jis object ke reference par aap method call karte ho, usi ka `this.paise` ghat-ta hai. Sirf class ka naam bol dene se koi balance nahi ban jaata.

### Private field rule ko compiler ke paas rakhta hai

Agar `paise` public hota, to caller box mein sirf 60 hone par bhi `wallet.paise = wallet.paise - 80` likh sakta tha, aur compiler use rokta nahi. Rule source code mein likha hota, phir bhi caller use bypass kar deta. `private` lagane se compiler is field ko class ke bahar se chhupa deta hai, taaki sirf `WalletBox` ke methods hi ise padh ya badal sakein. `spend` ke andar pehla check `cost > paise` hai: agar cost zyada hai, to method field ko bina chhue `"blocked "` ke saath bacha hua balance return karta hai; warna `paise -= cost` karke `"paid "` ke saath naya balance return karta hai.

Pehla call `spend(40)` hai—kyunki 40, 100 se bada nahi hai, field 60 ho jaata hai aur return `paid 60` milta hai. Doosra call `spend(80)` hai—yahan 80, 60 se bada hai, isliye subtraction nahi hota, return `blocked 60` milta hai aur field ab bhi 60 par rehta hai. Yeh refusal bhi design ka hissa hai, kyunki sirf happy path wala method koi rule enforce nahi kar sakta, aur jo caller return value ignore kar de use pata hi nahi chalega ki payment ruki. Isi wajah se `main` dono lines print karta hai: pehli line success dikhati hai, aur doosri line refusal ke saath woh balance dikhati hai jo abhi bhi field mein hai.

`cost > paise` ka check bilkul strict hai. Jab field 60 ho tab `spend(60)` chal jaata hai kyunki 60, 60 se bada nahi hai—field 0 ho jaata hai aur `paid 0` return hota hai. Barabar kharch allowed hai, lekin usse ek rupaya bhi zyada block ho jaata hai. Yeh boundary program mein hi likhi hai, caller ko ise guess karne ki zaroorat nahi padti.

### Same method name, do bodies

`RideKind` interface `fare(int km)` method maangta hai, isliye jo bhi class `implements RideKind` likhti hai use yeh method dena padta hai. `BikeRide` `10 + 5 * km` (4 km ke liye 30) return karta hai, aur `CabRide` `40 + 12 * km` (4 km ke liye 88) return karta hai. Caller ke variable ka type `RideKind` hai, lekin runtime par asli object `BikeRide` ya `CabRide` hota hai, isliye call seedha us object ki body par jaata hai, variable ke type par nahi. English mein isko polymorphism kehte hain.

Isi wajah se caller ko `if` nahi likhna padta. Nayi ride add karne ke liye bas ek nayi class interface implement karti hai, aur purane caller ka code bilkul waisa hi rehta hai. Inheritance yahan isliye fit baithta hai kyunki dono rides ek hi contract share karti hain: kilometre lo aur kiraya return karo. Agar do classes mein sirf naam ek jaisa ho aur method ka matlab alag ho, to `extends` galat choice hai; sirf helper code share karne ke liye parent mat banao, parent tabhi banao jab har child bina caller ko surprise kiye ek hi sawal ka jawab de sake.

Interface khud ek object nahi hota, isliye `new RideKind()` compile nahi hoga. Lekin `new BikeRide()` ek object hai, aur woh `RideKind` variable mein baith sakta hai. Compiler check karta hai ki class ne `fare` implement kiya hai ya nahi, aur runtime dekhta hai ki reference ke peeche kaun sa object hai aur usi ki body chalata hai. Isi liye `bike.fare(4)` aur `cab.fare(4)` dikhne mein ek jaise hain, phir bhi alag-alag output print karte hain.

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
