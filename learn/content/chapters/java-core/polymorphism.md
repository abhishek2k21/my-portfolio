---
title: Polymorphism
slug: polymorphism
section: java-core
description: Parent variable child object ko point kar sakta hai, aur overridden method runtime par child ka chalta hai. Fields variable type ko follow karte hain, object ko nahi.
tags: [polymorphism, overriding, overloading]
template: concept
---

## Why it matters

Maan lo aap ek college gate scanner bana rahe ho. Aaj aapke paas student `Pass` aur `StaffPass` hai, aur kal ko koi `GuestPass` ya `VendorPass` bhi aa jaata hai. Agar aapka scanner loop ke andar `if/else` ya `instanceof` laga kar har pass ka type check karega, to har naya pass aane par aapko scanner ka code khol kar badalna padega.

Polymorphism is jhanjhat ko khatam karta hai. Aap scanner mein bas parent type `Pass` rakhte ho, usmein koi bhi child object daalte ho, aur card tap hone par object khud tay karta hai ki kaun sa `gate()` method chalega.

## Definition

**Polymorphism** ka matlab hai "ek cheez ke kai roop"—Java mein iska matlab hai ki ek parent-type variable kisi child-type object ko point kar sakta hai, aur overridden method call karne par runtime par child ka version chalta hai.

Do simple rules yaad rakho: **variable ka declared type** tay karta hai ki code compile hoga ya nahi, jabki heap memory mein pada **asli object** (`new` se bana) tay karta hai ki kaun sa overridden method chalega. Sirf fields par yeh rule nahi lagta—fields hamesha variable ke compile-time type se resolve hote hain.

## How it works

### Compile-time check vs runtime dispatch

Jab aap `Pass staff = new StaffPass();` likh kar `staff.gate();` call karte ho, to andar do alag steps hote hain.

Pehla step **compile time** par hota hai. `javac` `new StaffPass()` ko chalakar nahi dekhta; woh sirf left side ke variable type `Pass` ko dekhta hai aur poochta hai: "Kya `Pass` ke paas `gate()` method hai?" Agar hai, to code compile ho jaata hai. Agar `StaffPass` mein koi extra method `badgeId()` hai jo `Pass` mein nahi hai, to `staff.badgeId()` yahin compile error de dega—bhale hi memory mein object `StaffPass` ka hi kyun na ho.

Doosra step **runtime** par hota hai. JVM `staff` reference ko follow karke heap mein pade asli `StaffPass` object tak jaati hai. Har object ke paas apni class ke method table (jise **vtable** kehte hain) ka pointer hota hai. Jab `gate()` chalta hai, to JVM `StaffPass` ke method table se `StaffPass.gate()` utha kar chalati hai, `Pass.gate()` nahi. Isi runtime lookup ko **dynamic method dispatch** kehte hain.

### Overriding vs overloading

Bahut log overriding aur overloading mein confuse hote hain kyunki dono mein method ka naam same hota hai, par Java dono ko bilkul alag time par resolve karta hai.

- Overriding tab hoti hai jab `StaffPass extends Pass` bilkul wahi naam aur parameter list ke saath `String gate()` dobara likhta hai (`@Override` lagane se compiler check kar leta hai ki parent method sach mein override hua). `Pass staff = new StaffPass()` par `gate()` call karne se runtime par `StaffPass.gate()` chalta hai.
- Overloading tab hoti hai jab aap `String gate(int desk)` jodte ho—naam wahi, par parameter list alag. Isse ek bilkul naya method banta hai. `Pass` variable ko `gate(int)` dikhta hi nahi, aur `staff.gate()` ab bhi `Pass.gate()` hi chalata hai.

Overriding ke teen rules interviews mein zaroor pooche jaate hain:

- **`private` aur `final` methods override nahi ho sakte**: `private` methods subclass ko dikhte hi nahi (child mein same signature likhne se ek alag unrelated method banta hai), aur `final` methods ko compiler override karne hi nahi deta.
- **Access narrow nahi kar sakte**: overriding method ka access modifier parent method se zyada strict nahi ho sakta (jaise `public` method ko child mein `protected` ya package-private banana compile error deta hai; package-private ko `protected` ya `public` karna allowed hai).

| | Overloading | Overriding |
| --- | --- | --- |
| Kya hai | Ek naam, alag parameter list | Parent ki exact signature wala child method |
| Resolution | Compile time (argument types se) | Runtime (asli `new` object se) |
| Parent variable par visible | Sirf agar parent par declared ho | Hamesha (child par dispatch hota hai) |
| Common pitfall | Sirf return type badalna compile nahi hota | Parameters badalne se overload banta hai, override nahi |

### Fields variable type ko kyun follow karte hain

Yeh ek classic interview trap hai. Maan lo `Pass` mein `String kind = "student"` hai aur `StaffPass` mein bhi `String kind = "staff"` hai. Isse `kind` override **nahi** hota—ek hi `StaffPass` object ke andar memory mein do alag `kind` variables ban jaate hain. Ise **field hiding** kehte hain.

```java
StaffPass staff = new StaffPass();
Pass card = staff;

card.kind   // "student" (variable type Pass se resolve hua)
staff.kind  // "staff"   (variable type StaffPass se resolve hua)
card.gate() // "staff"   (runtime object StaffPass se resolve hua)
```

Kyunki fields runtime vtable se nahi guzarte, `javac` compile time par hi `card.kind` ko `Pass.kind` se jod deta hai. Isliye jab bhi kisi value ko runtime object ke hisaab se badalna ho, to use overridden method se expose karo, hidden field se kabhi nahi.

### Casting: upcast aur downcast

**Casting** sirf woh reference type badalta hai jisse aap object ko dekh rahe ho; object khud kabhi nahi badalta.

- **Upcast** (child se parent) implicit aur hamesha safe hai: `Pass card = new StaffPass();` mein cast syntax ki zaroorat nahi, kyunki har `StaffPass` ek `Pass` hai.
- **Downcast** (parent se child) explicit likhna padta hai: `StaffPass s = (StaffPass) card;`. Compiler aap par bharosa kar leta hai, par JVM runtime par asli object check karti hai. Agar `card` mein asal mein plain `Pass` (ya koi doosra child) hai, to cast `ClassCastException` throw karta hai.
- Har downcast ko `instanceof` se guard karo. Java 16 se **pattern matching** ek hi step mein check aur cast dono karta hai: `if (card instanceof StaffPass s) { ... }` — `if` ke andar `s` already `StaffPass` hai.

### Static methods hide hote hain, override nahi

Agar `Pass` aur `StaffPass` dono `static String type()` declare karte hain, to child ka version parent ke version ko **hide** karta hai, override nahi. Static methods class ke hote hain, object ke nahi, isliye unpar dynamic dispatch nahi hota. Call compile time par **reference type** se resolve hoti hai: `Pass card = new StaffPass(); card.type()` `Pass.type()` chalata hai. Confusion se bachne ke liye static methods hamesha class name se call karo (`StaffPass.type()`).

## Example

Pehle runtime dispatch dekhte hain: do `Pass` variables heap mein alag objects ko point kar rahe hain, aur `gate()` apne aap sahi body chunta hai.

```java GatePass.java run
public class GatePass {
    public static void main(String[] args) {
        // the variable type is Pass; the object decides gate
        Pass plain = new Pass();
        Pass staff = new StaffPass();
        System.out.println(plain.gate());
        System.out.println(staff.gate());
    }
}

class Pass {
    String gate() {
        return "student";
    }
}

class StaffPass extends Pass {
    @Override
    String gate() {
        return "staff";
    }
}
```

**Expected output**

```output
student
staff
```

- `plain` aur `staff` dono ka variable type `Pass` hai, isliye `javac` dono par `.gate()` allow karta hai. Runtime par `staff` ek `StaffPass` object ko point kar raha hai, isliye JVM `StaffPass.gate()` chalati hai.

Ab ek hi `StaffPass` object par hidden field aur overridden method ka farak dekho.

```java FieldHide.java run
public class FieldHide {
    public static void main(String[] args) {
        // the field follows the variable type; the method follows the object
        StaffPass staff = new StaffPass();
        Pass card = staff;
        System.out.println(card.kind);
        System.out.println(staff.kind);
        System.out.println(card.gate());
    }
}

class Pass {
    String kind = "student";

    String gate() {
        return "student";
    }
}

class StaffPass extends Pass {
    String kind = "staff";

    @Override
    String gate() {
        return "staff";
    }
}
```

**Expected output**

```output
student
staff
staff
```

- Dhyan do ki `card` aur `staff` memory mein bilkul ek hi object ko point kar rahe hain! Phir bhi `card.kind` `"student"` print karta hai kyunki `card` ka type `Pass` hai, jabki `card.gate()` `"staff"` print karta hai kyunki methods object ko follow karte hain.

Ab dekho ki parameter badalne se override ki jagah overload kaise ban jaata hai.

```java ExtraGate.java run
public class ExtraGate {
    public static void main(String[] args) {
        // gate(int) is an overload, so the Pass variable does not see it
        StaffPass staff = new StaffPass();
        Pass card = staff;
        System.out.println(card.gate());
        System.out.println(staff.gate(2));
    }
}

class Pass {
    String gate() {
        return "student";
    }
}

class StaffPass extends Pass {
    String gate(int desk) {
        return "desk " + desk;
    }
}
```

**Expected output**

```output
student
desk 2
```

- `StaffPass` ne bina parameter wala `gate()` override hi nahi kiya, isliye `card.gate()` `Pass.gate()` par chala jaata hai. `card.gate(2)` to compile bhi nahi hoga kyunki `Pass` ke paas `gate(int)` hai hi nahi.

Interviews mein dono naam saaf bolo: method **overloading** **compile-time polymorphism** hai, aur method **overriding** **runtime polymorphism** (dynamic dispatch) hai. Ab **casting** dekho: `Shape` mein upcast implicit aur safe hai, galat explicit downcast runtime par `ClassCastException` deta hai, aur `instanceof` pattern check downcast ko safe bana deta hai:

```java CastTrap.java run
public class CastTrap {
    public static void main(String[] args) {
        // upcasting is implicit and safe; wrong downcast fails at runtime
        Shape s = new Circle();
        try {
            Square sq = (Square) s;
            System.out.println(sq);
        } catch (ClassCastException e) {
            System.out.println("Bad downcast caught");
        }
        // instanceof pattern matching checks and casts in one step
        if (s instanceof Circle c) {
            System.out.println("Safe downcast: " + c.name());
        }
    }
}

class Shape {}
class Circle extends Shape {
    String name() {
        return "circle";
    }
}
class Square extends Shape {}
```

**Expected output**

```output
Bad downcast caught
Safe downcast: circle
```

Aakhir mein static method hiding dekho: static call reference type ko follow karti hai, jabki instance method ab bhi object ko follow karta hai.

```java StaticHide.java run
public class StaticHide {
    public static void main(String[] args) {
        // static methods are hidden, so the reference type decides
        Pass card = new StaffPass();
        System.out.println(card.type());
        System.out.println(StaffPass.type());
        System.out.println(card.gate());
    }
}

class Pass {
    static String type() {
        return "Pass.type";
    }

    String gate() {
        return "student";
    }
}

class StaffPass extends Pass {
    static String type() {
        return "StaffPass.type";
    }

    String gate() {
        return "staff";
    }
}
```

**Expected output**

```output
Pass.type
StaffPass.type
staff
```

- `card.type()` compile hokar `Pass.type()` ban jaata hai kyunki `card` ka declared type `Pass` hai; static methods par runtime dispatch nahi hota.

### Khud try karo

Maan lo `Pass card = new StaffPass();` hai, jahan `StaffPass` `gate()` ko override karke `"staff"` return karta hai aur `String kind = "staff"` declare karta hai (jabki `Pass` mein `String kind = "student"` hai). `card.gate()` aur `card.kind` kya print karenge?

:::answer
`card.gate()` `staff` print karega (methods runtime object ko follow karte hain), aur `card.kind` `student` print karega (fields compile-time variable type `Pass` ko follow karte hain).
:::

## Common mistakes

- `gate(int)` jaisa parameter jod kar yeh sochna ki `Pass` variable uspe dispatch karega—parameters badalne se override nahi, ek alag overload banta hai.
- Parent variable se `card.kind` padh kar child ki field value expect karna; fields hide hote hain, override nahi.
- Parent variable par child-only method call karne ki koshish karna—compiler sirf variable ke type par declared methods hi allow karta hai.
- `private` ya `final` method ko override karne ki koshish karna, ya access visibility narrow karna (jaise `public` method ko package-private banana)—`final` aur access narrowing compile fail karte hain, aur `private` ek alag method bana deta hai.
- Bina `instanceof` check ke downcast karna—agar object koi doosra subtype hai, to cast runtime par `ClassCastException` dega.
- Child ke `static` method se parent ka method override hone ki ummeed rakhna—static methods hide hote hain, aur reference type tay karta hai kaun sa chalega.

## Summary

- Parent variable kisi bhi child object ko hold kar sakta hai, aur overridden methods runtime par child ki body chalate hain.
- Variable type tay karta hai kya compile hoga; runtime object type tay karta hai kaun sa overridden method chalega.
- Overloading compile-time polymorphism hai; overriding (exact same signature, `@Override` ke saath, bina access narrowing ke, aur `private`/`final` nahi) dynamic dispatch wala runtime polymorphism hai.
- Fields aur `static` methods hide hote hain, override nahi—woh hamesha reference type se resolve hote hain.
- Upcasting implicit aur safe hai; downcasting explicit hai aur `ClassCastException` de sakta hai, isliye use `instanceof` se guard karo.

## Practice

1. Maan lo `Pass plain = new Pass();` aur `Pass staff = new StaffPass();` hai (jahan `StaffPass` `gate()` override karke `"staff"` deta hai). `plain.gate()` aur `staff.gate()` kya print karenge?

:::answer
`plain.gate()` `student` aur `staff.gate()` `staff` print karega. Dono ka type `Pass` hai, par runtime dispatch asli object ka method chunta hai.
:::

2. `StaffPass` `gate()` ko override kiye bina `String gate(int desk)` jodta hai. Agar `StaffPass staff = new StaffPass();` aur `Pass card = staff;` ho, to `card.gate()` aur `staff.gate(2)` kya print karenge?

:::answer
`card.gate()` `student` (`Pass` se inherited) aur `staff.gate(2)` `desk 2` (`StaffPass` ka overloaded method) print karega.
:::

## Interview Q&A

:::qa
Java runtime par kaise tay karta hai ki kaun sa overridden method chalega?
---
Compile time par compiler check karta hai ki method variable ke declared type (`Pass`) par hai ya nahi. Runtime par JVM memory mein maujood asli object (`StaffPass`) par dynamic dispatch karke child ka overridden method chalata hai.
:::

:::qa
Method overloading aur method overriding mein kya farak hai?
---
Overloading mein ek hi method name ke saath alag parameter lists hoti hain aur yeh compile time par resolve hota hai. Overriding mein subclass parent method ko bilkul wahi signature ke saath redefine karti hai aur yeh runtime par object ke hisaab se resolve hota hai.
:::

:::qa
Java mein fields polymorphism kyun nahi dikhate?
---
Fields compile time par variable ke declared type se statically resolve hote hain (`field hiding`), runtime object se dynamically nahi. Polymorphic value chahiye to overridden getter method use karo.
:::

:::qa
Kya parent-type variable aisa method call kar sakta hai jo sirf child par ho?
---
Nahi. Compiler sirf variable ke type par declared methods allow karta hai. Jo bhi method polymorphically call karna ho, use parent class ya interface par declare karna chahiye. Child-only method tak pahunchna ho to `instanceof` pattern check ke saath safe downcast karo.
:::

:::qa
Kya static method override ho sakta hai?
---
Nahi. Same signature wala child `static` method parent wale ko hide karta hai. Call compile time par reference type se resolve hoti hai, isliye `Pass card = new StaffPass(); card.type()` `Pass.type()` chalata hai.
:::

### Interview me ye bolo:

- "Method overloading compile-time polymorphism hai, aur overriding runtime polymorphism (dynamic dispatch) hai."
- "Compile time par reference type check hota hai ki method exist karta hai ya nahi, aur runtime par actual heap object ka overridden method chalta hai."
- "Fields aur `static` methods override nahi hote; woh reference type ke hisaab se hide hote hain."
- "Upcasting implicit aur safe hai; downcasting explicit hai, `ClassCastException` de sakta hai, isliye use `instanceof` pattern matching se guard karo."
