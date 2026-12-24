---
title: Polymorphism
slug: polymorphism
section: java-core
description: Parent variable child object pe point kar sakta hai. Jo method chalti hai woh child ki hai. Field child ke peeche nahi chalta.
tags: [polymorphism, overriding, overloading]
template: concept
---

## Why it matters

Maan lo aapke paas passes ki ek list hai—kuch staff ke hain aur kuch students ke. Agar aap har jagah class ke naam par `if` check lagaoge, toh jis din teesri tarah ka pass aayega us din har loop mein naya naam jodna padega. Ek parent variable rakhne aur child class mein method ko replace karne se yeh faisla object khud kar leta hai. Interview mein is runtime dispatch ke saath-saath yeh bhi poochha jata hai ki fields is tarah kaam kyun nahi karte. Asli job mein, passes par chalne wala ek hi loop har object se uski class poochhe bina sahi label print kar deta hai.

## Definition

Polymorphism mein parent type ka variable child object ki taraf point kar sakta hai, aur method call karne par child ka method chalta hai. Variable ka type yeh tay karta hai ki aap kya call kar sakte ho, jabki object ka type yeh tay karta hai ki kaun si body chalegi. English mein ise polymorphism kehte hain.

Chhota sa example: `Pass staff = new StaffPass();` ke baad `staff.gate()` call karne par `"staff"` print hota hai.

## How it works

### Method object ke hisaab se chalti hai

Jab `StaffPass` `Pass` ko extend karta hai aur `gate()` ko bilkul wahi naam aur khali parameter list ke saath dobara likhta hai, toh ise overriding kehte hain. `Pass staff = new StaffPass()` bilkul valid hai kyunki staff pass ek tarah ka pass hi hai (Inheritance chapter se). `staff.gate()` call karne par Java object par method dhoondhta hai—kyunki object `StaffPass` hai, isliye `"staff"` return karne wali body chalti hai, jabki `Pass plain = new Pass()` parent ki body chalakar `"student"` return karta hai.

Yeh faisla program chalte waqt (runtime par) us object ke hisaab se hota hai jise `new` ne banaya hai—yeh overloading (`fee(int)` aur `fee(int, int)`) se alag hai jahan compiler compile time par arguments dekh kar method chunta hai. Child ka `gate(int desk)` method `gate()` ko override nahi karta, balki overload karta hai. `Pass` variable ko `gate(int)` dikhta hi nahi kyunki parent mein aisa koi method nahi hai, jabki `StaffPass` variable ko dikhta hai. Usi object par `card.gate()` ab bhi `Pass.gate()` hi chalata hai aur `"student"` print karta hai, kyunki zero-argument method ko kisi ne replace nahi kiya.

| | Overloading | Overriding |
| --- | --- | --- |
| Kya hai | Ek naam, alag parameter lists | Child ka method parent ki exact signature ke saath |
| Syntax | `fee(int)` aur `fee(int, int)`, ya `gate()` ke saath `gate(int)` | Child par `String gate()` dobara likhna |
| Kab use karo | Ek hi kaam ko alag arguments se call karne ke liye | Jab child ko parent ka behaviour badalna ho |
| Speed ya memory | Compile time par arguments se chunta hai | Runtime par object se chunta hai |
| Common pitfall | Sirf return type badalne se compile nahi hota | Alag parameter list overload ban jati hai, isliye parent call use nahi dekhti |

Kaun sa chunna chahiye? Jab caller alag arguments bhej raha ho toh parameter list badlo (overloading), aur jab parent variable se child ki body chalwani ho toh child par bilkul wahi signature likho (overriding). Ek hi `gate` ke andar boolean flag lagana ab bhi teesra aur kamzor tarika hai.

### Field variable ke hisaab se chalta hai

Agar `StaffPass` mein `String kind = "staff"` ho aur `Pass` mein `String kind = "student"`, toh yeh field hiding hai, overriding nahi. `Pass card = staff` ke baad `card.kind` parent ka field (`"student"`) padhta hai, jabki `staff.kind` child ka field (`"staff"`) padhta hai. Ek hi object par fields compile time par variable ke type se chunte hain, jabki `card.gate()` ab bhi `"staff"` print karta hai kyunki methods object ko follow karti hain. Agar koi value object ke hisaab se badalni chahiye, toh use method mein rakho, field hide karke kaam chalane ki koshish mat karo.

Dhyaan rakho ki parent variable aisa koi method call nahi kar sakta jo sirf child par ho. In programs mein hum cast use nahi karte kyunki galat cast runtime par fail ho sakta hai (ise aap aage ke chapter mein padhoge), isliye call sirf unhi methods par rakho jo parent ke paas hain.

## Example

`Pass` type ke variables mein do alag objects rakhe hain. Print hone wale dono shabd guess karo.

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

`plain` aur `staff` dono ka variable type `Pass` hai. `plain` ek `Pass` object ko point karta hai isliye `plain.gate()` `"student"` deta hai, jabki `staff` ek `StaffPass` object ko point karta hai isliye `staff.gate()` child ka overridden method chalakar `"staff"` return karta hai. Compiler call ko isliye allow karta hai kyunki `Pass` mein `gate()` hai, aur JVM runtime par asli object dekh kar sahi body chunta hai—isse har class ke naam par `if` check lagane ki zaroorat khatam ho jati hai.

Agle example mein ek hi object par hidden field aur overridden method alag-alag behave karte hain. Teeno lines guess karo.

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

Bhale hi `card` aur `staff` ek hi `StaffPass` object ko point karte hain, `card.kind` `Pass.kind` (`"student"`) padhta hai kyunki `card` ka variable type `Pass` hai, jabki `staff.kind` `StaffPass.kind` (`"staff"`) padhta hai. Iske ulta, `card.gate()` object ka overridden method chalakar `"staff"` print karta hai. Jab kisi value ko runtime object ke hisaab se badalna ho, toh use field hide karne ke bajay method mein rakho.

Teesre example mein `gate(int)` ek overload hai—`gate()` ka replacement nahi. Dono output lines guess karo.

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

Kyunki `StaffPass` ne zero-argument `gate()` ko override nahi kiya, `card.gate()` ab bhi `Pass.gate()` chalata hai aur `"student"` print karta hai. Wahin `staff.gate(2)` sirf `StaffPass` par maujood overloaded method ko call karke `"desk 2"` print karta hai. `Pass` variable par `card.gate(2)` compile nahi hoga; agar `Pass` variable se `"staff"` print karwana hai, toh `StaffPass` mein bilkul wahi khali parameter list ke saath `gate()` override karna hoga, jaisa `GatePass` mein kiya hai.

Khud try karo. Maan lo `Pass card = new StaffPass();` hai, jahan `StaffPass` `gate()` ko override karke `"staff"` return karta hai aur `String kind = "staff"` rakhta hai (jabki `Pass` mein `String kind = "student"` hai). `card.gate()` aur `card.kind` kya print karenge?

:::answer
`card.gate()` `staff` print karega kyunki methods runtime object ko follow karte hain, jabki `card.kind` `student` print karega kyunki fields compile-time variable type (`Pass`) ko follow karte hain. Agar aapko `Pass` variable ke zariye child ki value chahiye, toh hidden field ke bajay overridden method use karo.
:::

## Common mistakes

- `gate(int)` likh kar yeh maan lena ki `gate()` override ho gaya—alag parameter list overload banati hai, isliye `Pass` variable ab bhi `Pass.gate()` chalata hai.
- Child class mein field hide karke yeh ummeed rakhna ki `Pass` variable child ki value padhega.
- Har subtype ke liye class ke naam par `if` check likhna, jabki ek overridden method kaam aasaan kar deta hai.
- Parent-type variable par aisa method call karna jo sirf child mein hai; bina cast ke yeh compile nahi hota.
- Sirf return type badal kar method likhna—na woh override hota hai aur na hi overload ke roop mein compile hota hai.
- Bina zero-argument constructor wale parent ko extend karte waqt `super(name)` bhool jana (in examples mein `Pass` ka koi constructor nahi hai, isliye default constructor kaam karta hai).

## Summary

- **Methods object ko follow karte hain:** Parent variable child object ko point kar sakta hai, aur overridden method call karne par child ki body chalti hai.
- **Variable tay karta hai kya compile hoga:** Variable ka type batata hai kaun se methods call ho sakte hain; object ka type tay karta hai kaun si body chalegi.
- **Overloading override nahi hai:** Parameter list badalne se ek alag method banta hai jise parent variable nahi dekh sakta.
- **Fields hide hote hain, override nahi:** `card.kind` variable ke type (`Pass`) ko dekhta hai, jabki `card.gate()` object ke type (`StaffPass`) ko dekhta hai.
- **Saaf loops:** Har object se uski class poochhne ke bajay parent ka method seedhe call karo.

Agla topic Abstraction hai, jahan caller is par dhyan deta hai ki object kya kar sakta hai na ki woh andar se kaise karta hai—jo humein abstract classes aur interfaces tak le jayega.

## Practice

1. Maan lo `Pass plain = new Pass();` aur `Pass staff = new StaffPass();` hai, jahan `StaffPass` `gate()` ko override karke `"staff"` return karta hai. `plain.gate()` aur `staff.gate()` kya print karenge?

:::answer
`plain.gate()` `student` print karega aur `staff.gate()` `staff` print karega. Bhale hi dono variables ka type `Pass` hai, JVM runtime par `new` se bane asli object ko dekh kar `plain` ke liye `Pass.gate()` aur `staff` ke liye `StaffPass.gate()` chalata hai.
:::

2. `StaffPass` `gate()` ko override kiye bina `String gate(int desk)` jodta hai. Agar `StaffPass staff = new StaffPass();` aur `Pass card = staff;` ho, toh `card.gate()` aur `staff.gate(2)` kya print karenge?

:::answer
`card.gate()` `student` print karega kyunki `StaffPass` ne `Pass` ka `gate()` bina badle inherit kiya hai. `staff.gate(2)` `desk 2` print karega kyunki yeh overloaded method `StaffPass` variable par dikhta hai (jabki `card.gate(2)` `Pass` par compile nahi hoga).
:::

## Interview Q&A

:::qa
Jab parent variable overridden method call karta hai toh kya chalta hai?
---
Child ki method body chalti hai. `Pass staff = new StaffPass();` valid hai kyunki `StaffPass` ek `Pass` hai. Compile time par compiler check karta hai ki `Pass` mein `gate()` hai; runtime par JVM asli `StaffPass` object ko dekh kar `StaffPass.gate()` chalata hai aur `"staff"` print hota hai.
:::

:::qa
Alag parameter list wala method override kyun nahi hota?
---
Overriding ke liye parent method jaisa bilkul wahi naam aur parameter list chahiye hoti hai. `gate()` ke saath `gate(int desk)` jaise parameter jodne se overload banta hai. `Pass` variable `gate(int)` ko call nahi kar sakta, aur `card.gate()` ab bhi `Pass.gate()` hi chalata hai.
:::

:::qa
Hidden field runtime par object ko follow kyun nahi karta?
---
Java field access ko runtime object ke bajay compile time par variable ke declared type se resolve karta hai. `Pass card = staff;` ke baad `card.kind` `Pass.kind` (`"student"`) padhta hai, bhale hi `staff.kind` `StaffPass.kind` (`"staff"`) padhe aur `card.gate()` `StaffPass.gate()` chalaye.
:::

:::qa
Polymorphism class ke naam par `if` checks se behtar kaise hai?
---
Class ke naam check karne wala `if` ladder har naya subtype aane par har loop mein update karna padta hai. Polymorphism mein har naya subtype bas `gate()` ko override karta hai, aur `card.gate()` call karne wale purane loops bina kisi badlav ke naye type ke saath kaam karte hain.
:::

:::qa
Kya parent variable aisa method call kar sakta hai jo sirf child par ho?
---
Nahi. Compiler sirf variable ke type (`Pass`) par declared methods ko hi allow karta hai, isliye jab `gate(int)` sirf `StaffPass` par ho toh `card.gate(2)` compile nahi hota. Cast karke child type nikala ja sakta hai, par galat cast runtime par fail hota hai—isliye jo method polymorphically call hona hai use parent par declare karna chahiye.
:::
