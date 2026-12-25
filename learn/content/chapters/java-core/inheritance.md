---
title: Inheritance
slug: inheritance
section: java-core
description: Child class parent class ko extend karke methods reuse karti hai aur apna behaviour jodti hai. Constructors inherit nahi hote, isliye child super(...) call karti hai.
tags: [inheritance, extends, super]
template: concept
---

## Why it matters

`StudentCard` aur `StaffCard` dono mein `label()` copy karne se har formatting fix do jagah karna padta hai—warna dono out of sync ho jaate hain. `extends` shared behavior ko ek parent class mein rakhta hai, jabki har child sirf apni khaas cheez (jaise `desk`) jodta hai.

Asli job mein yeh yahan dikhega: base entity classes (`BaseEntity` with `id`, `createdAt`), shared exception hierarchies, ya specialized domain models.

## Definition

**Inheritance** mein ek child class (`extends`) parent class ko specialize karti hai aur uske non-private methods reuse karti hai.
- **Inherit hota hai:** Parent ke public/protected/package-private methods aur fields.
- **Inherit nahi hota:** Constructors aur `private` fields (child `private` state ko parent methods ke zariye access karta hai).
- **`super(...)`:** Parent constructor ko call karta hai aur child constructor ki pehli line honi chahiye.

## How it works

### 1. `extends` aur `super(...)`

Jab `StaffCard extends MessCard` hota hai, to `StaffCard` ko `label()` apne aap mil jaata hai. Lekin kyunki `MessCard` mein `MessCard(String name)` hai aur koi no-arg constructor nahi hai, `StaffCard` ko apna constructor likh kar line 1 par `super(name)` call karna padta hai:

```text
class StaffCard extends MessCard {
    String desk;

    StaffCard(String name, String desk) {
        super(name);       // line 1 par hona zaroori; MessCard(String) chalata hai
        this.desk = desk;
    }
}
```

- **Implicit `super()`:** Agar aap `super(...)` chhod do, to compiler `super()` daalta hai jo parent mein no-arg constructor na hone par compile fail kar deta hai.
- **Line 1 par sirf ek call:** Constructor line 1 par ya to `this(...)` call kar sakta hai ya `super(...)`, dono nahi.
- **`private` chhupa rehta hai:** `MessCard.name` `private` hai, isliye `StaffCard` `name` seedhe nahi padh sakta—woh `label()` call karta hai.

### 2. Is-a vs Has-a

`extends` sirf sachhe **is-a** rishte ke liye lagao (`StaffCard` *is a* `MessCard`). **Has-a** attribute (`StaffCard` *has a* `desk`) ke liye inheritance ke bajay field (`String desk;`) use karo.

| | `extends` (Inheritance) | Field (Composition) |
| --- | --- | --- |
| Rishta | **Is-a** (`StaffCard` ek `MessCard` hai) | **Has-a** (`StaffCard` ke paas `desk` hai) |
| Syntax | `class StaffCard extends MessCard` | Class ke andar `String desk;` |
| Kab use karo | Jab child ko parent ki jagah use hona ho | Jab object bas koi value ya helper rakhta ho |
| Common pitfall | Sirf ek helper udhaar lene ke liye extend karna | Parent mein no-arg constructor na hone par `super(...)` bhoolna |

Kaun sa chunein? Jab tak child sach mein parent ka specialized subtype na ho, tab tak composition (fields) prefer karo. Yaad rakho ki inherited instance fields **per object** hote hain, instances ke beech share nahi hote.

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

- `super(name)` `MessCard` ka `private` `name` set karta hai, aur `full()` inherited `label()` method call karta hai.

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

- `label()` inherit karne se method code share hota hai, jabki har `new StaffCard(...)` apne alag instance fields banata hai.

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

- `new Junior()` compile nahi hoga kyunki constructors inherit nahi hote aur `MessCard` mein no-arg constructor nahi hai.

### Khud try karo

Agar `StaffCard` mein sirf `StaffCard(String name, String desk)` ho, to `new StaffCard("Meera")` par kya hoga, aur `desk` ko `"gate"` default karne ke liye sabse chhota constructor kya hoga?

:::answer
`new StaffCard("Meera")` compile nahi hoga kyunki `StaffCard` mein one-argument constructor nahi hai. `StaffCard(String name) { super(name); this.desk = "gate"; }` (ya `this(name, "gate");`) add karo, jismein `super(name)` ya `this(...)` line 1 par rahe.
:::

## Common mistakes

- **Inherited constructors ki ummeed:** `MessCard(String)` hone se `new StaffCard("Meera")` apne aap compile nahi hota.
- **`super(args)` chhod dena:** Implicit `super()` call tab fail ho jaata hai jab parent mein no-arg constructor na ho.
- **`super(...)` se pehle code:** `super(...)` se upar koi bhi statement compile error deta hai.
- **Parent ke `private` fields seedhe padhna:** Compile nahi hota; `label()` jaise inherited methods use karo.
- **"Has-a" ke liye `extends`:** Sirf ek helper reuse karne ke liye extend karna unrelated types ko couple kar deta hai; composition (field) use karo.

## Summary

- `extends` ek **is-a** subtype banata hai jo parent ke non-private methods inherit karta hai.
- Constructors inherit nahi hote; child constructors ko line 1 par `super(...)` call karna padta hai.
- Parent ke `private` fields subclasses se chhupe rehte hain aur methods ke zariye access hote hain.
- `desk` jaise attributes ke liye fields (**has-a**) aur sachhe subtypes ke liye `extends` (**is-a**) use karo.
- Har child instance mein inherited instance fields ki apni alag copy hoti hai.

Aage `Polymorphism` dikhayega ki parent-type variable child object ko point karke runtime par child ka overridden method kaise chalata hai.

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
Subclass parent ke non-private methods aur fields inherit karti hai. Yeh constructors inherit **nahi** karti (apna constructor likh kar `super(...)` call karna padta hai) aur parent ke `private` members ko seedhe access nahi kar sakti.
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
