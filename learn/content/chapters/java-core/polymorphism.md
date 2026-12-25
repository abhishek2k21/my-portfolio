---
title: Polymorphism
slug: polymorphism
section: java-core
description: Parent variable child object ko point kar sakta hai, aur overridden method runtime par child ka chalta hai. Fields variable type ko follow karte hain, object ko nahi.
tags: [polymorphism, overriding, overloading]
template: concept
---

## Why it matters

Loop ke andar class names par `if/else` branching har naya subtype aane par toot jaati hai. Parent-type variable (`Pass`) rakhne aur har child mein `gate()` override karne se yeh faisla runtime par object khud kar leta hai.

Asli job mein yeh yahan dikhega: payment processors, notification senders, ya request handlers ki list ko ek uniform loop mein process karna bina `instanceof` chains lagaye.

## Definition

**Polymorphism** mein parent-type reference child object ko point kar sakta hai taaki overridden method call karne par runtime par child ka version chale.
- **Variable type** tay karta hai kaun se methods **compile** honge.
- **Object type** (`new` se bana) tay karta hai kaun si overridden method body **chalegi**.
- **Fields dispatch nahi hote:** Hidden fields variable ke compile-time type se resolve hote hain, runtime object se nahi.

## How it works

### 1. Overriding vs Overloading

- **Overriding (Runtime Dispatch):** `StaffPass extends Pass` bilkul wahi naam aur parameter list ke saath `String gate()` dobara likhta hai. `Pass staff = new StaffPass()` par `gate()` call karne se `StaffPass.gate()` chalta hai.
- **Overloading (Compile-Time):** `String gate(int desk)` jodne se alag parameter list wala ek naya method banta hai. `Pass` variable ko `gate(int)` nahi dikhta, aur `card.gate()` ab bhi `Pass.gate()` hi chalata hai.

| | Overloading | Overriding |
| --- | --- | --- |
| Kya hai | Ek naam, alag parameter list | Parent ki exact signature wala child method |
| Resolution | Compile time (argument types se) | Runtime (asli `new` object se) |
| Parent variable par visible | Sirf agar parent par declared ho | Hamesha (child par dispatch hota hai) |
| Common pitfall | Sirf return type badalna compile nahi hota | Parameters badalne se overload banta hai, override nahi |

### 2. Fields Variable Type Ko Kyun Follow Karte Hain

Agar `Pass` mein `String kind = "student"` aur `StaffPass` mein `String kind = "staff"` ho, to yeh **field hiding** hai, overriding nahi:

```text
StaffPass staff = new StaffPass();
Pass card = staff;

card.kind   // "student" (variable type Pass se resolve hua)
staff.kind  // "staff"   (variable type StaffPass se resolve hua)
card.gate() // "staff"   (runtime object StaffPass se resolve hua)
```

Jab kisi value ko runtime subtype ke hisaab se badalna ho, to use overridden method se expose karo—hidden field se kabhi nahi. Saath hi, parent variable sirf wahi methods call kar sakta hai jo parent type par declared hon.

## Example

Pehle, do `Pass` variables alag runtime objects ko hold karte hain, aur `gate()` dynamically dispatch hota hai.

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

- `staff` ka type `Pass` hai, lekin JVM `StaffPass.gate()` chalata hai kyunki runtime object `StaffPass` hai.

Agle example mein ek hi `StaffPass` instance par field hiding vs method overriding dekho.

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

- `card.kind` `Pass.kind` (`"student"`) padhta hai, jabki `card.gate()` `StaffPass.gate()` (`"staff"`) chalata hai.

Aakhiri example mein `gate(int desk)` `gate()` ko override karne ke bajay overload karta hai.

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

- `card.gate()` `Pass.gate()` call karta hai kyunki `gate()` override nahi hua, aur `Pass` par `card.gate(2)` compile nahi hoga.

### Khud try karo

Maan lo `Pass card = new StaffPass();` hai, jahan `StaffPass` `gate()` ko override karke `"staff"` return karta hai aur `String kind = "staff"` declare karta hai (jabki `Pass` mein `String kind = "student"` hai). `card.gate()` aur `card.kind` kya print karenge?

:::answer
`card.gate()` `staff` print karega (methods runtime object ko follow karte hain), aur `card.kind` `student` print karega (fields compile-time variable type `Pass` ko follow karte hain).
:::

## Common mistakes

- **Galti se overload bana dena:** `gate(int)` jaisa parameter jod kar ummeed rakhna ki `Pass` variable uspe dispatch karega.
- **Hidden fields par bharosa:** Parent variable se `card.kind` padh kar child ki value expect karna.
- **Parent variable par child-only method call karna:** Jab tak parent par declared na ho, compile nahi hota.
- **Sirf return type badalna:** Same naam + same parameters ke saath incompatible return type compile nahi hota.

## Summary

- Parent variable kisi bhi child object ko hold kar sakta hai, aur overridden methods runtime par child ki body chalate hain.
- Variable type tay karta hai kya compile hoga; runtime object type tay karta hai kaun sa overridden method chalega.
- Overloading (alag parameters) compile time par aur overriding (exact same signature) runtime par resolve hota hai.
- Fields hide hote hain, override nahi—woh hamesha variable ke declared type se resolve hote hain.
- Polymorphism brittle `if/else` type checks ko uniform parent-method calls se replace karta hai.

Aage `Abstraction` samjhayega ki object *kya* karta hai ko *kaise* karta hai se alag kaise rakhein—jisse abstract classes aur interfaces bante hain.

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
Nahi. Compiler sirf variable ke type par declared methods allow karta hai. Jo bhi method polymorphically call karna ho, use parent class ya interface par declare karna chahiye.
:::
