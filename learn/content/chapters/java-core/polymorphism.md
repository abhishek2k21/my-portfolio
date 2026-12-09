---
title: Polymorphism
slug: polymorphism
section: java-core
description: Parent variable child object pe point kar sakta hai. Jo method chalti hai woh child ki hai. Field child ke peeche nahi chalta.
tags: [polymorphism, overriding, overloading]
template: concept
---

## Why it matters

Passes ki ek list hai. Kuch staff hain. Kuch students hain. Har check mein type ke naam pe `if` us din toot jaata hai jab teesri tarah ka pass aaye. Har list ko naya naam seekhna padta hai. Ek parent variable, aur method jise child badal de, faisla object pe chhod deti hai. Interviewer woh dispatch chahta hai. Woh yeh bhi chahta hai ki field yeh kaam na kare. Asli job mein passes pe ek loop sahi shabd print karti hai. Woh har object se uski class nahi poochti.

## Definition

Parent type ka variable child object pe point kar sakta hai. Call child ki method use karti hai. Is idea ka English naam polymorphism hai. Variable ka type yeh chunta hai ki aap kya call kar sakte ho. Object ka type yeh chunta hai ki kaun si body chalegi.

Chhota example: `Pass staff = new StaffPass();` ke baad `staff.gate()` `staff` print karta hai.

## How it works

### Method object ke peeche chalti hai

`StaffPass` `Pass` ko extend karti hai. Woh `gate` dubara likhti hai. Naam wahi hai. Parameter list bhi khali hai, wahi. Yeh overriding hai. `Pass staff = new StaffPass()` legal hai, kyunki staff pass ek pass hai. Yeh inheritance wale chapter se aata hai. Call `staff.gate()` method object pe dhoondhti hai. Object `StaffPass` hai. Isliye woh body chalti hai jo `staff` return karti hai. `Pass plain = new Pass()` parent ki body chalati hai. Woh `student` return karti hai.

Yeh chunav program chalte waqt hota hai. Woh us object se aata hai jo `new` ne banaya. Yeh woh chunav nahi jo compiler ne `fee(int)` aur `fee(int, int)` ke liye kiya. Woh overloading thi. Ek naam, alag parameter lists, arguments se compile time pe. Child ki method `gate(int desk)` `gate()` ko override nahi karti. Woh overload karti hai. `Pass` variable `gate(int)` nahi dekhta, kyunki parent type pe aisi method nahi. Child variable dekhta hai. Us object pe `card.gate()` phir bhi `Pass.gate` chalati hai. Woh `student` print karti hai, kyunki kisi ne no-argument method ko replace nahi kiya.

| | Overloading | Overriding |
| --- | --- | --- |
| Kya hai | Ek naam, alag parameter lists | Child ki method parent ki exact signature ke saath |
| Syntax | `fee(int)` aur `fee(int, int)`, ya `gate()` ke saath `gate(int)` | Child pe `String gate()` dubara likha |
| Kab use karo | Ek idea ke do seedhe calls | Child ko parent ka behaviour badalna ho |
| Speed ya memory | Compile time pe arguments se | Run time pe object se |
| Common pitfall | Sirf alag return type compile nahi hota | Alag parameter list overload hai, isliye parent call use nahi dekhti |

Aap kaun sa chuno? Parameter list tab badlo jab caller alag arguments de raha ho. Child pe wahi signature tab likho jab parent variable ko child ki body chalani ho. Ek `gate` ke andar boolean flag ab bhi teesra, kamzor option hai.

### Field variable ke peeche chalta hai

`StaffPass` `String kind = "staff"` likh sakti hai. `Pass` pe `String kind = "student"` ho sakta hai. Yeh hiding hai, overriding nahi. `Pass card = staff` ke baad `card.kind` parent ka field padhta hai. Woh `student` print karta hai. `staff.kind`, jab variable `StaffPass` ho, `staff` print karta hai. Ek hi object, do jawab. Field compile time pe variable ke type se chunta hai. `card.gate()` phir bhi `staff` print karta hai, kyunki method object se chunti hai. Agar shabd ko object ke peeche chalna hai, use method banao. Field chhupa kar yeh ummeed mat rakho ki loop child ka shabd dekhegi.

Parent variable woh method nahi call kar sakta jo sirf child pe ho. In programs mein cast nahi hai. Cast run time pe fail ho sakti hai. Failure ka ilaaj aage ka chapter hai. Call us method pe rakho jo parent ke paas sach mein ho.

## Example

Passes ki ek list, do objects. Do shabd guess karo.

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

Dono variables `Pass` hain. `plain` `Pass` object hai, isliye `gate` `student` return karti hai. `staff` `StaffPass` object hai jo `Pass` variable mein hai. Child ki `gate` chalti hai aur `staff` return karti hai. Compiler ne call isliye maani kyunki `Pass` ke paas `gate()` hai. Body object se aayi. Yahi fix hai us `if` ka jo har pass se uski class poochta hai.

Field aur method alag jawab dete hain. Teen lines guess karo.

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

`card` aur `staff` ek object pe point karte hain. `card.kind` `Pass` ka field use karta hai, kyunki variable `Pass` hai. Line `student` hai. `staff.kind` `StaffPass` ka field use karta hai. Line `staff` hai. `card.gate()` method hai, isliye object jeetta hai. Line `staff` hai. Jab shabd ko object ke peeche chalna ho, method fix hai. `kind` chhupana woh kaam nahi karta.

`gate(int)` extra method hai. Yeh replacement nahi. Dono lines guess karo.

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

`StaffPass` ne `gate()` dubara nahi likhi. Isliye `card.gate()` parent chalati hai aur `student` print karti hai. `staff.gate(2)` alag signature hai. Woh child variable pe dikhti hai. Woh `desk 2` print karti hai. `card.gate(2)` compile nahi hota. Jab parent variable ko `staff` print karna ho, child pe wahi khali list wali `gate()` likho. `GatePass` yeh pehle se dikhata hai.

Khud try karo. `Pass card = new StaffPass()` hai. `StaffPass` `gate()` ko override karke `staff` return karti hai. Child pe `String kind = "staff"` bhi hai. Parent pe `String kind = "student"` hai. `card.gate()` aur `card.kind` kya print karte hain?

:::answer
card.gate() staff print karta hai, kyunki method object ke peeche chalti hai. card.kind student print karta hai, kyunki field variable ke type ke peeche chalta hai, jo Pass hai. Ek object, do rules. Agar Pass variable se child ka shabd chahiye, method use karo.
:::

## Common mistakes

- `gate(int)` likh kar samajhna ki aapne `gate()` replace kar di. Parent call ab bhi parent ki body chalati hai.
- Field chhupa kar ummeed rakhna ki `Pass card` child ki value print karega.
- Har child class ke liye naya `if` jodna, ek overridden method ki jagah.
- Parent variable pe child-only method call karna. Woh compile nahi hoti. Programs cast nahi karte.
- `gate` ka sirf return type badalna. Woh override nahi. Doosri method ki tarah bhi compile nahi hota.
- `super(name)` bhoolna jab parent ke fields set karne hon. Yeh programs jaan boojh kar khali parent constructor use karte hain, kyunki `Pass` koi declare nahi karta.

## Summary

- **Object.** Parent variable child pe point kar sakta hai. Overridden method child ki body chalati hai.
- **Variable.** Yeh chunta hai kaun si calls compile hoti hain. Body nahi chunta.
- **Overload override nahi.** Alag parameter list doosri method hai. Parent call use nahi dekhti.
- **Fields chhupte hain.** `card.kind` parent ka field use karta hai. `card.gate()` child ki method.
- **Ek loop.** Woh method call karo jo parent ke paas ho. Har object se uski class ka naam mat poochho.

Aage abstraction hai. Caller ko action dikhe, steps nahi. Abstract class, jise aap construct nahi karte, us idea ke baad aur ek chhote project ke baad aati hai. Is chapter ka `Pass` ab bhi asli object tha. Aap use `new` kar sakte the.

## Practice

1. `Pass staff = new StaffPass()` hai. `StaffPass` `gate()` ko override karke `staff` return karti hai. `Pass plain = new Pass()` hai. Dono `gate()` calls kya print karti hain?

:::answer
plain.gate() student print karti hai. staff.gate() staff print karti hai. Dono variables Pass hain. Body us object se aati hai jo new ne banaya. Compiler ne sirf yeh dekha ki Pass ke paas gate() hai. Overloading ko alag parameter list chahiye hoti. Yeh override woh nahi hai.
:::

2. `StaffPass` `gate(int desk)` jodti hai. Woh `gate()` dubara nahi likhti. `Pass card` us object pe point karta hai. `card.gate()` kya print karta hai? `staff.gate(2)` kya print karta hai?

:::answer
card.gate() student print karta hai, parent ki body, kyunki no-argument method override nahi hui. staff.gate(2) desk 2 print karta hai. Woh method overload hai jo StaffPass variable pe dikhti hai. card.gate(2) compile nahi hota. Pass variable se staff print karane ke liye child pe wahi signature wali String gate() likho.
:::

## Interview Q&A

:::qa
Parent variable overridden method call kare to kya chalta hai?
---
Child ki body chalti hai. Pass staff = new StaffPass() allowed hai, kyunki child parent type hai. staff.gate() object dekhti hai. StaffPass.gate milta hai, aur staff print hota hai. Sadha Pass object student print karta hai. Variable ka type sirf yeh faisla karta hai ki call legal hai. Object body faisla karta hai, run time pe. Yeh overloading ki compile-time choice ka ulta hai.
:::

:::qa
Alag parameter list override kyun nahi?
---
Overriding ko wahi naam aur wahi parameter list chahiye. gate() ke saath gate(int) overload hai. Yahi idea methods wale chapter ka fee(int) aur fee(int, int) tha. Pass variable ke paas gate(int) nahi, isliye parent type pe woh call compile nahi hoti. card.gate() phir bhi Pass.gate chalati hai aur student print karti hai, agar child ne khali signature replace na ki ho. Fix child pe woh khali signature likhna hai.
:::

:::qa
Chhupa hua field object ke peeche kyun nahi chalta?
---
Field hiding code compile hote waqt variable ke type se faisla hoti hai. Pass card = staff ke baad card.kind Pass.kind padhta hai aur student print karta hai, chahe object StaffPass ho. staff.kind staff print karta hai. card.gate() phir bhi staff print karta hai, kyunki methods object ke peeche chalti hain. Agar shabd parent variable se dikhna ho, use method mein rakho. Same naam ka doosra field yeh kaam kare, yeh ummeed mat rakho.
:::

:::qa
Yeh class ke naam wale if se alag kaise hai?
---
If jo pooche ki object StaffPass hai ya nahi, har naye pass pe badhta hai. Har loop us if ko copy karti hai. Overridden gate naya behaviour nayi class pe rakhta hai. Loop phir bhi Pass pe gate() call karti hai. Programs do objects se student aur staff print karte hain, ek pair of calls mein. Woh class ka naam nahi poochte.
:::

:::qa
Kya parent variable woh method call kar sakta hai jo sirf child ke paas ho?
---
Nahi. Compiler variable ka type dekhta hai. ExtraGate StaffPass variable pe staff.gate(2) dikhata hai aur Pass variable pe card.gate(). card.gate(2) program mein nahi hai, kyunki woh compile nahi hota. Cast child type pe zabardasti kar sakti hai. Galat cast run time pe fail hoti hai. Woh failure aage ka chapter hai. Method parent pe rakho jab har pass ko jawab dena ho.
:::
