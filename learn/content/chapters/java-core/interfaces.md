---
title: Interfaces
slug: interfaces
section: java-core
description: Interface methods ka contract hai. Class kai interfaces implement kar sakti hai, aur default method chhoti body rakh sakti hai.
tags: [interface, implements, default]
template: concept
---

## Why it matters

Abstraction wale chapter ne interface ko doosra tool kaha aur wahi ruka. Yeh chapter woh contract hai. Bus ticket ke paas fare hai aur label hai. Woh do vaade hain, fields se bhara ek parent nahi. Agar dono vaade abstract classes hon, ticket dono ko extend nahi kar sakta, kyunki class ka ek parent hota hai. Woh dono interfaces implement kar sakta hai, aur gate ticket ko `Payable` ki tarah pakad sakti hai bina yeh jaane ki woh `Named` bhi hai. Interviewer woh baant chahta hai, aur yeh ki interface ka field asal mein kya hai. Asli job mein payment call ko sirf `fare()` chahiye, jo bus ticket aur baad ka koi card share kare jo ticket ho hi nahi.

## Definition

Interface methods ke naam ka contract hai. Class contract `implements` karti hai aur bodies likhti hai. Interface construct nahi hota. Interface type ka variable kisi bhi class pe point kar sakta hai jo use implement kare.

Ek ticket pe do mohar socho. Ek mohar kehti hai "iske paise liye ja sakte hain". Doosri kehti hai "iska label hai". Ticket mohar ki subclass nahi. Woh dono uthaye hai.

Chhota example: `bus.fare()` `25` hai, `bus.label()` `bus` hai, aur `bus.slip()` `fare 25` hai, default method se.

## How it works

### implements, aur public

Interface ki method public hoti hai. Class mein kamzor method mat likho. `public` ke bina `int fare()` implementation ki tarah compile nahi hoti, kyunki class ki method doosri classes se chhupi rehti jab contract kehta hai koi bhi call kar sake. Programs `public int fare()` likhte hain. Interface khud shabd `public` chhod sakta hai. Woh maan liya jata hai.

Class ek class extend karti hai aur kai interfaces implement kar sakti hai. `BusTicket implements Payable, Named` legal hai. `extends Ticket` aur `extends Gate` saath legal nahi. Wahi limit hai jis wajah se fare ka vaada abstract class se hata jab doosra vaada aaya. Abstract class sahi parent rehti hai jab fields aur constructor chahiye. `Ticket` ne naam store kiya aur `super` chalaya. `Payable` dono nahi rakhta. Woh sirf `fare()` maangta hai.

`Payable card = new BusTicket()` wahi polymorphism hai jo parent variable ka tha. `card.fare()` aur `card.slip()` compile hote hain kyunki woh `Payable` pe hain. `card.label()` us variable pe compile nahi hota, kyunki `label` `Named` pe hai, `Payable` pe nahi. Object ke paas dono hain. Variable ek contract dekhta hai. Program mein cast nahi.

### default aur constant

`default` method ki body interface pe hoti hai. `slip()` `"fare " + fare()` return karti hai. Jo class `slip` na likhe, uske paas phir bhi hai. Apni `slip` tab likho jab us ticket ka vakya alag hona chahiye. Default isliye hai taaki chhota shared vakya abstract class pe majboor na kare. Yeh user state ke fields chhupane ki jagah nahi. Static wale chapter ne pehle hi kaha tha user ka naam ek shared slot mein nahi hota.

Interface ka field `public static final` hota hai chahe aap sirf `int BUS = 25` likho. Interface pe ek `BUS` hai, har ticket pe ek nahi. `Fare.BUS` `25` print karta hai. `Fare.BUS = 30` compile nahi hota. Yeh constant hai, variables wale chapter ka `final` aur static wale chapter ka ek slot. Yeh instance field nahi. Agar har ticket ka apna fare number alag ho sake, woh number `fare()` ka return hai, ya class ka field, interface ka field nahi.

| | abstract class | interface |
| --- | --- | --- |
| Kya hai | Parent jisme fields, constructor, aur methods hon, kuch abstract | Methods ka contract, instance fields ke bina |
| Syntax | `abstract class Ticket` aur `class BusTicket extends Ticket` | `interface Payable` aur `class BusTicket implements Payable, Named` |
| Kab use karo | Shared naam, `super`, aur ek is-a parent | Ek capability, aur uske saath doosri |
| Speed ya memory | Object ke fields us parent pe rehte hain | Interface khud per-object field nahi deta |
| Common pitfall | Do ko extend karna, jo compile nahi hota | `int BUS = 25` ko har ticket ka field samajhna |

Kaun sa chunoon? Ek parent jo naam aur constructor ka malik ho, abstract class hai. Fare jo aisi cheez pe lag sake jo ticket na ho, interface hai. Jab dono chahiye, ek class extend karo aur interfaces implement karo. `label` ke liye doosra parent mat banao.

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

`fare` aur `label` do contract hain, isliye class pe dono methods `public` hain. `slip` `BusTicket` pe likhi nahi. Default usi object pe `fare()` call karti hai aur `fare 25` banati hai. Jo class `fare` pe `public` bhool jaaye, woh compile nahi hogi. Fix method pe shabd `public` hai, jo program mein pehle se hai. Class ne doosra parent extend nahi kiya.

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

`card` `Payable` hai. Dono calls us contract pe hain, isliye compile hoti hain, aur object `fare` deta hai. `slip` phir default hai. Call `card.label()` is file mein nahi kyunki is `Payable` pe `label` nahi, aur compiler use mana kar deta. `Named` variable ke type mein jodo jab label chahiye. Cast mat karo.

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

`Fare.BUS` constant hai. `fare()` wahi number return karti hai, isliye dono lines `25` hain. Doosri ticket class jo `40` return kare, `BUS` nahi badlega. Constant ticket ka field nahi. `Fare.BUS = 30` compile nahi hota, kyunki field final hai. Har ticket ke number ka fix class ka field hai ya alag return, `BUS` pe assignment nahi.

Khud try karo. `Payable card = new BusTicket()` jaise `PayRef` mein, aur `Named` doosra interface hai jise class implement nahi karti. Kya `card.slip()` compile hota hai, aur kya `card.label()` compile hota hai?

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
- **Kai mohar.** Class ek class extend karti hai aur kai interfaces implement kar sakti hai.
- **Variable.** `Payable` variable `fare` aur `slip` call kar sakta hai. `label` tabhi jab woh method `Payable` pe ho.
- **default.** Chhoti body interface pe reh sakti hai. Class use leti hai jab tak apni na likhe.
- **Constant.** Interface ka field `public static final` hai. Yeh har object ka fare nahi.

Library card wala project Coming soon rehta hai. Likha jaayega to strings, classes, aur `equals` versus `==` use karega. Us project ke baad packages aur access hain, jo abhi bhi Coming soon hain.

## Practice

1. `BusTicket` `Payable` aur `Named` implement karti hai. `fare` `25` return karti hai aur `label` `bus`. `slip` default hai. Teen calls kya print karti hain?

:::answer
25, phir bus, phir fare 25. fare aur label class ki methods hain, dono public. slip class pe likhi nahi. Default fare() call karti hai aur aage shabd fare jodti hai. new Payable() compile nahi hota. new BusTicket() hota hai.
:::

2. Interface kehti hai `int BUS = 25`. `Fare.BUS` kya print karta hai, aur kya hota hai agar line `Fare.BUS = 30` assign kare?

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
