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

Teen enter, do visitors. Ginti aur naam guess karo.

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

`inside` `0` se shuru hua. Teen `enter` calls ek ek jodti hain, usi slot pe. `Visitor.inside` aur `a.inside` dono `3` print karte hain. `b.name` Rahul hai kyunki `name` `static` nahi. Constructor mein `this.name = name` pichhle chapter ka `this` hai. Woh sirf us object ka field set karta hai. Ginti woh cheez hai jo share hoti hai. Naam woh cheez hai jo nahi.

Desk ek current naam rakhti hai. Akeli line guess karo.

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

`current` ek hai. Doosri assignment Meera ki jagah le leti hai. Exception nahi aati. Output hi bug hai. Fix har object pe `name` field hai, jaise `GateCount` karta hai. Rahul banne ke baad bhi Meera ka object Meera kahe.

`static` method ko object pass karna padta hai. Line guess karo.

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

`shout` `name` ya `this.name` nahi keh sakti. Woh `card.name` padhti hai, woh object jo caller ne diya. `Visitor.shout(card)` call hai. `card.shout()` is signature pe compile nahi hogi. `shout` zero arguments nahi leti. Jo tooti `static` method nanga `name` padhe, woh run nahi hoti.

Khud try karo. Do `Visitor` objects har ek `enter` ek baar call karein. `inside` `0` se shuru hua. `Visitor.inside` kya print karta hai? Har `name` kya rakhta hai agar woh Meera aur Rahul se bane?

:::answer
Visitor.inside 2 print karta hai. Har enter usi ek static slot mein ek jodta hai. Meera ka naam Meera rehta hai aur Rahul ka Rahul, kyunki name instance field hai jo constructor ne set kiya. a.inside bhi 2 print karta hai. Wahi slot hai.
:::

## Common mistakes

- Current user ko `static` field mein rakhna taaki agli request use badal de.
- `a.inside` padh kar use A ki apni ginti kehna.
- `static` method ke andar `name` likhna aur ummeed rakhna ki compiler object chun lega.
- Har field `static` kar dena kyunki `main` `static` hai. Phir har object ek naam share karta hai.
- Bhoolna ki `static int` `0` se shuru hota hai chahe aapne `new` kabhi na kiya ho.
- `main` se bina object instance method call karna, jo ab bhi compile nahi hota. `static` ne woh rule nahi badla.

## Summary

- **Ek slot.** `static` field class pe ek baar hota hai. Har object wahi value dekhta hai.
- **Har object.** Naam ya score instance field rehta hai taaki do objects alag ho saken.
- **this nahi.** `static` method object ko argument mein leti hai agar use field chahiye.
- **Phanda.** `a.inside` legal hai aur phir bhi `Visitor.inside` hai.
- **User.** Current student ko `static` slot mein mat rakho. Doosri likhai jeetti hai.

Agla chapter Encapsulation hai. Wahan aap fields chhupayoge taaki `main` negative balance assign na kar sake. `private` tool hai.

## Practice

1. `Desk.current` `static` hai. Program use `Meera` karta hai aur phir `Rahul`. Kya print hota hai? Dono naam kahan rehne chahiye?

:::answer
Print Rahul hai. Ek static slot ek string rakhta hai, isliye doosri assignment pehli ki jagah le leti hai. Naam do objects ke instance fields hone chahiye, har ek us object ke constructor mein set. Static field us ginti ke liye sahi hai ki kitne log andar aaye. Is baat ke liye nahi ki woh kaun hain.
:::

2. `static String shout()` `return name;` koshish karti hai aur `name` instance field hai. Compiler kya karta hai? Fix kya hai jo `shout` ko `static` rehne de?

:::answer
Yeh compile nahi hota. Static method ka this nahi hota, isliye nanga name object nahi chunta. Fix static String shout(Visitor card) hai jo card.name return kare, call Visitor.shout(card). Doosri seedhi shakal instance method hai jab object hamesha dot ke aage ho.
:::

## Interview Q&A

:::qa
Field pe static ka matlab kya hai?
---
Class pe ek slot hai, jo class load hote hi banta hai, har object ka share. Class load ka matlab Java class ko pehli baar yaad karti hai. static int inside 0 se shuru hota hai. Teen enter calls, kisi bhi visitor pe, usi ek slot ko 3 kar deti hain. a.inside aur Visitor.inside wahi number print karte hain. Instance field name har new pe banta hai, isliye do visitors ke do naam ho sakte hain. Current user ke liye static field galat jagah hai.
:::

:::qa
static method instance field kyun nahi padh sakti?
---
Method bina object chalti hai, isliye this nahi aur koi chuna hua name field nahi. return name compile nahi hota. Object pass karo: shout(Visitor card) card.name return karti hai. Instance method static fields padh sakti hai, enter inside ko aise hi badalti hai. Methods wale chapter ne static sirf isliye use kiya taaki main helper call kar sake. Yeh chapter us shabd ki wajah hai.
:::

:::qa
static field sahi design kab hai?
---
Jab poori class ke liye sach mein ek value ho: gate ki ginti, limit, shared constant. Yeh galat design hai jab har object ka apna data ho. SharedName failure dikhata hai. Meera store hoti hai, phir Rahul use badal deta hai, aur print Rahul hai, exception ke bina. Fix object pe field hai, constructor mein this.name se set.
:::

:::qa
Kya a.inside ka matlab hai ki object ka apna inside hai?
---
Nahi. Compiler a.inside ko Visitor.inside likhne ka doosra tareeka maanta hai. Teen enter ke baad dono 3 print karte hain. Class ke naam wali shakal sach bolti hai. Log a.inside ko A ki ginti padhte hain aur phir ummeed karte hain ki b.inside alag hogi. Woh alag nahi. name woh field hai jo alag hai.
:::

:::qa
main static kyun hai?
---
JVM program ko main se shuru karti hai jab koi object pehle se bana na ho. JVM woh program hai jo class file chalata hai. Static method us haal mein chal sakti hai. main se aap objects new karte ho aur phir unpe instance methods call karte ho. Students ke fields static isliye mat banao ki main bina variable unhe dekh sake. Usse har student ek slot mein gir jata hai.
:::
