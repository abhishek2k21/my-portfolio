---
title: Inheritance
slug: inheritance
section: java-core
description: Child class parent class ko extend karke methods reuse karti hai aur apna behaviour jodti hai. Constructors inherit nahi hote, isliye child super(...) call karti hai.
tags: [inheritance, extends, super]
template: concept
---

## Why it matters

Maan lo aapke paas `StudentCard` aur `StaffCard` dono classes hain, aur dono ko `label()` method chahiye jo cardholder ka naam return kare. Agar aap `label()` ko dono jagah copy-paste kar doge, to aage jab bhi formatting badalni hogi aapko do jagah edit karna padega—aur ek din dono alag ho jayenge.

Aap chahte ho ki common behavior ek parent class (`MessCard`) mein rahe, aur `StaffCard` use inherit karke sirf apni extra cheez—jaise `desk`—jode. Yahi kaam **inheritance** karta hai.

## Definition

**Inheritance** mein ek child class (`extends`) parent class ko specialize karti hai—parent ke `public` aur `protected` methods aur fields (aur same package mein hone par package-private members; doosre package ki subclass mein package-private members inherit **nahi** hote) reuse karte hue apna naya behavior jodti hai.

Dhyan rakhne wali do cheezein inherit **nahi** hotin: `private` fields (child ko `label()` jaise parent methods ke zariye hi access milta hai) aur **constructors**. Agar parent ke paas accessible no-arg constructor hai to child constructor na likhne par `javac` `super()` wala default no-arg constructor bana deta hai, aur child constructor likh kar `super()` chhodne par `javac` uski line 1 par `super()` daal deta hai. Explicit `super(args)` tab likhna padta hai jab parent ke paas accessible no-arg constructor na ho.

## How it works

### `super(...)` line 1 par kyun zaroori hai aur chhodne par kya hota hai

Socho `new StaffCard("Meera", "gate")` chalte waqt memory mein kya hota hai. Bhale hi `StaffCard` child hai, lekin us object ke andar ka `MessCard` hissa—khaaskar `MessCard` ka `private String name`—pehle initialize hona chahiye, uske baad hi `StaffCard` `this.desk` set kare ya `label()` chalaye.

```java
class StaffCard extends MessCard {
    String desk;

    StaffCard(String name, String desk) {
        super(name);       // line 1 par hona zaroori; pehle MessCard(String) chalata hai
        this.desk = desk;
    }
}
```

Agar aap `super(...)` likhna bhool jaate ho, to Java compiler chupke se line 1 par `super()` (zero-argument call) daal deta hai. Yeh tabhi chalta hai jab parent mein zero-argument constructor ho; agar `MessCard` mein sirf `MessCard(String name)` hai, to `super(name)` chhodne par code compile hi nahi hoga. Saath hi, constructor ki line 1 par ya to `this(...)` ho sakta hai ya `super(...)`—dono kabhi nahi—aur `MessCard.name` `private` hi rehta hai, isliye `StaffCard` use `label()` se padhta hai, `this.name` se nahi.

### `is-a` vs `has-a`: kab extend karein aur kab field rakhein

Bahut log sirf kisi doosri class ka ek helper method udhaar lene ke liye `extends` laga dete hain. Aisa mat karo—`extends` sirf tab lagao jab sachha **is-a** rishta ho (`StaffCard` *is a* `MessCard`). **Has-a** attribute (`StaffCard` *has a* `desk`) ke liye seedhe ek field (`String desk;`) rakho. Aur yeh bhi yaad rakho ki fields inherit karne se woh `static` ki tarah share nahi hote: har `new StaffCard(...)` object ko memory mein apna alag `name` aur `desk` milta hai.

| | `extends` (Inheritance) | Field (Composition) |
| --- | --- | --- |
| Rishta | **Is-a** (`StaffCard` ek `MessCard` hai) | **Has-a** (`StaffCard` ke paas `desk` hai) |
| Syntax | `class StaffCard extends MessCard` | Class ke andar `String desk;` |
| Kab sahi hai | Jab child parent ki jagah use ho sake | Jab object bas koi value ya helper rakhta ho |
| Common pitfall | Sirf ek helper method ke liye extend karna | Parent mein no-arg constructor na hone par `super(...)` bhoolna |

## Example

Pehle, `StaffCard` `MessCard` se `label()` inherit karta hai aur apna `desk` field wa `full()` method jodta hai.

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

`new StaffCard("Meera", "gate")` ko trace karo: `super(name)` pehle `MessCard("Meera")` chala kar `private` `name` set karta hai, phir `this.desk = "gate"` chalta hai, aur baad mein `full()` inherited `label()` method call karta hai.

Agle example mein do `StaffCard` objects apne-apne alag `name` aur `desk` values rakhte hain.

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

`a` aur `b` `MessCard` ka `label()` method code share karte hain, lekin har `new StaffCard(...)` heap par apne alag `name` aur `desk` slots banata hai.

Aakhiri example mein bina naye fields wali child class (`Junior`) ko bhi `super(name)` call karne ke liye constructor likhna padta hai.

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

Dhyan do ki `new Junior()` compile nahi hoga kyunki `MessCard` mein zero-argument constructor nahi hai aur constructors inherit nahi hote.

### Khud try karo

Agar `StaffCard` mein sirf `StaffCard(String name, String desk)` ho, to `new StaffCard("Meera")` par kya hoga, aur `desk` ko `"gate"` default karne ke liye sabse chhota constructor kya hoga?

:::answer
`new StaffCard("Meera")` compile nahi hoga kyunki `StaffCard` mein one-argument constructor nahi hai. `StaffCard(String name) { super(name); this.desk = "gate"; }` (ya `this(name, "gate");`) add karo, jismein `super(name)` ya `this(...)` line 1 par rahe.
:::

## Common mistakes

- Yeh maan lena ki parent mein `MessCard(String)` hone se `new StaffCard("Meera")` apne aap compile ho jayega—constructors kabhi inherit nahi hote.
- Parent mein zero-arg constructor na hone par `super(name)` bhool jaana; compiler implicit `super()` daalta hai jo turant compile fail kar deta hai.
- Child constructor mein `super(...)` se upar koi bhi statement—chahe print line hi kyun na ho—likh dena.
- Child class ke andar parent ke `private` field ko seedhe padhne ki koshish karna, jabki `label()` jaise inherited method se padhna chahiye.
- Sirf ek helper method udhaar lene ke liye **has-a** rishte par `extends` laga dena, jo unrelated classes ko couple kar deta hai; wahan field use karo.

## Summary

- `extends` ek **is-a** child class banata hai jo parent ke `public` aur `protected` members inherit karti hai (aur package-private members sirf same package mein; doosre package mein package-private members inherit **nahi** hote).
- Constructors inherit nahi hote; agar aap koi constructor na likho to `javac` `super()` call karne wala default no-arg constructor banata hai, aur agar aap constructor likh kar `super(...)` chhod do to `javac` usmein line 1 par `super()` daal deta hai—isliye parent mein accessible no-arg constructor na hone par explicit `super(args)` likhna zaroori hai.
- Parent ke `private` fields subclasses se chhupe rehte hain aur parent methods ke zariye hi access hote hain.
- Sachhe **is-a** subtypes ke liye `extends` aur `desk` jaise **has-a** attributes ke liye fields (composition) use karo.
- Fields inherit karne se structure share hota hai, memory nahi—har child object ke paas apne instance fields ki alag copy hoti hai.

## Practice

1. `MessCard` mein sirf `MessCard(String name)` hai, aur `Junior` `super(name)` call karta hai. `new Junior("Rahul").label()` kya print karega, aur `new Junior()` compile kyun nahi hota?

:::answer
`label()` `Rahul` print karega. `new Junior()` compile nahi hoga kyunki constructors inherit nahi hote aur `Junior` mein zero-argument constructor nahi hai.
:::

2. Kya `StaffCard` ko `MessCard` extend karna chahiye, ya `MessCard` ko `String desk` rakhna chahiye? `StaffCard` ko `label()` dena hai aur `desk` bhi store karna hai.

:::answer
`StaffCard extends MessCard` (**is-a**) banao aur `String desk` ko `StaffCard` par field (**has-a**) ke roop mein rakho.
:::

## Interview Q&A

:::qa
`extends` kya inherit karta hai aur kya nahi?
---
Subclass parent ke `public` aur `protected` methods aur fields inherit karti hai (aur same package mein ho to package-private members bhi; doosre package ki subclass mein package-private members inherit **nahi** hote). Yeh constructors inherit **nahi** karti (parent mein accessible no-arg constructor ho to implicit `super()`, warna explicit `super(args)` se chain karti hai) aur parent ke `private` members ko seedhe access nahi kar sakti.
:::

:::qa
`super(...)` child constructor ka pehla statement kyun hona chahiye?
---
Parent class ko apni state initialize karni hoti hai usse pehle ki child constructor koi logic chalaye ya child fields set kare. `super(...)` se pehle kuch bhi likhne par compile error aata hai.
:::

:::qa
Inheritance (`extends`) ke bajay composition (field) kab prefer karna chahiye?
---
Inheritance sirf sachhe **is-a** rishte ke liye rakho jahan child parent ki jagah use ho sake. Jab kisi class ko bas doosra object hold ya delegate karna ho, tab composition (**has-a**) use karo taaki tight coupling na ho.
:::

:::qa
Kya do child objects parent ke instance fields share karte hain?
---
Nahi. Woh parent ke method definitions share karte hain, lekin har `new` call memory mein apne alag instance fields banata hai (jab tak field `static` na ho).
:::

### Interview me ye bolo:

- "`extends` tabhi lagao jab sach mein `is-a` relation ho; sirf code reuse ke liye composition (`has-a`) zyada safe aur flexible hota hai."
- "Constructors inherit nahi hote—child constructor `super(...)` ke zariye parent constructor ko chain karta hai."
- "Parent ke `private` fields child mein directly accessible nahi hote; unhe parent ke constructors ya protected/public methods se hi handle karte hain."
