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

`"veg"` aur `"egg"` inputs par guess karein ki pehli line kya print hogi, aur dekhein ki `main` mein kahin `new VegThali()` likha hai ya nahi.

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

`ThaliFactory.make("veg")` ek `VegThali` banata hai jiska `kind()` `veg` return karta hai, aur `make("egg")` ek `EggThali` banata hai jiska `kind()` `egg` return karta hai. Saare `new` calls `ThaliFactory.make` ke andar rehte hain, isliye `main` sirf word bhejta hai aur `kind()` print karta hai.

Doosra program `serve` ke zariye object maangta hai. Guess karein ki pehli line `egg` hogi ya `veg`.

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

`serve("egg")` `egg` print karta hai aur `serve("veg")` `veg` print karta hai, aur `serve` ke andar kahin bhi `VegThali` ya `EggThali` ka naam nahi aata kyunki selection `ThaliFactory.make` karta hai.

Khud try karo: `ThaliFactory.make("vegg")` kis class ka object banata hai, aur `kind()` kya return karta hai?

:::answer
Kyunki `"vegg"` `"egg"` ke barabar nahi hai, `make` `new VegThali()` par chala jaata hai aur `kind()` `veg` return karta hai. Yeh simple factory galat naam par exception throw karne ke bajay default `VegThali` de deti hai; agar galat naam rokna ho to `make` ke andar validation lagayein, jabki callers ab bhi `new VegThali()` se aazaad rahenge.
:::

## Common mistakes

- Callers mein seedha `new VegThali()` chhod dena, jisse har nayi thali class aane par har call site edit karni padti hai.
- `make` se mile `Thali` object ko bahar wapas concrete class mein cast karna, jisse concrete type phir expose ho jaati hai.
- Default fallback ko validation samajh lena—yahan `"egg"` ke alawa koi bhi typo chupchaap `VegThali` ban jaata hai.
- Factory ko Strategy se confuse karna: Strategy caller ke paas maujood rule object ko swap karta hai, jabki Factory naya object banakar deta hai.
- Factory call ko seedhe `new` se tez ya sasta samajhna; yeh utni hi memory mein ek plate banata hai aur decoupling ke liye ek extra method call jodta hai.

## Summary

- **Centralized creation.** `ThaliFactory.make` concrete `new` calls ko ek jagah chhupata hai aur `Thali` interface return karta hai.
- **Saaf callers.** `make("veg")` `veg` aur `make("egg")` `egg` deta hai, jabki `main` kabhi `new VegThali()` nahi likhta.
- **Decoupled `serve`.** `serve` sirf `make(name).kind()` call karta hai, isliye nayi concrete class jodne par `serve` ko edit nahi karna padta.
- **Lenient fallback.** `"egg"` ke alawa koi bhi input `VegThali` par jaata hai jab tak `make` unknown names par exception na throw kare.
- **Speed ke bajay decoupling.** Dono tarikon mein ek hi plate allocate hoti hai; factory callers se concrete class ka naam hatane ke liye ek extra call leti hai.

Agla chapter Singleton hai, jahan ek static field class load pe ek shared object banati hai.

## Practice

1. `ThaliOrder` ki do printed lines kya hain, aur `new VegThali()` kis method mein likha hai?

:::answer
Yeh pehle `veg` aur phir `egg` print karta hai. `make("veg")` `VegThali` aur `make("egg")` `EggThali` banata hai. `new VegThali()` `main` mein nahi balki `ThaliFactory.make` ke andar likha hai, isliye `main` sirf naam pass karke `kind()` print karta hai.
:::

2. `serve` ke andar `VegThali` ka naam kyun nahi likha, aur `make("vegg")` kya return karta hai?

:::answer
`serve` object banane ka kaam `ThaliFactory.make(name)` ko deta hai aur `Thali` interface par `kind()` call karta hai, jisse concrete classes `make` ke andar chhupi rehti hain aur nayi thali aane par `serve` nahi badalta. `make("vegg")` `veg` return karta hai kyunki `"vegg"` `"egg"` se match nahi karta aur `new VegThali()` par chala jaata hai—typos rokne ke liye `make` ko exception throw karni hogi.
:::

## Interview Q&A

:::qa
Factory method kya chhupata hai, aur caller ko kya dikhta hai?
---
Factory method concrete `new` calls (`new VegThali()`, `new EggThali()`) ko chhupata hai aur shared `Thali` interface ke type mein ready object return karta hai. Callers `ThaliFactory.make` ko `"veg"` ya `"egg"` bhej kar `kind()` call karte hain aur `VegThali` ka naam nahi likhte, isliye nayi concrete class jodne par sirf `make` badalta hai.
:::

:::qa
make EggThali aur VegThali mein se kaise chunta hai?
---
`ThaliFactory.make` ke andar `"egg".equals(name)` par `new EggThali()` return hota hai, aur baaki sabhi inputs `new VegThali()` par jaate hain. Yeh condition callers ke bajay `make` mein hone ki wajah se `ThaliOrder` `veg` phir `egg` aur `EggPlate` `egg` phir `veg` print karta hai, jo sirf bheje gaye argument order par depend karta hai.
:::

:::qa
Factory Strategy pattern se kaise alag hai?
---
Strategy mein caller ke paas ek interface ke peeche behavior object hota hai aur woh rules swap karta hai (jaise `Discount` implementations). Factory mein caller naam ya key bhej kar ek naya banaya hua object maangta hai. Dono interfaces use karte hain, par ek behavior swap karta hai aur doosra object creation ko centralize karta hai.
:::

:::qa
"vegg" jaisa typo veg kyun return karta hai, aur kya factory seedhe new se tez hai?
---
Kyunki `make` sirf `"egg".equals(name)` check karta hai aur baaki sab ko `new VegThali()` par bhej deta hai, isliye `"vegg"` bina error ke `veg` return karta hai jab tak aap strict validation na lagayein. Factory seedhe `new` se tez ya sasti nahi hai—yeh wahi ek plate object banati hai aur callers ko concrete class names se alag rakhne ke liye ek extra method call karti hai.
:::
