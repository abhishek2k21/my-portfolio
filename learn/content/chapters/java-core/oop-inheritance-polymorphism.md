---
title: OOP Inheritance & Polymorphism
slug: oop-inheritance-polymorphism
section: java-core
description: extends, method overriding, aur a parent reference to a child object.
tags: [inheritance, polymorphism, overriding]
---

## Introduction

`BankAccount` aur `Book` alag-alag classes thi. Kabhi do classes ek family hoti hain. Bike ek tarah ki vehicle hai. Manager ek tarah ka employee hai. Inheritance us family ko code mein rakhti hai. Child class parent se methods le leti hai, aur jahan zaroorat ho wahan nayi body de deti hai.

Is chapter mein teen sawal hain. `extends` child ko parent ka behaviour kaise deta hai, aur `super` parent ki body ko kaise bulata hai? Overriding aur overloading mein farak kya hai, aur `@Override` typo ko kaise pakadta hai? Parent type ka reference child object ko point kare to kaun si method chalti hai?

Do programs hain. `Fleet` ek `Vehicle` variable mein `Bike` rakhta hai aur `fuel()` bulata hai. `Office` ek `Employee` variable mein `Manager` rakhta hai aur `role()` bulata hai. Dono mein variable ka type parent hai aur object child hai. Output parent wala word nahi hai. Output child wala word hai. Woh farak hi is chapter ka sabak hai.

Backend mein ek list hoti hai jisme kai roles hote hain. Har object apni body lekar aata hai. Aap `if` ki lambi chain nahi likhte. Java call ke waqt asli object dekhti hai. Isi ko dynamic dispatch kehte hain. Naam bada hai. Kaam chhota hai: variable ka type permission deta hai, object ki class body choose karti hai.

## 1. extends

:::company
name: Ola
hi: Ek system jaise Ola ka bike ko Vehicle se extend karke parent behaviour rakh sakta hai. Yeh Ola ka secret design nahi hai.
en: A system like Ola's could let a bike extend a vehicle and keep the parent behavior. This is a plausible analogy, not Ola's source code.
:::

:::steps
title: Child keeps parent
subtitle: Jaise Ola ek bike ko vehicle family mein rakhe
nodes: Vehicle | Bike | fuel
captions: parent | child | shared method
pill: ok | inherited
step: 1. Bike extends Vehicle | Child parent ka fuel method rakh leti hai | focus: 0
step: 2. Override na ho to parent body | Call unknown return kar sakti hai | focus: 1
step: 3. fuel | Yeh node fuel hai. Picture mein iska kaam shared method hai. | focus: 2
:::

`class Bike extends Vehicle` padho: Bike, Vehicle ki child hai. Jo method Vehicle ke paas hai, Bike use rakh leti hai, jab tak Bike khud us naam ki nayi body na de. Is relationship ko is-a kehte hain. Bike ek vehicle hai. Yeh sentence jhoot lage to `extends` mat lagana. Sirf code reuse ke liye family mat banao.

### 1.1 Child keeps parent behaviour

:::steps
title: Child keeps parent behaviour
subtitle: Jaise Child keeps parent behaviour ko chhote example se trace karo
nodes: Vehicle | fuel | "unknown" | Bike
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Vehicle | ki method return karti hai. | focus: 0
step: 2. fuel | ne apni likhi hai, isliye Bike pe call deti hai. | focus: 1
step: 3. "unknown" | Maan lo Bike likhti hi nahi. | focus: 2
step: 4. Bike | Phir Bike ko Vehicle wali method milti. | focus: 3
:::

`Vehicle` ki `fuel` method `"unknown"` return karti hai. `Bike` ne apni `fuel` likhi hai, isliye Bike pe call `"petrol"` deti hai. Maan lo Bike `fuel` likhti hi nahi. Phir Bike ko Vehicle wali method milti. `parked.fuel()` `"unknown"` print karta. Child khali nahi hoti. Parent ka behaviour uske paas pehle se hota hai.

Yeh fields pe bhi lagta hai, jab parent ke fields hon. Is program mein parent ke paas field nahi hai, sirf ek method hai. Method ki body share hoti hai jab tak override na ho. Override ke baad child ki body us naam pe chalti hai. Parent ki body gayab nahi hoti. Use `super` se ab bhi bula sakte ho. Woh agla subsection hai.

Ek class sirf ek class extend kar sakti hai. `Bike` ek saath `Vehicle` aur `Cycle` dono extend nahi kar sakti. Java classes mein single inheritance rakhti hai, taaki "kaun si parent body" ka sawal ek rahe. Kai contracts chahiye hon to baad mein interface aayega. Abhi `extends` ek parent tak hai.

Constructors inherit nahi hote. Child ko parent ke constructors apne aap methods ki tarah nahi milte. In files mein koi constructor likha hi nahi hai. Java har class ko ek khali constructor de deti hai, aur woh parent ke khali constructor ko call kar deta hai. Baad mein parent sirf parameter wala constructor rakhe, to child ko khud `super(...)` likhna padega. Abhi dono classes khali constructor pe chal rahi hain. Program unhe `new Bike()` se banata hai.

### 1.2 super briefly

`super` parent ko kehta hai. Method ke andar `super.fuel()` Vehicle wali body chalaata hai, chahe aap Bike ke andar ho. Child agar apna text parent ke text ke saath jodna chahe, to pehle `super` se parent ka jawab lo, phir apna hissa lagao. Is chapter ke programs mein `super` nahi hai. Bike purani body ki jagah seedha `"petrol"` deti hai. Purani body chahiye hoti to `super` likhte.

Constructor mein `super(...)` parent ka constructor bulata hai. Woh call child constructor ki pehli line honi chahiye. Java khud `super()` laga deti hai jab aap kuch na likho aur parent ke paas khali constructor ho. Sketch yeh hai. Yeh poori runnable file nahi hai.

```text
class Bike extends Vehicle {
    Bike() {
        super();
    }

    @Override
    String fuel() {
        return super.fuel();
    }
}
```

Is sketch mein `fuel` parent ka `"unknown"` hi degi, kyunki body `super.fuel()` hai. Asli `Fleet` program aisa nahi karta. Asli program apna `"petrol"` return karta hai. `super` tab use karo jab parent ka kaam rakhna ho. Poori body badalni ho to `super` ki zaroorat nahi.

## 2. Overriding

:::company
name: Ola
hi: Ek system jaise Ola ka har vehicle type ko apna fuel rule de sakta hai, naam same rakh ke. Yeh Ola ka secret design nahi hai.
en: A system like Ola's could give each vehicle type its own fuel rule while keeping the same method name. This is a plausible analogy, not Ola's source code.
:::

:::steps
title: Same method new body
subtitle: Jaise Ola bike ka fuel rule car se alag rakhe
nodes: Vehicle | Bike | @Override
captions: old body | new body | compiler check
pill: ok | overridden
step: 1. Signature same rehti hai | Bike fuel ki body petrol kar deti hai | focus: 1
step: 2. @Override typo pakadta hai | Galat naam compile pe ruk jaata hai | focus: 2
step: 3. Vehicle | Yeh node Vehicle hai. Picture mein iska kaam old body hai. | focus: 0
:::

Child same method ko naya matlab de sakti hai. Naam wahi, parameters wahi, body nayi. Isi ko overriding kehte hain. Overloading se iska naam milta hai. Kaam alag hai. Dono ko ek saath yaad rakho, mix mat karo.

### 2.1 Same method new body

:::steps
title: Same method new body
subtitle: Jaise Same method new body ko chhote example se trace karo
nodes: Vehicle.fuel() | String | Bike.fuel() | "unknown"
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Vehicle.fuel() | ka signature hai: koi parameter nahi, return . | focus: 0
step: 2. String | Kyunki signature same hai, Bike ne naya method add nahi kiya. | focus: 1
step: 3. Bike.fuel() | Usne parent wali method ki body replace kar di, calls ke liye jo Bike pe aati hain. | focus: 2
step: 4. "unknown" | Agar Bike likhe, to woh override nahi hai. | focus: 3
:::

`Vehicle.fuel()` ka signature hai: koi parameter nahi, return `String`. `Bike.fuel()` ka signature wahi hai. Body alag hai. Vehicle `"unknown"` deti hai. Bike `"petrol"` deti hai. Kyunki signature same hai, Bike ne naya method add nahi kiya. Usne parent wali method ki body replace kar di, calls ke liye jo Bike pe aati hain.

Agar Bike `fuel(int litres)` likhe, to woh override nahi hai. Parameter list alag hai. Woh overload hai, ya sirf ek nayi method hai. Parent wali `fuel()` phir bhi Bike ke paas hai. `parked.fuel()` bina argument ke parent body chala degi. Aap sochoge override ho gaya. Hua nahi. List same honi chahiye.

Overloading compile time pe arguments se choose hoti hai. `area(4)` aur `area(4, 5)` isi tarah the. Overriding run time pe object ki class se choose hoti hai. Call likhte waqt aapko hamesha nahi pata ki object Bike hai ya koi aur child. Java tab dekhti hai jab call hoti hai. Yahi agle section ka dynamic dispatch hai. Overload mein woh dispatch nahi hota. Overload mein compiler pehle hi body baandh chuka hota hai.

Return type bhi compatible rehna chahiye. Yahan dono `String` hain. Access ko chhota nahi karte. In files mein method package-visible hai, parent aur child dono mein. Rules ko poora law mat bana lena abhi. Signature same rakho, body badlo. Wahi override hai.

### 2.2 @Override

`@Override` compiler se kehta hai: yeh method kisi parent method ko replace kar rahi hai. Parent mein wahi naam aur wahi parameters hone chahiye. Aap `fueL` likh do, ya galti se ek parameter jod do, to compile error aayega. Error accha hai. Woh aapko batata hai ki override hua nahi.

Bina annotation ke typo ek nayi method bana deta hai. Program compile ho jaata hai. `parked.fuel()` phir bhi `"unknown"` print karti hai, kyunki asli `fuel` parent wali hai. Aap output dekh kar sochte ho logic galat hai. Logic theek tha. Naam galat tha. `@Override` us ghante ko compile error mein badal deta hai. Annotation behaviour nahi badalta jab override sahi ho. Woh sirf check hai.

Dono programs yeh annotation lagate hain. `Bike.fuel` pe bhi, `Manager.role` pe bhi. Annotation hataoge to output nahi badlega, jab tak signature sahi hai. Annotation isliye hai taaki kal signature bigde to aaj wala khamoshi na rahe. Nayi override likho to annotation ki aadat rakho.

## 3. Polymorphism

:::company
name: Ola
hi: Ek system jaise Ola ka alag vehicle types ko ek parent type se chala sakta hai. Yeh Ola ka secret design nahi hai.
en: A system like Ola's could treat bikes and cars as one vehicle type. This is a plausible analogy, not Ola's source code.
:::

:::steps
title: Parent reference
subtitle: Jaise Ola ek cab ya bike ko Vehicle maan le
nodes: Vehicle | Bike | Car
captions: parent | child | child
pill: ok | dispatched
step: 1. Type Vehicle hai | Caller ko sirf ride chahiye | focus: 0
step: 2. Asli object Bike hai | Fuel method bike wala chalta hai | focus: 1
step: 3. Car | Yeh node Car hai. Picture mein iska kaam child hai. | focus: 2
:::

Polymorphism ka seedha matlab yahan yeh hai: ek reference type, kai object shapes. Variable `Vehicle` hai. Object `Bike` bhi ho sakta hai, aur baad mein koi aur child bhi. Call `fuel()` same likhi rehti hai. Body object ke hisaab se badalti hai.

### 3.1 Parent reference

:::steps
title: Parent reference
subtitle: Jaise Parent reference ko chhote example se trace karo
nodes: Vehicle parked = new Bike(); | parked | Vehicle | fuel()
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Vehicle parked = new Bike(); | do types ek line mein rakhta hai. | focus: 0
step: 2. parked | Left side reference type hai. | focus: 1
step: 3. Vehicle | Woh compile time ka contract hai. | focus: 2
step: 4. fuel() | Aap pe wahi methods likh sakte ho jo ke paas hain. | focus: 3
:::

`Vehicle parked = new Bike();` do types ek line mein rakhta hai. Left side reference type hai. Woh compile time ka contract hai. Aap `parked` pe wahi methods likh sakte ho jo `Vehicle` ke paas hain. `fuel()` Vehicle pe hai, isliye call compile hoti hai. Maan lo Bike ke paas ek aur method `ringBell()` hai jo Vehicle pe nahi hai. `parked.ringBell()` compile nahi hoga. Reference type permission deta hai. Object ke paas extra method ho, tab bhi parent wale variable se woh method nahi dikhti.

Right side object banati hai. `new Bike()` heap pe Bike banata hai. `parked` uska reference hai, type Vehicle hone ke bawajood. Object Bike hi rehta hai. Variable ka type object ko Vehicle mein convert nahi karta. Woh sirf aapki nazar ko Vehicle ke contract tak limit karta hai.

`instanceof` asli object dekhta hai. `parked instanceof Bike` true hai, kyunki heap pe Bike hai. Variable `Vehicle` likha hai, yeh check ko false nahi banata. `instanceof` poochta hai: kya yeh object is class ka hai, ya is class ki child ka hai? Yahan seedha Bike hai. Parent reference ke peeche asli class dekhni ho to `instanceof` ek seedha tool hai. Roz ke code mein pehle polymorphism use karo. `instanceof` tab rakho jab sach mein alag class ka alag raasta ho.

```java Fleet.java run
class Vehicle {
    String fuel() {
        return "unknown";
    }
}

class Bike extends Vehicle {
    @Override
    String fuel() {
        return "petrol";
    }
}

public class Fleet {
    public static void main(String[] args) {
        // the variable type is Vehicle, the object is a Bike
        Vehicle parked = new Bike();
        System.out.println(parked.fuel());
        System.out.println(parked instanceof Bike);
    }
}
```

**Expected output**

```output
petrol
true
```

`petrol` override ki body hai. `true` object ki class hai. `unknown` is run mein nahi aata, kyunki Java ne Vehicle wali body nahi chuni. Woh choice agle subsection ka topic hai.

### 3.2 The real method that runs

:::steps
title: The real method that runs
subtitle: Jaise The real method that runs ko chhote example se trace karo
nodes: parked.fuel() | fuel() | Bike | "petrol"
captions: shuru | check | result | edge
pill: ok | trace
step: 1. parked.fuel() | Dynamic dispatch ka matlab simple hai. | focus: 0
step: 2. fuel() | Java variable ke type se yeh to maan leti hai ki allowed hai. | focus: 1
step: 3. Bike | Body choose karte waqt woh variable ko nahi dekhti. | focus: 2
step: 4. "petrol" | Woh object ko dekhti hai jo reference point kar raha hai. | focus: 3
:::

Dynamic dispatch ka matlab simple hai. Call `parked.fuel()` aati hai. Java variable ke type se yeh to maan leti hai ki `fuel()` allowed hai. Body choose karte waqt woh variable ko nahi dekhti. Woh object ko dekhti hai jo reference point kar raha hai. Object `Bike` hai. Bike ne `fuel()` override ki hai. Bike wali body chalti hai. Result `"petrol"` hai.

Agar dispatch variable ka type dekhta, to result `"unknown"` hota, kyunki variable `Vehicle` hai. Output ulta hai. Isi se rule pakka hota hai: permission reference type se, body object ki class se. Parent ki body tab chalti hai jab child ne us method ko override kiya hi na ho.

`Office` wahi rule doosri family pe dikhata hai. `Employee person = new Manager();` mein variable employee hai, object manager hai. `role()` Employee pe `"employee"` return karti hai. Manager ne override karke `"manager"` diya hai. Call `person.role()` manager print karti hai. Naam `person` aapko employee wala word dene ki koshish karta hai. Dispatch us naam se nahi chalta.

> Yaad rakho: variable ka type batata hai kaun si method call kar sakte ho. Object ki class batati hai kaun si body chalegi. Isi ko dynamic dispatch kehte hain.

Ek list socho, bina teesri Java file ke. Kai `Employee` references, kuch objects `Manager`, kuch seedha `Employee`. Loop mein `person.role()` likho. Har chakkar pe us object ki body chalegi. Aapko `if` se class check karke alag print nahi likhna. Nayi child class aaye to loop wahi rehta hai, nayi body apna word de deti hai. Yeh polymorphism ka roz ka fayda hai.

Overload ko yahan wapas mat laana. `role()` aur `role(int shift)` overload hote, aur compiler arguments se choose karta. `role()` ki do bodies, parent aur child, override hain. Unme se kaun si chalegi, yeh object decide karta hai, arguments nahi. Naam milta hai. Waqt alag hai. Overload compile time. Override run time.

```java Office.java run
class Employee {
    String role() {
        return "employee";
    }
}

class Manager extends Employee {
    @Override
    String role() {
        return "manager";
    }
}

public class Office {
    public static void main(String[] args) {
        // person is an Employee reference, the object is a Manager
        Employee person = new Manager();
        System.out.println(person.role());
    }
}
```

**Expected output**

```output
manager
```

`employee` tab print hota jab object sach mein `Employee` hota, `new Employee()`, ya jab Manager override bhool jaata. Is file mein object `Manager` hai aur `@Override` lagi hai. Body wahi chalti hai.

## Summary

- **1. extends.** `class Bike extends Vehicle` padho: Bike, Vehicle ki child hai.
- **2. Overriding.** Child same method ko naya matlab de sakti hai.
- **3. Polymorphism.** Polymorphism ka seedha matlab yahan yeh hai: ek reference type, kai object shapes.
- variable ka type batata hai kaun si method call kar sakte ho. Object ki class batati hai kaun si body chalegi. Isi ko dynamic dispatch kehte hain.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `Bike` agar `fuel` na likhe to `new Bike().fuel()` kya return karega, aur kyun?

:::answer
`Bike`, `fuel`, `new Bike().fuel()` se shuru karo. Agar Bike `fuel(int litres)` likhe, to woh override nahi hai. Woh overload hai, ya sirf ek nayi method hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `super.fuel()` Bike ke andar se kaun si body chalata hai?

:::answer
`super.fuel()` se shuru karo. Method ke andar `super.fuel()` Vehicle wali body chalaata hai, chahe aap Bike ke andar ho. Child agar apna text parent ke text ke saath jodna chahe, to pehle `super` se parent ka jawab lo, phir apna hissa lagao. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `fuel(int litres)` `fuel()` ko override kyun nahi karta?

:::answer
`fuel(int litres)`, `fuel()` se shuru karo. Agar Bike `fuel(int litres)` likhe, to woh override nahi hai. Woh overload hai, ya sirf ek nayi method hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. Overloading compile time pe choose hoti hai. Overriding kab choose hoti hai?

:::answer
Sawal ke sample se shuru karo. Overloading compile time pe arguments se choose hoti hai. `area(4)` aur `area(4, 5)` isi tarah the. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `@Override` hataoge aur naam sahi ho to output kyun nahi badalta? Naam galat ho to annotation kya bachata hai?

:::answer
`@Override` se shuru karo. Bina annotation ke typo ek nayi method bana deta hai. `parked.fuel()` phir bhi `"unknown"` print karti hai, kyunki asli `fuel` parent wali hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `Vehicle parked = new Bike()` mein `parked.fuel()` `"petrol"` kyun deta hai, `"unknown"` kyun nahi?

:::answer
`Vehicle parked = new Bike()`, `parked.fuel()`, `"petrol"`, `"unknown"` se shuru karo. `Vehicle` ki `fuel` method `"unknown"` return karti hai. `Bike` ne apni `fuel` likhi hai, isliye Bike pe call `"petrol"` deti hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

7. `parked instanceof Bike` true kyun hai jab variable ka type `Vehicle` hai?

:::answer
`parked instanceof Bike`, `Vehicle` se shuru karo. `parked instanceof Bike` true hai, kyunki heap pe Bike hai. Variable `Vehicle` likha hai, yeh check ko false nahi banata. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

`LampRoom.java` likho. Public class `LampRoom` rakho, kyunki file ka naam aur public class ka naam same hota hai. Usi file mein do aur classes rakho, bina `public` ke, jaise `Fleet` mein `Vehicle` aur `Bike` hain. `Lamp` ki method `glow` `"off"` return kare. `DeskLamp` `Lamp` ko extend kare, `glow` ko override kare, aur `"on"` return kare. `@Override` lagao. `main` public class `LampRoom` mein rakho.

`main` mein `Lamp desk = new DeskLamp();` likho. `desk.glow()` print karo. Phir `desk instanceof DeskLamp` print karo. Variable ka type `Lamp` hi rehna chahiye. `DeskLamp desk = new DeskLamp()` polymorphism wala hissa chhupa deta hai.

Output yeh hona chahiye:

```text
on
true
```

Rules:

- `glow` ki parameter list parent aur child mein same rakho. Extra parameter overload ban jayega, override nahi.
- `@Override` lagao, taaki spelling galat ho to compile ruk jaye.
- Parent reference use karo. Object `new DeskLamp()` se banao.
- `"off"` tabhi print hoga jab override miss ho. Output `"on"` hai to body child ki hai.

Bonus: `DeskLamp` ke andar ek line `super.glow()` return kar ke dekho, phir wapas `"on"` kar dena. Bonus wala run `"off"` dikhayega. Final file `"on"` pe wapas aani chahiye.

## Q&A

:::qa
extends child ko kya deta hai?
---
`extends` child ko parent ke methods de deta hai. Bike `fuel` na likhe to Vehicle wali body uske paas hai aur result `"unknown"` hai. Child khali class nahi hoti. Parent ka behaviour uski shuruaat hai. Apni body tab likho jab result alag chahiye.

Ek class ek hi class extend karti hai. Do parents ek saath nahi chalenge. Constructors methods ki tarah inherit nahi hote. In programs mein khali constructor Java khud de deti hai. Parent jab parameters maange, tab child ko `super(...)` likhna padta hai.
:::

:::qa
super kab use hota hai?
---
Method ke andar `super.fuel()` parent ki body chalaata hai, chahe call child ke andar ho. Child jab parent ka result rakh kar apna hissa jodna chahe, tab `super` kaam aata hai. Poori body badalni ho to `super` likhne ki zaroorat nahi. `Fleet` program seedha `"petrol"` deta hai.

Constructor mein `super(...)` parent ka constructor bulata hai, aur woh pehli line hoti hai. Kuch na likho to Java `super()` laga deti hai, jab parent ka khali constructor maujood ho. `super` parent ko chhodta nahi. Woh parent ko jaan ke bulata hai.
:::

:::qa
Overriding aur overloading ko alag kaise pehchaanen?
---
Overloading same naam aur alag parameter list hai. `area(4)` aur `area(4, 5)` isi tarah the. Compiler call ke arguments dekh kar body compile time pe choose karta hai. Overriding same naam aur same parameter list hai, child class mein nayi body ke saath. `fuel()` Vehicle mein bhi hai aur Bike mein bhi.

Override ki body run time pe choose hoti hai, object ki class se. `fuel(int litres)` parent ki `fuel()` ko override nahi karti, kyunki list alag hai. Naam milta hai, isliye log mix karte hain. Test yeh hai: parameters same hain to override socho. Parameters alag hain to overload socho.
:::

:::qa
@Override annotation kyun lagate hain?
---
`@Override` compiler ko check karne ko kehta hai ki parent mein yahi signature maujood hai. Naam galat ho, ya extra parameter lag jaaye, to compile rukta hai. Bina annotation ke woh typo nayi method ban jaati hai. Program chalta hai aur parent wali body print ho jaati hai. Aap output ko logic ki galti samajhte ho.

Annotation sahi override pe result nahi badalta. `fuel` sahi likhi hai to `@Override` ke bina bhi `"petrol"` aayega. Annotation bhavishya ki typo ke liye hai. Nayi override pe use likhna sasti suraksha hai.
:::

:::qa
Parent reference pe child ki method kyun chalti hai?
---
`Vehicle parked = new Bike()` mein reference type `Vehicle` hai aur object `Bike` hai. `parked.fuel()` compile isliye hoti hai kyunki `fuel` Vehicle pe declared hai. Chalte waqt Java object dekhti hai. Object Bike hai aur Bike ne `fuel` override ki hai, isliye body `"petrol"` deti hai. Variable ka type body ko `"unknown"` pe nahi rokta.

Isi ko dynamic dispatch kehte hain. Permission reference se aati hai. Body object se aati hai. `Office` mein wahi rule `role()` ko `"manager"` banata hai. Agar dispatch variable dekhta, to dono programs parent wala word dete. Output dikhata hai ki woh nahi dekhte.
:::

:::qa
instanceof asli object ko kaise check karta hai?
---
`instanceof` heap wale object ki class dekhta hai, variable ke likhe hue type ko nahi. `parked` ka type `Vehicle` hai, phir bhi object `Bike` hai, isliye `parked instanceof Bike` true hai. Check yeh poochta hai ki object us class ka hai ya uski child ka hai.

Parent reference extra child methods ko compile time pe nahi dikhati. `instanceof` tab kaam aata hai jab aapko sach mein class ka farak chahiye. Roz ke `fuel()` aur `role()` calls mein dispatch kaafi hai. Har call se pehle `instanceof` likhna polymorphism ko wapas `if` ki chain bana deta hai.
:::
