---
title: static
slug: static-members
section: java-core
description: static field class pe ek slot hai. static method ka object nahi hota, isliye woh this ka field nahi padh sakti.
tags: [static, class, fields]
template: concept
---

## Why it matters

Agar koi gate current student ka naam ek `static` variable mein rakhe, toh Rahul ke aate hi Meera ka naam gayab ho jayega kyunki dono visitors wahi ek slot share karte hain aur doosri write pehli ko overwrite kar deti hai. Iske bilkul ulta, andar kitne log hain iski ginti ke liye poore gate par ek hi shared number chahiye hota hai. Interview mein aksar poochha jata hai ki kaun sa data class par hona chahiye aur kaun sa object par, aur `static` method `this` ko kyun nahi dekh sakti. Asli job mein open requests ki ginti ek `static` counter ho sakti hai, na ki us user ka naam jisne ek request bheji hai.

## Definition

`static` member kisi ek object ka nahi, balki poori class ka hota hai. Chahe aap `new` se kitne bhi objects bana lo, `static` field ki sirf ek hi copy rehti hai, aur `static` method bina kisi object ke chalta hai isliye uska apna `this` nahi hota. English mein ise `static` kehte hain.

Chhota sa example: teen `enter` calls ke baad `Visitor.inside` ki value `3` ho jati hai, jabki `b.name` ab bhi `"Rahul"` hi rehta hai.

## How it works

### Ek slot

`static int inside` tab banta hai jab Java class ko pehli baar load karta hai, yani kisi bhi `new` call se pehle. Iska default `0` hota hai (bilkul ek instance `int` ki tarah), jabki `static String current` `null` se shuru hota hai. Har object usi ek shared slot ko padhta aur likhta hai: `a.enter()` `inside` mein 1 jodta hai aur `b.enter()` bhi usi `inside` ko badhata hai, isliye teen enters ke baad `Visitor.inside` aur `a.inside` dono `3` print karte hain.

`a.inside` compile toh ho jata hai, lekin yeh ek aam phanda (trap) hai kyunki dekhne mein lagta hai ki `inside` `a` ka apna field hai, jabki aisa bilkul nahi hai. Hamesha `Visitor.inside` likhna behtar hai taaki code saaf bataye ki yeh class ka member hai. Iske alawa instance field `name` har `new` par alag banta hai, isliye `a.name` Meera aur `b.name` Rahul rehta hai.

Methods wale chapter mein humne helpers par `static` isliye lagaya tha kyunki `main` ke paas koi object nahi tha, aur ab uski asli wajah samajh aati hai: `main` `static` isliye hai kyunki JVM (woh program jo aapki class file chalata hai) use bina kisi object ke call karti hai. Jo helper sirf apne arguments par kaam kare woh `static` reh sakta hai, jabki jise object ke fields chahiye woh ya toh instance method hona chahiye ya ek `static` method jo object ko argument mein le.

### this nahi

Kyunki `static` method ke paas `this` nahi hota, isliye `shout` ke andar seedhe `return name;` likhna compile nahi hoga—`name` ek instance field hai aur method ko nahi pata aap kis visitor ki baat kar rahe ho. Iska fix hai object ko argument mein pass karna: `static String shout(Visitor card) { return card.name; }`, jise `Visitor.shout(card)` se call karte hain. Ek instance method `static` fields ko padh sakta hai (jaise `enter` karta hai), lekin `static` method instance fields ko tab tak nahi padh sakta jab tak aap use object na dein.

Current user ko kabhi `static` field mein mat rakho. `Desk.current = "Meera"` ke baad `Desk.current = "Rahul"` karne se Meera ka naam hamesha ke liye hatt jata hai—hamara doosra program jaan-boojh kar yahi bug dikhata hai. Sahi tarika hai `Visitor` par har object ke liye alag `name` field rakhna, jaisa `GateCount` mein hai. `static` field sirf us data ke liye rakho jo poori class mein ek hi ho: jaise ginti, koi limit, ya shared constant (`static final`, jahan `final` ka matlab hai value badal nahi sakti). Is chapter ki ginti mutable hai (yani badal sakti hai) kyunki har entry par badhti hai.

| | static field | instance field |
| --- | --- | --- |
| Kya hai | Class par ek slot | Har object par ek slot |
| Syntax | `static int inside;` aur `Visitor.inside` | `String name;` aur `a.name` |
| Kab use karo | Ginti ya limit jo poori class mein ek hi ho | Is card ka naam ya marks |
| Speed ya memory | Sirf ek slot, chahe kitne bhi objects hon | Har `new` par ek naya slot |
| Common pitfall | Current user ka naam rakhna, jise agla user overwrite kar de | `a.inside` dekh kar samajhna ki `a` us number ka malik hai |

Kaun sa chunna chahiye? Agar do objects ki values alag-alag ho sakti hain, toh use instance field banao; agar poori class ek hi number share karti hai, toh `static` rakho. Kisi user, order, ya student ka naam kabhi shared `static` slot mein nahi hona chahiye.

## Example

Do visitors ke beech teen `enter()` calls hui hain. Guess karo ginti aur naam kya print honge.

```java GateCount.java run
public class GateCount {
    public static void main(String[] args) {
        // inside is one slot on the class, not one per visitor
        Visitor a = new Visitor("Meera");
        Visitor b = new Visitor("Rahul");
        a.enter();
        b.enter();
        a.enter();
        System.out.println(Visitor.inside);
        System.out.println(a.inside);
        System.out.println(b.name);
    }
}

class Visitor {
    static int inside;
    String name;

    Visitor(String name) {
        this.name = name;
    }

    void enter() {
        inside = inside + 1;
    }
}
```

**Expected output**

```output
3
3
Rahul
```

`inside` `0` se shuru hota hai aur teeno `enter()` calls usi ek shared slot ko 1 badhate hain, isliye `Visitor.inside` aur `a.inside` dono `3` print karte hain. Iske ulta `b.name` `"Rahul"` print karta hai kyunki `name` ek instance field hai jise constructor mein `this.name = name` har object ke liye alag set karta hai. Ginti poore class mein shared hai, jabki naam har visitor ka apna hai.

Agle example mein desk current visitor ka naam ek `static` field mein rakhta hai. Akeli output line guess karo.

```java SharedName.java run
public class SharedName {
    public static void main(String[] args) {
        // one static slot, so the second write replaces the first
        Desk.current = "Meera";
        Desk.current = "Rahul";
        System.out.println(Desk.current);
    }
}

class Desk {
    static String current;
}
```

**Expected output**

```output
Rahul
```

Kyunki `current` ek akela `static` slot hai, doosri assignment bina kisi error ke `"Meera"` ko `"Rahul"` se overwrite kar deti hai. Yahi silent overwrite is code ka bug hai. Dono visitors ka data bacha kar rakhne ke liye `GateCount` ki tarah har object par apna `name` instance field hona chahiye.

Teesre example mein ek `static` method ko instance field padhna hai, isliye use object argument ke roop mein lena padta hai. Output guess karo.

```java StaticRead.java run
public class StaticRead {
    public static void main(String[] args) {
        // a static method receives the object; it has no this
        Visitor card = new Visitor("Meera");
        System.out.println(Visitor.shout(card));
    }
}

class Visitor {
    String name;

    Visitor(String name) {
        this.name = name;
    }

    static String shout(Visitor card) {
        return card.name;
    }
}
```

**Expected output**

```output
Meera
```

`shout` seedhe `name` ya `this.name` nahi likh sakta kyunki woh `static` hai aur uska koi `this` nahi hota. Isliye woh `Visitor.shout(card)` mein pass kiye gaye `card` reference se `card.name` padhta hai. Is signature par bina argument `card.shout()` call karna ya `shout` ke andar seedhe `name` likhna compile nahi hoga.

Khud try karo. Do `Visitor` objects (`Meera` aur `Rahul`) ek-ek baar `enter()` call karte hain, aur `inside` `0` se shuru hota hai. `Visitor.inside` kya print karega, aur dono objects ke `name` fields mein kya rahega?

:::answer
`Visitor.inside` `2` print karega (aur `a.inside` bhi `2` print karega) kyunki dono `enter()` calls usi ek shared `static` slot ko badhate hain. Meera ka `name` `"Meera"` aur Rahul ka `name` `"Rahul"` hi rahega, kyunki `name` ek instance field hai jo har object ke liye alag set hota hai.
:::

## Common mistakes

- Current user ya student ko `static` field mein rakhna, jisse agli write pichhle naam ko overwrite kar de.
- `a.inside` dekh kar yeh maan lena ki `a` ke paas apni alag `inside` ginti hai.
- `static` method ke andar bina object pass kiye seedhe instance field access karne ki koshish karna.
- `main` `static` hai is wajah se saare fields ko `static` bana dena, jisse sabhi objects ek hi value share karne lagte hain.
- Yeh bhool jana ki `static int` class load hote hi `0` (aur `static String` `null`) se shuru hota hai, chahe `new` kabhi call na hua ho.
- `main` se bina kisi object ke instance method call karna, jo ab bhi compile nahi hota.

## Summary

- **Class-level storage:** `static` field ki poori class par sirf ek copy hoti hai, isliye har object wahi value dekhta hai.
- **Har object ka data:** Naam, marks, aur per-object details instance fields mein rehne chahiye taaki har object ki apni state ho.
- **`static` mein `this` nahi:** `static` method ka koi current object nahi hota, isliye instance field padhne ke liye use object parameter mein lena padta hai.
- **Syntax trap:** `a.inside` compile ho jata hai, par woh phir bhi `Visitor.inside` hi hai; clarity ke liye hamesha class ka naam likho.
- **Overwrite se bacho:** Per-user ya per-request data kabhi `static` slot mein mat rakho, warna baad wali write pehli ko mita degi.

Agla chapter Encapsulation par hai, jahan aap `private` ki madad se fields ko chhupana seekhoge taaki `main` jaise bahar ka code galat ya negative balance seedhe assign na kar sake.

## Practice

1. `Desk.current` `static` hai. Program use pehle `"Meera"` aur phir `"Rahul"` set karta hai. Kya print hota hai, aur dono naam kahan store hone chahiye?

:::answer
`"Rahul"` print hota hai kyunki ek akela `static` slot ek hi string rakh sakta hai, isliye doosri assignment `"Meera"` ko overwrite kar deti hai. Dono naam alag-alag `Visitor` objects ke instance fields mein rehne chahiye, jinhe unka constructor set kare. `static` field total visitors ki ginti ke liye sahi hai, na ki yeh rakhne ke liye ki visitor kaun hai.
:::

2. `static String shout()` `return name;` chalane ki koshish karta hai, jahan `name` ek instance field hai. Compiler kya karega, aur `shout` ko `static` rakhte hue ise kaise fix kiya ja sakta hai?

:::answer
Yeh compile nahi hoga kyunki `static` method ke paas `this` nahi hota aur woh bina object ke `name` ko pehchan nahi sakta. Ise `static` rakhte hue fix karne ke liye object ko parameter mein pass karo: `static String shout(Visitor card) { return card.name; }`, aur `Visitor.shout(card)` call karo (ya phir ise instance method bana do agar yeh hamesha kisi object par call hona hai).
:::

## Interview Q&A

:::qa
Field par `static` ka kya matlab hota hai?
---
Iska matlab hai ki woh field kisi ek object ka nahi balki poori class ka hai—class load hote hi ek baar banta hai aur sabhi instances mein share hota hai. Jaise `static int inside` `0` se shuru hota hai aur kisi bhi visitor ke teen `enter()` calls usi ek slot ko `3` kar dete hain, isliye `a.inside` aur `Visitor.inside` dono ek hi number dete hain. Instance field `name` har `new` par alag banta hai taaki har object ka apna naam ho sake.
:::

:::qa
`static` method instance field ko seedhe kyun nahi padh sakta?
---
`static` method bina kisi object ke chalta hai, isliye uske paas `this` nahi hota aur Java ko nahi pata hota ki kis object ka field padhna hai. `return name;` likhne par compile error aata hai. Fix yeh hai ki object ko argument mein pass karo (`shout(Visitor card)` jo `card.name` return kare) ya method ko non-static banao. Iske ulta, instance methods `static` fields ko aaram se padh sakte hain.
:::

:::qa
`static` field kab sahi design hota hai?
---
Jab poori class ke liye sach mein ek hi shared value ho—jaise total count, koi limit, ya constant (`static final`). Per-object data ke liye yeh galat design hai: `SharedName` mein `"Meera"` ke baad `"Rahul"` store karne par bina kisi exception ke `"Meera"` gayab ho jata hai.
:::

:::qa
Kya `a.inside` ka matlab hai ki object `a` ka apna alag `inside` hai?
---
Nahi. Compiler `a.inside` ko `Visitor.inside` likhne ke ek tareeke ke roop mein maan leta hai, lekin dono ek hi class-level slot ko point karte hain. Teen `enter()` calls ke baad dono `3` print karte hain. Confusion se bachne ke liye hamesha `Visitor.inside` likhna chahiye.
:::

:::qa
`main` `static` kyun hota hai?
---
JVM program shuru karne ke liye `main` ko tab call karta hai jab abhi koi object bana hi nahi hota. `main` ke `static` hone ki wajah se JVM bina class ka instance banaye use chala sakta hai. `main` ke andar se aap `new` karke objects banate ho aur unke instance methods call karte ho—sirf `main` se access karne ke liye kabhi bhi fields ko `static` mat banao.
:::
