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

Agar har screen apna `new` khud likhne lage, to ek naya meal type aane par har screen ko edit karna padega. Factory woh ek jagah hai jo naam dekhkar sahi class chunti hai, jabki builder aise objects ke liye hai jinke kai optional parts hon—taaki aapko constructor mein lambi `null` list na bhejni pade. Interviewer aksar poochta hai ki `new` kaun call karega, caller ya ek alag class. Asli job mein naya plate type sirf ek factory desk par add hota hai, har button handler mein nahi.

## Definition

Creational pattern `new` ko ek alag class mein rakhta hai, har caller mein bikhra hua nahi chhodta—English mein inhe creational patterns kehte hain. Factory ek naam lekar uske hisaab se class banati hai, jabki builder alag-alag calls se object ke parts set karke aakhir mein ek baar object return karta hai, taaki caller ko concrete class ka naam andar na likhna pade.

Chhota example: `"veg"` par `veg thali` milti hai, `"soup"` par `refused soup` print hota hai, aur bina sauce wale burger par `sesame bean none` dikhta hai.

## How it works

### Naam se class, caller se nahi

`MealPlate` interface `plate()` maangta hai, jismein `VegPlate` `"veg thali"` aur `EggPlate` `"egg thali"` return karta hai. `MealMaker.make` string check karta hai: `"egg"` par `new EggPlate()`, `"veg"` par `new VegPlate()`, aur kisi aur naam par `null` deta hai. `main` veg aur egg par seedha `plate()` call karta hai, lekin soup ke liye pehle `null` check karke `refused soup` print karta hai aur `plate()` nahi chalata.

Yeh alag-alag hissa jaan-bujh kar dikhaya gaya hai. Factory unknown naam par object nahi banati, balki `null` deti hai, aur `refused soup` shabd `main` print karta hai. Is `main` mein to check yaad rakha gaya hai, par agar koi doosra caller seedha `make("soup").plate()` likh de to woh `null` par method call karke crash kar jaayega. Production mein refusal factory ke andar hi handle karna behtar hota hai, aur yeh example `null` isliye dikhata hai taaki aap us risk ko samajh sakein.

Caller kabhi `VegPlate` ka naam nahi likhta, woh sirf `"veg"` pass karta hai. Kal ko `FishPlate` add karni ho to bas ek nayi class aur `make` mein ek branch badhegi—har screen par `new` nahi badlega. Yehi factory ka fayda hai: agar `new` har jagah bikhra ho, to har caller ko har class ka naam jaanna padega aur unknown naam ka check bhi har jagah likhna padega.

Comparison ke liye `==` ke bajaye `"egg".equals(kind)` use kiya gaya hai. Literal par `.equals` call karne se agar `kind` `null` bhi ho tab bhi code crash nahi hota aur `false` dekar `null` return kar deta hai.

### Optional part alag call hai

`BurgerStack` teen default fields se shuru hota hai: `bun` `"plain"`, `patty` `"missing"`, aur `sauce` `"none"`. `BurgerMaker` ek stack rakhta hai, aur `bun`, `patty`, aur `sauce` setters field set karke `this` return karte hain taaki calls chain ho sakein—aur `build()` bina copy banaye wahi stack return kar deta hai.

Pehla order `bun("sesame").patty("bean").sauce("mint").build()` chain karta hai, jisse `describe()` `sesame bean mint` print karta hai. Doosra order `sauce` call skip kar deta hai, isliye woh field default `"none"` par rehta hai aur `sesame bean none` print hota hai. Sauce missing hone par exception nahi aata kyunki sauce optional hai aur uska default dikhta hai, jabki zaroori field `patty` ka default `"missing"` rakha gaya hai taaki bhool turant dikh jaaye (sample mein dono burgers par `patty` set hai, isliye `missing` print nahi hota).

Kyunki `build()` andar ka wahi `BurgerStack` reference return karta hai, agar `build()` ke baad usi maker par dubara `sauce` set kiya jaaye to pehle return ho chuka burger bhi badal jaayega. Yahan dono orders ke liye do alag `new BurgerMaker()` banaye gaye hain, isliye dono stacks alag hain—par ek hi maker par do baar `build()` call karne par wahi object dobara milega.

Builder tab kaam aata hai jab object mein kai parts hon aur kuch optional hon; agar sirf ek zaroori field ho aur koi option na ho, to seedha constructor zyada saaf rehta hai. Factory tab kaam aati hai jab naam ke hisaab se poori class badalni ho—builder class nahi badalta, woh sirf ek hi class ke fields bharta hai.

### Null aur none alag jawab hain

Soup ke liye `null` ka matlab hai koi object bana hi nahi, jabki sauce ke liye `"none"` ka matlab hai object bana aur us optional part ko default value mili. Dono ke liye ek hi cheez mat use karo: `null` par `plate()` call karne se crash hota hai, jabki `"none"` ek normal string hai jise `describe()` aaram se print kar sakta hai. Interview mein saaf kaho: unknown type refuse hota hai, aur missing optional part ko ek default naam milta hai.

Factory ki mapping ek jagah rehti hai aur builder ka default ek jagah. Caller kahin bhi seedha `new VegPlate()` ya `burger.sauce = "none"` nahi likhta—sab `make` aur setters ke through hota hai, isliye rule badalne par sirf ek file khulni padti hai.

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
