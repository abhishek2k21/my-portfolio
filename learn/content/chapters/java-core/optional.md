---
title: Optional
slug: optional
section: java-core
description: Optional mein value ho bhi sakti hai aur nahi bhi, aur khali case handle kiye bina value use nahi karte.
tags: [optional, null, orelse]
template: concept
---

## Why it matters

Pehle gayab naam ko `null` se dikhaya jata tha, aur jab agli line us par koi method call karti thi to program us jagah se door crash hota tha jahan value khoi thi. `Optional` is kami ko ek aise box ki tarah dikhata hai jise aapko safely kholna padta hai. Interviewer aksar poochta hai ki `get()` call karna buri aadat kyun hai aur `orElseGet()` tab tak intezaar kyun karta hai jab tak zaroorat na ho. Asli job mein agar kisi student ka naam missing ho, to program crash hone ke bajaye `"guest"` print hona chahiye.

## Definition

`Optional<T>` ek aisa container hai jisme ya to ek non-null value hoti hai ya woh khali hota hai. Andar ki value use karne se pehle aapko khali case handle karna hota hai, jaise `orElse` ya `orElseGet` se. `Optional.of` `null` lene se turant mana karta hai, jabki `Optional.empty` missing value ko dikhata hai. Chhota example: `Optional.of("Meera").orElse("guest")` `"Meera"` deta hai, aur khali `Optional` `"guest"` deta hai.

## How it works

### Maujood aur gayab

`Optional.of("Meera")` mein `"Meera"` rakha hai, isliye `orElse("guest")` value dekh kar `"Meera"` return kar deta hai. Lekin dhyaan rahe ki `"guest"` argument ke roop mein `orElse` chalne se pehle hi ban jata hai—ek chhoti string ke liye yeh theek hai, par agar fallback koi database lookup ho to yeh bekaar ka kharch hai, jise `orElseGet` theek karta hai.

`Optional.empty()` mein kuch nahi hota, isliye `orElse("guest")` fallback return karta hai, aur `orElseGet(() -> "guest")` `Supplier` lambda ko sirf tabhi chalata hai jab box khali ho. Agar value pehle se maujood hai, to `orElseGet` lambda ko chhoota bhi nahi hai.

Khali `Optional` par `get()` call karne se `NoSuchElementException` throw hota hai, isliye humare examples mein `get()` use nahi hota. Agar aap `isPresent()` check karke `get()` likhte bhi ho, to aap wahi purana null check extra steps ke saath likh rahe ho. Jab fallback ek simple constant ho to `orElse` use karo, aur jab fallback banane mein koi kaam lagta ho to `orElseGet` lo.

### Optional kya nahi hai

`Optional` ko method ke return type ke liye banaya gaya hai ("shayad value mile ya na mile"), na ki class ke field ya method parameter ke liye. Agar koi field ya argument `Optional` type ka ho, to koi usme `null` bhi pass kar sakta hai, jisse missing dikhane ke do alag tareeke ban jaate hain. Isliye lookup se `Optional` return karo, use store mat karo aur na hi argument mein lo jab tak koi library majboor na kare.

`Optional.of(null)` turant `NullPointerException` throw karta hai, jo achhi baat hai kyunki bug das line baad ke bajaye wahin pakda jata hai. Wahin `Optional.ofNullable(null)` `null` ko `Optional.empty()` mein badal deta hai, jo purane code se aane wale `null` ko handle karne ke liye sahi hai.

`Optional<Optional<String>>` jaisi nesting mat banao—ise boundary par hi flatten kar do. Streams ka `findFirst()` bhi `Optional` return karta hai, aur wahan bhi yahi rule lagta hai ki khali case ko handle karo, bina soche `get()` mat chalao.

| | orElse | orElseGet | get |
| --- | --- | --- | --- |
| Kya hai | Fallback value | Fallback jo aap compute karo | Value, ya throw |
| Syntax | `orElse("guest")` | `orElseGet(() -> "guest")` | `get()` |
| Kab use karo | Sasta constant | Lookup jise aap skip kar sako | Naye code mein lagbhag kabhi nahi |
| Speed ya memory | Argument pehle banta hai | Supplier sirf khali pe chalta hai | Khali pe throw |
| Common pitfall | Mehnga fallback hamesha banana | Constant ke liye use karna jo pehle se hai | Khali pe call karna |

Jo shabd pehle se hai, woh `orElse` hai. Jo kaam skip ho sakta hai, woh `orElseGet` hai. Happy path se `get` hata do.

Optional pe `map` value badalta hai agar maujood ho. Khali ho to khali rehta hai. `filter` maujood value ko empty bana sakta hai. Yeh wahi shabd hain jo streams ke hain, ek element pe. Sample ko sirf `orElse` aur `orElseGet` chahiye.

## Example

Ek maujood naam aur ek khali dabba. Teen lines guess karo.

```java MissingName.java run
import java.util.Optional;

public class MissingName {
    public static void main(String[] args) {
        // empty stays empty until orElse
        System.out.println(Optional.of("Meera").orElse("guest"));
        Optional<String> missing = Optional.empty();
        System.out.println(missing.orElse("guest"));
        System.out.println(missing.orElseGet(() -> "guest"));
    }
}
```

**Expected output**

```output
Meera
guest
guest
```

Pehli line mein value hai. Guest fallback ignore hota hai. Print Meera hai. Doosri line khali hai. `orElse` guest return karta hai. Teesri line wahi khali dabba hai. Supplier chalta hai aur guest return karta hai. Agar dabbe mein Meera hota, `orElseGet` lambda call nahi karta. `get` is program mein nahi hai. Khali dabba throw karta, aur build fail hoti.

Maujood value pe supplier nahi chalta. Result andar ka naam hai.

```java PresentName.java run
import java.util.Optional;

public class PresentName {
    public static void main(String[] args) {
        // the supplier does not run when a value is present
        Optional<String> name = Optional.of("Meera");
        System.out.println(name.orElseGet(() -> "guest"));
    }
}
```

**Expected output**

```output
Meera
```

Dabbe mein Meera hai. Lambda call nahi hoti. Guest print nahi hota. Khali dabba hota to `orElseGet` guest deta. `get` yahan bhi nahi hai.

Khud try karo. `Optional.empty().orElse("guest")` aur `Optional.of("Meera").orElse("guest")`. Kaun guest print karta hai?

:::answer
Khali wala guest print karta hai. Jo Meera rakhta hai woh Meera print karta hai. orElse pehle andar dekhta hai. Fallback doosri choice hai, asli naam ki jagah nahi. of(null) alag bug hai: woh orElse se pehle throw karta hai.
:::

## Common mistakes

- Khali optional pe `get` call karke throw ko normal control flow maan lena.
- `orElse` ko mehnga lookup dena, jo value maujood hone pe bhi chalta hai.
- `Optional` ko field banana aur null optional ko ab bhi allow karna.
- `Optional.of(null)`, jo turant throw karta hai.
- Jis method ka type `Optional` hai usse null return karna.
- Ek khali dabbe ki jagah nested `Optional<Optional<String>>`.

## Summary

- **Dabba.** `Optional` maujood hai ya khali. Yeh chup null nahi hai.
- **of.** Asli naam `of` se andar jaati hai. Null wahan reject hota hai.
- **orElse.** Gayab naam guest ban jata hai. Maujood naam Meera rehti hai.
- **orElseGet.** Supplier tab chalta hai jab dabba khali ho.
- **get.** Khali dabba throw karta hai. Padhne ka tareeka `get` mat banao.

Aage tareekh aur waqt `LocalDate` aur `LocalTime` hain. Woh `of` se bante hain, us machine ki ghadi se nahi jo test chalati hai.

## Practice

1. `Optional.of("Meera").orElse("guest")` aur `Optional.empty().orElse("guest")`. Dono results kya hain?

:::answer
Meera, phir guest. Pehle dabbe mein value hai, isliye fallback use nahi hota. Doosra dabba khali hai, isliye orElse guest return karta hai. Koi call throw nahi karti. Khali dabbe pe get NoSuchElementException throw karta, aur yeh sawal get call nahi karta.
:::

2. Dabba khali hai. Aapke paas supplier `() -> "guest"` hai. Kya `orElseGet` use call karta hai, aur kya print hota hai?

:::answer
Haan, woh supplier call karta hai, aur print guest hai. orElseGet supplier ko tab hi skip karta hai jab value pehle se andar ho. Khali dabbe mein value nahi, isliye lambda chalti hai. Agar dabbe mein Meera hota, lambda nahi chalti aur result Meera hota.
:::

## Interview Q&A

:::qa
Gayab naam ke liye null return kyun nahi?
---
Caller null check bhool sakta hai. Crash agli method call pe hota hai, lookup se door. Optional absence ko value banata hai. Caller orElse ya orElseGet us jagah likhta hai jahan woh fallback decide karta hai. of(null) turant throw karta hai, isliye asli null bug store hokar bhool nahi jata. Method ka type body padhne se pehle batata hai ki naam missing ho sakta hai.
:::

:::qa
orElse aur orElseGet mein farak kya hai?
---
orElse value leta hai. Woh value call se pehle banti hai, isliye mehnga fallback tab bhi chalta hai jab dabba Meera pehle se rakhta ho. orElseGet Supplier leta hai. Lambda tab chalti hai jab dabba khali ho. Constant shabd orElse se theek hai. Lookup, file read, ya naya object orElseGet mein aata hai. Sample mein khali dabbe ke liye dono guest return karte hain.
:::

:::qa
get throw kyun karta hai?
---
get ka matlab hai "mujhe pata hai value yahan hai." Optional.empty pe woh NoSuchElementException throw karta hai. Yeh wahi class ka bug hai jo null pe method call karta hai, saaf type ke saath. isPresent ke baad get chalta hai aur null check dohrata hai. Naya code orElse, orElseGet, ya map use karta hai. Sample get kabhi call nahi karta, kyunki khali dabba run fail karta.
:::

:::qa
Kya field Optional hona chahiye?
---
Aam taur pe nahi. Optional return type hai. Jo field Optional hai woh khud null ho sakti hai, isliye do missing states ho jaate hain. Jo argument Optional hai woh bhi null ho sakta hai, isliye caller ke paas absent kehne ke do tareeke hain. Lookup se Optional return karo. Naam store karo, ya plain null sirf us edge pe jahan purana code majboor kare, aur return karte waqt us null ko ofNullable se wrap karo.
:::

:::qa
ofNullable kab use karte ho?
---
Jab purani method missing ke liye null return karti hai aur aap boundary pe Optional chahte ho. ofNullable(null) empty hai. ofNullable("Meera") Meera rakhta hai. of(null) NullPointerException throw karta hai aur sahi call hai jab null bug ho, missing student nahi. ofNullable se us bug ko mat chhupao jise theek karna chahiye. Use legacy null ko us dabbe mein badalne ke liye karo jo yeh chapter sikhata hai.
:::
