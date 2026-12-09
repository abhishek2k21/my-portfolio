---
title: Optional
slug: optional
section: java-core
description: Optional ek dabba hai jisme value ho bhi sakti hai. orElse aur orElseGet fallback dete hain. Khali dabbe pe get throw karta hai.
tags: [optional, null, orelse]
template: concept
---

## Why it matters

Gayab naam pehle `null` hota tha, aur agli line us pe method call karti thi. Crash us jagah se door aata tha jahan naam kho gaya. `Optional` absence ko ek value banata hai jise aapko kholna padta hai. Interviewer poochta hai `get` buri aadat kyun hai aur `orElseGet` intezaar kyun karta hai. Asli job mein: gate slip pe student ka naam nahi, aur printer ko guest bolna hai, throw nahi karna.

## Definition

`Optional<T>` chhota holder hai. Woh ya to khali hai ya ek value rakhta hai. `Optional.of` null mana karta hai. `Optional.empty` missing case hai. Aap ise `orElse` ya `orElseGet` se padhte ho, yeh ummeed karke nahi ki value andar hai.

Mess counter pe band lifafa socho. Usme naam ka card ho sakta hai. Aap andhe haath se andar nahi jaate. Aap naam maangte ho, aur pehle se decide kar chuke ho ki lifafa khali ho to kaun sa shabd print hoga.

Chhota example: `Optional.of("Meera").orElse("guest")` Meera print karta hai. Khali optional guest print karta hai.

## How it works

### Maujood aur gayab

`Optional.of("Meera")` Meera rakhta hai. `orElse("guest")` value dekhta hai aur use return karta hai. Fallback string phir bhi banti hai, kyunki aapne use argument mein `orElse` se pehle pass kiya. Saste shabd ke liye yeh theek hai. Database lookup ke liye yeh barbaadi hai. Agli method wahi baat theek karti hai.

`Optional.empty()` kuch nahi rakhta. `orElse("guest")` fallback return karta hai. `orElseGet(() -> "guest")` supplier ko tab call karta hai jab dabba khali ho. Maujood value lambda nahi chalati. Supplier functional-interfaces chapter ka `Supplier` hai. Yahan dono raaste guest print karte hain, kyunki yeh dabba khali hai.

Khali optional pe `get` `NoSuchElementException` throw karta hai. Sample `get` call nahi karta. Agar aap `isPresent` check kar chuke ho to `get` chalta hai, aur aapne null check ko extra steps se phir likh diya. Fallback value ho to `orElse` lo. Fallback kaam ho to `orElseGet` lo.

### Optional kya nahi hai

`Optional` return type hai "shayad naam." Field ke roop mein yeh kamzor hai, kyunki har class dabba uthati hai, aur null field phir bhi ghus sakti hai. Method argument ke roop mein yeh kamzor hai, kyunki caller `Optional.empty` ki jagah null pass kar sakta hai, aur missing kehne ke do tareeke ho jaate hain. Return karo. Store mat karo. Tabhi lo jab library majboor kare.

`Optional.of(null)` turant `NullPointerException` throw karta hai. Yeh useful hai. Bug call pe hai, das line baad nahi. `Optional.ofNullable(null)` empty ban jata hai. `of` tab use karo jab null bug ho. `ofNullable` tab use karo jab purane code se null asli missing value ho. Sample jaani hui naam ke liye `of` use karta hai aur jaani hui kami ke liye `empty`.

Optional ka optional gadbad hai. Boundary pe flat karo. Stream ka `findFirst` `Optional` return karta hai aur streams ke saath hai. Yeh chapter khud dabba hai. Stream ka optional print karke `get` mat call karo aise test mein jo khali ho sakta ho.

| | orElse | orElseGet | get |
| --- | --- | --- | --- |
| Kya hai | Fallback value | Fallback jo aap compute karo | Value, ya throw |
| Syntax | `orElse("guest")` | `orElseGet(() -> "guest")` | `get()` |
| Kab use karo | Sasta constant | Lookup jise aap skip kar sako | Naye code mein lagbhag kabhi nahi |
| Speed ya memory | Argument pehle banta hai | Supplier sirf khali pe chalta hai | Khali pe throw |
| Common pitfall | Mehnga fallback hamesha banana | Constant ke liye use karna jo pehle se hai | Khali pe call karna |

Kaun sa chunoon? Jo shabd pehle se hai, woh `orElse` hai. Jo kaam skip ho sakta hai, woh `orElseGet` hai. Happy path se `get` hata do.

Optional pe `map` value badalta hai agar maujood ho, aur khali rehta hai agar na ho. `filter` maujood value ko empty bana sakta hai. Yeh wahi shabd hain jo streams ke hain, ek element pe. Sample ko sirf `orElse` aur `orElseGet` chahiye.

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

Pehli line mein value hai, isliye guest fallback ignore hota hai. Doosri line khali hai, isliye `orElse` guest return karta hai. Teesri line wahi khali dabba hai. Supplier chalta hai aur guest return karta hai. Agar dabbe mein Meera hota, `orElseGet` lambda call nahi karta. `get` is program mein nahi hai, kyunki khali dabba throw karta aur build fail hoti.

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

Dabbe mein Meera hai, isliye lambda call nahi hoti aur guest print nahi hota. Khali dabba hota to `orElseGet` guest deta. `get` yahan bhi nahi hai.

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

Aage tareekh aur waqt `LocalDate` aur `LocalTime` hain, `of` se bane, us machine ki ghadi se nahi jo test chalati hai.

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
Caller null check bhool sakta hai, aur crash agli method call pe hota hai, lookup se door. Optional absence ko value banata hai. Caller orElse ya orElseGet us jagah likhta hai jahan woh fallback decide karta hai. of(null) turant throw karta hai, isliye asli null bug store hokar bhool nahi jata. Method ka type body padhne se pehle batata hai ki naam missing ho sakta hai.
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
