---
title: static
slug: static-members
section: java-core
description: static field class par ek shared slot hota hai. static method ka koi instance nahi hota, isliye woh this use nahi kar sakta.
tags: [static, class, fields]
template: concept
---

## Why it matters

Agar current user ka naam `static` field mein rakha jaaye, to Rahul ke aate hi Meera ka naam silently overwrite ho jayega kyunki dono ek hi slot share karte hain. Iske ulta, active connections count jaise global metric ko `static` rakhna sahi hai taaki har instance wahi ek number badhaye.

Asli job mein yeh yahan dikhega: shared constants (`MAX_RETRIES`), metrics counters (`activeRequests`), ya stateless utility methods—kabhi bhi per-user ya per-request state ke liye nahi.

## Definition

**`static`** member kisi ek object ka nahi, balki poori class ka hota hai.
- **Ek shared copy:** Chahe `new` se kitne bhi objects banein, `static` field class par sirf ek baar banta hai.
- **No `this`:** `static` method bina kisi instance ke chalta hai, isliye woh `this` ya instance fields ko seedhe access nahi kar sakta.
- **Class-level access:** Static members ko `instance.member` ke bajay `ClassName.member` (jaise `Visitor.inside`) se access karo.

## How it works

### 1. Ek Shared Slot vs Per-Object Slots

`static` field tab banta hai jab JVM class ko pehli baar load karta hai, kisi bhi `new` call se pehle. Default value `int` ke liye `0` aur `String` ke liye `null` hoti hai:

```text
Visitor.inside  -->  [ 3 ]   (Visitor class par 1 shared slot)

a (Visitor)     -->  name: "Meera"  (instance a par apna slot)
b (Visitor)     -->  name: "Rahul"  (instance b par apna slot)
```

- **`a.inside` se bacho:** Java `a.inside` ko compile kar deta hai, par woh phir bhi `Visitor.inside` hi padhta hai. Clarity ke liye hamesha `Visitor.inside` likho.
- **Per-user state kabhi `static` mein mat rakho:** `Desk.current = "Meera"` ke baad `Desk.current = "Rahul"` bina kisi warning ke `"Meera"` ko mita deta hai.

### 2. `static` Methods Mein `this` Kyun Nahi Hota

`main` `static` hai kyunki JVM ise kisi bhi object ke banne se pehle call karta hai. Kisi bhi `static` method ke andar instance field seedhe likhne par compile error aata hai:

```text
static String shout(Visitor card) {
    // return name;     // COMPILE ERROR: static context mein 'this' nahi hota
    return card.name;   // OK: object reference parameter mein pass karo
}
```

- **Instance -> static:** Instance methods `static` fields ko aaram se padh aur update kar sakte hain (jaise `enter()` `inside` badhata hai).
- **Static -> instance:** `static` method instance fields ko tabhi chhoo sakta hai jab aap object parameter mein pass karo.

### 3. `static` Field vs Instance Field

| | `static` field | Instance field |
| --- | --- | --- |
| Kya hai | Class par ek slot | Har object par ek slot |
| Syntax | `static int inside;` (`Visitor.inside`) | `String name;` (`a.name`) |
| Kab use karo | Shared counter, limit, ya `static final` constant | Per-object state (user name, order ID, balance) |
| Common pitfall | Per-request/user data rakhna jo overwrite ho jaaye | `a.inside` dekh kar maanna ki `a` uska malik hai |

Kaun sa chunein? Agar alag objects ki values alag ho sakti hain, to instance field lo; agar poori class ek hi value ya constant share karti hai, to `static` rakho.

## Example

Pehle, do visitors ek `static` counter (`inside`) share karte hain jabki unke `name` fields alag rehte hain.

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

- Teeno `enter()` calls usi ek `Visitor.inside` slot ko badhate hain, jabki `b.name` `"Rahul"` rehta hai.

Agle example mein per-visitor data `static` field mein rakhne se pehli value silently overwrite ho jaati hai.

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

- `"Meera"` bina kisi error ke gayab ho jaati hai kyunki `Desk.current` ke paas sirf ek slot hai.

Aakhiri example mein `static` method parameter ke zariye aaye object ka instance field padhta hai.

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

- `shout` ke paas `this` nahi hai, isliye woh pass kiye gaye `Visitor` argument se `card.name` padhta hai.

### Khud try karo

Do `Visitor` objects (`Meera` aur `Rahul`) ek-ek baar `enter()` call karte hain, aur `inside` `0` se shuru hota hai. `Visitor.inside` kya print karega, aur dono objects ke `name` mein kya rahega?

:::answer
`Visitor.inside` `2` print karega kyunki dono `enter()` calls usi ek shared `static` slot ko badhate hain. Meera ka `name` `"Meera"` aur Rahul ka `name` `"Rahul"` rahega kyunki `name` instance field hai.
:::

## Common mistakes

- **Per-user state `static` mein rakhna:** Single-threaded ya concurrent flows mein pehle wale users ka data overwrite kar deta hai.
- **`a.inside` ko galat samajhna:** Compile hota hai, par phir bhi `Visitor.inside` ko hi point karta hai; hamesha class name use karo.
- **`static` se instance field access karna:** Bina explicit object reference ke compile nahi hota.
- **`main` ke liye sab `static` banana:** `new` se objects banane ke bajay sab kuch `static` karne par saare instances ek hi state share karne lagte hain.

## Summary

- `static` field ki class par ek hi shared copy hoti hai, jo class load hote hi banti hai.
- Per-object attributes (`name`, `balance`, `orderId`) instance fields mein aate hain, `static` slots mein nahi.
- `static` method mein `this` nahi hota, isliye instance field padhne ke liye object parameter lena padta hai.
- Shared state saaf dikhane ke liye `instance.field` ki jagah `ClassName.field` likho.
- `static` ko shared counters, constants (`static final`), aur stateless utility helpers ke liye rakho.

Aage `Encapsulation` dikhayega ki `private` fields aur validation methods object ki state ko galat writes se kaise bachate hain.

## Practice

1. `Desk.current` `static` hai. Code use pehle `"Meera"` aur phir `"Rahul"` set karta hai. Kya print hoga, aur design kaise fix karein?

:::answer
`"Rahul"` print hoga kyunki `Desk.current` mein sirf ek slot hai, jo `"Meera"` ko overwrite kar deta hai. `name` ko alag-alag `Visitor` objects par instance field banao.
:::

2. `static String shout()` `return name;` karne ki koshish karta hai jahan `name` instance field hai. Yeh fail kyun hota hai, aur ise `static` rakhte hue kaise fix karein?

:::answer
Compile nahi hoga kyunki `static` method ke paas `this` nahi hota. Object ko explicitly pass karo: `static String shout(Visitor card) { return card.name; }`.
:::

## Interview Q&A

:::qa
Field aur method par `static` ka kya farak hai?
---
Field par `static` class par ek shared slot banata hai jo sabhi instances share karte hain. Method par `static` ka matlab hai method class ka hai aur bina instance ke chalta hai, isliye usmein `this` nahi hota.
:::

:::qa
`static` method instance fields ko seedhe access kyun nahi kar sakta?
---
Kyunki `static` method ke paas `this` pointer nahi hota jo bataye kis object ka field padhna hai. Aapko object reference parameter mein pass karna hoga (jaise `card.name`) ya method ko non-static banana hoga.
:::

:::qa
`main` `static` kyun hota hai?
---
JVM program start karne ke liye `main` ko tab call karta hai jab koi object bana hi nahi hota. `main` ke `static` hone se JVM bina `new` kiye seedhe class par ise chala sakta hai.
:::

:::qa
Kya `a.inside` se object `a` ko `static` field ki apni alag copy milti hai?
---
Nahi. Java syntax ke taur par `a.inside` allow karta hai, par woh bilkul wahi class-level `Visitor.inside` slot hota hai. Clarity ke liye hamesha `Visitor.inside` likho.
:::
