---
title: Interfaces
slug: interfaces
section: java-core
description: Interface methods ka contract hai. Class kai interfaces implement kar sakti hai. Default method chhoti body rakh sakti hai.
tags: [interface, implements, default]
template: concept
---

## Why it matters

Ek bus ticket mein `fare()` bhi hota hai aur `label()` bhi—yeh do alag capabilities hain, fields se bhara ek bada parent class nahi. Kyunki Java mein ek class sirf **ek** parent ko `extends` kar sakti hai, dono ko abstract class banane par ticket dono ko inherit nahi kar paayega.

**Interfaces** ke saath ek hi class `Payable` aur `Named` dono ko implement kar sakti hai—jisse payment service kisi bhi `Payable` (chahe bus ticket ho ya gift card) ko handle kar sakti hai bina baaki details jaane.

Interview mein `abstract class` vs `interface`, `default` methods, aur interface ke andar likha field asal mein kya hota hai (`public static final`)—yeh sab poocha jaata hai.

Asli job mein yeh yahan dikhega: ek payment module jise sirf `Payable.fare()` chahiye aur jo alag-alag classes pe kaam karta hai.

## Definition

**Interface** method signatures ka ek pure contract hai. Ek class `implements` keyword se us contract ko sign karti hai aur un methods ki body likhti hai. Interface ko `new` se instantiate nahi kiya ja sakta, aur interface type ka variable kisi bhi implementing class ke object pe point kar sakta hai.

Chhota example: `bus.fare()` `25` deta hai, `bus.label()` `"bus"` deta hai, aur `bus.slip()` ek `default` method se `"fare 25"` deta hai.

## How it works

### implements, aur public

Interface ke har method pe `public` implicit hota hai, isliye implementing class mein method ko **`public` likhna zaroori hai**—bina `public` ke `int fare()` visibility kam kar deta hai aur compile nahi hota.

Ek class sirf **ek** class ko `extends` kar sakti hai, par **kai** interfaces ko `implements` kar sakti hai (`class BusTicket implements Payable, Named`). Jab shared instance fields aur constructor (`super(...)`) chahiye tab abstract class lo; jab alag-alag classes ke beech ek capability share karni ho tab interface lo.

Parent variable ki tarah `Payable card = new BusTicket();` mein bhi polymorphism chalta hai: `card.fare()` aur `card.slip()` compile hote hain kyunki woh `Payable` pe hain, par `card.label()` compile nahi hoga kyunki `label()` `Named` pe hai.

### default aur constant

`default` method interface pe ek chhoti body dene ki suvidha deta hai (jaise `default String slip() { return "fare " + fare(); }`), jisse implementing classes use bina dubara likhe inherit kar leti hain (aur zaroorat ho to override kar sakti hain).

Interface ke andar likha koi bhi field—chahe aap sirf `int BUS = 25;` likho—automatically **`public static final`** hota hai (yani sabke liye ek shared constant, har object ka alag field nahi). Ise `Fare.BUS` se padhte hain aur `Fare.BUS = 30;` compile nahi hota. Har object ki alag value class ke instance fields mein ya `fare()` ke return mein rakho.

| | abstract class | interface |
| --- | --- | --- |
| Kya hai | Parent jismein fields, constructor, aur methods (kuch abstract) hon | Capabilities ka contract, bina instance fields ke |
| Syntax | `abstract class Ticket` aur `class BusTicket extends Ticket` | `interface Payable` aur `class BusTicket implements Payable, Named` |
| Kab use karo | Shared state, `super(...)`, aur ek "is-a" hierarchy | Capabilities jo alag-alag classes share karein |
| Speed ya memory | Instance fields parent pe rehte hain | Interface khud koi per-object field nahi deta |
| Common pitfall | Do classes ko extend karne ki koshish (illegal) | `int BUS = 25` ko har ticket ka instance field samajhna |

Kaun sa chunoon? Shared state aur constructor rakhne wale single parent ke liye `abstract class`, aur `Payable` ya `Named` jaisi capabilities ke liye `interface` use karo. Dono chahiye hon to ek class `extends` karo aur interfaces `implements` karo.

## Example

Ek class, do interfaces, aur default slip. Teen lines guess karo.

```java PaySlip.java run
public class PaySlip {
    public static void main(String[] args) {
        // one class, two interfaces, and a default slip
        BusTicket bus = new BusTicket();
        System.out.println(bus.fare());
        System.out.println(bus.label());
        System.out.println(bus.slip());
    }
}

interface Payable {
    int fare();

    default String slip() {
        return "fare " + fare();
    }
}

interface Named {
    String label();
}

class BusTicket implements Payable, Named {
    public int fare() {
        return 25;
    }

    public String label() {
        return "bus";
    }
}
```

**Expected output**

```output
25
bus
fare 25
```

`fare` aur `label` do contract hain, isliye class pe dono methods `public` hain. `slip` `BusTicket` pe likhi nahi. Default usi object pe `fare()` call karti hai aur `fare 25` banati hai. Jo class `fare` pe `public` bhool jaaye, woh compile nahi hogi. Fix method pe shabd `public` hai. Program mein woh pehle se hai. Class ne doosra parent extend nahi kiya.

Variable interface hai. Dono lines guess karo. Yahan `label` call nahi hoti.

```java PayRef.java run
public class PayRef {
    public static void main(String[] args) {
        // the variable is the interface; fare and slip are on it
        Payable card = new BusTicket();
        System.out.println(card.fare());
        System.out.println(card.slip());
    }
}

interface Payable {
    int fare();

    default String slip() {
        return "fare " + fare();
    }
}

class BusTicket implements Payable {
    public int fare() {
        return 25;
    }
}
```

**Expected output**

```output
25
fare 25
```

`card` `Payable` hai. Dono calls us contract pe hain, isliye compile hoti hain. Object `fare` deta hai. `slip` phir default hai. Call `card.label()` is file mein nahi, kyunki is `Payable` pe `label` nahi. Compiler use mana kar deta. `Named` variable ke type mein jodo jab label chahiye. Cast mat karo.

`BUS` ek constant hai. Dono numbers guess karo.

```java FareBoard.java run
public class FareBoard {
    public static void main(String[] args) {
        // BUS is a public static final constant on the interface
        System.out.println(Fare.BUS);
        BusTicket bus = new BusTicket();
        System.out.println(bus.fare());
    }
}

interface Fare {
    int BUS = 25;

    int fare();
}

class BusTicket implements Fare {
    public int fare() {
        return BUS;
    }
}
```

**Expected output**

```output
25
25
```

`Fare.BUS` constant hai. `fare()` wahi number return karti hai, isliye dono lines `25` hain. Doosri ticket class jo `40` return kare, `BUS` nahi badlegi. Constant ticket ka field nahi. `Fare.BUS = 30` compile nahi hota, kyunki field final hai. Har ticket ke number ka fix class ka field hai ya alag return. `BUS` pe assignment nahi.

Khud try karo. `Payable card = new BusTicket()` jaise `PayRef` mein. `Named` doosra interface hai jise class implement nahi karti. Kya `card.slip()` compile hota hai? Kya `card.label()` compile hota hai?

:::answer
card.slip() compile hota hai aur fare 25 print karta hai, kyunki slip Payable pe default hai aur fare 25 return karti hai. card.label() compile nahi hota. label Payable pe nahi, aur yeh class Named implement nahi karti. Variable sirf woh contract dekhta hai jis se woh declare hua hai. Named implement karo aur object ko Named variable mein, ya class type mein, rakho jab label chahiye.
:::

## Common mistakes

- Class ki method bina `public` likhna. Contract public hai, isliye body public honi chahiye.
- Do classes extend karna kyunki do contract chahiye the. Do interfaces implement karo.
- `new Payable()` call karna. Interface construct nahi hota. Class ko `new` karo.
- `int BUS = 25` ko har object ka fare samajhna. Yeh ek final constant hai.
- `Payable` variable pe `label` call karna. Variable sirf `Payable` dekhta hai.
- User ka naam default method ke chhupe static slot mein rakhna. Default method `fare()` call kar sakti hai. Use yeh store nahi karna chahiye ki user kaun hai.

## Summary

- **Contract.** Interface methods ke naam rakhta hai. Class bodies likhti hai aur `public` use karti hai.
- **Kai contracts.** Class ek class extend karti hai aur kai interfaces implement kar sakti hai.
- **Variable.** `Payable` variable `fare` aur `slip` call kar sakta hai. `label` tabhi jab woh method `Payable` pe ho.
- **default.** Chhoti body interface pe reh sakti hai. Class use leti hai jab tak apni na likhe.
- **Constant.** Interface ka field `public static final` hai. Yeh har object ka fare nahi.

Library card wala project pehle likha ja chuka hai. Usme strings, classes, aur `equals` versus `==` use ho chuke hain. Agla chapter packages aur access hai. Woh chapter bhi ready hai.

## Practice

1. `BusTicket` `Payable` aur `Named` implement karti hai. `fare` `25` return karti hai aur `label` `bus`. `slip` default hai. Teen calls kya print karti hain?

:::answer
25, phir bus, phir fare 25. fare aur label class ki methods hain, dono public. slip class pe likhi nahi. Default fare() call karti hai aur aage shabd fare jodti hai. new Payable() compile nahi hota. new BusTicket() hota hai.
:::

2. Interface kehti hai `int BUS = 25`. `Fare.BUS` kya print karta hai? Kya hota hai agar line `Fare.BUS = 30` assign kare?

:::answer
Fare.BUS 25 print karta hai. Assignment compile nahi hoti. Interface ka field public, static, aur final hai, isliye ek BUS hai aur woh badal nahi sakta. Ticket jo 40 charge kare, fare() se 40 return kare. Woh BUS mein nahi likhta. Woh constant share hai, static final ki tarah, har object ke field ki tarah nahi.
:::

## Interview Q&A

:::qa
Interface kab chunoge, abstract class kyun nahi?
---
Interface us capability ke liye chuno jo ek se zyada tarah ki class ke paas ho sake, khaas kar jab un classes ka parent pehle se ho. Class ek class extend karti hai aur kai interfaces implement kar sakti hai. Payable fare maangta hai aur bus ticket pe reh sakta hai ya us cheez pe jo Ticket nahi. Abstract class woh parent hai jo fields aur constructor ka malik ho, jo Ticket ne name aur super ke saath kiya. label uthane ke liye doosri class extend mat karo.
:::

:::qa
Implement karne wali method public kyun honi chahiye?
---
Interface ki method public hoti hai chahe interface shabd na likhe. Class ki method bina public apne package ke bahar chhupi rehti hai, jo contract se kamzor hai, isliye compile nahi hoti. PaySlip public int fare() aur public String label() likhta hai. Compile error ka fix woh shabd hai, interface ko badalna nahi. Call bus.fare() phir main se legal hai.
:::

:::qa
default method kya jodti hai?
---
Woh interface pe body jodti hai taaki class chhota vakya inherit kar sake. slip fare aur fare() ka number return karti hai, aur BusTicket slip nahi likhti. Use tab override karo jab ek class ko alag vakya chahiye. Default method instance fields ki jagah nahi. Interface ke paas ab bhi nahi. User state object pe rehti hai, jo static wale chapter ka niyam bhi tha.
:::

:::qa
Interface pe declare hua field kya hai?
---
Woh public, static, aur final hai. int BUS = 25 ek constant hai, Fare.BUS se padha jata hai, aur uspe assignment compile nahi hoti. Yeh har BusTicket pe store hua fare nahi. Do classes jo Fare implement karein wahi ek BUS share karti hain. Jo number har object pe alag ho, woh return value hai ya class ka field. FareBoard 25 do baar print karta hai kyunki fare BUS return karti hai, isliye nahi ki har object ki copy ho.
:::

:::qa
Payable variable label kyun nahi call kar sakta?
---
Compiler variable ka type dekhta hai. Payable ke paas fare aur slip hain. Named ke paas label hai. PayRef object ko Payable ki tarah rakhta hai, isliye fare aur slip compile hote hain aur label nahi hota. Object dono implement kar sakta hai, jaise PaySlip ka BusTicket, aur phir BusTicket variable ya Named variable label call kar sakta hai. Cast use nahi hoti. Variable ka type us contract tak kholo jise aap sach mein call karte ho.
:::
