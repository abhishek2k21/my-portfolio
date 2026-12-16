---
title: "Design patterns"
slug: design-patterns
section: java-core
description: "Design pattern ordinary classes ke shape ka naam hai. Yeh library nahi hai."
tags: ["pattern", "strategy", "builder"]
code: java
template: concept
---

## Why it matters

Discount agar ek hi method ke andar likha ho, to naya rule aate hi poora method kholna padta hai. Caller rule ko swap nahi kar sakta, kyunki rule aur price ek hi jagah atke hote hain. Design pattern ordinary classes ke shape ka naam hai, isliye interview mein do log bina library ke ek hi shape pe point karte hain. Asli job mein checkout ek price call rakhta hai aur discount object badalta hai, aur label ke fields ek ek karke bharte hain. Eager Singleton ka shared object tests ko ek hi state dikhata hai, isliye us shape ki keemat bhi isi page pe hai.

## Definition

Design pattern ordinary classes ke ek shape ka naam hai. Yeh library nahi hai, aur yeh koi naya keyword bhi nahi hai. English mein is idea ko design pattern kehte hain. Class, interface, aur method aap pehle se jaante ho. Pattern sirf yeh batata hai ki woh pieces kis tarah baithe hain, aur naam se interview wahi shape pe point kar sakta hai.

Chhota example: price `100` hai, aur rule `15` ghataata hai. Rule ki apni class hai, `FlatDiscount`. Doosri class, `NoDiscount`, `100` wapas karti hai. Caller interface pakadta hai aur `apply` call karta hai. Is shape ka naam Strategy hai. Naam hi poora idea hai.

## How it works

### Strategy rule ko object banata hai

Price method ke andar `if` ki chain ho, to har naya discount usi method ko badlega. Flat ho to `15` ghatao. Koi rule na ho to price wapas do. Teesra rule aaya to teesra `if` usi body mein jaayega. Caller ko body padhna padega, kyunki rule aur call ek jagah hain. Swap ka matlab purani line kaatna hai. Strategy rule ko alag object mein rakhta hai, taaki woh kaatna band ho.

`Discount` interface `apply` kehta hai. `apply` ek `int` leta hai aur `int` deta hai. `FlatDiscount` price mein se `15` ghataata hai. `NoDiscount` wahi price lautata hai. `main` ke paas `Discount` ka reference hota hai. Concrete class sirf `new` wali line pe dikhti hai. Uske baad call hamesha `apply` rehti hai. Reference badlo, method mat badlo. Interface isliye hai kyunki `main` agar `FlatDiscount` ke type pe atka rahe, to `NoDiscount` pass karte hi compile ruk jaaye. Virtual call ek chhoti call hai. Yeh galat `if` chain se sasta padta hai. Har rule ek chhota object hai.

### Builder fields ko naam ke saath bharta hai

Constructor `size` aur `cheese` ek saath leta hai. Do fields pe yeh padhna aasan hai. Fields badhen to call site pe sirf position dikhti hai, aur kaun sa argument size hai yeh yaad rakhna padta hai. Builder har field ka method rakhta hai. Method `this` return karta hai, taaki agla call usi object pe lage. `build` aakhir mein finished `String` deta hai: `size`, ek space, phir `cheese`.

Jab tak `build` na ho, haath mein builder hai, label nahi. Isliye adhoora result call site se bahar nahi nikalta. Setter ka naam call pe likha hota hai, isliye `size("medium")` padhte hi field pata chalti hai. Call ka order join ka order nahi hai. `cheese` pehle ho aur `size` baad mein, tab bhi `build` pehle size likhta hai, kyunki fields store ho chuki hoti hain. Builder khud print nahi hota. Do fields ke liye constructor bhi chalta. Builder tab lo jab har field ka naam call pe dikhna ho. Ek field pe builder likhna sirf naam chipkaana hai.

### Eager Singleton ek shared object hai

Eager Singleton ek shared object hai jo class load pe banta hai, aur yeh ek hidden global hai jo tests ko state share karwata hai. Class load ka matlab hai JVM class ko pehli baar use karte waqt memory mein laata hai. Eager ka matlab instance usi waqt ban jaata hai, pehli call ka intezaar nahi karta. Aksar yeh `static` field mein `new` hota hai. Har caller ko wahi object milta hai.

Hidden global ka matlab hai koi bhi method us object ko bina parameter ke chhoo sakta hai. Test A field badalta hai. Test B wahi object padhta hai, isliye pehli value doosre test ko dikhti hai. Memory chhoti hai, kyunki object ek hai, aur woh tab bhi banta hai jab is run mein koi use na kare. Speed yahan sawal nahi. Sawal shared state hai. Is page pe Singleton ka program nahi hai. Naye code mein object parameter se pass karo. Ek shared object tab lo jab problem sach mein ek instance maange, aur jab tests us state ko reset karte hon.

Do aur naam is page pe code ke bina hain. Factory ek method hai jo yeh chhupata hai kaun si concrete class bani, aur caller ko ready object de deta hai. Observer un objects ko khabar deta hai jo pehle se jude hue hain, jab source ki value badalti hai.

| | Strategy | Builder | Eager Singleton |
| --- | --- | --- | --- |
| Kya hai | Rule alag object mein, call wahi rehti hai | Fields steps mein bharti hain, `build` result deta hai | Ek shared object, class load pe bana |
| Syntax | `Discount` aur `apply` | `size`, `cheese`, phir `build` | `static` field, class load pe `new` |
| Kab use karo | Rule badle, price wala method na badle | Call site pe har field ka naam dikhe | Sach mein ek instance ho, aur tests reset jaante hon |
| Speed ya memory | Ek chhoti virtual call, ek object per rule | Chhota builder, `build` ke baad chhoot sakta hai | Ek object, chahe is run mein kaam na aaye |
| Common pitfall | Concrete class pe atak jaana, swap khatam | `build` bhoolna, ya call order ko join order samajhna | Tests ek hi state dekhte hain |

Kaun sa chunoon? Rule badalta ho to Strategy, kyunki call `apply` rehti hai aur object swap hota hai, aur fields ko naam ke saath bharna ho to Builder. Eager Singleton mat chuno jab tests ko alag state chahiye, kyunki woh hidden global hai.

## Example

Price `100` hai. Output se pehle guess karo: pehli line `FlatDiscount` kya degi, aur doosri line `NoDiscount` kya degi?

```java PriceRule.java run
public class PriceRule {
    public static void main(String[] args) {
        // price 100, flat subtracts 15, none returns 100
        Discount flat = new FlatDiscount();
        Discount none = new NoDiscount();
        System.out.println(flat.apply(100));
        System.out.println(none.apply(100));
    }
}

interface Discount {
    int apply(int price);
}

class FlatDiscount implements Discount {
    public int apply(int price) {
        return price - 15;
    }
}

class NoDiscount implements Discount {
    public int apply(int price) {
        return price;
    }
}
```

**Expected output**

```output
85
100
```

`flat` `FlatDiscount` hai. `apply(100)` `100 - 15` karta hai, isliye pehli line `85` hai. `none` doosra object hai. `NoDiscount` price wapas karta hai, isliye doosri line `100` hai. `main` ke andar minus nahi hai. Minus `FlatDiscount` ke andar hai. Reference badalne se rule badalta hai. Dono calls ek hi price pe hain, taaki farak sirf object ka dikhe.

Doosra program size aur cheese rakhta hai. Output se pehle guess karo: `build` kaun se do words jodega?

```java DeskLabel.java run
public class DeskLabel {
    public static void main(String[] args) {
        // builder stores size and cheese, then joins the two words
        String line = new LabelBuilder().size("medium").cheese("cheese").build();
        System.out.println(line);
    }
}

class LabelBuilder {
    private String size;
    private String cheese;

    LabelBuilder size(String size) {
        this.size = size;
        return this;
    }

    LabelBuilder cheese(String cheese) {
        this.cheese = cheese;
        return this;
    }

    String build() {
        return size + " " + cheese;
    }
}
```

**Expected output**

```output
medium cheese
```

`size` word `medium` store karta hai aur builder wapas deta hai. `cheese` word `cheese` store karta hai. `build` unhe ek space se jodta hai. Print `medium cheese` hai. Builder khud print nahi hua. `line` woh `String` hai jo `build` ne diya. `this.size = size` field ko parameter se bharta hai. Yahi `this` wala chapter pehle aa chuka hai. Yahan woh setter ko chain karne deta hai.

Khud try karo. `new LabelBuilder().cheese("cheese").size("medium").build()` kya print karega?

:::answer
Print `medium cheese` hi hai. `cheese` pehle call hota hai aur `size` baad mein, par `build` hamesha pehle size likhta hai, phir space, phir cheese. Call ka order join ka order nahi hai. Fields store ho chuki hoti hain. `build` bhool jaoge to haath mein builder rahega, finished string nahi.
:::

## Common mistakes

- Pattern ko library samajhna aur koi jar dhoondhna. Shape ordinary classes se banta hai.
- Rule badalta ho aur phir bhi price method mein `if` ki chain badhate jaana.
- Builder pe `build` bhoolna, aur builder ko hi finished label samajh lena.
- Eager Singleton isliye lagana kyunki naam bada hai, phir tests ek state share karte hain.
- Factory ya Observer ka code is page pe dhoondhna. Yahan unka sirf ek ek sentence hai.

## Summary

- **Named shape.** Design pattern ordinary classes ka naam hai, library ka jar nahi, aur naam se shape point hoti hai.
- **Strategy.** Rule alag object hai, call `apply` rehti hai, aur `100` pe flat `85` deta hai aur none `100`.
- **Builder.** `size` aur `cheese` alag methods mein store hote hain, aur `build` `medium cheese` jodta hai.
- **Eager Singleton.** Ek shared object class load pe banta hai, aur yeh hidden global tests ki state jod deta hai.
- **Do naam.** Factory concrete class chhupata hai, aur Observer jude hue objects ko value badalne pe khabar deta hai.

Agla chapter Java 8 se 21 hai, jahan har tool us release pe dikhega jisne use add kiya.

## Practice

1. Price `100` hai. Pehle `FlatDiscount` chalta hai, phir `NoDiscount`. Dono lines kya print hoti hain, aur minus kahan likha hai?

:::answer
Pehli line `85` hai, kyunki `FlatDiscount` `15` ghataata hai. Doosri line `100` hai, kyunki `NoDiscount` price wapas karta hai. Minus `main` mein nahi hai. Woh `FlatDiscount.apply` ke andar hai. `main` sirf interface pe `apply` call karta hai, isliye doosra object swap ho sakta hai.
:::

2. Do tests ek eager Singleton share karte hain. Pehla test ek field badalta hai. Doosra test wahi field padhta hai. Doosre test ko kaun si value milti hai, aur wajah kya hai?

:::answer
Doosre test ko pehle test wali value milti hai. Eager Singleton ek hi object class load pe banata hai, aur dono tests usi pe point karte hain. Yeh hidden global hai, isliye parameter alag na ho to state alag nahi rehti. Alag state chahiye to har test ko apna object do, shared field mat do.
:::

## Interview Q&A

:::qa
Design pattern library hai ya ordinary classes ka shape?
---
Design pattern ordinary classes ke shape ka naam hai. Yeh jar nahi hai aur koi naya keyword nahi hai. Class, interface, aur method pehle se hain. Naam isliye hai taaki do log interview mein ek hi shape pe point kar saken. Strategy us naam ka ek shape hai: rule object hai, aur call apply rehti hai.
:::

:::qa
Strategy mein kya swap hota hai, aur price wala method kyun nahi badalta?
---
Swap Discount ka reference hota hai. FlatDiscount apply pe 15 ghataata hai, aur NoDiscount price wapas karta hai. main dono ko Discount samajhta hai, isliye apply ki line wahi rehti hai. Agar main concrete class pe atka ho, to doosra rule pass karte hi compile ruk jaaye. Interface woh slot hai jisme naya rule baithta hai.
:::

:::qa
Builder constructor se alag kya karta hai?
---
Constructor saare arguments ek saath leta hai, aur call site pe sirf position dikhti hai. Builder har field ka method rakhta hai, this return karta hai, aur build finished value deta hai. Is page pe build size, space, aur cheese jodta hai. Setter ka call order join ka order nahi hai. build bhoolne pe haath mein builder rehta hai, string nahi.
:::

:::qa
Eager Singleton tests ko kya nuksaan deta hai?
---
Eager Singleton ek shared object hai jo class load pe banta hai. Yeh hidden global hai, isliye koi bhi method use bina parameter ke chhoo sakta hai. Test A field badalta hai to Test B wahi object padhta hai. Dono tests state share karte hain. Naye code mein object pass karna seedha hai, jab tak problem sach mein ek hi instance na maange.
:::
