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
