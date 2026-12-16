---
title: "Factory aur builder"
slug: creational-patterns
section: lld
description: "Desk veg thali ya egg thali deta hai, aur soup ko refused kehta hai. Bina sauce ke burger none print karta hai."
tags: ["factory", "builder", "creational"]
code: java
template: concept
---

## Why it matters

Har screen apna `new` likhe, to naya meal type har screen ko edit karwata hai. Factory woh ek jagah hai jo naam se class chunti hai. Builder us object ke liye hai jiske kai optional parts hon, taaki constructor mein lambi null list na bhejni pade. Interviewer poochta hai kaun `new` karta hai, caller ya ek class. Asli job mein naya plate type ek desk pe judta hai, har button ke handler pe nahi.

## Definition

Creational pattern `new` ko ek class mein rakhta hai, har caller mein nahi. English term creational pattern hai. Factory ek naam leta hai aur us naam ki class banata hai. Builder parts ko alag-alag calls se set karta hai, phir ek baar object deta hai. Caller class ka naam andar nahi likhta.

Chhota example: naam `veg` `veg thali` deta hai. Naam `soup` `refused soup` deta hai. Sauce ke bina burger `sesame bean none` print karta hai.

## How it works

### Naam se class, caller se nahi

`MealPlate` interface `plate()` maangta hai. `VegPlate` `veg thali` return karta hai. `EggPlate` `egg thali` return karta hai. `MealMaker.make` string dekhta hai. `"egg"` pe `new EggPlate()` hai. `"veg"` pe `new VegPlate()` hai. Baaki naam pe `null` hai. `main` veg aur egg pe `plate()` call karta hai. Soup pe woh pehle `null` check karta hai. `null` ho to print `refused soup` hai, `plate()` nahi.

Yeh split jaan-bujh kar dikhta hai. Factory unknown naam pe object nahi banati. Woh `null` deti hai. Shabd `refused soup` `main` likhta hai, factory nahi. Ek hi `main` yeh yaad rakhta hai. Doosra caller jo seedha `make("soup").plate()` likhe, `null` pe method call karega aur crash karega. Isliye refusal factory ke return mein hona behtar shape hai, lekin yeh file `null` dikhati hai taaki aap woh risk dekho. Print phir bhi `refused soup` hai, kyunki yeh `main` check bhoolta nahi.

Caller `VegPlate` ka naam nahi likhta. Woh `"veg"` likhta hai. Nayi plate, jaise `FishPlate`, `make` ke andar ek branch hai aur ek nayi class hai. Har screen ka `new` nahi badalta. Yahi factory ki wajah hai. `new` bikhra ho to har caller ko class ka naam pata hona chahiye, aur unknown naam ka refusal har caller ko khud likhna chahiye.

`equals` naam pe hai, `==` nahi. `"egg".equals(kind)` tab bhi safe rehta hai jab `kind` null ho, lekin yahan call `kind` pe nahi, literal pe hai: `"egg".equals(kind)`. Null kind `false` hai aur `null` return hota hai. Sample null kind nahi bhejta.

### Optional part alag call hai

`BurgerStack` teen fields se shuru hota hai: `bun` `plain`, `patty` `missing`, `sauce` `none`. `BurgerMaker` ek stack rakhta hai. `bun`, `patty`, aur `sauce` field set karke `this` return karte hain, isliye calls jud sakti hain. `build` wahi stack return karta hai. Woh copy nahi banata.

Poora order `bun("sesame").patty("bean").sauce("mint").build()` hai. `describe` `sesame bean mint` hai. Doosra order sauce call chhod deta hai. Field default `none` rehta hai. Print `sesame bean none` hai. Sauce gayab hone pe throw nahi hota. Design ne sauce ko optional kaha, isliye default dikhta hai. Zaroori part, jaise patty, default `missing` rakhta hai taaki bhool dikhe. Sample dono burgers pe patty set karta hai, isliye `missing` print nahi hota.

`build` ke baad wahi object bahar hai. Agar koi `sauce` ko `build` ke baad phir set kare, pehle se return ho chuka burger bhi badal jaayega, kyunki reference ek hai. Sample aisa nahi karta. Do orders do `new BurgerMaker()` hain, isliye do stacks hain. Ek maker ko doosri baar `build` karoge to wahi object dobara milega.

Builder tab kaam aata hai jab parts kai hon aur kuch optional hon. Ek hi zaroori field ho, aur koi option na ho, to seedha constructor saaf hai. Builder us case mein calls ki line lamba kar deta hai aur default chhupa deta hai. Factory tab kaam aati hai jab class hi naam se badle. Builder class nahi badalta. Woh ek hi class ke fields bharta hai.

### Null aur none alag jawab hain

Soup ka `null` ka matlab hai class bani hi nahi. Sauce ka `none` ka matlab hai object bana, aur woh part default pe hai. Dono ko ek shabd mat do. `null` pe `plate()` crash hai. `none` ek normal string hai jo `describe` chhaap sakta hai. Interview mein bolo: unknown type refuse hota hai, missing optional part naam leta hai.

Factory ki mapping ek jagah hai. Builder ka default ek jagah hai. Caller dono mein `new VegPlate` ya `burger.sauce = "none"` seedha nahi likhta. Pehla `make` se hota hai. Doosra setter se hota hai. Isse rule badalne pe ek file khulti hai.

| | Factory | Builder |
| --- | --- | --- |
| Kya hai | Naam se class chunti hai | Ek class ke parts call se set hote hain |
| Syntax | `MealMaker.make("veg")` | `bun(...).patty(...).build()` |
| Kab use karo | Type ka set naam se band ho | Kai parts hon, kuch optional hon |
| Speed ya memory | Ek `new`, ek branch | Ek object, har setter ek field |
| Common pitfall | Unknown pe `null`, doosra caller crash | `build` ke baad wahi object badal jaaye |

Naam class badalta ho to factory chuno. Ek hi class ke optional parts hon to builder chuno. Dono ek saath tab jab meal ka type bhi naam se aaye aur us type ke andar kai optional parts hon.

## Example

Caller `veg`, `egg`, aur `soup` maangta hai. Teeno lines kya hongi? Output se pehle guess karo.

```java MealDesk.java run
interface MealPlate {
    String plate();
}

class VegPlate implements MealPlate {
    public String plate() {
        return "veg thali";
    }
}

class EggPlate implements MealPlate {
    public String plate() {
        return "egg thali";
    }
}

class MealMaker {
    static MealPlate make(String kind) {
        if ("egg".equals(kind)) {
            return new EggPlate();
        }
        if ("veg".equals(kind)) {
            return new VegPlate();
        }
        return null;
    }
}

public class MealDesk {
    public static void main(String[] args) {
        // Factory picks the class. An unknown kind is refused.
        System.out.println(MealMaker.make("veg").plate());
        System.out.println(MealMaker.make("egg").plate());
        MealPlate missing = MealMaker.make("soup");
        System.out.println(missing == null ? "refused soup" : missing.plate());
    }
}
```

**Expected output**

```output
veg thali
egg thali
refused soup
```

`"veg"` `VegPlate` hai, `plate()` `veg thali` hai. `"egg"` `EggPlate` hai, `egg thali` hai. `"soup"` kisi branch mein nahi hai, factory `null` deti hai. `main` `null` dekhta hai aur `refused soup` print karta hai. `plate()` us teesri line pe chalta hi nahi.

Ab do burgers. Ek mein sauce `mint` hai. Doosre mein sauce call nahi hai. Dono `describe` lines kya hongi? Output se pehle guess karo.

```java BurgerOrder.java run
class BurgerStack {
    String bun = "plain";
    String patty = "missing";
    String sauce = "none";

    String describe() {
        return bun + " " + patty + " " + sauce;
    }
}

class BurgerMaker {
    private final BurgerStack burger = new BurgerStack();

    BurgerMaker bun(String bun) {
        burger.bun = bun;
        return this;
    }

    BurgerMaker patty(String patty) {
        burger.patty = patty;
        return this;
    }

    BurgerMaker sauce(String sauce) {
        burger.sauce = sauce;
        return this;
    }

    BurgerStack build() {
        return burger;
    }
}

public class BurgerOrder {
    public static void main(String[] args) {
        // Builder sets parts one call at a time. A skipped sauce stays none.
        BurgerStack full = new BurgerMaker().bun("sesame").patty("bean").sauce("mint").build();
        BurgerStack bare = new BurgerMaker().bun("sesame").patty("bean").build();
        System.out.println(full.describe());
        System.out.println(bare.describe());
    }
}
```

**Expected output**

```output
sesame bean mint
sesame bean none
```

Pehla maker teen fields set karta hai. `describe` unhe space se jodta hai: `sesame bean mint`. Doosra maker sauce nahi chhuta. Field wahi rehti hai jo class pe likhi hai, `none`. Print `sesame bean none` hai. Dono lines alag makers se aati hain, ek shared burger se nahi.

Khud try karo. `new BurgerMaker().patty("bean").build().describe()` kya hai?

:::answer
`plain bean none`. `bun` call nahi hui, isliye default `plain` rehta hai. `patty` `bean` hai. `sauce` call nahi hui, isliye `none` rehta hai. `describe` teen fields ko space se jodta hai. Throw nahi hota.
:::

## Common mistakes

- Har screen ko `new VegPlate` ya `new EggPlate` likhne dena.
- Builder tab use karna jab ek zaroori field ho aur koi optional part na ho.
- Optional sauce pe throw karna. Sample `none` print karta hai.
- `make("soup")` ka `null` bhool kar `plate()` call karna. Yeh `main` pehle null check karta hai.
- `build` ke baad usi maker pe field badalna. Return hua object wahi stack hai, copy nahi.

## Summary

- **Factory.** `make` naam se class chunta hai. Caller `VegPlate` khud `new` nahi karta.
- **Teen lines.** `veg thali`, `egg thali`, aur `refused soup`. Teesri line `main` likhta hai, kyunki factory `null` deti hai.
- **Builder.** Parts alag calls se set hote hain. Chhoda hua sauce `none` rehta hai.
- **Do burgers.** `sesame bean mint` poora hai. `sesame bean none` ne sauce call chhod diya.
- **Alag jawab.** Unknown type `null` hai. Missing optional part ek default string hai.

Agla chapter Adapter aur decorator hai, jahan purani class ko edit kiye bina naya call judta hai.

## Practice

1. `MealMaker.make("soup")` object kya deta hai, aur `refused soup` likhta kaun hai?

:::answer
Factory `null` deti hai. `"soup"` na `"egg"` hai na `"veg"`. `MealDesk` ka `main` `missing == null` dekhta hai aur `refused soup` print karta hai. Factory woh shabd return nahi karti. Doosra caller jo `null` pe `plate()` call kare, crash karega. Is file mein woh call nahi hai.
:::

2. Do `BurgerMaker` kyun hain? Ek maker pe pehle mint, phir bina sauce wala `build`, kya karega?

:::answer
Sample do makers isliye banata hai kyunki `build` wahi stack return karta hai jo maker ke andar hai. Ek maker pe `sauce("mint")` ke baad dubara `build` mint hi dikhayega, jab tak sauce field badal na jaaye. Naya `new BurgerMaker()` naya stack hai, jiska sauce ab bhi `none` hai. Isliye doosri line `sesame bean none` hai.
:::

## Interview Q&A

:::qa
Factory caller ke new se kaise alag hai?
---
Caller naam deta hai, jaise `"veg"` ya `"egg"`. `MealMaker.make` class chunta hai aur `new` wahi karta hai. Caller `VegPlate` ka naam nahi likhta. Nayi plate `make` ke andar ek branch hai, har screen ka edit nahi. Unknown naam `null` hai. Is file mein `main` us `null` ko `refused soup` bana kar print karta hai.
:::

:::qa
Builder kab factory se behtar tool hai?
---
Jab class ek hi ho aur parts kai hon, kuch optional. Sauce chhodne pe object phir bhi banta hai aur field `none` rehti hai. Factory tab hai jab naam se class badal jaaye, jaise veg plate aur egg plate. Builder `BurgerStack` ko doosri class nahi banata. Woh fields set karta hai. Ek hi zaroori field ho to seedha constructor kaafi hai.
:::

:::qa
none aur null ek sawal kyun nahi hain?
---
`null` ka matlab object bana hi nahi. `make("soup")` `null` deta hai, aur `plate()` us par crash karega. `none` burger ke sauce field ka default string hai. `describe` use chhaap sakta hai. `sesame bean none` ek normal line hai. Unknown type refuse hota hai. Missing optional part naam leta hai. Dono ko ek return mat banao.
:::

:::qa
build copy kyun nahi deta?
---
`BurgerMaker` ek `BurgerStack` rakhta hai aur setters usi ko likhte hain. `build` wahi reference return karta hai. `build` ke baad sauce badloge to pehle se pakda hua burger bhi badlega. Sample yeh nahi karta. Woh do alag `new BurgerMaker()` banata hai, isliye `sesame bean mint` aur `sesame bean none` do objects hain. Copy chahiye ho to `build` naya stack bhare. Yeh file woh copy nahi karti.
:::
