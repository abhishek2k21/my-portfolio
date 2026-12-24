---
title: Records
slug: records
section: java-core
description: Record ka state header mein hota hai. Fields construction ke baad fixed rehte hain. equals values compare karta hai.
tags: [record, equals, tostring]
template: concept
---

## Why it matters

Jo class sirf naam aur marks rakhne ke liye ho, usme bhi aapko constructor, accessors, `equals`, `hashCode`, aur `toString` likhne padte hain—aur inmein se koi ek bhoolna bahut aasaan hai. Record yeh sab sirf ek header line se khud likh deta hai. Interview mein canonical constructor, accessor ke naam (`name()`, na ki `getName()`), aur yeh poochha jata hai ki record setters wala JavaBean kyun nahi hai. Asli job mein Meera aur 86 wali do cards wahi text print karti hain aur `equals` mein barabar aati hain.

## Definition

`record` ek aisi class hai jiska poora state uske header ke components se banta hai, jiske fields banne ke baad fixed rehte hain, aur jiska `equals` values compare karta hai. Compiler iska constructor, har component ka accessor, `hashCode`, aur `toString` khud likhta hai, aur isme setters nahi hote.

Chhota example: `new Card("Meera", 86)` par `name()` se `Meera` milta hai, print karne par `Card[name=Meera, marks=86]` aata hai, aur wahi values wale doosre card se `equals` `true` deta hai.

## How it works

### Header kya deta hai

`record Card(String name, int marks) {}` do components declare karta hai, aur `new Card("Meera", 86)` iska generated canonical constructor call karta hai. Dhyaan rahe ki accessor ka naam `name()` hai, `getName()` nahi, aur `toString()` ka format `Card[name=Meera, marks=86]` hota hai. Kyunki `equals` dono components ki value compare karta hai aur `hashCode` usse match karta hai, isliye ek `HashSet` do barabar cards mein se sirf ek ko rakhega.

Record ke components `final` hote hain, isliye koi setter nahi hota—agar marks badalne hon to naya `Card` banana padta hai, bilkul `String` aur `LocalDate` ki tarah. Record mein extra methods ya validation ke liye compact constructor ho sakta hai, par is chapter ke programs header ko simple rakhte hain.

Record koi interface implement kar sakta hai, lekin kisi doosri class ko extend nahi kar sakta kyunki yeh pehle se `java.lang.Record` ko extend karta hai (bilkul `enum` ki tarah). Aage sealed-classes chapter mein aap dekhenge ki record ek permitted subtype bhi ban sakta hai.

### JavaBean nahi

Ek traditional JavaBean mein no-arg constructor, `get`/`set` methods, aur mutable fields hote hain. Record mein na setters hote hain aur na no-arg constructor (jab tak aap extra constructor na likhein jo canonical constructor ko call kare). Agar koi framework setters maangta hai to normal class likho; agar aapko immutable data carrier chahiye jise list mein rakhna, compare karna, aur print karna hai, to record use karo.

Kyunki `equals` object ki identity ke bajaye component values compare karta hai, alag-alag banaye gaye do `new Card("Meera", 86)` equal hote hain, jabki `70` marks wala card `86` marks wale card ke equal nahi hota. Wahin `==` ab bhi reference identity check karta hai aur do alag objects par `false` deta hai, isliye values ke liye hamesha `equals` use karo.

Record phir bhi ek class hai: yeh `ArrayList` mein ja sakta hai, `var` ke saath use ho sakta hai, aur isme static fields ho sakte hain. Bas aap header ke bahar extra mutable instance fields nahi jod sakte, kyunki header hi iska poora state hai.

| | record | class jo aap likho | JavaBean |
| --- | --- | --- | --- |
| Kya hai | Header se carrier | Type jo aap bharo | Mutable property bag |
| Syntax | `record Card(String name, int marks)` | fields, constructor, equals | get aur set, aksar no-arg constructor |
| Kab use karo | Naam aur marks jo compare aur print karo | Behaviour, mutable fields | Framework jo setters maange |
| Speed ya memory | Final components, ek object | Jo aap allocate karo | Aksar zyada mutable state |
| Common pitfall | getName ya setter dhoondhna | hashCode bhoolna | Use karna jab data na badle |

Kaun sa chunoon? Jo data aap banao aur edit na karo, woh record hai. Behaviour aur chhupe mutable fields class rehte hain. Setter wali API bean rehti hai. Record ko bean mat banao.

Printed form header ke component names use karta hai. `marks` ka naam badlo to `toString` badalta hai. Jo test string ko band kare, woh header ke saath chale. `equals` bhi usi header ke saath chalta hai.

## Example

Pehle do barabar `Card` records ko compare karte hain, aur phir do aise cards ko jinke `marks` alag hain. Output lines guess karein.

```java CardRecord.java run
public class CardRecord {
    public static void main(String[] args) {
        // the record writes equals, hashCode, and toString
        Card a = new Card("Meera", 86);
        Card b = new Card("Meera", 86);
        System.out.println(a.name());
        System.out.println(a);
        System.out.println(a.equals(b));
    }
}

record Card(String name, int marks) {}
```

**Expected output**

```output
Meera
Card[name=Meera, marks=86]
true
```

```java CardMatch.java run
public class CardMatch {
    public static void main(String[] args) {
        // different marks are not equal
        Card a = new Card("Meera", 86);
        Card b = new Card("Meera", 70);
        System.out.println(a.equals(b));
        System.out.println(a.marks());
    }
}

record Card(String name, int marks) {}
```

**Expected output**

```output
false
86
```

Dhyaan dein ki `a.name()` generated accessor hai, `toString()` header order mein `Card[name=Meera, marks=86]` print karta hai, aur `a.equals(b)` tab `true` deta hai jab dono components match karein aur `marks` alag hone par `false` deta hai. `a.marks()` `86` hi rehta hai kyunki records mein `a` ko badalne ke liye koi setter nahi hota.

Khud try karo: do alag `new Card("Meera", 86)` objects ke liye `equals` kya return karega, aur `toString` kaisa dikhega?

:::answer
`equals` `true` return karega aur `toString` `Card[name=Meera, marks=86]` banayega. Bhale hi dono objects alag allocations hain (isliye `==` `false` hoga), unke component values match karte hain (accessor `name()` hai, `getName()` nahi). `70` marks wala card equal nahi hoga.
:::

## Common mistakes

- Record par generated `name()` accessor ke bajaye `getName()` call karna.
- Record par setter dhoondhna—values badalne par naya record instance banayein.
- Same values wale do records ko compare karne ke liye `equals` ke bajaye `==` use karna.
- Yeh bhool jaana ki `marks` (ya koi bhi component) alag hone par `equals` `false` return karta hai.
- Record body ke andar mutable instance field jodne ki koshish karna—poora instance state header mein hi rehta hai.
- Jab kisi framework ko `setMarks` chahiye ho tab record ko mutable JavaBean ki tarah treat karna.

## Summary

- **Header state:** `record Card(String name, int marks)` record ka poora state declare karta hai.
- **Accessors:** Components `name()` aur `marks()` se padhe jaate hain, `getName()` ya `getMarks()` se nahi.
- **Generated text:** `toString()` `Card[name=Meera, marks=86]` format mein print hota hai.
- **Value equality:** Sabhi components match karne par `equals` `true` deta hai (`86` vs. `70` `false` deta hai).
- **Immutability:** Construction ke baad fields `final` rehte hain; naye marks ke liye naya `Card` banana padta hai.

Aage switch expressions classic fall-through bugs ke bina ek single value saaf tareeke se return karte hain.

## Practice

1. Aap `new Card("Meera", 86)` banakar `name()` print karte hain, phir card khud print karte hain, aur phir wahi values wale doosre `new Card("Meera", 86)` se `equals` print karte hain. Teeno output lines kya hongi?

:::answer
`Meera`, `Card[name=Meera, marks=86]`, aur `true`. Record header se `name()`, `toString()`, aur value-based `equals` generate karta hai, isliye matching values wali do alag allocations equal aati hain (jabki `==` `false` hota).
:::

2. Ek card `"Meera"` `86` hai aur doosra `"Meera"` `70` hai. `equals` kya print karega, aur pehle card par `marks()` kya print karega?

:::answer
`false`, aur phir `86`. Naam match karne ke baad bhi marks alag hain, isliye `equals` `false` deta hai. Pehle card par `marks()` ab bhi `86` return karta hai kyunki records immutable hote hain.
:::

## Interview Q&A

:::qa
Compiler record ke liye kya generate karta hai?
---
Header se compiler har component ke liye ek `private final` field, ek canonical constructor, har component ke naam ka accessor (`name()`, `marks()`), aur `equals`, `hashCode`, tatha `toString` (`Card[name=Meera, marks=86]` format mein) generate karta hai. Kyunki `hashCode` `equals` se match karta hai, `HashSet` do equal `Card` instances ko ek mein collapse kar deta hai.
:::

:::qa
Record mein setName method kyun nahi hota?
---
Sabhi record components `final` hote hain kyunki record `String` ya `LocalDate` ki tarah ek immutable value ko dikhata hai. Setter hone par agar koi record `HashSet` ya `HashMap` ke bucket mein rehkar apna `hashCode` badal le, toh hash contract toot jayega. Agar aapko mutable fields chahiye toh normal class likhein.
:::

:::qa
Record JavaBean se kaise alag hai?
---
JavaBean aam taur par ek mutable class hoti hai jisme no-arg constructor aur `get`/`set` methods hote hain, jabki record mein immutable components, component-named accessors (`name()`, `marks()`), koi setters nahi, aur default no-arg constructor nahi hota. Jo frameworks setters se properties inject karte hain unhe bean chahiye, jabki sort, compare, aur print karne wale data carriers ke liye record sahi hai.
:::

:::qa
Record par equals kya compare karta hai?
---
Yeh header order mein har component ko value se compare karta hai. Do alag `new Card("Meera", 86)` objects `equals` hote hain, jabki `70` aur `86` nahi hote; wahin `==` ab bhi object identity check karta hai aur alag allocations par `false` deta hai.
:::

:::qa
Kya record kisi doosri class ko extend kar sakta hai?
---
Nahi, kyunki har record apne aap `java.lang.Record` ko extend karta hai (bilkul jaise `enum` `java.lang.Enum` ko extend karta hai). Lekin record interfaces implement kar sakta hai, `static` members rakh sakta hai, aur validation ke liye compact constructor likh sakta hai—aur aage aap dekhenge ki record `sealed` interface ka permitted subtype bhi ban sakta hai.
:::
