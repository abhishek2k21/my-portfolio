---
title: static
slug: static-members
section: java-core
description: static field class pe ek slot hai. static method ka object nahi hota, isliye woh this ka field nahi padh sakti.
tags: [static, class, fields]
template: concept
---

## Why it matters

Gate jo current student ko ek `static` naam mein rakhe, Rahul aate hi Meera bhool jati hai. Dono visitors wahi ek slot share karte hain. Doosri likhai pehli ki jagah le leti hai. Log mein sirf Rahul bachta hai. Andar kitne log hain, uski ginti ulta case hai. Poore gate ka ek number wahi chahiye. Interviewer poochta hai kaun sa data class pe hai. `static` method `this` kyun nahi dekh sakti. Asli job mein open requests ki ginti hoti hai. Us user ka naam nahi jisne ek request bheji.

## Definition

`static` member class ka hota hai, ek object ka nahi. `static` field ek hai, chahe `new` kitni baar ho. `static` method bina object chalti hai, isliye uska `this` nahi hota. English mein is shabd ko `static` kehte hain.

Chhota example: teen `enter` calls ke baad `Visitor.inside` `3` hai, aur `b.name` ab bhi `Rahul` hai.

## How it works

### Ek slot

`static int inside` tab banta hai jab class load ho. Matlab Java class ko pehli baar yaad karti hai, kisi `new` se pehle. Default `0` hai. Wahi default jo naye object pe instance `int` ka hota hai. `static String current` `null` se shuru hota hai. Har object usi ek slot ko padhta aur likhta hai. `a.enter()` `inside = inside + 1` karta hai. `b.enter()` usi `inside` mein jodta hai. Teen enter `3` print karte hain. Chahe aap `Visitor.inside` poochho ya `a.inside`.

`a.inside` compile hota hai. Yahi aam phanda hai. Yeh `a` ka field jaisa dikhta hai. Hai nahi. Rahul ke object ka apna `inside` nahi. `Visitor.inside` likho taaki code kahe class. Instance field `name` alag hai. `a.name` Meera hai. `b.name` Rahul hai. Har `new` ne ek `name` banaya.

Methods wale chapter ne helpers pe `static` isliye lagaya kyunki `main` ke paas object nahi tha. Us shabd ka asli matlab ab hai. `main` `static` hai kyunki JVM use bina object ke call karti hai. JVM woh program hai jo aapki class file chalata hai. Jo helper sirf arguments maange, woh `static` reh sakta hai. Jo helper object ke fields maange, woh instance method ho. Ya `static` method jo object argument mein le.

### this nahi

`static` method ka `this` nahi hota. `shout` ke andar `return name;` compile nahi hota. `name` instance field hai. Method ko nahi pata kaun sa visitor. Fix object pass karna hai: `static String shout(Visitor card) { return card.name; }`. Call `Visitor.shout(card)` hai. Instance method `static` fields padh sakti hai. `enter` wahi karti hai. `static` method instance fields nahi padh sakti jab tak aap use object na do.

Current user ko `static` field mein mat rakho. `Desk.current = "Meera"` phir `Desk.current = "Rahul"` sirf Rahul chhodta hai. Pehla naam gaya. Woh program bug hai, jaan boojh kar print. Fix `Visitor` pe `name` field hai, har object ka. `GateCount` pehle se use karta hai. `static` field us data ke liye hai jo ek hi ho: ginti, limit, constant. `final` ka matlab value badal nahi sakti. Woh variables wale chapter ka tha. `static final` saath shared constant ki aam shakal hai. Is chapter ki ginti mutable rehti hai kyunki woh badalti hai. Mutable ka matlab badal sakti hai.

| | static field | instance field |
| --- | --- | --- |
| Kya hai | Class pe ek slot | Har object pe ek slot |
| Syntax | `static int inside;` aur `Visitor.inside` | `String name;` aur `a.name` |
| Kab use karo | Ginti ya limit jo ek hi ho | Is card ka naam ya marks |
| Speed ya memory | Ek slot, chahe objects kitne hon | Har `new` pe ek slot |
| Common pitfall | Current user ka naam, jise agla user overwrite kare | `a.inside` padh kar samajhna ki `a` us number ka malik hai |

Kaun sa chunoon? Agar do objects alag ho sakte hain, data instance field hai. Agar poori class ek number share kare, woh `static` hai. User, order, ya student ka naam kabhi woh shared slot nahi.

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
