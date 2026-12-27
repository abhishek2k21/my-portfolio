---
title: Sealed classes
slug: sealed-classes
section: java-core
description: Sealed classes aur interfaces restrict karte hain ki kaun se subtypes unhe extend ya implement kar sakte hain, jisse exhaustive pattern-matching switches bante hain.
tags: [sealed, permits, pattern]
template: concept
---

## Why it matters

Ek normal Java interface ko koi bhi class kahin se bhi implement kar sakti hai. Kyunki compiler ko kabhi pata hi nahi hota ki total kitni implementations hain, aise interface par `switch` likhne ke liye `default` branch daalni hi padti hai—aur woh `default` branch kisi naye subtype ko chupchaap nigal sakti hai. Java 17 ke `sealed` classes aur interfaces `permits` ke saath hierarchy ko lock kar dete hain, taaki `javac` khud verify kar sake ki aapke `switch` ne har ek subtype ko cover kiya hai.

## Definition

**`sealed`** class ya interface `permits` clause ke zariye un exact subtypes ki list batata hai jo usse extend ya implement kar sakte hain.

Har permitted subtype ko teen mein se ek modifier lena hi padta hai: `final` (aage koi subclass nahi, jo `record` aur bina anonymous constant body wale `enum` ko apne aap milta hai), `sealed` (closed list aage badhana), ya `non-sealed` (us branch ko wapas khol dena). Kyunki hierarchy compile time par band aur poori tarah known hoti hai, sealed type par pattern-matching `switch` expressions (`case Student s -> s.name()`, final in **Java 21**) ko **`default` branch nahi chahiye**, aur yeh bina manual cast ke type check karke variable bind kar dete hain.

## How it works

### `permits` ke saath hierarchy lock karna

```java
sealed interface Pass permits Student, Staff {}
record Student(String name) implements Pass {} // implicitly final
record Staff(String desk) implements Pass {}   // implicitly final
```

Agar koi teesri class `Guest` `implements Pass` likhne ki koshish kare, to `javac` turant mana kar dega kyunki `Guest` `permits` list mein nahi hai. Ab ek point socho: permitted classes par `final`, `sealed`, ya `non-sealed` lagana zaroori kyun hai? Kyunki agar aisa na hota, to koi bhi permitted class ko extend karke peeche ke darwaze se ek naya unpermitted subtype ghusa deta! Records (aur simple `enum`s) pehle se hi `final` hote hain, isliye unpar yeh rule apne aap poora ho jaata hai. Note: `sealed` classes **Java 17** mein final hui thi, aur exhaustive pattern `switch` **Java 21** mein final hua hai—aur compile error tabhi aata hai jab `switch` mein `default` na ho.

### Compiler exhaustive pattern switches kaise check karta hai

Kyunki compiler ko pakka pata hai ki `Pass` ko sirf `Student` aur `Staff` hi implement kar sakte hain, dono ko cover karne wale `switch (pass)` mein `default` ki zaroorat hi nahi padti. Aur iska asli fayda tab dikhta hai jab cheh mahine baad aap `permits Student, Staff, Visitor` jodte ho—har bina `default` wale exhaustive `switch (pass)` mein turant compile error aayega jab tak aap `Visitor` ka case handle na kar lo.

| | Sealed interface | Open interface | Pattern arm |
| --- | --- | --- | --- |
| Kya hai | Closed subtype list (`permits`) | Koi bhi implement kar sake | Type test + variable bind |
| Syntax | `sealed interface Pass permits A, B` | `interface Pass` | `case Student s -> s.name()` |
| Exhaustive switch | Haan, `default` nahi chahiye | `default` zaroori hai | Apni arm mein scoped |
| Common pitfall | `default` jodkar gaps chhupana | Anjaane naye implementations | Match ke baad manual cast |

Har arm mein `case Student student -> student.name()` ek hi saath do kaam karta hai: runtime par `pass instanceof Student` check karta hai aur `student` ko `Student` type ke saath us arm mein bind kar deta hai. Jin domain models mein fixed variants hon (jaise payment states ya pass types) unhe seal karo, aur plugins ya callbacks ke liye open interfaces rakho.

## Example

Pehle pattern matching se har subtype ka label nikalne ke liye `Pass` par exhaustively switch karein.

```java SealedPass.java run
public class SealedPass {
    public static void main(String[] args) {
        // every permitted type is named
        Pass pass = new Student("Meera");
        System.out.println(label(pass));
        System.out.println(label(new Staff("gate")));
    }
    static String label(Pass pass) {
        return switch (pass) {
            case Student student -> student.name();
            case Staff staff -> staff.desk();
        };
    }
}

sealed interface Pass permits Student, Staff {}
record Student(String name) implements Pass {}
record Staff(String desk) implements Pass {}
```

**Expected output**

```output
Meera
gate
```

Agla, usi closed hierarchy par bina `default` ke fees calculate karein.

```java SealedFee.java run
public class SealedFee {
    public static void main(String[] args) {
        // the switch names every permitted type
        System.out.println(fee(new Student("Meera")));
        System.out.println(fee(new Staff("gate")));
    }
    static int fee(Pass pass) {
        return switch (pass) {
            case Student student -> 40;
            case Staff staff -> 0;
        };
    }
}

sealed interface Pass permits Student, Staff {}
record Student(String name) implements Pass {}
record Staff(String desk) implements Pass {}
```

**Expected output**

```output
40
0
```

### Khud try karo

`label(new Student("Meera"))` aur `label(new Staff("gate"))` kya print karenge?

:::answer
`Meera`, phir `gate`. Har pattern arm apna typed variable (`student` ya `staff`) bind karta hai aur bina cast ya `default` branch ke apni field return karta hai.
:::

## Common mistakes

- Regular permitted class par `final`, `sealed`, ya `non-sealed` likhna bhool jaana—sirf `record` types aur plain `enum`s (bina constant-specific class body ke) apne aap `final` hote hain.
- Sealed type ke `switch` mein `default` branch daal dena, jisse baad mein naya subtype jodne par missing cases chhup jaate hain.
- `permits` list mein shamil na hone wali class se `sealed` interface implement karne ki koshish karna.
- Pattern arm ke andar manual cast karna, jabki `case Student s` ne pehle hi `s` ko `Student` ke roop mein bind kar diya hai.

## Summary

- `sealed` + `permits` inheritance ko subtypes ki ek explicit list tak seemit rakhta hai.
- Permitted subtypes ka `final`, `sealed`, ya `non-sealed` hona zaroori hai (records aur plain enums implicitly `final` hote hain).
- Sealed types par exhaustive `switch` expressions ko `default` branch ki zaroorat nahi hoti.
- Pattern arms (`case Student s -> ...`) type test karte hain, variable bind karte hain, aur fall-through rokte hain.
- Naya permitted subtype jodne par har bina `default` wale exhaustive switch mein compile error aata hai jab tak handle na kiya jaaye.

## Practice

1. `label` `new Student("Meera")` aur `new Staff("gate")` par switch karta hai. Kya print hoga, aur `default` branch ki zaroorat kyun nahi hai?

:::answer
`Meera`, phir `gate`. Kyunki `Pass` `sealed` hai aur sirf `Student` tatha `Staff` ko permit karta hai, compiler `default` ke bina exhaustiveness verify karta hai.
:::

2. `fee` `Student` ke liye `40` aur `Staff` ke liye `0` return karta hai. Dono output lines kya hongi?

:::answer
`40`, phir `0`.
:::

## Interview Q&A

:::qa
Ordinary interface ke mukable sealed interface kya badalta hai?
---
Ordinary interface ko koi bhi class kahin bhi implement kar sakti hai, jabki `sealed` interface `permits` ke zariye apne allowed subtypes explicitly list karta hai. Unlisted classes isse implement nahi kar saktin.
:::

:::qa
Switch mein default branch kyun nahi hai?
---
Kyunki `Pass` sealed hai, compiler jaanta hai ki `Student` aur `Staff` hi ekmatra possible subtypes hain. Dono ko cover karna exhaustive hai, aur `default` na rakhne se koi bhi future subtype handle hone tak compile error deta hai.
:::

:::qa
Permitted subtype par kaun se teen modifiers allowed hain?
---
`final` (aage koi subclasses nahi; `record` aur plain `enum` ke liye implicit), `sealed` (apni `permits` list ke saath), ya `non-sealed` (arbitrary subclassing ke liye us branch ko reopen karta hai).
:::

:::qa
case Student student -> ... kya karta hai?
---
Yeh tab match karta hai jab runtime object `Student` ho aur us arm ke scope mein typed variable `student` bind karta hai, jisse manual casts aur fall-through khatam ho jaate hain.
:::

### Interview me ye bolo:

- "`sealed` class ya interface (Java 17) `permits` ke zariye fix karta hai ki kaun-se subtypes use inherit kar sakte hain, aur har subtype `final`, `sealed`, ya `non-sealed` hota hai."
- "`sealed` types par bina `default` wala exhaustive pattern `switch` Java 21 mein final hua hai."
- "Naya subtype add karte hi bina `default` wale switches compile error de dete hain taaki koi case handle hona chhoot na jaaye."
