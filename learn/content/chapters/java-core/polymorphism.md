---
title: Polymorphism
slug: polymorphism
section: java-core
description: Parent variable child object pe point kar sakta hai. Jo method chalti hai woh child ki hai, field nahi.
tags: [polymorphism, overriding, overloading]
template: concept
---

## Why it matters

Gate ke paas passes ki ek list hai. Kuch staff hain, kuch students. Har check mein type ke naam pe `if` us din sadta hai jab teesri tarah ka pass aaye, kyunki har list ko naya naam seekhna padta hai. Ek parent variable, aur method jise child badal de, object ko faisla karne deti hai. Interviewer woh dispatch chahta hai, aur yeh baat ki field yeh nahi karta. Asli job mein passes pe ek loop sahi gate word print karti hai bina har object se uski class pooche.

## Definition

Polymorphism ka matlab parent type ka variable child object pe point kar sakta hai, aur call child ki method use karti hai. Variable ka type yeh chunta hai ki aap kya call kar sakte ho. Object ka type yeh chunta hai ki kaun si body chalegi.

Gate clerk socho jiske haath mein pass hai jispe sirf "pass" likha hai. Woh `gate()` call karte hain. Staff pass "staff" kehta hai. Sadha pass "student" kehta hai. Clerk doosra form nahi kholta.

Chhota example: `Pass staff = new StaffPass();` phir `staff.gate()` `staff` print karta hai.

## How it works

### Method object ke peeche chalti hai

`StaffPass` `Pass` ko extend karti hai aur `gate` dubara likhti hai, wahi naam aur wahi khali parameter list. Woh overriding hai. `Pass staff = new StaffPass()` legal hai kyunki staff pass ek pass hai, inheritance wale chapter se. Call `staff.gate()` method object pe dhoondhti hai, jo `StaffPass` hai, isliye woh body chalti hai jo `staff` return karti hai. `Pass plain = new Pass()` parent ki body chalati hai aur `student` return karti hai.

Chunav program chalte waqt hota hai, us object se jo `new` ne banaya. Yeh woh chunav nahi jo compiler ne `fee(int)` aur `fee(int, int)` ke liye kiya. Woh overloading thi: ek naam, alag parameter lists, arguments se compile time pe. Child ki method `gate(int desk)` `gate()` ko override nahi karti. Woh overload karti hai. `Pass` variable `gate(int)` nahi dekhta, kyunki parent type pe aisi method nahi. Child variable dekhta hai. Us object pe `card.gate()` phir bhi `Pass.gate` chalati hai aur `student` print karti hai, kyunki kisi ne no-argument method ko replace nahi kiya.

| | Overloading | Overriding |
| --- | --- | --- |
| Kya hai | Ek naam, alag parameter lists | Child ki method parent ki exact signature ke saath |
| Syntax | `fee(int)` aur `fee(int, int)`, ya `gate()` ke saath `gate(int)` | Child pe `String gate()` dubara likha |
| Kab use karo | Ek idea ke do seedhe calls | Child ko parent ka behaviour badalna ho |
| Speed ya memory | Compile time pe arguments se | Run time pe object se |
| Common pitfall | Sirf alag return type compile nahi hota | Alag parameter list overload hai, isliye parent call use nahi dekhti |

Kaun sa chunoon? Parameter list tab badlo jab caller alag arguments de raha ho. Child pe wahi signature tab likho jab parent variable ko child ki body chalani ho. Ek `gate` ke andar boolean flag ab bhi teesra, kamzor option hai.

### Field variable ke peeche chalta hai

`StaffPass` `String kind = "staff"` likh sakti hai jab `Pass` pe `String kind = "student"` ho. Yeh hiding hai, overriding nahi. `Pass card = staff` phir `card.kind` parent ka field padhta hai aur `student` print karta hai. `staff.kind`, jab variable `StaffPass` ho, `staff` print karta hai. Ek hi object, do jawab, kyunki field compile time pe variable ke type se chunta hai. `card.gate()` phir bhi `staff` print karta hai, kyunki method object se chunti hai. Agar shabd ko object ke peeche chalna hai, use method banao. Field chhupa kar yeh ummeed mat rakho ki gate ki loop child ka shabd dekhegi.

Parent variable woh method nahi call kar sakta jo sirf child pe ho. In programs mein cast nahi. Cast run time pe fail ho sakti hai, aur failure ka ilaaj aage ka chapter hai. Call us method pe rakho jo parent ke paas sach mein ho.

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

Dono variables `Pass` hain. `plain` `Pass` object hai, isliye `gate` `student` return karti hai. `staff` `StaffPass` object hai jo `Pass` variable mein hai, isliye child ki `gate` chalti hai aur `staff` return karti hai. Compiler ne call isliye maani kyunki `Pass` ke paas `gate()` hai. Body object se aayi. Yahi fix hai us `if` ka jo har pass se uski class poochta hai.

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

`card` aur `staff` ek object pe point karte hain. `card.kind` `Pass` ka field use karta hai kyunki variable `Pass` hai, isliye line `student` hai. `staff.kind` `StaffPass` ka field use karta hai, isliye line `staff` hai. `card.gate()` method hai, isliye object jeetta hai aur line `staff` hai. Jab shabd ko object ke peeche chalna ho, method fix hai. `kind` chhupana woh kaam nahi karta.

`gate(int)` extra method hai, replacement nahi. Dono lines guess karo.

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

`StaffPass` ne `gate()` dubara nahi likhi, isliye `card.gate()` parent chalati hai aur `student` print karti hai. `staff.gate(2)` alag signature hai, child variable pe dikhti hai, aur `desk 2` print karti hai. `card.gate(2)` compile nahi hota. Fix, jab parent variable ko `staff` print karna ho, child pe wahi khali list wali `gate()` hai, jaise `GatePass` dikhata hai.

Khud try karo. `Pass card = new StaffPass()` aur `StaffPass` `gate()` ko override karke `staff` return karti hai. Child pe `String kind = "staff"` bhi hai aur parent pe `String kind = "student"`. `card.gate()` aur `card.kind` kya print karte hain?

:::answer
card.gate() staff print karta hai, kyunki method object ke peeche chalti hai. card.kind student print karta hai, kyunki field variable ke type ke peeche chalta hai, jo Pass hai. Ek object, do rules. Agar gate ko Pass variable se child ka shabd chahiye, method use karo.
:::

## Common mistakes

- `gate(int)` likh kar samajhna ki aapne `gate()` replace kar di. Parent call ab bhi parent ki body chalati hai.
- Field chhupa kar ummeed rakhna ki `Pass card` child ki value print karega.
- Har child class ke liye naya `if` jodna, ek overridden method ki jagah.
- Parent variable pe child-only method call karna. Woh compile nahi hoti. Programs cast nahi karte.
- `gate` ka sirf return type badalna. Woh override nahi, aur doosri method ki tarah compile nahi hota.
- `super(name)` bhoolna jab parent ke fields set karne hon. Yeh programs jaan boojh kar khali parent constructor use karte hain, kyunki `Pass` koi declare nahi karta.

## Summary

- **Object.** Parent variable child pe point kar sakta hai. Overridden method child ki body chalati hai.
- **Variable.** Yeh chunta hai kaun si calls compile hoti hain. Body nahi chunta.
- **Overload override nahi.** Alag parameter list doosri method hai. Parent call use nahi dekhti.
- **Fields chhupte hain.** `card.kind` parent ka field use karta hai. `card.gate()` child ki method.
- **Ek loop.** Woh method call karo jo parent ke paas ho. Har object se uski class ka naam mat poochho.

Aage abstraction hai: caller ko action dikhe, steps nahi. Abstract class, jise aap construct nahi karte, us idea ke baad aur ek chhote project ke baad aati hai. Is chapter ka `Pass` ab bhi asli object tha jise aap `new` kar sakte the.

## Practice

1. `Pass staff = new StaffPass()` aur `StaffPass` `gate()` ko override karke `staff` return karti hai. `Pass plain = new Pass()`. Dono `gate()` calls kya print karti hain?

:::answer
plain.gate() student print karti hai. staff.gate() staff print karti hai. Dono variables Pass hain. Body us object se aati hai jo new ne banaya. Compiler ne sirf yeh dekha ki Pass ke paas gate() hai. Overloading ko alag parameter list chahiye hoti, aur yeh override woh nahi hai.
:::

2. `StaffPass` `gate(int desk)` jodti hai aur `gate()` dubara nahi likhti. `Pass card` us object pe point karta hai. `card.gate()` kya print karta hai, aur `staff.gate(2)` kya print karta hai?

:::answer
card.gate() student print karta hai, parent ki body, kyunki no-argument method override nahi hui. staff.gate(2) desk 2 print karta hai. Woh method overload hai jo StaffPass variable pe dikhti hai. card.gate(2) compile nahi hota. Pass variable se staff print karane ke liye child pe wahi signature wali String gate() likho.
:::

## Interview Q&A

:::qa
Parent variable overridden method call kare to kya chalta hai?
---
Child ki body chalti hai. Pass staff = new StaffPass() allowed hai kyunki child parent type hai. staff.gate() object dekhti hai, StaffPass.gate milta hai, aur staff print hota hai. Sadha Pass object student print karta hai. Variable ka type sirf yeh faisla karta hai ki call legal hai. Object body faisla karta hai, run time pe, jo overloading ki compile-time choice ka ulta hai.
:::

:::qa
Alag parameter list override kyun nahi?
---
Overriding ko wahi naam aur wahi parameter list chahiye. gate() ke saath gate(int) overload hai, wahi idea jo methods wale chapter ka fee(int) aur fee(int, int) tha. Pass variable ke paas gate(int) nahi, isliye parent type pe woh call compile nahi hoti. card.gate() phir bhi Pass.gate chalati hai aur student print karti hai agar child ne khali signature replace na ki ho. Fix child pe woh khali signature likhna hai.
:::

:::qa
Chhupa hua field object ke peeche kyun nahi chalta?
---
Field hiding code compile hote waqt variable ke type se faisla hoti hai. Pass card = staff phir card.kind Pass.kind padhta hai aur student print karta hai, chahe object StaffPass ho. staff.kind staff print karta hai. card.gate() phir bhi staff print karta hai, kyunki methods object ke peeche chalti hain. Agar shabd parent variable se dikhna ho, use method mein rakho. Same naam ka doosra field yeh kaam kare, yeh ummeed mat rakho.
:::

:::qa
Yeh class ke naam wale if se alag kaise hai?
---
If jo pooche ki object StaffPass hai ya nahi, har naye pass pe badhta hai, aur har loop us if ko copy karti hai. Overridden gate naya behaviour nayi class pe rakhta hai. Loop phir bhi Pass pe gate() call karti hai. Programs do objects se student aur staff print karte hain, ek pair of calls mein. Woh class ka naam nahi poochte.
:::

:::qa
Kya parent variable woh method call kar sakta hai jo sirf child ke paas ho?
---
Nahi. Compiler variable ka type dekhta hai. ExtraGate StaffPass variable pe staff.gate(2) dikhata hai aur Pass variable pe card.gate(). card.gate(2) program mein nahi hai kyunki woh compile nahi hota. Cast child type pe zabardasti kar sakti hai, aur galat cast run time pe fail hoti hai. Woh failure aage ka chapter hai. Method parent pe rakho jab har pass ko jawab dena ho.
:::
