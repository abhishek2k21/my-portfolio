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

Yahan ek maujood naam aur ek khali `Optional` ek saath hain. Teeno output lines guess karein.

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

Pehle `Optional` mein `"Meera"` maujood hai, isliye `orElse("guest")` fallback ko chhodkar `"Meera"` return karta hai. Doosra `Optional` khali hai, isliye `orElse("guest")` `"guest"` deta hai, aur teesri line par `orElseGet(() -> "guest")` box khali hone ki wajah se supplier ko chalata hai. Dhyaan dein ki hum kabhi `get()` call nahi karte, kyunki khali `Optional` par `get()` `NoSuchElementException` throw kar deta.

Jab value pehle se maujood ho, toh `orElseGet` supplier ko call hi nahi karta.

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

Kyunki `name` mein `"Meera"` hai, supplier lambda kabhi run nahi hota aur seedha `"Meera"` print hota hai.

Khud try karo: `Optional.empty().orElse("guest")` aur `Optional.of("Meera").orElse("guest")` mein se kaun `"guest"` print karega?

:::answer
`Optional.empty().orElse("guest")` `"guest"` print karega, jabki `Optional.of("Meera").orElse("guest")` `"Meera"` print karega. `orElse` pehle dekhta hai ki value maujood hai ya nahi, aur fallback sirf khali hone par hi use karta hai (`Optional.of(null)` toh `orElse` chalne se pehle hi throw kar dega).
:::

## Common mistakes

- Khali `Optional` par `get()` call karke `NoSuchElementException` se program crash karana.
- `orElse(...)` mein mehnga lookup pass karna, jo value maujood hone par bhi chal jaata hai.
- `Optional` ko class field ya method parameter banana, jisse `null` aane par missing ke do alag states ban jaate hain.
- Jahan value `null` ho sakti ho wahan `Optional.ofNullable(...)` ke bajaye `Optional.of(null)` call karna.
- Jis method ka return type `Optional` ho usse `Optional.empty()` ke bajaye `null` return karna.
- Ek single flat `Optional` ke bajaye `Optional<Optional<String>>` ki nesting banana.

## Summary

- **Explicit absence:** `Optional` ya toh value rakhta hai ya khali hota hai, jisse chhupe hue `null` bugs nahi aate.
- **Optional.of:** Non-null value ko wrap karta hai aur `null` ko turant reject karta hai.
- **orElse:** Value hone par use return karta hai, aur khali hone par `"guest"` jaisa constant fallback deta hai.
- **orElseGet:** Fallback `Supplier` ko sirf tab chalata hai jab `Optional` khali ho.
- **Raw get() se bachein:** Khali case handle kiye bina `get()` na chalayein; `orElse` ya `orElseGet` use karein.

Aage `LocalDate` aur `LocalTime` machine ki system clock par depend kiye bina `of(...)` se dates aur times banate hain.

## Practice

1. `Optional.of("Meera").orElse("guest")` aur `Optional.empty().orElse("guest")` kya return karte hain?

:::answer
`"Meera"` aur `"guest"`. Pehle `Optional` mein value hai isliye fallback ignore ho jata hai, jabki doosra khali hai isliye `orElse` bina kisi exception ke `"guest"` return karta hai (khali box par `get()` ke ulta).
:::

2. Ek `Optional` khali hai aur aap `orElseGet` ko `() -> "guest"` dete hain. Kya supplier chalega, aur kya print hoga?

:::answer
Haan, supplier chalega aur `"guest"` print hoga. `orElseGet` supplier ko sirf tab skip karta hai jab value pehle se maujood ho; agar `Optional` mein `"Meera"` hota, toh lambda nahi chalta aur `"Meera"` return hota.
:::

## Interview Q&A

:::qa
Missing naam ke liye null ke bajaye Optional kyun return karein?
---
`null` return karne par caller null check bhool sakta hai aur lookup se door kahin `NullPointerException` aa sakta hai. `Optional` return type mein hi bata deta hai ki value missing ho sakti hai, jisse caller `orElse` ya `orElseGet` se khali case handle karta hai. Wahin `Optional.of(null)` anchahe `null` ko source par hi pakad leta hai.
:::

:::qa
orElse aur orElseGet mein kya farak hai?
---
`orElse(value)` pehle se evaluated value leta hai, isliye usmein likha expression tab bhi chalta hai jab `Optional` mein `"Meera"` maujood ho. `orElseGet(supplier)` ek `Supplier` lambda leta hai jo sirf tab chalta hai jab `Optional` khali ho. Saste constants ke liye `orElse` aur database lookup, file read, ya naye object banane ke liye `orElseGet` use karein.
:::

:::qa
Khali Optional par get() call karne se exception kyun aati hai?
---
`get()` ka matlab hai "mujhe pakka pata hai yahan value hai," isliye `Optional.empty()` par woh `NoSuchElementException` throw karta hai. `isPresent()` ke baad `get()` likhna purane manual null check ko hi dohrana hai, jabki `orElse`, `orElseGet`, ya `map` dono cases ko saaf handle karte hain.
:::

:::qa
Kya class field ya method parameter ka type Optional hona chahiye?
---
Aam taur par nahi. `Optional` method ke return type ke liye bana hai; `Optional` type ka field ya parameter khud `null` ho sakta hai, jisse absence dikhane ke do tareeke ban jaate hain. Plain values store karein (ya purane code ke `null` ko boundary par `Optional.ofNullable` se wrap karein) aur lookup methods se `Optional` return karein.
:::

:::qa
Optional.ofNullable kab use karna chahiye?
---
Jab purana code missing value ke liye ab bhi `null` return karta ho aur aap boundary par `Optional` chahte hon—`ofNullable(null)` `Optional.empty()` deta hai, jabki `ofNullable("Meera")` `"Meera"` wrap karta hai. Jab `null` kisi bug ko dikhata ho tab `Optional.of` use karein.
:::
