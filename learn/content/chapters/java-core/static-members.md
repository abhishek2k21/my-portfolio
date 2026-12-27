---
title: static
slug: static-members
section: java-core
description: static field class par ek shared slot hota hai. static method ka koi instance nahi hota, isliye woh this use nahi kar sakta.
tags: [static, class, fields]
template: concept
---

## Why it matters

Maan lo aap ek building mein aane wale visitors ko track kar rahe ho. Har visitor ka apna `name` alag hona chahiye—Rahul ke aane par Meera ka naam `"Meera"` hi rehna chahiye. Agar aapne galti se `name` ko `static` bana diya, to Rahul ke login karte hi Meera ka naam silently mit jayega kyunki dono ek hi memory slot par likh rahe honge.

Doosri taraf, agar aapko yeh ginti rakhni hai ki *total kitne visitors* ab tak andar aaye, to har object ke paas apna alag counter `0` se shuru karne ka koi matlab nahi—wahan poori class par **ek shared counter** chahiye. Kya object ka hai aur kya class ka, yeh samajhna dono bugs se bachata hai.

## Definition

**`static`** member kisi ek object ka nahi, balki poori class ka hota hai.

Jab koi field `static` hota hai, to class par **ek shared slot** hota hai—chahe aap `new` se zero objects banao ya das hazaar. Uska initializer (aur koi bhi `static` block) sirf ek baar chalta hai, jab JVM class ko *initialize* karta hai uske pehle active use par (object banana, static method call karna, ya non-constant static field padhna/assign karna)—sirf class load hone par nahi. Jab koi method `static` hota hai, to woh bina kisi object ke class par chalta hai, matlab uske paas koi `this` reference nahi hota aur woh instance fields ko seedhe nahi padh sakta.

## How it works

### Class par ek shared slot vs heap par per-object slots

`Visitor a = new Visitor("Meera");` aur `Visitor b = new Visitor("Rahul");` chalne ke baad memory ka chitra aisa dikhta hai:

```text
Visitor.inside  -->  [ 0 ]   (Visitor class par 1 shared slot)

a (Visitor)     -->  name: "Meera"  (instance a par apna slot)
b (Visitor)     -->  name: "Rahul"  (instance b par apna slot)
```

Farak dekho: `inside` ek baar tab set hota hai jab JVM `Visitor` class ko uske pehle active use par initialize karta hai—yahan pehle `new Visitor(...)` par (`int` ke liye `0`, `String` ke liye `null` se shuru), jabki `name` har `new Visitor(...)` object ke andar naya banta hai. Java `a.inside` ko compile kar deta hai, jisse kai log confuse ho jaate hain ki `a` ke paas apna `inside` hai—aisa nahi hai, `a.inside` bhi `Visitor.inside` hi padhta hai. Hamesha `Visitor.inside` likho taaki code padhne wale ko turant pata chale ki yeh state shared hai.

### `static` methods mein `this` kyun nahi hota (aur `main` `static` kyun hai)

Kabhi socha hai `public static void main(String[] args)` ko `static` kyun likhte hain? Kyunki jab program start hota hai, **tab tak ek bhi object bana nahi hota**. JVM ko bina `new` kiye seedhe class par `main` chalana hota hai.

Kyunki `static` method bina object ke chalta hai, uske paas koi `this` pointer nahi hota. Agar aap `static` method ke andar seedhe `name` padhne ki koshish karoge, to compiler rok dega kyunki use pata hi nahi hoga ki *kis* `Visitor` ka `name` padhna hai:

```java
static String shout(Visitor card) {
    // return name;     // COMPILE ERROR: static context mein 'this' nahi hota
    return card.name;   // OK: object reference parameter mein pass karo
}
```

Instance methods (`void enter()`) aaram se `static` fields (`inside = inside + 1`) padh aur badal sakte hain, kyunki har object apni class ko jaanta hai. Ulta rasta—`static` se instance tak—tabhi chalta hai jab aap object reference ko parameter mein pass karo.

| | `static` field | Instance field |
| --- | --- | --- |
| Kahan rehta hai | Class par ek shared slot | Har object ke andar alag slot |
| Kaise access karein | `Visitor.inside` | `a.name` |
| Kiske liye sahi | Shared counters, `static final` constants | Per-object data (`name`, `balance`, `orderId`) |
| Common pitfall | Per-user data rakhna jo overwrite ho jaaye | `a.inside` dekh kar maanna ki `a` uska malik hai |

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

Step by step trace karo: `a.enter()` `Visitor.inside` ko `1` karta hai, `b.enter()` usi slot ko `2` karta hai, aur `a.enter()` use `3` kar deta hai. `Visitor.inside` aur `a.inside` dono `3` print karte hain, jabki `b.name` `"Rahul"` rehta hai.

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

`"Meera"` bina kisi warning ke gayab ho jaati hai kyunki `Desk.current` ke paas memory mein sirf ek slot hai.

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

`shout` ke paas `this` nahi hai, isliye woh pass kiye gaye `Visitor` reference se `card.name` padhta hai.

`static { ... }` **initialization block** tab sirf ek baar chalta hai jab JVM class ko uske pehle active use par initialize karta hai—yahan jab JVM static method `main` call karta hai—kisi bhi object ke banne se pehle. Sirf class load hone se yeh nahi chalta.

```java StaticInitBlock.java run
public class StaticInitBlock {
    static int defaultLimit;

    // runs once when the JVM initializes StaticInitBlock
    static {
        defaultLimit = 50;
        System.out.println("static block ran");
    }

    public static void main(String[] args) {
        System.out.println("main: " + defaultLimit);
    }
}
```

**Expected output**

```output
static block ran
main: 50
```

### Khud try karo

Do `Visitor` objects (`Meera` aur `Rahul`) ek-ek baar `enter()` call karte hain, aur `inside` `0` se shuru hota hai. `Visitor.inside` kya print karega, aur dono objects ke `name` mein kya rahega?

:::answer
`Visitor.inside` `2` print karega kyunki dono `enter()` calls usi ek shared `static` slot ko badhate hain. Meera ka `name` `"Meera"` aur Rahul ka `name` `"Rahul"` rahega kyunki `name` instance field hai.
:::

## Common mistakes

- Per-user ya per-request data ko `static` field mein rakh dena—har naya write pichhle user ka data silently mita deta hai.
- `a.inside` likh kar yeh maan lena ki `a` ke paas apni copy hai; code compile hoga, par point `Visitor.inside` ko hi karega. Static members ke liye hamesha class name use karo.
- Bina object parameter pass kiye `static` method ke andar seedhe instance field padhne ki koshish karna.
- `main` se bina `new` ke call karne ke chakkar mein har field aur method ko `static` bana dena, jisse poora program ek shared global state mein simat jaata hai.

## Summary

- `static` field ki class par ek shared copy hoti hai; uska initializer aur `static` blocks class initialization (pehle active use) par ek baar chalte hain, sirf class load par nahi.
- Per-object attributes (`name`, `balance`, `orderId`) instance fields mein aate hain, `static` slots mein kabhi nahi.
- `static` method mein `this` nahi hota—yeh bina kisi object ke chal sakta hai (jaise stateless helpers), aur object reference sirf *tab* chahiye hota hai jab use kisi instance field ya method ko access karna ho.
- Shared state saaf dikhane ke liye `instance.member` ki jagah hamesha `ClassName.member` likho.
- `static` ko shared counters, constants (`static final`), aur stateless utility helpers ke liye rakho.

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

:::qa
`static` block ya static field initializer theek kab chalta hai?
---
Class initialization par, sirf class loading par nahi. JVM class ko uske pehle active use par initialize karta hai: object banana, static method call karna, ya non-constant static field padhna/assign karna. Compile-time constant jaise `static final int MAX = 10;` padhne se initialization trigger nahi hota.
:::

### Interview me ye bolo:

- "`static` field har object mein alag banne ke bajay poori class ke liye ek hi shared copy rakhta hai."
- "Static field initializers aur `static { ... }` block class initialization par sirf ek baar chalte hain—pehle active use jaise `new`, static method call, ya non-constant static field access par—sirf class load hone par nahi."
- "`static` members ko hamesha `ClassName.member` likh kar call karna chahiye taaki saaf dikhe ki yeh class-level state hai."
