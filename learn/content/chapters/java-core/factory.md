---
title: "Factory"
slug: factory
section: java-core
description: "Factory method yeh chhupata hai kaun si class bani. Caller new VegThali nahi likhta."
tags: ["factory", "thali", "object"]
code: java
template: concept
---

## Why it matters

Caller agar `new VegThali` likhe, to har nayi thali us caller ko badalti hai. Egg aaya to har jagah `new EggThali` chipkana padta hai. Factory ek method mein woh `new` rakhta hai aur caller ko ready object de deta hai. Caller sirf word `veg` ya `egg` bhejta hai. Interview mein sawal yahi hota hai ki class ka naam kahan chhupa hai. Asli job mein order screen concrete class ka naam nahi likhti, aur ek factory method plate banata hai.

## Definition

Factory method woh method hai jo concrete class ka `new` chhupata hai aur caller ko ready object deta hai. English mein is shape ko Factory method kehte hain. Yeh library nahi hai. Caller interface pakadta hai aur class ka naam `new` pe nahi likhta. Dono plates `Thali` rehti hain, isliye caller unpe `kind` call karta hai. Chhota example: `ThaliFactory.make("veg")` veg plate deta hai, aur `make("egg")` egg plate deta hai. `main` `new VegThali` nahi likhta.

## How it works

### new caller ko class ka naam sikhata hai

`new VegThali()` caller ko bata deta hai ki plate ki class kaun si hai. Aaj woh theek hai, kyunki plate ek hai. Kal egg plate aayi to har caller mein doosri line chipkani padti hai. Jo caller bhool gaya, woh purani class banata rehta hai. Factory us list ko ek method mein rakhta hai. Nayi class aaye to `make` badalta hai. `serve` nahi badalta. Yahi wajah hai class ka naam call site se hatane ki.

`Thali` interface `kind` kehta hai. `VegThali` word `veg` deta hai. `EggThali` word `egg` deta hai. `make` `String` leta hai. Naam `egg` ho to woh `new EggThali` karta hai. Baaki har naam pe woh `new VegThali` karta hai. `if` factory ke andar hai, caller ke andar nahi. Caller `kind` call karta hai aur word print karta hai.

### Caller type Thali hai

`main` ka variable `Thali` hai. Woh `kind` call kar sakta hai. Woh `VegThali` ke private detail nahi maangta, kyunki uske paas woh type hai hi nahi. Is page pe cast nahi hai. Cast caller ko wapas concrete class pe le aati hai, aur factory ka chhupana khatam ho jaata hai. Doosra program `serve` rakhta hai. `serve` sirf `make` aur `kind` call karta hai. `VegThali` us method mein likha hi nahi hai. Word `egg` pehle aaye to pehli line `egg` hai. Word `veg` baad mein aaye to doosri line `veg` hai. Order caller ka hai. Class ka `new` factory ka hai.

Strategy pichhle chapter mein rule swap karta tha, aur caller ke paas object pehle se tha. Factory object banata hai. Dono shapes ek jaise nahi hain. Yahan caller rule nahi badalta. Woh word bhejta hai aur plate leta hai.

### Typo veg ban jaati hai

Jo naam `egg` nahi hai, woh veg plate ban jaata hai. `make("vegg")` bhi `VegThali` deta hai, kyunki `equals` sirf `egg` pe true hai. Yeh faisla is page ka hai, taaki do hi words hon. Sachchi factory galat naam pe exception phenk sakti hai. Yahan woh nahi phenkti, isliye typo chup chaap veg ban jaati hai. Wahi common pitfall hai. Factory galat object de sakti hai jab branch bahut dhili ho.

Dono raaste ek plate allocate karte hain. Factory ek extra method call hai. Woh `new` se tez nahi hai aur sasti bhi nahi hai. Wajah yeh hai ki caller concrete class ka naam nahi likhta. Ek hi jagah `new VegThali` aur `new EggThali` dikhte hain, factory ke andar.

| | Factory method | Caller pe `new` |
| --- | --- | --- |
| Kya hai | `make` class chunta hai aur ready object deta hai | Caller `new VegThali` khud likhta hai |
| Syntax | `ThaliFactory.make("veg")` | `new VegThali()` call site pe |
| Kab use karo | Nayi class aaye aur callers na khulen | Class ek ho aur chhupane ka koi kaam na ho |
| Speed ya memory | Ek plate, aur ek extra call. `new` se tez ya sasta nahi | Ek plate. Koi extra method nahi |
| Common pitfall | `egg` ke alawa har naam veg ban jaaye | Har caller mein naya `new` chipkana |

Kaun sa chunoon? Class ka naam callers se chhupana ho to factory chuno, kyunki `new` ek method mein rehta hai. Class ek hi ho to seedha `new` chuno, kyunki beech ki call ka koi kaam nahi.

## Example

Do words hain, `veg` aur `egg`. Output se pehle guess karo: pehli line kya hogi, aur `main` `new VegThali` likhta hai ya nahi?

```java ThaliOrder.java run
public class ThaliOrder {
    public static void main(String[] args) {
        // the factory picks the class; main never calls new VegThali
        Thali veg = ThaliFactory.make("veg");
        Thali egg = ThaliFactory.make("egg");
        System.out.println(veg.kind());
        System.out.println(egg.kind());
    }
}

interface Thali {
    String kind();
}

class VegThali implements Thali {
    public String kind() {
        return "veg";
    }
}

class EggThali implements Thali {
    public String kind() {
        return "egg";
    }
}

class ThaliFactory {
    static Thali make(String name) {
        if ("egg".equals(name)) {
            return new EggThali();
        }
        return new VegThali();
    }
}
```

**Expected output**

```output
veg
egg
```

`make("veg")` `egg` nahi hai, isliye `VegThali` banta hai aur `kind` `veg` deta hai. `make("egg")` `EggThali` banata hai aur `kind` `egg` deta hai. `main` ke andar `new VegThali` nahi hai. `new` `ThaliFactory.make` ke andar hai. Caller sirf word bhejta hai aur `kind` print karta hai.

Doosra program `serve` ke zariye maangta hai. Output se pehle guess karo: pehli line `egg` hogi ya `veg`?

```java EggPlate.java run
public class EggPlate {
    public static void main(String[] args) {
        // serve asks the factory; this method does not name VegThali
        System.out.println(serve("egg"));
        System.out.println(serve("veg"));
    }

    static String serve(String name) {
        return ThaliFactory.make(name).kind();
    }
}

interface Thali {
    String kind();
}

class VegThali implements Thali {
    public String kind() {
        return "veg";
    }
}

class EggThali implements Thali {
    public String kind() {
        return "egg";
    }
}

class ThaliFactory {
    static Thali make(String name) {
        if ("egg".equals(name)) {
            return new EggThali();
        }
        return new VegThali();
    }
}
```

**Expected output**

```output
egg
veg
```

`serve("egg")` factory se egg plate leta hai, isliye pehli line `egg` hai. `serve("veg")` veg plate leta hai, isliye doosri line `veg` hai. `serve` ke andar `new VegThali` nahi hai. Order un words ka hai jo caller ne bheje. Class ka faisla `make` karta hai.

Khud try karo. `make("vegg")` kaun si class banata hai, aur `kind` kya deta hai?

:::answer
`vegg` `egg` ke barabar nahi hai, isliye `make` `VegThali` banata hai aur `kind` `veg` deta hai. Typo chup chaap veg ban jaati hai. Is page ki factory exception nahi phenkti. Galat naam ko alag se pakadna ho to `make` mein check likhna padta hai. Caller phir bhi `new VegThali` nahi likhta.
:::

## Common mistakes

- Caller mein `new VegThali` chhod dena, phir nayi class pe har call site kholni padti hai.
- `make` ke bahar cast karke wapas concrete class pakad lena.
- Har non-egg naam ko veg maan lena, aur typo ko alag plate samajh lena.
- Factory ko Strategy samajhna. Strategy rule swap karta hai. Factory object banata hai.
- Is extra call ko `new` se tez ya sasta kehna. Wajah naam chhupana hai.

## Summary

- **Chhupa new.** Factory method concrete class ka `new` ek jagah rakhta hai, aur caller ready object leta hai.
- **Words.** `make("veg")` `veg` deta hai aur `make("egg")` `egg` deta hai. `main` `new VegThali` nahi likhta.
- **serve.** `serve` sirf `make` aur `kind` call karta hai, isliye class ka naam us method mein nahi hai.
- **Typo.** Jo naam `egg` nahi hai woh veg ban jaata hai, kyunki yeh factory exception nahi phenkti.
- **Speed nahi.** Ek plate dono raaston mein banti hai. Extra call tez `new` nahi hai.

Agla chapter Singleton hai, jahan ek static field class load pe ek shared object banati hai.

## Practice

1. `ThaliOrder` ki do lines kya hain, aur `new VegThali` kis method mein likha hai?

:::answer
Lines `veg` aur `egg` hain. `make("veg")` `VegThali` banata hai aur `make("egg")` `EggThali` banata hai. `new VegThali` `main` mein nahi hai. Woh `ThaliFactory.make` ke andar hai, us branch mein jo `egg` nahi hai. Caller `kind` print karta hai.
:::

2. `serve` ke andar `VegThali` kyun nahi likha, aur `make("vegg")` kya deta hai?

:::answer
`serve` factory se object maangta hai aur `kind` call karta hai. Class ka naam `make` ke andar rehta hai, isliye nayi class `serve` ko nahi kholti. `vegg` `egg` nahi hai, isliye result `veg` hai. Yeh dhili branch hai. Galat naam ko rokna ho to factory ko exception deni padti hai.
:::

## Interview Q&A

:::qa
Factory method kya chhupata hai, aur caller kya likhta hai?
---
Factory method concrete class ka new chhupata hai aur ready object deta hai. Caller Thali pakadta hai, make ko veg ya egg bhejta hai, aur kind print karta hai. main new VegThali nahi likhta. Nayi class aaye to make badalta hai aur serve nahi badalta. Yeh library nahi hai.
:::

:::qa
make egg aur veg mein faisla kahan karta hai?
---
Faisla ThaliFactory.make ke andar hai. Naam egg ho to method EggThali banata hai. Baaki har naam pe woh VegThali banata hai. if caller mein nahi hai. Isliye ThaliOrder pehle veg print karta hai aur phir egg. EggPlate pehle egg print karta hai, kyunki serve ko pehle wahi word mila.
:::

:::qa
Factory Strategy se alag kaise hai?
---
Strategy pichhle chapter ka shape hai. Wahan caller ke paas rule object pehle se hota hai aur reference swap hota hai. Factory object banata hai. Caller word bhejta hai aur plate leta hai. Dono mein interface hai, par kaam alag hai. Factory ko sirf isliye mat likho kyunki Strategy pehle aa chuka hai.
:::

:::qa
Typo veg kyun ban jaati hai, aur call tez kyun nahi hai?
---
make sirf egg pe EggThali deta hai. vegg us word ke barabar nahi hai, isliye branch VegThali pe girti hai aur kind veg deta hai. Yeh page exception nahi phenkta. Factory ek extra call hai aur ek hi plate banati hai. Woh seedhe new se tez ya sasti nahi hai. Wajah caller se class ka naam hatana hai.
:::
