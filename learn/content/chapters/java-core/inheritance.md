---
title: Inheritance
slug: inheritance
section: java-core
description: Child class parent ki khaas qism hoti hai. extends methods deta hai. Constructors nahi milte, isliye child super call karti hai.
tags: [inheritance, extends, super]
template: concept
---

## Why it matters

Staff card aur student card dono ko ek `name` aur `label()` method chahiye. Agar aap `label()` ko doosri class mein copy kar doge, toh agla fix sirf ek file mein lagega aur doosri file purani reh jayegi. `extends` us shared method ko ek hi jagah rakhta hai, jabki child class sirf apni nayi cheez (jaise `desk`) jodti hai. Interview mein aksar `super` ke baare mein aur yeh poochha jata hai ki constructors inherit kyun nahi hote. Asli job mein ek staff pass ko bhi wahi naam check dena padta hai jo baaki har pass deta hai.

## Definition

Inheritance mein ek child class `extends` keyword ke zariye parent class ka ek khaas (specific) type banti hai. Child ko parent ke methods mil jate hain aur woh apne fields jod sakta hai, lekin parent ke constructors child ko nahi milte. English mein ise inheritance kehte hain.

Chhota sa example: `new StaffCard("Meera", "gate")` ke baad `label()` call karne par `"Meera"` print hota hai—bhale hi `label` `MessCard` par likha hai, `StaffCard` use seedhe call kar sakta hai.

## How it works

### extends aur super

`class StaffCard extends MessCard` batata hai ki staff card ek tarah ka mess card hi hai. Kyunki `label()` parent par ek baar likha hai, child use bina dobara likhe seedhe call kar sakta hai.

Dhyaan rakho ki `MessCard` par `name` `private` hai (Encapsulation chapter ke niyam se), isliye child `name` ko seedhe nahi padh sakta aur use `label()` call karna padta hai. Parent field ko chhupa kar rakhta hai aur method behaviour provide karta hai.

Parent ka constructor `MessCard(String name)` hai, aur usmein koi khali constructor nahi hai kyunki naam wala constructor likhne se default constructor hatt gaya tha. Kyunki constructors inherit nahi hote, `new StaffCard("Meera")` sirf isliye compile nahi hoga ki parent naam se ban sakta hai—child ko apna constructor khud likhna padta hai.

Child constructor ki sabse pehli line `super(name)` honi chahiye, jo parent ka constructor chalati hai aur uske baad child `desk` set karta hai. Bilkul `this(...)` ki tarah, `super(...)` se pehle koi bhi statement likhne par code compile nahi hoga. Agar aap kuch nahi likhte, toh compiler khud bina arguments wala `super()` daal deta hai, jo yahan fail ho jayega kyunki `MessCard` mein khali constructor nahi hai.

Kyunki `this(...)` aur `super(...)` dono pehli line par hi aate hain, ek constructor dono mein se sirf ek hi use kar sakta hai. Is chapter mein hum `super(name)` use karte hain taaki parent pehle chal sake.

### Is-a, has-a nahi

Ek staff card *is a* mess card (ek tarah ka mess card hai), isliye yahan `extends` bilkul sahi baithta hai. Iske ulta, `desk` ka naam card ke paas *has a* (ek field) hai: `String desk;`, na ki `String` ki subclass. Sirf ek method udhaar lene ke liye `extends` lagana galat hai jab child sach mein parent type na ho—isse do alag-alag classes jud jati hain aur `MessCard` mein kiya gaya har badlav us child par bhi asar daalta hai.

| | extends | field |
| --- | --- | --- |
| Kya hai | Child parent type hota hai aur uske methods leta hai | Object ke andar ek doosri value rakhi hoti hai |
| Syntax | `class StaffCard extends MessCard` | Class ke andar `String desk;` |
| Kab use karo | Jab staff card wahan chalna chahiye jahan mess card chalta hai | Desk, ginti, ya note jo card bas apne paas rakhta hai |
| Speed ya memory | Ek object, jiske andar parent ke fields hote hain | Ek field, koi parent constructor call nahi |
| Common pitfall | Sirf ek method copy karne ke liye extend karna jab child woh cheez na ho | `super(name)` bhoolna jab parent ke paas khali constructor na ho |

Kaun sa chunna chahiye? Agar aap keh sakte ho "staff card ek mess card hai", toh `extends` likho aur parent ke arguments ke saath `super` call karo; agar aap kehte ho "card ke paas ek desk hai", toh field use karo.

Dhyaan rakho ki do child objects parent ke instance fields share nahi karte. `name` bhale hi inherit hua ho, woh ab bhi ek instance field hai (`static` nahi), isliye Meera ka card aur Aman ka card apna-apna `super` chalate hain aur `label()` har object ka apna naam deta hai.

`label` ko child ke andar apne naye version se badalna overriding kehlata hai, jo aap agle chapter (Polymorphism) mein seekhoge. Is chapter mein `StaffCard` sirf `full()` jodta hai jo parent ke `label()` ko call karta hai.

## Example

Staff card ke paas apna `desk` hai, phir bhi woh `MessCard` ka `label()` method use karta hai. Teeno output lines guess karo.

```java StaffDesk.java run
public class StaffDesk {
    public static void main(String[] args) {
        // the child keeps its own desk and uses the parent's label
        StaffCard card = new StaffCard("Meera", "gate");
        System.out.println(card.label());
        System.out.println(card.desk);
        System.out.println(card.full());
    }
}

class MessCard {
    private String name;

    MessCard(String name) {
        this.name = name;
    }

    String label() {
        return name;
    }
}

class StaffCard extends MessCard {
    String desk;

    StaffCard(String name, String desk) {
        super(name);
        this.desk = desk;
    }

    String full() {
        return label() + " " + desk;
    }
}
```

**Expected output**

```output
Meera
gate
Meera gate
```

`super(name)` `MessCard` ka constructor chalata hai jo `"Meera"` ko `private` `name` field mein store karta hai, aur uske baad child constructor `desk` ko `"gate"` set karta hai. Kyunki `name` `private` hai, na `main` aur na hi `StaffCard` `card.name` ko seedhe padh sakte hain—isliye `full()` inherit kiye gaye `label()` method ko call karke usmein `desk` jodta hai.

Agle example mein do alag-alag staff cards hain. Pehle card ka naam aur doosre card ka desk guess karo.

```java TwoStaff.java run
public class TwoStaff {
    public static void main(String[] args) {
        // each child object has its own inherited name
        StaffCard a = new StaffCard("Meera", "north");
        StaffCard b = new StaffCard("Aman", "south");
        System.out.println(a.label());
        System.out.println(b.desk);
    }
}

class MessCard {
    private String name;

    MessCard(String name) {
        this.name = name;
    }

    String label() {
        return name;
    }
}

class StaffCard extends MessCard {
    String desk;

    StaffCard(String name, String desk) {
        super(name);
        this.desk = desk;
    }
}
```

**Expected output**

```output
Meera
south
```

Har `new StaffCard(...)` call apni string ke saath `super` chalata hai aur apna `desk` store karta hai, isliye `a.label()` `"Meera"` deta hai aur `b.desk` `"south"` print hota hai. Inheritance dono objects mein `label()` ka code share karta hai, unke instance data ko mix nahi karta.

Teesre example mein `Junior` koi naya field nahi jodta, phir bhi use `super(name)` call karne ke liye apna constructor likhna padta hai.

```java JuniorDesk.java run
public class JuniorDesk {
    public static void main(String[] args) {
        // the child constructor must call super
        Junior card = new Junior("Rahul");
        System.out.println(card.label());
    }
}

class MessCard {
    private String name;

    MessCard(String name) {
        this.name = name;
    }

    String label() {
        return name;
    }
}

class Junior extends MessCard {
    Junior(String name) {
        super(name);
    }
}
```

**Expected output**

```output
Rahul
```

Kyunki `MessCard` mein parameter wala constructor hai aur koi khali constructor nahi hai, `Junior` default constructor par bharosa nahi kar sakta aur use `Junior(String name)` mein `super(name)` likhna hi padta hai. Bina argument ke `new Junior()` compile nahi hoga, jabki `card.label()` bina copy kiye inheritance ke zariye chal jata hai.

Khud try karo. Maan lo `StaffCard` mein sirf `StaffCard(String name, String desk)` hai. `new StaffCard("Meera")` call karne par kya hoga, aur `desk` ko default `"gate"` rakhne ke liye sabse chhota constructor change kya hoga?

:::answer
`new StaffCard("Meera")` compile nahi hoga kyunki parent ke constructors inherit nahi hote aur `StaffCard` mein ek-argument wala constructor nahi hai. Sabse chhota fix yeh hai ki ek aur constructor joda jaye: `StaffCard(String name) { super(name); this.desk = "gate"; }` (ya call par `"gate"` pass kiya jaye), jismein `super(name)` pehli line rahe.
:::

## Common mistakes

- Yeh maan lena ki `MessCard` mein ek-argument constructor hone ki wajah se `new StaffCard("Meera")` apne aap chal jayega—constructors inherit nahi hote.
- Jab parent ke paas khali constructor na ho, tab `super(name)` likhna bhool jana, jisse compiler ka implicit `super()` fail ho jata hai.
- `super(...)` se pehle koi print statement ya field assignment likhna; `super(...)` pehli line honi chahiye.
- Child class se parent ke `private` field ko seedhe padhne ki koshish karna, jabki use `label()` jaise method ko call karna chahiye.
- Sirf ek helper method udhaar lene ke liye `extends` lagana jab child sach mein parent type na ho; uski jagah field ya helper call use karo.
- Yeh samajhna ki do child objects `label()` share karne ki wajah se ek hi `name` bhi share karte hain—method code share hota hai, instance field nahi.

## Summary

- **Is-a rishta:** `extends` child class ko parent ka ek khaas type banata hai aur use parent ke non-private methods deta hai.
- **Constructors inherit nahi hote:** Child class apna constructor khud likhti hai aur pehli line par `super(...)` call karti hai.
- **`private` chhupa rehta hai:** Child class bhi parent ke `private` fields ko seedhe access nahi kar sakti, use methods ke zariye jana padta hai.
- **Has-a ke liye field:** `desk` jaisi cheezein field mein rakho; `extends` sirf sachhe parent-child types (`StaffCard extends MessCard`) ke liye rakho.
- **Har object ka apna data:** Har child object `super(...)` ke zariye apne inherited instance fields alag se initialize karta hai.

Agla chapter mein aap dekhoge ki kaise ek parent-type variable child object ko point karke child ka overridden method chala sakta hai—yahi Polymorphism hai.

## Practice

1. `MessCard` mein sirf `MessCard(String name)` hai aur `Junior` `super(name)` call karta hai. `new Junior("Rahul").label()` kya print karega, aur `new Junior()` compile kyun nahi hota?

:::answer
`label()` `Rahul` print karega kyunki `super(name)` `"Rahul"` ko `MessCard` ke `private` field mein store karta hai aur inherited `label()` use return karta hai. `new Junior()` compile nahi hoga kyunki `Junior` mein bina argument wala constructor nahi hai (aur hota bhi toh implicit `super()` fail ho jata kyunki `MessCard` mein khali constructor nahi hai).
:::

2. Kya `StaffCard` ko `MessCard` extend karna chahiye, ya `MessCard` ko bas ek `String desk` rakhna chahiye? Staff card ko baaki mess cards ki tarah `label()` dena hai aur uske paas ek desk bhi hai.

:::answer
`StaffCard extends MessCard` likho aur `String desk` ko `StaffCard` par ek field ke roop mein rakho. Staff card ek tarah ka mess card hai (*is-a*), isliye `extends` sahi hai aur `label()` inherit ho jata hai; jabki desk card ke paas ek attribute hai (*has-a*), isliye woh field mein rehna chahiye.
:::

## Interview Q&A

:::qa
`extends` child class ko kya deta hai, aur kya nahi deta?
---
`extends` child class ko parent ke methods aur non-private members deta hai—isliye `StaffCard` bina likhe `label()` call kar sakta hai. Yeh constructors inherit nahi karta, isliye child ko apna constructor likh kar pehli line par `super(name)` call karna padta hai. `private` fields bhi seedhe accessible nahi hote; unhe padhne ke liye child ko parent ke methods use karne padte hain.
:::

:::qa
`super(...)` child constructor ki pehli line kyun honi chahiye?
---
Child constructor apne fields set kare ya koi aur kaam kare, usse pehle parent class ka initialize hona zaroori hai. Isliye `super(...)` se pehle koi bhi statement likhne par compile error aata hai. Agar aap `super(...)` nahi likhte toh Java khud `super()` daal deta hai, jo tabhi compile hota hai jab parent mein no-argument constructor ho.
:::

:::qa
Inheritance ki jagah field kab behtar hota hai?
---
*Has-a* rishte ke liye field use karo (staff card ke paas ek `desk` hai), aur *is-a* rishte ke liye `extends` rakho (staff card ek `MessCard` hai). Sirf ek method reuse karne ke liye kisi unrelated class ko extend karne se aapki class parent ke har aane wale badlav se jud jati hai.
:::

:::qa
Kya do child objects parent ke instance fields share karte hain?
---
Nahi. Har `new StaffCard(...)` apne alag instance fields banata hai aur apni string ke saath `super(name)` chalata hai, isliye Meera aur Aman ka data bilkul alag rehta hai. Woh `label()` ka method code share karte hain, uski stored value nahi (jab tak field `static` na ho).
:::

:::qa
Agar child `MessCard` ko extend karta hai, toh woh `name` ko seedhe kyun nahi padh sakta?
---
`private` visibility sirf declaring class (`MessCard`) tak seemit hoti hai, subclasses ke liye bhi nahi. Bhale hi `StaffCard` object ke andar memory mein `name` field maujood ho, `StaffCard` ka code use seedhe access nahi kar sakta aur use `label()` call karna padta hai jo `MessCard` ke andar chalta hai.
:::
