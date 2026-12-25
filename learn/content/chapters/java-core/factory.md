---
title: "Factory"
slug: factory
section: java-core
description: "Factory method object creation ko ek shared interface ke peeche centralize karta hai taaki callers kabhi new se concrete classes se na judein."
tags: ["factory", "thali", "object"]
code: java
template: concept
---

## Why it matters

Codebase mein har jagah `new VegThali()` likhne se har caller ek concrete class se jud jaata hai. Jaise hi `EggThali` aati hai, aapko har caller dhoondh kar edit karna padta hai. Factory `new` ko ek method mein centralize karti hai taaki callers sirf interface par kaam karein.

Asli job mein yeh yahan dikhega: runtime par config string se payment gateway (`Stripe` vs `Razorpay`), notification sender, ya parser implementation chunna, bina service layers mein concrete classes leak kiye.

## Definition

**Factory Method** `new` calls ko centralize karta hai aur shared interface type ka instance return karta hai.
- Callers `ThaliFactory.make(name)` ko ek key (jaise `"veg"`, `"egg"`) dete hain aur ek `Thali` paate hain.
- Callers kabhi `new VegThali()` nahi likhte aur na hi concrete classes mein cast karte hain.
- Nayi concrete implementation jodne par sirf factory update hoti hai, callers bilkul nahi chhedne padte.

## How it works

### 1. Interface ke Peeche `new` Centralize Karna

```text
Thali plate = ThaliFactory.make("egg"); // Thali type mein EggThali return karta hai
String kind = plate.kind();             // "egg" — caller EggThali ka naam nahi leta
```

- **Decoupling:** `serve(String name)` bina `VegThali` ya `EggThali` ko jaane `ThaliFactory.make(name).kind()` call karta hai.
- **Input validation:** Is simple example mein `"egg"` ke alawa har input `VegThali` par default hota hai. Production mein unknown keys par `IllegalArgumentException` throw karein taaki `"vegg"` jaise typos turant pakde jayein.

### 2. Factory Method vs Direct `new`

| | Factory method | Caller par direct `new` |
| --- | --- | --- |
| Kya hai | `make()` class chunta aur instantiate karta hai | Caller seedha `new VegThali()` banata hai |
| Coupling | Caller sirf `Thali` interface jaanta hai | Caller har concrete class se juda rehta hai |
| Naye types jodna | Ek jagah `make()` edit karein | Har caller dhoondh kar edit karein |
| Common pitfall | Silent fallback se typos chhupna (`"vegg"`) | `make()` ke bahar concrete types mein cast karna |

Kaun sa chunein? Jab multiple implementations hon ya badhne wali hon tab **factory** chunein; jab sirf ek simple class ho tab direct **`new`** use karein.

## Example

Pehle, `ThaliOrder` `new VegThali()` call kiye bina `ThaliFactory.make` se `"veg"` aur `"egg"` plates maangta hai.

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

- `ThaliFactory.make` `new VegThali()` aur `new EggThali()` ko encapsulate karta hai.

Ab `serve` kisi concrete class ka naam liye bina creation `ThaliFactory` ko delegate karta hai.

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

- `serve` sirf `ThaliFactory.make(name)` aur `Thali.kind()` ke zariye kaam karta hai.

### Khud try karo

`ThaliFactory.make("vegg")` kis class ko instantiate karta hai, aur `kind()` kya return karta hai?

:::answer
`"vegg"` `"egg"` ke barabar nahi hai, isliye `make` `new VegThali()` par jaata hai aur `kind()` `"veg"` return karta hai. Production mein unknown keys par `IllegalArgumentException` throw karein.
:::

## Common mistakes

- **Callers mein `new VegThali()` call karna:** Callers ko concrete classes se jod deta hai aur factory ka maqsad khatam karta hai.
- **Result ko cast karna:** `Thali` ko wapas `EggThali` mein cast karne se caller phir couple ho jaata hai.
- **Production mein silent fallback:** Unknown keys ko `VegThali` par default karne se typos chhup jaati hain; exception throw karein.
- **Factory ko Strategy se confuse karna:** Factory object *banata* hai; Strategy existing call par behavior rule *swap* karta hai.

## Summary

- Factory Method (`ThaliFactory.make`) concrete `new` calls ko ek shared interface (`Thali`) ke peeche centralize karta hai.
- `ThaliOrder` kabhi `new VegThali()` likhe bina `veg` phir `egg` print karta hai.
- `serve(name)` kabhi concrete classes ka naam nahi leta, isliye naya `Thali` type jodne par sirf `make()` update hota hai.
- Is simple factory mein `"egg"` ke alawa koi bhi input `VegThali` par default hota hai (strict production code mein unknown keys par throw karein).
- Factories decoupling ke liye ek extra method call trade karti hain—yeh `new` se tez ya sasti nahi hotin.

Aage `Singleton` eager `static` initialization aur global mutable state unit tests ko kaise nuksaan pahunchata hai yeh samjhayega.

## Practice

1. `ThaliOrder` kya print karta hai, aur `new VegThali()` kahan rakha hai?

:::answer
Yeh `veg` phir `egg` print karta hai. `new VegThali()` `main` mein nahi, `ThaliFactory.make` ke andar isolated hai.
:::

2. `serve` ke andar `VegThali` ka naam kyun nahi liya gaya, aur `make("vegg")` kya return karta hai?

:::answer
`serve` instantiation `ThaliFactory.make(name)` ko delegate karta hai aur `Thali` interface par `kind()` call karta hai. `make("vegg")` `"veg"` return karta hai kyunki `"vegg"` `"egg"` se match nahi karta aur `new VegThali()` par jaata hai.
:::

## Interview Q&A

:::qa
Factory method kya chhupata hai, aur caller ko kya dikhta hai?
---
Yeh concrete `new` calls (`new VegThali()`, `new EggThali()`) ko chhupata hai aur shared `Thali` interface type ka object return karta hai, taaki callers concrete classes se decoupled rahein.
:::

:::qa
ThaliFactory.make EggThali aur VegThali mein kaise chunta hai?
---
Yeh `"egg".equals(name)` check karke `new EggThali()` return karta hai, aur baaki inputs ko `new VegThali()` par default karta hai. Yeh branch `make` ke andar rakhne se naye types jodne par callers edit nahi karne padte.
:::

:::qa
Factory Strategy se kaise alag hai?
---
Factory *object creation* centralize karta hai (key/config dekar naya instance paana), jabki Strategy ek interface ke peeche *interchangeable behavior* encapsulate karta hai taaki caller rules swap kar sake.
:::

:::qa
Kya factory seedhe new call karne se tez hai?
---
Nahi—yeh bilkul wahi object allocate karta hai aur ek extra method call jodta hai. Iska fayda callers ko concrete implementations se decouple karna hai.
:::
