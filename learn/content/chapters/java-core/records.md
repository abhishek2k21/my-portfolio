---
title: Records
slug: records
section: java-core
description: Java record ek immutable data carrier hai jo ek single header se apna constructor, accessors, equals, hashCode, aur toString generate karta hai.
tags: [record, equals, tostring]
template: concept
---

## Why it matters

Standard classes mein DTOs, API responses, ya value objects likhne par baar-baar constructors, getters, `equals`, `hashCode`, aur `toString` likhne padte hain—aur kisi ek field ko bhoolne se subtle bugs aa jaate hain. `record` ek hi line se yeh sab sahi tareeke se generate kar deta hai.

Asli job mein yeh yahan dikhega: API request/response DTOs, event payloads, composite map keys, aur immutable domain values.

## Definition

**`record`** ek compact, immutable data class hai jiska state uske header mein declare hota hai: `record Card(String name, int marks) {}`.
- `private final` fields, canonical constructor, `equals`, `hashCode`, aur `toString` apne aap generate karta hai.
- Component-named accessors (`name()`, `marks()`) deta hai, `getName()` **nahi**.
- Ismein **koi setters nahi** hote aur yeh kisi doosri class ko extend nahi kar sakta (implicitly `java.lang.Record` extend karta hai).

## How it works

### 1. Generated Members aur Value Equality

Kyunki `equals` aur `hashCode` sabhi header components ko value se compare karte hain, do alag `new Card("Meera", 86)` instances equal hote hain aur `HashSet` mein ek hi entry banate hain. Value comparison ke liye hamesha `.equals()` use karein (`==` ab bhi reference identity check karta hai).

```text
record Card(String name, int marks) {}
Card a = new Card("Meera", 86);
a.name();       // "Meera" (getName() nahi)
a.toString();   // "Card[name=Meera, marks=86]"
```

Agar state badalni ho, to fields mutate karne ke bajaye naya `Card` banayein. Records interfaces implement kar sakte hain, `static` fields/methods rakh sakte hain, aur validation ke liye compact constructor use kar sakte hain.

### 2. Record vs. Class vs. JavaBean

| | Record | Standard Class | JavaBean |
| --- | --- | --- | --- |
| Kya hai | Immutable data carrier | General-purpose class | Mutable property bag |
| Syntax | `record Card(String name, int marks)` | Explicit fields & methods | No-arg constructor + `get`/`set` |
| Kab use karo | DTOs, events, map keys | Rich behavior ya mutable state | Setters maangne wale frameworks |
| Common pitfall | `getName()` ya setters dhoondhna | `hashCode()` bhoolna | `Map`/`Set` mein keys mutate karna |

Kaun sa chunein? Immutable data carriers ke liye `record` use karein; mutable state, inheritance, ya framework-mandated setters ke liye regular `class` use karein.

## Example

Pehle do identical `Card` records par `name()`, `toString()`, aur value-based `equals` dekhein.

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

Agla, alag `marks` wale do `Card` records compare karein.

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

### Khud try karo

Do alag `new Card("Meera", 86)` instances ke liye `equals` kya return karega, aur `toString` kya banayega?

:::answer
`equals` `true` return karega aur `toString` `Card[name=Meera, marks=86]` banayega.
:::

## Common mistakes

- **`getName()` call karna:** Record accessors component naam (`name()`, `marks()`) se match karte hain, bina `get` prefix ke.
- **`equals` ke bajaye `==` use karna:** Do alag `new Card(...)` allocations ke references alag hote hain (`==` `false` hota hai) bhale hi values match karein.
- **Mutable instance fields jodna:** Records header ke bahar non-static fields declare nahi kar sakte.
- **Kisi class ko extend karna:** Har record pehle se `java.lang.Record` extend karta hai aur sirf interfaces implement kar sakta hai.

## Summary

- `record` apne header (`record Card(String name, int marks) {}`) mein immutable state declare karta hai.
- Compiler `private final` fields, canonical constructor, `equals`, `hashCode`, aur `toString` generate karta hai.
- Accessors components ke naam par hote hain (`name()`, `marks()`), bina `get` prefix aur bina setters ke.
- `equals` sabhi components ko value se compare karta hai; `toString()` `Card[name=Meera, marks=86]` format mein print karta hai.
- Records interfaces implement kar sakte hain aur `sealed` subtypes ban sakte hain, par doosri class extend nahi kar sakte.

Aage `Switch expressions` dikhayega ki bina fall-through bugs ke multi-branch logic se values kaise return karein.

## Practice

1. Aap `new Card("Meera", 86)` banate hain, `name()` print karte hain, card khud print karte hain, aur doosre `new Card("Meera", 86)` se `equals` print karte hain. Teeno output lines kya hongi?

:::answer
`Meera`, `Card[name=Meera, marks=86]`, aur `true`.
:::

2. Ek card `"Meera"` `86` hai aur doosra `"Meera"` `70` hai. `equals` kya print karega, aur pehle card par `marks()` kya print karega?

:::answer
`false`, phir `86`.
:::

## Interview Q&A

:::qa
Compiler record ke liye kya generate karta hai?
---
Yeh har header component ke liye `private final` fields, ek canonical constructor, component-named accessors (`name()`, `marks()`), aur value-based `equals`, `hashCode`, tatha `toString` generate karta hai.
:::

:::qa
Record mein setters kyun nahi hote?
---
Records immutable data values ko dikhate hain. Components ko `final` rakhne se thread-safe sharing milti hai aur `Map` keys ya `Set` elements ke roop mein `hashCode` stability bani rehti hai.
:::

:::qa
Record JavaBean se kaise alag hai?
---
JavaBean mutable hota hai aur usmein no-arg constructor tatha `get`/`set` methods hote hain. Record immutable hota hai, jisme component-named accessors, koi setters nahi, aur ek canonical constructor hota hai.
:::

:::qa
Kya record kisi doosri class ko extend kar sakta hai?
---
Nahi, kyunki har record implicitly `java.lang.Record` ko extend karta hai. Lekin yeh interfaces implement kar sakta hai aur `sealed` interface ka permitted subtype ban sakta hai.
:::