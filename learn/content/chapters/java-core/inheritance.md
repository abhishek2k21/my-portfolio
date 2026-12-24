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

Staff card ke paas desk hai. Woh ab bhi `label` deta hai. Teen lines guess karo.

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

`super(name)` `MessCard` ka constructor chalata hai. Woh Meera ko private field mein rakhta hai. Uske baad `desk` child pe set hota hai. `label()` private field ko `MessCard` ke andar se padhta hai. Isliye child naam dikha sakta hai bina field chhue. `full()` us method ko call karta hai aur desk jodta hai. `main` mein `card.name` compile nahi hota. `StaffCard` ke andar bhi nahi hota. Fix `label()` hai. Program use pehle se karta hai.

Do staff cards hain. Naam aur doosra desk guess karo.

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

Har `new` apne naam se `super` chalata hai. Phir apna desk rakhta hai. A ka label Meera hai. B ka desk south hai. Ek card likhne se doosra nahi likhta. Inheritance ne `label` reuse kiya. Dono objects ko milaaya nahi.

Junior card koi naya field nahi jodta. Use phir bhi `super` call karna hai.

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

`Junior` ke apne fields nahi hain. Constructor isliye hai kyunki parent ka khali constructor nahi hai. Compiler use daal nahi sakta. `super(name)` hi poori body hai. `new Junior()` compile nahi hota. Fix woh naam hai jo aap dekh rahe ho. `label()` inherit hua hai. Child ne woh method copy nahi kiya.

Khud try karo. `StaffCard` ke paas sirf `StaffCard(String name, String desk)` hai. `new StaffCard("Meera")` pe kya hota hai? Sabse chhota constructor change kya hai jo ek naam le aur desk `"gate"` rakhe?

:::answer
new StaffCard("Meera") compile nahi hota. Parent constructor inherit nahi hota. Child ne ek-argument wala constructor nahi likha. Sabse chhota change doosra constructor hai: StaffCard(String name) { super(name); desk = "gate"; }. Aap call mein dono arguments bhi de sakte ho. super(name) pehli line rehti hai.
:::

## Common mistakes

- `new StaffCard("Meera")` ki ummeed rakhna, kyunki `MessCard` ka ek-argument constructor hai. Constructors inherit nahi hote.
- `super(name)` bhoolna. Compiler `super()` daal deta hai. Yeh parent pe hai nahi.
- `super(...)` se pehle print karna. Woh pehli line honi chahiye.
- Parent ka `private` name child se padhna. `label()` call karo.
- Class ko sirf ek method reuse karne ke liye extend karna, jab child woh type na ho. Field use karo, ya method call karo.
- Sochna ki do children ek `name` share karte hain, kyunki method share hai. Method share hai. Field har object ka hai, jab tak woh `static` na ho.

## Summary

- **is-a.** `extends` child ko parent type banata hai aur parent ke methods deta hai.
- **Constructors nahi.** Child apna likhta hai aur pehli line pe `super(...)` call karta hai.
- **private chhupa rehta hai.** Child method use karta hai. Parent ka field nahi padhta.
- **Field has-a hai.** Desk field hai. Staff card mess card hai, isliye wahan `extends` hai.
- **Har object.** Do children har ek `super` apne naam se chalate hain. Inheritance shared slot nahi hai.

Aage parent variable child object pe point karega. Child ki method chalegi. Woh polymorphism hai. Is chapter ne `label` ko replace nahi kiya.

## Practice

1. `MessCard` ke paas sirf `MessCard(String name)` hai. `Junior` `super(name)` call karti hai. `new Junior("Rahul")` `label()` se kya print karta hai? `new Junior()` kyun fail hota hai?

:::answer
label() Rahul print karta hai. super(name) Rahul ko private field mein rakhta hai. Inherited method use padhta hai. new Junior() compile nahi hota. Compiler bina arguments ke super() daalta. MessCard ka khali constructor nahi hai. Fix naam dena hai.
:::

2. `StaffCard` `MessCard` extend kare, ya mess card sirf `String desk` rakhe? Staff card ko har mess card ki tarah `label()` dena hai. Uske paas desk bhi hai.

:::answer
MessCard extend karo. desk ko child ka field rakho. Staff card mess card hai, isliye extends is-a hai. Desk woh hai jo card ke paas hai, isliye woh parent type nahi. super(name) naam set karta hai. desk uske baad assign hota hai. String extend karna galat hai. label ko aisi class mein copy karna bhi galat hai jo mess card nahi.
:::

## Interview Q&A

:::qa
extends child ko kya deta hai, aur kya nahi?
---
Child ko parent ke methods milte hain. StaffCard label copy kiye bina call kar sakta hai. Parent ke constructors nahi milte. new StaffCard("Meera") tab fail hota hai jab child aisa constructor na likhe jo us call ko le sake. Child constructor ki pehli line super(name) hai. Woh parent constructor chalati hai. Jo fields private hain woh dikhte nahi. Child method use karta hai.
:::

:::qa
super pehli line kyun honi chahiye?
---
Parent constructor ko child ke apne fields set hone se pehle khatam hona hai. super(name) ke upar statement compile nahi hoti. Yahi niyam pichhle chapter mein this() ka tha. Constructor super(...) ya this(...) use karta hai, dono nahi. Aap call chhod do to compiler bina arguments ke super() daal deta hai. Woh tab compile hota hai jab parent ke paas khali constructor ho. MessCard ke paas nahi hai.
:::

:::qa
Field behtar tool kab hai?
---
Jab rishta has-a ho. Desk ka naam String desk mein hai. MessCard extend karna is-a ke liye hai. Staff card mess card ki tarah use ho sake, aur label de. Sirf ek method lene ke liye extend karna child ko parent ke har aane wale badlav se jod deta hai. Agar aap yeh nahi kahoge ki child parent hai, extends mat likho.
:::

:::qa
Kya do subclasses parent ke fields share karte hain?
---
Nahi. name MessCard pe instance field hai, aur private hai. Har new StaffCard super apni string se chalata hai. Meera aur Aman ke do naam hain. Woh label ka method code share karte hain. Value tab share hoti hai jab field static ho. Woh pichhle chapter ki warning thi. Inheritance har card ke liye ek slot banane ka tareeka nahi hai.
:::

:::qa
Child name kyun nahi padh sakta agar woh class extend karta hai?
---
private encapsulation wale chapter ki class boundary hai. StaffCard alag class hai. name wahan dikhta nahi, chahe StaffCard object mein woh field ho. label MessCard ke andar chalta hai. Wahan field dikhta hai, aur method text return karti hai. main mein card.name bhi compile nahi hota. Method hi bahar ka rasta hai. Us method ko override karna agla chapter hai. Yeh chapter use replace nahi karta.
:::
