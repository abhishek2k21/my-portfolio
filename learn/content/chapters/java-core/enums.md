---
title: Enums
slug: enums
section: java-core
description: Enum ek band list hai, har naam ka ek object hota hai, aur us object pe aap field rakh sakte ho.
tags: [enum, constants]
template: concept
---

## Why it matters

Meal type ko string `"lunch"` rakho to `"Lunch"` aur `"lnch"` dono compile ho jaate hain. `int` code 1 ya 2 log mein naam nahi dikhata. Enum band list hai, isliye sirf `LUNCH` aur `DINNER` compile hote hain. Interviewer `valueOf`, `ordinal`, aur constant pe field poochta hai. Asli job mein card pe meal wahi naam hota hai jo aapne list kiya.

## Definition

Enum ek class hai jiske objects ki list pehle se band hoti hai. Aap naam likhte ho, Java har naam ka ek object banati hai, aur aap `new` se naya object nahi jod sakte. English mein is type ko enum kehte hain. Chhota example: `Day.TUE` print karta hai `TUE`, aur `ordinal` 1 hai kyunki `MON` 0 pe hai.

## How it works

### Naam hi objects hain

`enum Day { MON, TUE }` do objects banata hai. `Day today = Day.TUE` unme se ek object hai. `println` naam print karta hai. Enum ka `toString` wahi naam hota hai. `ordinal` list mein position hai. Counting 0 se hoti hai. `valueOf("MON")` exact naam ko constant mein badalta hai. `"mon"` `IllegalArgumentException` throw karta hai. Woh call program mein nahi chalti. `ordinal` ko saved id mat banao. Aage naya constant jodoge to baad wale ordinal badal jaate hain. Jo number aapne file mein rakha, uska matlab badal jaata hai. Naam rakho. Ya woh field rakho jo aap khud set karte ho.

Enums pe `==` safe hai. `TUE` sirf ek object hai. `equals` bhi chalta hai. Yahan `==` behtar hai. Strings aur cards ke liye `equals` behtar tha. Yahan objects hi constants hain. Do baar `new` nahi hota.

### Har naam pe field

`enum Meal { LUNCH(40), DINNER(50); ... }` constructor ko number deta hai. Constructor `main` ke liye nahi hai. Aap `new Meal` nahi likh sakte. Field `price` `final` hai. `Meal.LUNCH.price()` 40 deta hai. Yahi tareeka hai data constant ke saath rakhne ka. Alag array ki zaroorat nahi. Alag array purani pad sakti hai.

Enum pe `switch` conditionals wale chapter ka classic form ho sakta hai. Jo arrow form value return karta hai, woh baad ka chapter hai. Abhi use mat karo. Classic form mein `break` ab bhi maayne rakhta hai. Neeche ke programs constant aur price print karte hain. Unme switch nahi hai. Isliye fall-through ki galti nahi hoti.

Enums interface implement kar sakte hain. Woh doosri class extend nahi kar sakte. Woh pehle se `Enum` extend karte hain. Wahi parent hai. `name` aur `ordinal` usi se aate hain. Aap khud `extends Enum` nahi likhte. `name()` method wahi text deti hai jo print dikhata hai. Use log mein rakho. Position ko database ki key mat banao. Aage constant aane pe purani key ka matlab badal jaata hai.

| | enum | int code | String |
| --- | --- | --- | --- |
| Kya hai | Objects ka fixed set | Number jiski range ki ummeed hai | Khula text |
| Syntax | `Day.TUE` | `int day = 2` | `"tue"` |
| Kab use karo | Band list | Wire format jo aap document karo | Khula text, jaise naam |
| Speed ya memory | Har constant ek object | Primitive | String jo galat likhi ja sake |
| Common pitfall | `ordinal` ko id rakhna | Log mein naam nahi | `"Lunch"` `"lunch"` nahi hai |

Band list ke liye enum lo. Insaan ka naam string rehta hai. Int code sirf boundary pe convert hota hai. Program ke andar number mat ghumao.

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

`today` `Day.TUE` hai. Pehli line `TUE` print karti hai. Print number nahi hai. `toString` naam hai. `TUE` doosra constant hai. `MON` 0 pe hai. Isliye `ordinal` 1 hai. `valueOf("MON")` exact spelling chahta hai. Result `MON` hai. Baad mein aage `SUN` jodoge to `TUE` ka ordinal badal jaayega. Isliye ordinal store nahi karte. Naam store karo.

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

Constructor har constant ke liye ek baar chalta hai. Woh tab chalta hai jab enum class load hoti hai. `main` mein `LUNCH` likhne pe nahi. `LUNCH` 40 rakhta hai. `DINNER` 50 rakhta hai. Teesra meal nahi hai. Jo method `Meal` le, use galti se string nahi de sakte. Compiler rok deta hai. Keemat constant pe hai. Doosri list mein nahi, jo purani pad jaaye.

Khud try karo. `Day.valueOf("TUE").ordinal()` call hota hai. Number kya hai?

:::answer
1. valueOf TUE constant deta hai. TUE doosra naam hai, isliye ordinal 1 hai. MON 0 hai. Number position hai, keemat nahi. Ise din ki identity mat banao.
:::

## Common mistakes

- Parameter `Day` hona chahiye aur aap string `"TUE"` de dete ho.
- File mein `ordinal` rakhna. Constants ka order badalne se number badal jata hai.
- Galat case se `valueOf`. Naam letter-letter milna chahiye.
- `new Meal(10)` se constructor call karna. Enum constructors `main` ke liye nahi hain.
- Enum naam ko haath se string se compare karna. Constants ko `==` se compare karo.
- Field hone pe semicolon bhoolna. Constants khatam, phir field.

## Summary

- **Fixed objects.** Aap naam likhte ho. Java har naam ka ek object banati hai.
- **Print.** `toString` naam hai. `TUE` `TUE` print karta hai.
- **ordinal.** 0 se position. Ise saved id mat banao.
- **valueOf.** Exact naam se constant milta hai. Galat text throw karta hai.
- **Fields.** `LUNCH(40)` us constant pe keemat rakhta hai.

Aage class doosri class ke andar baith sakti hai. Inner class outer fields dekhti hai. Anonymous class lambda se theek pehle ka kadam hai.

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
String koi bhi spelling le leti hai. "Lunch" aur "lunch" alag hain. Dono compile hote hain. Enum parameter sirf woh constants leta hai jo aapne list kiye. Typo compile error hai. println naam dikhata hai, isliye log padha jaata hai. Int code chhota hai aur usme naam nahi hota. Program ke andar band list ke liye enum lo. Wire code ko boundary pe convert karo, agar zaroori ho.
:::

:::qa
Kya enum constants pe == safe hai?
---
Haan. Har naam ek object hai. Java ne use banaya. Day.TUE == Day.TUE true hai. Same id wale do cards == nahi the, kyunki aapne new do baar kiya. Enum ke liye new nahi chalta. equals bhi chalta hai. Enums ke liye == lo. Strings aur apni value types ke liye equals lo.
:::

:::qa
ordinal store kyun nahi?
---
ordinal source mein position hai. Counting 0 se hoti hai. MON ke aage naya constant jodoge to baad wale ordinal badal jaate hain. File jisne 1 ko TUE rakha, ab doosra din ho sakta hai. Naam rakho. Ya woh field rakho jo aapne di, jaise meal ki keemat. valueOf naam wapas padhta hai. Ordinal nahi padhta.
:::

:::qa
Enum pe field kaise kaam karti hai?
---
Constants constructor ko arguments de sakte hain. LUNCH(40) aur DINNER(50) yahi hain. Constructor final field assign karta hai. price() woh field return karta hai. Constructor har constant ke liye ek baar chalta hai, jab class load hoti hai. Jab aap main mein LUNCH likhte ho tab nahi. main se new Meal nahi chalta breakfast jodne ko. Fields aur methods ke pehle constant list ke baad semicolon zaroori hai.
:::

:::qa
Enum kya extend karta hai?
---
Woh Enum extend karta hai. Isliye name aur ordinal hain. Aap woh extends khud nahi likhte. Enum doosri class extend nahi kar sakta. Interfaces implement kar sakta hai. Baad ka switch chapter enum se value return karega, bina fall-through ke. Yeh chapter constant aur price print karta hai. Classic switch, agar use karo, ab bhi break maangta hai.
:::
