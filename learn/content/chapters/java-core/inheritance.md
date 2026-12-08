---
title: Inheritance
slug: inheritance
section: java-core
description: extends child ko parent ka method deta hai. Constructors inherit nahi hote, isliye child super call karti hai.
tags: [inheritance, extends, super]
template: concept
---

## Why it matters

Staff card aur student card dono ko naam aur label chahiye. `label` ko doosri class mein copy karoge to agla fix ek file mein lagega aur doosri mein nahi, aur gate ek hi naam ke do format print karegi. `extends` us method ko ek jagah rakhta hai. Child wahi jodta hai jo sach mein naya hai, jaise desk. Interviewer `super` chahta hai, aur yeh baat ki constructors inherit nahi hote. Asli job mein staff pass ko wahi naam wala check dena padta hai jo baaki har pass deti hai.

## Definition

Inheritance ka matlab child class parent type bhi hai. `extends` child ko parent ke methods deta hai. Child apne fields jodta hai. Parent ke constructors use nahi milte.

Staff id socho jo ab bhi mess card hai. Naam ki line mess card ki hai. Neeche desk naya hai. Ek line jodne ke liye poora form dubara nahi chhapte.

Chhota example: `new StaffCard("Meera", "gate")` phir `label()` `Meera` print karta hai, kyunki `label` `MessCard` pe rehta hai.

## How it works

### extends aur super

`class StaffCard extends MessCard` kehta hai staff card mess card hai. `label()` parent pe ek baar likha hai. Child use call karti hai. `MessCard` pe `name` `private` hai, encapsulation wale chapter ka niyam, isliye child `name` nahi padh sakta. Woh `label()` call karta hai. Method ka point yahi hai: parent field rakhta hai aur behaviour deta hai.

Parent constructor `MessCard(String name)` hai. Khali wala nahi, kyunki woh constructor likhne se default hat gaya. Constructors inherit nahi hote. `new StaffCard("Meera")` isliye compile nahi hota ki parent naam se ban sakta hai. Child apna constructor likhta hai. Pehli line `super(name)` honi chahiye, jo parent constructor chalati hai usse pehle ke child `desk` set kare. `super(...)` se pehle statement compile nahi hoti, wahi pehli-line rule jo `this(...)` ka tha. Compiler `super()` tab daalta hai jab aap kuch na likho. `super()` khali parent constructor dhoondhega, jo hai nahi, isliye `super(name)` khud likhna padta hai.

`this(...)` aur `super(...)` dono pehli line ki calls hain. Constructor unme se ek use karta hai, dono nahi. Yeh chapter `super` use karta hai kyunki parent ko chalna hai. Child saath mein `this` se chain nahi karta.

### Is-a, has-a nahi

Staff card mess card hai, isliye `extends` fit hai. Desk ka naam woh cheez hai jo card ke paas hai. Woh field hai, `String desk`, `String` ki subclass nahi. `extends` sirf ek method churaane ke liye, jab child sach mein parent na ho, do types ko jod deta hai jo alag rehne chahiye the. `MessCard` ka badlav phir har child pe aata hai, us child pe bhi jo sirf helper chahta tha.

| | extends | field |
| --- | --- | --- |
| Kya hai | Child parent type hai aur uske methods leta hai | Object doosri value rakhta hai |
| Syntax | `class StaffCard extends MessCard` | Class ke andar `String desk;` |
| Kab use karo | Staff card wahan kaam kare jahan mess card kaam kare | Desk, ginti, ya note jo card sirf rakhe |
| Speed ya memory | Ek object, parent ke fields usi ke andar | Ek field, parent constructor nahi |
| Common pitfall | Ek method copy karne ke liye extend karna jab child woh cheez na ho | `super(name)` bhoolna jab parent ka khali constructor na ho |

Kaun sa chunoon? Agar aap kahoge "staff card mess card hai", `extends` likho aur parent ke arguments ke saath `super` call karo. Agar aap kahoge "card ke paas desk hai", field use karo. Ek shabd jodne ke liye `String` extend mat karo.

Do child objects parent ke fields share nahi karte. `name` private hai aur instance hai, `static` nahi. Meera ka card aur Aman ka card har ek `super` alag naam se chalata hai. Har ek pe `label()` us object ka naam deta hai. Static wala chapter ek shared slot ka case tha. Inheritance fields ko static nahi banata.

`label` ki jagah child wala version overriding hai. Woh agle chapter mein seekhoge. Yeh chapter `full()` jodta hai aur parent ka `label` call karta hai. Doosra `label` nahi likhta.

## Example

Staff card ke paas desk hai aur woh ab bhi `label` deta hai. Teen lines guess karo.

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

`super(name)` `MessCard` ka constructor chalata hai, jo Meera ko private field mein rakhta hai. `desk` uske baad child pe set hota hai. `label()` private field ko `MessCard` ke andar se padhta hai, isliye child naam dikha sakta hai bina field chhue. `full()` us method ko call karta hai aur desk jodta hai. `main` ya `StaffCard` mein `card.name` compile nahi hota. Fix `label()` hai, aur program use pehle se karta hai.

Do staff cards. Naam aur doosra desk guess karo.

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

Har `new` `super` apne naam se chalata hai aur phir apna desk rakhta hai. A ka label Meera hai. B ka desk south hai. Ek card likhne se doosra nahi likhta. Inheritance ne `label` reuse kiya. Dono objects ko milaaya nahi.

Junior card koi field nahi jodta. Use phir bhi `super` call karna hai.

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

`Junior` ke apne fields nahi. Constructor isliye hai kyunki parent ka khali constructor nahi jise compiler daal sake. `super(name)` hi poori body hai. `new Junior()` compile nahi hota. Fix woh naam hai jo aap dekh rahe ho. `label()` inherit hua hai, isliye child ne woh method copy nahi kiya.

Khud try karo. `StaffCard` ke paas sirf `StaffCard(String name, String desk)` hai. `new StaffCard("Meera")` pe kya hota hai, aur sabse chhota constructor change kya hai jo ek naam le aur desk `"gate"` rakhe?

:::answer
new StaffCard("Meera") compile nahi hota. Parent constructor inherit nahi hota, aur child ne ek-argument wala constructor nahi likha. Sabse chhota change doosra constructor hai, StaffCard(String name) { super(name); desk = "gate"; }, ya call jo dono arguments de. super(name) pehli line rehti hai.
:::

## Common mistakes

- `new StaffCard("Meera")` ki ummeed rakhna kyunki `MessCard` ka ek-argument constructor hai. Constructors inherit nahi hote.
- `super(name)` bhoolna aur compiler ko `super()` daalne dena, jo is parent pe hai nahi.
- `super(...)` se pehle print. Woh pehli line honi chahiye.
- Parent ka `private` name child se padhna. `label()` call karo.
- Class ko sirf ek method reuse karne ke liye extend karna jab child woh type na ho. Field use karo, ya method call karo.
- Sochna ki do children ek `name` share karte hain kyunki method share hai. Method share hai. Field har object ka hai, jab tak woh `static` na ho.

## Summary

- **is-a.** `extends` child ko parent type banata hai aur parent ke methods deta hai.
- **Constructors nahi.** Child apna likhta hai aur pehli line pe `super(...)` call karta hai.
- **private chhupa rehta hai.** Child method use karta hai. Parent ka field nahi padhta.
- **Field has-a hai.** Desk field hai. Staff card mess card hai, isliye wahan `extends` hai.
- **Har object.** Do children har ek `super` apne naam se chalate hain. Inheritance shared slot nahi hai.

Aage parent variable child object pe point karega, aur child ki method chalegi. Woh polymorphism hai. Is chapter ne `label` ko replace nahi kiya.

## Practice

1. `MessCard` ke paas sirf `MessCard(String name)` hai, aur `Junior` `super(name)` call karti hai. `new Junior("Rahul")` `label()` se kya print karta hai, aur `new Junior()` kyun fail hota hai?

:::answer
label() Rahul print karta hai. super(name) Rahul ko private field mein rakhta hai, aur inherited method use padhta hai. new Junior() compile nahi hota. Compiler bina arguments ke super() daalta, aur MessCard ka khali constructor nahi. Fix naam dena hai.
:::

2. `StaffCard` `MessCard` extend kare, ya mess card sirf `String desk` rakhe? Staff card ko har mess card ki tarah `label()` dena hai, aur uske paas desk bhi hai.

:::answer
MessCard extend karo, aur desk ko child ka field rakho. Staff card mess card hai, isliye extends is-a hai. Desk woh hai jo card ke paas hai, isliye woh parent type nahi. super(name) naam set karta hai. desk uske baad assign hota hai. String extend karna, ya label ko aisi class mein copy karna jo mess card nahi, doosri choice hai, aur yahan galat hai.
:::

## Interview Q&A

:::qa
extends child ko kya deta hai, aur kya nahi?
---
Child ko parent ke methods milte hain, isliye StaffCard label copy kiye bina call kar sakta hai. Parent ke constructors nahi milte. new StaffCard("Meera") tab fail hota hai jab child aisa constructor na likhe jo us call ko le sake. Child constructor ki pehli line super(name) hai, jo parent constructor chalati hai. Jo fields private hain woh dikhte nahi, isliye child method use karta hai.
:::

:::qa
super pehli line kyun honi chahiye?
---
Parent constructor ko child ke apne fields set hone se pehle khatam hona hai. super(name) ke upar statement compile nahi hoti, wahi rule jo pichhle chapter mein this() ka tha. Constructor super(...) ya this(...) use karta hai, dono nahi. Agar call chhod do, compiler bina arguments ke super() daal deta hai. Woh tab compile hota hai jab parent ke paas ab bhi khali constructor ho. MessCard ke paas nahi.
:::

:::qa
Field behtar tool kab hai?
---
Jab rishta has-a ho. Desk ka naam String desk mein hai. MessCard extend karna is-a ke liye hai: staff card mess card ki tarah use ho sake aur label de. Sirf ek method churaane ke liye extend karna child ko parent ke har aane wale badlav se jod deta hai. Agar aap yeh nahi kahoge ki child parent hai, extends mat likho.
:::

:::qa
Kya do subclasses parent ke fields share karte hain?
---
Nahi. name MessCard pe instance field hai, private. Har new StaffCard super apni string se chalata hai, isliye Meera aur Aman ke do naam hain. Woh label ka method code share karte hain. Value tab share karte jab field static ho, jo pichhle chapter ki warning thi. Inheritance har card ke liye ek slot banane ka tareeka nahi hai.
:::

:::qa
Child name kyun nahi padh sakta agar woh class extend karta hai?
---
private encapsulation wale chapter ki class boundary hai. StaffCard alag class hai, isliye name wahan dikhta nahi chahe StaffCard object mein woh field ho. label MessCard ke andar chalta hai, jahan field dikhta hai, aur text return karta hai. main mein card.name bhi compile nahi hota. Method darwaza hai. Us method ko override karna agla chapter hai, aur yeh chapter use replace nahi karta.
:::
