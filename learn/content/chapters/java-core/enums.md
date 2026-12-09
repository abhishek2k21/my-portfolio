---
title: Enums
slug: enums
section: java-core
description: Enum naam wale constants ka fixed set hai. Har constant ek object hai. Har naam pe field rakh sakte ho, jaise keemat.
tags: [enum, constants]
template: concept
---

## Why it matters

Meal type jo string `"lunch"` ho, `"Lunch"` ya `"lnch"` pe toot ti hai. `int` codes 1 aur 2 ke log mein naam nahi. Enum band list hai: `LUNCH` aur `DINNER`, aur kuch aur compile nahi hota. Interviewer `valueOf`, `ordinal`, aur constant pe field chahta hai. Asli job mein card pe meal woh naam hai jo aapne list ki, aur kuch nahi.

## Definition

Enum woh class hai jiske instances ka set fixed hai. Aap naam likhte ho. Language objects banati hai. Aap doosra `new` nahi kar sakte.

Mess board socho. Lunch aur dinner paint hain. Student string bhej kar breakfast nahi bana sakta. Woh do naam mein se ek ki taraf ishara karta hai.

Chhota example: `Day.TUE` `TUE` print karta hai, aur `ordinal` 1 hai kyunki `MON` 0 hai.

## How it works

### Naam hi objects hain

`enum Day { MON, TUE }` do objects banata hai. `Day today = Day.TUE` unme se ek hai. `println` naam print karta hai, kyunki enum ka `toString` naam hai. `ordinal` position hai, 0 se. `valueOf("MON")` exact naam ko constant mein badalta hai. `"mon"` `IllegalArgumentException` throw karta hai. Woh call nahi chalti. `ordinal` ko saved id mat banao. Aage constant jodoge to baad wale ordinal badal jaate hain. Naam rakho, ya field jo aap khud set karo.

Enums pe `==` safe hai. `TUE` ek hi hai. `equals` bhi chalta hai. Yahan `==` behtar hai, jo strings aur cards ki salah ka ulta hai. Objects hi constants hain.

### Har naam pe field

`enum Meal { LUNCH(40), DINNER(50); ... }` constructor ko value deta hai. Constructor `main` ke liye nahi hai. Field `price` `final` hai. `Meal.LUNCH.price()` 40 deta hai. Yahi tareeka hai code data le jaaye bina parallel array ke jo alag ho sake.

Enum pe `switch` conditionals wale chapter ka classic form ho sakta hai. Jo arrow form value return karta hai, woh baad ka chapter hai. Abhi use mat karo. Classic form mein `break` ab bhi maayne rakhta hai. Neeche ke programs constant aur price print karte hain, switch ke bina, isliye fall-through ki galti nahi.

Enums interface implement kar sakte hain. Woh class extend nahi kar sakte, kyunki woh pehle se `Enum` extend karte hain. Wahi parent hai jis se `name` aur `ordinal` aate hain. Aap khud `extends Enum` nahi likhte. `name()` method wahi text deti hai jo print dikhata hai. Use log mein rakho. Position ko database ki key mat banao, kyunki agli constant aane pe purani key ka matlab badal jaata hai.

| | enum | int code | String |
| --- | --- | --- | --- |
| Kya hai | Objects ka fixed set | Number jiski range ki ummeed hai | Khula text |
| Syntax | `Day.TUE` | `int day = 2` | `"tue"` |
| Kab use karo | Band list | Wire format jo aap document karo | Khula text, jaise naam |
| Speed ya memory | Har constant ek object | Primitive | String jo galat likhi ja sake |
| Common pitfall | `ordinal` ko id rakhna | Log mein naam nahi | `"Lunch"` `"lunch"` nahi hai |

Kaun sa chunoon? Band list enum hai. Insaan ka naam string rehta hai. Int code boundary pe convert hota hai, program ke andar ghumne wali cheez nahi.

## Example

Naam aur position. Teen lines guess karo.

```java DayNote.java run
public class DayNote {
    public static void main(String[] args) {
        // the name is the constant; ordinal is the position
        Day today = Day.TUE;
        System.out.println(today);
        System.out.println(today.ordinal());
        System.out.println(Day.valueOf("MON"));
    }
}

enum Day {
    MON, TUE
}
```

**Expected output**

```output
TUE
1
MON
```

`TUE` doosra constant hai, isliye `ordinal` 1 hai. `valueOf` exact naam chahta hai. Constant ki print naam hai, number nahi. Baad mein aage `SUN` jodoge to `TUE` ka ordinal badal jaayega. Isliye use store nahi karte.

Har meal ki keemat hai. Dono lines guess karo.

```java MessFee.java run
public class MessFee {
    public static void main(String[] args) {
        // the enum carries the number
        System.out.println(Meal.LUNCH.price());
        System.out.println(Meal.DINNER.price());
    }
}

enum Meal {
    LUNCH(40),
    DINNER(50);

    private final int price;

    Meal(int price) {
        this.price = price;
    }

    int price() {
        return price;
    }
}
```

**Expected output**

```output
40
50
```

Constructor har constant ke liye ek baar chalta hai, jab enum class load hoti hai. `LUNCH` 40 rakhta hai. `DINNER` 50. Teesra meal nahi hai. Jo method `Meal` le, use galti se string nahi de sakte. Keemat constant pe hai, doosri list mein nahi jo purani pad jaaye.

Khud try karo. `Day.valueOf("TUE").ordinal()` call hota hai. Number kya hai?

:::answer
1. valueOf TUE constant deta hai, aur TUE doosra naam hai, isliye ordinal 1 hai. MON 0 hai. Number position hai, keemat nahi. Ise din ki identity mat banao.
:::

## Common mistakes

- Parameter `Day` hona chahiye aur string `"TUE"` dena.
- File mein `ordinal` rakhna. Constants ka order badalne se number badal jata hai.
- Galat case se `valueOf`. Naam milna chahiye.
- `new Meal(10)` se constructor call karna. Enum constructors `main` ke liye nahi.
- Enum naam ko haath se string se compare karna. Constants ko `==` se compare karo.
- Field hone pe semicolon bhoolna. Constants khatam, phir field.

## Summary

- **Fixed objects.** Aap naam likhte ho. Language har ek ka ek object banati hai.
- **Print.** `toString` naam hai. `TUE` `TUE` print karta hai.
- **ordinal.** 0 se position. Ise saved id mat banao.
- **valueOf.** Exact naam se constant. Galat text throw karta hai.
- **Fields.** `LUNCH(40)` us constant pe keemat rakhta hai.

Aage class doosri class ke andar baith sakti hai. Inner wahi outer fields dekhti hai. Anonymous class lambda se theek pehle ka kadam hai.

## Practice

1. `Day` `MON`, phir `TUE` hai. `Day.TUE` aur `Day.TUE.ordinal()` kya print karte hain?

:::answer
TUE aur 1. Print constant ka naam hai. ordinal position hai, aur MON 0 pe hai. valueOf("TUE") wahi constant hai. valueOf("tue") throw karta hai aur nahi chalta.
:::

2. `Meal.LUNCH` `LUNCH(40)` se declare hua. `price()` kya return karta hai, aur kya `main` `new Meal(10)` call kar sakta hai?

:::answer
price 40 return karta hai. Constructor ne 40 us constant pe rakha jab enum load hua. main new se meal nahi bana sakta. Meals ka set wahi list hai jo aapne likhi. Dinner 50 rehta hai.
:::

## Interview Q&A

:::qa
String ki jagah enum kyun?
---
String koi bhi spelling le leti hai. "Lunch" aur "lunch" alag hain aur dono compile hote hain. Enum parameter sirf woh constants leta hai jo aapne list ki, aur typo compile error hai. println naam dikhata hai, isliye log padha jata hai. Int code chhota hai aur bina naam. Program ke andar band list ke liye enum. Wire code ko boundary pe convert karo agar zaroori ho.
:::

:::qa
Kya enum constants pe == safe hai?
---
Haan. Har naam ek object hai, language ne banaya. Day.TUE == Day.TUE true hai. Same id wale do cards == nahi the, kyunki aapne new do baar kiya. Enum ke liye new nahi chalta. equals bhi chalta hai. Enums ke liye ==. Strings aur apni value types ke liye equals.
:::

:::qa
ordinal store kyun nahi?
---
ordinal source mein position hai, 0 se. MON ke bagal aage constant jodoge to baad wale ordinal badal jaate hain. File jisne 1 ko TUE rakha, ab doosra din hai. Naam rakho, ya field jo aapne di, jaise meal ki keemat. valueOf naam wapas padhta hai. Ordinal nahi padhta.
:::

:::qa
Enum pe field kaise kaam karti hai?
---
Constants constructor ko arguments de sakte hain: LUNCH(40), DINNER(50). Constructor final field assign karta hai. price() woh field return karta hai. Constructor har constant ke liye ek baar chalta hai jab class load hoti hai, jab aap main mein LUNCH likhte ho tab nahi. main se new Meal nahi chalta breakfast jodne ko. Fields aur methods ke pehle constant list ke baad semicolon zaroori hai.
:::

:::qa
Enum kya extend karta hai?
---
Woh Enum extend karta hai, isliye name aur ordinal hain. Aap woh extends khud nahi likhte. Enum doosri class extend nahi kar sakta. Interfaces implement kar sakta hai. Baad ka switch chapter enum se value return karega bina fall-through ke. Yeh chapter constant aur price print karta hai. Classic switch, agar use karo, ab bhi break maangta hai.
:::
