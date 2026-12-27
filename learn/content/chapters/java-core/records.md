---
title: Records
slug: records
section: java-core
description: Java record ek shallowly immutable data carrier hai jo ek single header se apna constructor, accessors, equals, hashCode, aur toString generate karta hai.
tags: [record, equals, tostring]
template: concept
---

## Why it matters

Jab bhi aapko 2-3 values pakadne ke liye ek chhoti class chahiye hoti hai—jaise API response, coordinate, ya kisi student ka score—to normal Java class mein constructor, `private final` fields, getters, `equals`, `hashCode`, aur `toString` sab haath se likhna padta hai. Agar `equals` mein ek field bhool gaye ya naya field jodkar `hashCode` update karna reh gaya, to `HashMap` aur `HashSet` mein ajeeb bugs aate hain. Java 16 mein `record` aaya taaki aap ek line mein data ka structure batao aur baaki saara boilerplate compiler khud sahi se likh de.

## Definition

**`record`** ek special, shallowly immutable class hai jo fixed data ko carry karne ke liye bani hai, aur ek hi header mein declare hoti hai: `record Card(String name, int marks) {}`.

Is ek line se compiler har component ke liye `private final` fields, ek canonical constructor, component ke naam wale accessors (`name()` aur `marks()`, `getName()` **nahi**), aur value-based `equals`, `hashCode`, tatha `toString` generate kar deta hai. Kyunki component fields `final` hote hain (shallow immutability—reference reassign nahi ho sakta, par `List` jaisa mutable object bina defensive copy ke badla ja sakta hai), records mein setters nahi hote aur yeh kisi doosri class ko extend nahi kar sakte—par interfaces implement kar sakte hain.

## How it works

### Ek header se compiler andar kya-kya banata hai

Jab `javac` `record Card(String name, int marks) {}` ko compile karta hai, to woh isse ek `final` class mein badal deta hai jo `java.lang.Record` ko extend karti hai. Har component ek `private final` field ban jaata hai, aur accessor methods ka naam wahi hota hai jo component ka hai—`a.name()`, na ki `a.getName()`.

Kyunki `equals` aur `hashCode` header ke *sabhi* components ki value dekhkar bante hain, do alag `new Card("Meera", 86)` objects `.equals()` par `true` dete hain aur `HashSet` ya `HashMap` mein ek hi entry maane jaate hain. Bas yaad rakhna ki `==` ab bhi heap address check karta hai, isliye value compare karne ke liye hamesha `.equals()` lagao.

```java
record Card(String name, int marks) {}
Card a = new Card("Meera", 86);
a.name();       // "Meera" (getName() nahi)
a.toString();   // "Card[name=Meera, marks=86]"
```

Ab socho agar aapko validation lagani ho—jaise `marks` negative na ho—ya `List` jaise mutable component ki **defensive copy** banani ho? Toh aap bina parameter list dohrate hue ek **compact constructor** (`public Card { if (marks < 0) throw new IllegalArgumentException(); }`, ya `items = List.copyOf(items);`) likh sakte ho. Kyunki records sirf shallowly immutable hote hain (`final` reference ko lock karta hai, andar ke mutable `List` ko nahi), compact constructor mein copy banane se caller baad mein record ka data nahi badal sakta. Aur agar baad mein value badalni ho, to purana `Card` mutate nahi hota—nayi value ke saath ek naya `Card` banaya jaata hai.

### Record vs. regular class vs. JavaBean

| | Record | Standard Class | JavaBean |
| --- | --- | --- | --- |
| Kya hai | Shallowly immutable data carrier | General-purpose class | Mutable property bag |
| Syntax | `record Card(String name, int marks)` | Explicit fields & methods | No-arg constructor + `get`/`set` |
| Kab use karo | DTOs, events, map keys (mutable fields copy karo) | Rich behavior ya mutable state | Setters maangne wale frameworks |
| Common pitfall | `getName()` dhoondhna ya mutable `List` expose karna | `hashCode()` bhoolna | `Map`/`Set` mein keys mutate karna |

Agar aapki class ka kaam sirf "yeh fields ek saath rakhna aur unhe change na hone dena" hai, to seedha `record` lo. Jab mutable state chahiye ho, kisi parent class ko extend karna ho, ya koi framework no-arg constructor aur setters maang raha ho, tab regular `class` use karo.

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

Ek zaroori baat: **records sirf shallowly immutable hote hain**. Agar component mein mutable `List` ho, to bahar se `.add(...)` karke list badli ja sakti hai jab tak compact constructor `List.copyOf(items)` se **defensive copy** na banaye:

```java ShallowRecord.java run
import java.util.ArrayList;
import java.util.List;

public class ShallowRecord {
    public static void main(String[] args) {
        // compact constructor copies the list so caller mutations cannot leak in
        List<String> source = new ArrayList<>(List.of("Java"));
        Bag bag = new Bag(source);
        source.add("SQL");
        System.out.println(bag.items());
    }
}

record Bag(List<String> items) {
    Bag {
        items = List.copyOf(items);
    }
}
```

**Expected output**

```output
[Java]
```

### Khud try karo

Do alag `new Card("Meera", 86)` instances ke liye `equals` kya return karega, aur `toString` kya banayega?

:::answer
`equals` `true` return karega aur `toString` `Card[name=Meera, marks=86]` banayega.
:::

## Common mistakes

- `name()` ke bajaye `getName()` call karna—record accessors mein `get` prefix nahi hota, seedha component ka naam hota hai.
- Do `Card` values compare karne ke liye `.equals()` ke bajaye `==` lagana; do `new` objects ke heap addresses alag hote hain isliye `==` `false` dega.
- Record ki body ke andar mutable instance fields declare karne ki koshish karna—header ke bahar sirf `static` fields allowed hain.
- Record se kisi doosri class ko `extends` karna; har record pehle hi `java.lang.Record` extend karta hai, bas interfaces `implements` kar sakta hai.
- `record` ko deep immutable maan lena—agar koi component mutable `List` hai, to compact constructor mein defensive copy (`List.copyOf(...)`) ke bina caller use mutate kar sakta hai.

## Summary

- `record` apne header (`record Card(String name, int marks) {}`) mein shallowly immutable state declare karta hai; `List` jaise mutable components ko compact constructor mein defensively copy karein.
- Compiler `private final` fields, canonical constructor, `equals`, `hashCode`, aur `toString` generate karta hai.
- Accessors components ke naam par hote hain (`name()`, `marks()`), bina `get` prefix aur bina setters ke.
- `equals` sabhi components ko value se compare karta hai; `toString()` `Card[name=Meera, marks=86]` format mein print karta hai.
- Records interfaces implement kar sakte hain aur `sealed` subtypes ban sakte hain, par doosri class extend nahi kar sakte.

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
Records shallowly immutable data carriers ke roop mein design kiye gaye hain. Component references ko `final` rakhne se reassignment rukti hai aur `Map` keys ya `Set` elements ke liye `hashCode` stability bani rehti hai—lekin agar component `List` jaisa mutable object ho, to true immutability aur thread-safe sharing ke liye compact constructor mein defensive copy (`List.copyOf(...)`) banana zaroori hai.
:::

:::qa
Record JavaBean se kaise alag hai?
---
JavaBean mutable hota hai aur usmein no-arg constructor tatha `get`/`set` methods hote hain. Record shallowly immutable hota hai (saare component fields `final` hote hain, par `List` jaise mutable components ke liye defensive copy chahiye hoti hai), jisme component-named accessors, koi setters nahi, aur ek canonical constructor hota hai.
:::

:::qa
Kya record kisi doosri class ko extend kar sakta hai?
---
Nahi, kyunki har record implicitly `java.lang.Record` ko extend karta hai. Lekin yeh interfaces implement kar sakta hai aur `sealed` interface ka permitted subtype ban sakta hai. (Sealed types ch55 me detail me hai, abhi sirf naam yaad rakho.)
:::

### Interview me ye bolo:

- "`record` shallowly immutable data DTOs ke liye `private final` fields, constructor, `name()` accessors, aur value-based `equals`/`hashCode`/`toString` khud generate karta hai."
- "Record sirf shallowly immutable hota hai—agar andar `List` component ho to compact constructor mein `List.copyOf(...)` se defensive copy banani chahiye."
- "Record kisi class ko `extends` nahi kar sakta, par interfaces (aur `sealed` interfaces) implement kar sakta hai."
