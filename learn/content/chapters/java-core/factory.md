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

Agar caller code mein seedha `new VegThali()` likha jaye, to har nayi thali aane par har caller ko badalna padta hai. Jab `EggThali` aati hai, to har jagah `new EggThali()` add karna padta hai, aur agar koi jagah chhoot jaye to wahan purani class hi banti rehti hai. Factory `new` ko ek hi method mein rakhti hai aur caller ko `"veg"` ya `"egg"` ke hisaab se ready object de deti hai. Interview mein aksar poochha jaata hai ki concrete class ka naam kahan chhupa hai. Asli job mein order screen concrete class ka naam nahi likhti, balki ek factory method plate banata hai.

## Definition

Factory method ek aisa method hai jo concrete classes ke `new` ko chhupata hai aur caller ko ek shared interface ke through ready object return karta hai. English mein ise factory method kehte hain, aur yeh koi library nahi balki ek design pattern hai. Caller sirf `Thali` interface rakhta hai, concrete class ka naam nahi likhta, aur mili hui plate par `kind()` call karta hai. Chhota example: `ThaliFactory.make("veg")` veg plate deta hai aur `make("egg")` egg plate deta hai—`main` mein `new VegThali()` kabhi nahi likha jaata.

## How it works

### new caller ko class ka naam sikhata hai

`new VegThali()` likhne se caller concrete class se jud jaata hai. Jab tak ek hi plate hai tab tak yeh theek lagta hai, lekin kal `EggThali` aane par har caller mein `if-else` jodni padegi. Factory is selection logic ko ek hi method mein rakhti hai: nayi class aane par sirf `make()` badalta hai, aur `serve()` jaise callers bilkul nahi badalte.

Yahan `Thali` interface mein `kind()` method hai. `VegThali` `"veg"` deta hai aur `EggThali` `"egg"` deta hai. `ThaliFactory.make(String name)` input check karta hai: agar naam `"egg"` ho to `new EggThali()` return karta hai, aur baaki har case mein `new VegThali()` return karta hai. `if` check factory ke andar rehta hai, caller ke andar nahi.

### Caller type Thali hai

`main` mein variable ka type `Thali` hai, isliye woh `kind()` call kar sakta hai aur use `VegThali` ya `EggThali` mein cast karne ki zaroorat nahi padti. Agar aap bahar cast karoge to concrete class phir se expose ho jayegi aur factory ka fayda khatam ho jayega. Doosre program mein `serve(String name)` sirf `ThaliFactory.make(name).kind()` call karta hai aur kahin bhi `VegThali` nahi likhta—pehle `"egg"` bhejne par `egg` aur phir `"veg"` bhejne par `veg` print hota hai.

Pichhle chapter ke Strategy pattern mein caller ke paas object pehle se hota tha aur woh rule swap karta tha, jabki Factory naya object khud banati hai.

### Typo veg ban jaata hai

Kyunki `make` sirf `"egg".equals(name)` check karta hai aur baaki sab ko `VegThali` maan leta hai, isliye `make("vegg")` jaisa typo bhi chupchaap `VegThali` return kar dega. Yeh hamare do-word example ko simple rakhne ke liye hai, lekin real projects mein strict factory galat naam par exception throw karti hai taaki typo bug na chhupaye.

Dono tarikon mein memory mein ek hi plate banti hai; factory bas ek extra method call jodti hai. Yeh seedhe `new` se tez ya sasta nahi hota—iska asli fayda concrete class ka naam callers se chhupana hai.

| | Factory method | Caller pe `new` |
| --- | --- | --- |
| Kya hai | `make` class chunta hai aur ready object deta hai | Caller `new VegThali` khud likhta hai |
| Syntax | `ThaliFactory.make("veg")` | `new VegThali()` call site pe |
| Kab use karo | Nayi class aaye aur callers na khulen | Class ek ho aur chhupane ka koi kaam na ho |
| Speed ya memory | Ek plate, aur ek extra call. `new` se tez ya sasta nahi | Ek plate. Koi extra method nahi |
| Common pitfall | `egg` ke alawa har naam veg ban jaaye | Har caller mein naya `new` chipkana |

Kaun sa use karein? Jab concrete class ka naam callers se chhupana ho to Factory chuno, kyunki `new` ek hi method mein rehta hai. Jab sirf ek hi class ho to seedha `new` use karo, kyunki extra method call ki zaroorat nahi hoti.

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
