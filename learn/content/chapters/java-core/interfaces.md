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

Ek class do interfaces implement karti hai aur ek `default` method inherit karti hai. Print hone wali teeno lines guess karo.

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

`BusTicket` bina kisi doosre parent class ke `Payable` aur `Named` dono ko implement karta hai, aur interface contract ke hisaab se `fare()` aur `label()` dono ko `public` rakhta hai. `slip()` ko `BusTicket` mein nahi likha gaya hai—yeh `Payable` ka `default` method inherit karta hai, jo current object par `fare()` call karke `"fare 25"` banata hai. Agar `fare()` ya `label()` par `public` chhoot jaye toh code compile nahi hoga.

Agle example mein variable ka type `Payable` interface hai. Dono output lines guess karo.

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

Kyunki `card` ka type `Payable` hai, `card.fare()` aur `card.slip()` dono compile hote hain aur `BusTicket` object par chalte hain. Lekin yahan `card.label()` compile nahi hoga kyunki `label()` `Payable` ka hissa nahi hai—agar aapko `label()` chahiye toh cast karne ke bajay aisa variable type rakho jismein `Named` shamil ho.

Teesre example mein `BUS` interface par ek constant hai. Print hone wale dono numbers guess karo.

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

`Fare.BUS` apne aap `public static final` hota hai, isliye `Fare.BUS` aur `bus.fare()` dono `25` print karte hain. `Fare.BUS = 30;` likhne par compile error aayega kyunki constant ko badla nahi ja sakta—aur agar koi doosri ticket class `fare()` se `40` return kare tab bhi `Fare.BUS` `25` hi rahega. Har object ki apni value class ke instance fields ya method return values mein honi chahiye.

Khud try karo. `PayRef` ki tarah `Payable card = new BusTicket();` diya hai, aur maan lo `Named` ek doosra interface hai jise `BusTicket` implement nahi karta. Kya `card.slip()` compile hoga, aur kya `card.label()` compile hoga?

:::answer
`card.slip()` compile hoga aur `fare 25` print karega, kyunki `slip()` `Payable` par ek `default` method hai aur `fare()` `25` return karta hai. `card.label()` compile nahi hoga kyunki `label()` `Payable` par declare nahi hai (aur yahan `BusTicket` `Named` ko implement bhi nahi karta). Variable sirf apne declared type ke methods ko dekh sakta hai.
:::

## Common mistakes

- Interface method ko implement karte waqt `public` likhna bhool jana—interface methods apne aap `public` hote hain, isliye package-private implementation compile nahi hoti.
- Do capabilities paane ke liye do classes `extends` karne ki koshish karna; uski jagah do interfaces `implements` karo.
- Interface par `new Payable()` call karna—hamesha kisi concrete implementing class par `new` chalao.
- Interface mein likhe `int BUS = 25;` ko har object ka alag instance field samajh lena; woh ek akela `public static final` constant hai.
- `Payable` variable par `label()` call karna jabki `label()` `Named` ka hissa hai.
- `default` method ke andar kisi shared `static` field mein user state store karna; har object ka data implementing class ke instance fields mein rakho.

## Summary

- **Pure contracts:** Interface method signatures declare karta hai, aur implementing classes `implements` ke zariye unki `public` bodies likhti hain.
- **Ek se zyada interfaces:** Ek class sirf ek class ko `extends` kar sakti hai, lekin jitne chahe utne interfaces `implements` kar sakti hai.
- **Variable ka type access tay karta hai:** `Payable` reference `fare()` aur `slip()` call kar sakta hai, lekin `Named` jaise doosre interfaces ke methods nahi.
- **`default` methods:** Interfaces chhoti default bodies de sakte hain jinhe classes bina dubara likhe inherit kar leti hain (ya zaroorat par override kar sakti hain).
- **Constants, instance fields nahi:** Interface ke andar likha har field apne aap `public static final` hota hai.

Agle chapter mein aap Packages aur Access modifiers (`public`, `protected`, package-private, aur `private`) seekhoge jo files aur folders ke beech visibility control karte hain.

## Practice

1. `BusTicket` `Payable` aur `Named` ko implement karta hai, jahan `fare()` `25`, `label()` `"bus"`, aur `slip()` `Payable` ka `default` method hai. `bus.fare()`, `bus.label()`, aur `bus.slip()` kya print karenge?

:::answer
Yeh `25`, `bus`, aur `fare 25` print karenge. `fare()` aur `label()` `BusTicket` ke `public` methods chalate hain, jabki `slip()` `Payable` ki `default` body chalata hai jo `bus` par `fare()` call karke uske aage `"fare "` jod deta hai.
:::

2. Interface `Fare` mein `int BUS = 25;` likha hai. `Fare.BUS` kya print karega, aur agar koi line `Fare.BUS = 30;` chalane ki koshish kare toh kya hoga?

:::answer
`Fare.BUS` `25` print karega, aur `Fare.BUS = 30;` compile nahi hoga. Interface ke fields apne aap `public static final` hote hain, isliye `BUS` ek shared constant hai jise badla nahi ja sakta—agar kisi ticket ko `40` charge karna ho toh uska `fare()` method `40` return karega, `BUS` ko nahi badlega.
:::

## Interview Q&A

:::qa
Abstract class ki jagah interface kab chunna chahiye?
---
Jab ek aisi capability define karni ho jise alag-alag classes share kar sakein—khaas kar jab woh classes pehle se kisi aur parent ko extend kar rahi hon (kyunki Java mein ek hi class extend ho sakti hai, par kai interfaces implement ho sakte hain). `abstract class` tab chuno jab subclasses mein common instance fields aur constructor (`super(...)`) share karne hon.
:::

:::qa
Implementing methods ko `public` likhna zaroori kyun hota hai?
---
Interface ke andar har method apne aap `public` hota hai. Implementing class mein `public` na likhne par us method ki visibility package-private ho jati hai, jo interface contract se kam hai, isliye compiler error de deta hai.
:::

:::qa
Interface par `default` method kya suvidha deta hai?
---
`default` method interface ko ek chhoti concrete body dene deta hai (jaise `slip()` jo `fare()` call karta hai) taaki implementing classes use bina dubara likhe inherit kar sakein, aur chahein toh override bhi kar sakein. Interface mein ab bhi instance fields nahi ho sakte, isliye har object ka data implementing class mein hi rehta hai.
:::

:::qa
Interface ke andar declare kiya gaya field kya hota hai?
---
Interface ka har field apne aap `public`, `static`, aur `final` hota hai—yani sabke liye ek shared constant jise `Fare.BUS` se padhte hain aur jise reassign nahi kiya ja sakta. Woh kabhi har object ka alag instance field nahi hota.
:::

:::qa
`Payable` variable `label()` kyun nahi call kar sakta?
---
Compiler method calls ko variable ke declared type (`Payable`) par check karta hai, jismein sirf `fare()` aur `slip()` hain. Bhale hi andar ka `BusTicket` object `Named` ko bhi implement karta ho, `Payable` reference `label()` ko nahi dekh sakta—use call karne ke liye variable ka type `Named` ya `BusTicket` rakhna hoga.
:::
