---
title: "Factory"
slug: factory
section: java-core
description: "Simple Factory object creation ko ek shared interface ke peeche centralize karta hai taaki callers kabhi new se concrete classes se na judein."
tags: ["factory", "thali", "object"]
code: java
template: concept
---

## Why it matters

Socho aapne poore codebase mein 20 alag jagah `new VegThali()` likh diya. Agle mahine kitchen mein `EggThali` ya `PaneerThali` add hoti hai—ab aap 20 files dhoondh-dhoondh kar `if-else` aur `new` calls edit karne baithe ho.

Order desk ko yeh jaanne ki zaroorat hi kya hai ki `VegThali` kaise banti hai? Desk ko bas itna chahiye: "Is naam ki ek `Thali` de do." Jab aap saare `new` calls ek method mein ikattha karke shared `Thali` interface return karte ho, to baaki code ko kabhi kisi concrete class ka naam lena hi nahi padta.

## Definition

**Simple Factory** `new` calls ko ek alag factory class ke static helper method (jaise `ThaliFactory.make(name)`) ke andar centralize karta hai aur shared interface type ka object return karta hai.

Caller seedha `new VegThali()` ya `new EggThali()` likhne ke bajay `ThaliFactory.make(name)` ko ek key (jaise `"egg"`) deta hai aur badle mein ek `Thali` paata hai. Caller ko na concrete class dikhti hai aur na hi use cast karne ki zaroorat padti hai. Kal koi nayi `Thali` aaye to sirf `make()` update hota hai, aur saare callers bilkul untouched rehte hain.

## How it works

### Shared interface ke peeche `new` ko chhupana

Trace karo jab caller factory se plate maangta hai tab kya hota hai:

```java
Thali plate = ThaliFactory.make("egg"); // Thali type mein EggThali return karta hai
String kind = plate.kind();             // "egg" — caller EggThali ka naam nahi leta
```

`ThaliFactory.make` ke andar `"egg".equals(name)` check hota hai aur `new EggThali()` return hota hai; warna `new VegThali()`. Dhyan do ki `make` ka return type `Thali` hai, `EggThali` ya `VegThali` nahi. Isi ek baat se `serve(String name)` poori tarah decoupled rehta hai—woh bas `ThaliFactory.make(name).kind()` call karta hai.

Ek practical baat yaad rakho: is chhote example mein `"egg"` ke alawa kuch bhi aaye to `new VegThali()` mil jaata hai. Production code mein aisa silent fallback `"vegg"` jaise typos chhupa deta hai, isliye wahan unknown key par `IllegalArgumentException` throw karna chahiye.

In teen related terms ko alag rakhein:
- **Simple Factory** (`ThaliFactory.make(...)`): ek alag factory class jiska static method input par switch karke shared interface (`Thali`) return karta hai.
- **Static factory method** (`List.of(...)`, `LocalDate.of(...)`, `Optional.of(...)`): khud usi type par ek static method jo constructor ke bajaye instance return karta hai.
- **GoF Factory Method**: ek abstract creator method (jaise `abstract Thali createThali()`) define karta hai aur instantiation ka faisla subclasses par chhodta hai.

### Simple Factory vs Static Factory Method vs GoF Factory Method

| | Simple Factory (`ThaliFactory.make`) | Static Factory Method (`List.of`, `LocalDate.of`) | GoF Factory Method |
| --- | --- | --- | --- |
| Kahan rehta hai | Alag factory class mein | Khud returned type par | Abstract creator + subclasses |
| Kaise chunta hai | Input par switch (`"egg"`) | Constructor ka named alternative | Subclass `create...()` override kare |
| Direct `new` se farak | Callers se `new VegThali()` chhupata hai | Class par creation ko naam/cache deta hai | Base edit kiye bina extend hota hai |
| Common pitfall | Silent fallback se typos chhupna (`"vegg"`) | Ise GoF Factory Method samajh lena | Jab ek `make()` kaafi ho tab over-engineering |

Jab multiple implementations hon ya aage chal kar badhne wali hon—jaise config se payment gateway ya notification sender chunna—tab **factory** lagao. Agar sirf ek simple class hai jiske koi variants nahi hain, to seedha `new` likho.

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

`ThaliFactory.make` dono `new VegThali()` aur `new EggThali()` ko apne andar rakhta hai, isliye `main` sirf `Thali` se kaam chalata hai.

Ab dekho `serve` kisi concrete class ka naam liye bina creation `ThaliFactory` ko kaise delegate karta hai.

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

`serve` sirf `ThaliFactory.make(name)` aur `Thali.kind()` ke zariye kaam karta hai.

### Khud try karo

`ThaliFactory.make("vegg")` kis class ko instantiate karta hai, aur `kind()` kya return karta hai?

:::answer
`"vegg"` `"egg"` ke barabar nahi hai, isliye `make` `new VegThali()` par jaata hai aur `kind()` `"veg"` return karta hai. Production mein unknown keys par `IllegalArgumentException` throw karein.
:::

## Common mistakes

- Caller mein phir se `new VegThali()` likh dena, jisse caller concrete class se jud jaata hai aur factory ka fayda khatam ho jaata hai.
- Mile hue `Thali` ko wapas `(EggThali)` mein cast karna, jo caller ko dubara concrete type se couple kar deta hai.
- Real apps mein unknown key par silent default chhod dena—agar kisi ne `"vegg"` bheja to galat thali dene ke bajay turant `IllegalArgumentException` throw hona chahiye.
- Factory ko Strategy se confuse karna: Factory object *banata* hai, jabki Strategy kisi call par behavior rule *swap* karta hai, aur factory `new` se tez nahi hoti.

## Summary

- **Simple Factory** (`ThaliFactory.make(...)`) ek factory class mein `new` calls ko shared interface (`Thali`) ke peeche rakhta hai; **static factory method** (`List.of(...)`, `LocalDate.of(...)`) khud type par hota hai; aur **GoF Factory Method** abstract creator method se creation subclasses par chhodta hai.
- `ThaliOrder` kabhi `new VegThali()` likhe bina `veg` phir `egg` print karta hai.
- `serve(name)` kabhi concrete classes ka naam nahi leta, isliye naya `Thali` type jodne par sirf `make()` update hota hai.
- Is simple factory mein `"egg"` ke alawa koi bhi input `VegThali` par default hota hai (strict production code mein unknown keys par throw karein).
- Factories decoupling ke liye ek extra method call trade karti hain—yeh `new` se tez ya sasti nahi hotin.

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
Simple Factory, static factory method, aur GoF Factory Method mein kya farak hai?
---
**Simple Factory** (`ThaliFactory.make(...)`) ek alag factory class hai jo input par switch karke shared interface (`Thali`) return karti hai. **Static factory method** (`List.of(...)`, `LocalDate.of(...)`) khud us type par ek static method hota hai jo constructor ke bajaye instance deta hai. **GoF Factory Method** ek abstract creator method define karta hai aur concrete product chunne ka kaam subclasses par chhodta hai.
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

### Interview me ye bolo:

- "`ThaliFactory.make(...)` ek Simple Factory hai (ek factory class jo input par switch karti hai); static factory method (`List.of(...)`, `LocalDate.of(...)`) khud type par hota hai; aur GoF Factory Method mein creation subclass override se hoti hai."
- "Factory se concrete class ke bajay interface type return karne par caller implementation changes se decoupled rehta hai."
- "JDK mein `List.of`, `Optional.of`, aur `Integer.valueOf` static factory methods ke best real examples hain."
