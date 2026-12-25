---
title: Sealed classes
slug: sealed-classes
section: java-core
description: Sealed classes aur interfaces restrict karte hain ki kaun se subtypes unhe extend ya implement kar sakte hain, jisse exhaustive pattern-matching switches bante hain.
tags: [sealed, permits, pattern]
template: concept
---

## Why it matters

Ek ordinary interface ko kahin bhi implement kiya ja sakta hai, isliye us par `switch` ko hamesha `default` branch chahiye hoti hai jo naye subtypes ko chupchaap nigal sakti hai. `sealed` type `permits` ke zariye hierarchy ko band karta hai, taaki compiler verify kar sake ki aapka `switch` har subtype ko cover karta hai.

Asli job mein yeh yahan dikhega: closed domain variants model karna—payment states (`Paid`, `Failed`, `Refunded`), pass types (`Student`, `Staff`), ya command nodes.

## Definition

Ek **`sealed`** class ya interface `permits` ka use karke un exact subtypes ki list deta hai jo use extend ya implement kar sakte hain.
- Har permitted subtype ka `final`, `sealed`, ya `non-sealed` hona zaroori hai (`record` types implicitly `final` hote hain).
- Sealed type par exhaustive `switch` expressions ko **koi `default` branch nahi chahiye**.
- Pattern arms (`case Student s -> s.name()`) bina manual cast ke runtime type test karke typed variable bind karte hain.

## How it works

### 1. Sealed Hierarchy Declare Karna

```text
sealed interface Pass permits Student, Staff {}
record Student(String name) implements Pass {} // implicitly final
record Staff(String desk) implements Pass {}   // implicitly final
```

Unlisted classes agar `Pass` implement karne ki koshish karein to compile nahi hotin. Non-record permitted classes ko explicitly `final`, `sealed`, ya `non-sealed` (jo us branch ko khol deta hai) declare karna padta hai.

### 2. Exhaustive Pattern Switches

Kyunki compiler jaanta hai ki `Student` aur `Staff` hi `Pass` ke ekmatra subtypes hain, dono ko cover karne wale `switch` ko `default` ki zaroorat nahi hoti. Baad mein teesra permitted type jodne par har `switch` mein turant compile error aata hai jab tak aap use handle na karein.

| | Sealed interface | Open interface | Pattern arm |
| --- | --- | --- | --- |
| Kya hai | Closed subtype list (`permits`) | Koi bhi implement kar sake | Type test + variable bind |
| Syntax | `sealed interface Pass permits A, B` | `interface Pass` | `case Student s -> s.name()` |
| Exhaustive switch | Haan, `default` nahi chahiye | `default` zaroori hai | Apni arm mein scoped |
| Common pitfall | `default` jodkar gaps chhupana | Anjaane naye implementations | Match ke baad manual cast |

Kaun sa chunein? Jin types ke variants fixed aur known hon unhe seal karein; plugin/callback interfaces ko open chhod dein.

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

- **Permitted classes par `final`/`sealed`/`non-sealed` chhodna:** Sirf `record` implicitly `final` hota hai; regular permitted classes ko inmein se ek chunna hota hai.
- **Sealed switch mein `default` branch jodna:** Isse baad mein naya permitted subtype jodne par missing arms chhup jaate hain.
- **`permits` ke bina implement karna:** Koi bhi unlisted class jo `sealed` interface implement karne ki koshish kare compile nahi hoti.
- **Pattern arms mein manual casting:** `case Student s` pehle hi `s` ko `Student` ke roop mein bind kar deta hai.

## Summary

- `sealed` + `permits` inheritance ko subtypes ki ek explicit list tak seemit rakhta hai.
- Permitted subtypes ka `final`, `sealed`, ya `non-sealed` hona zaroori hai (records implicitly `final` hote hain).
- Sealed types par exhaustive `switch` expressions ko `default` branch ki zaroorat nahi hoti.
- Pattern arms (`case Student s -> ...`) type test karte hain, variable bind karte hain, aur fall-through rokte hain.
- Naya permitted subtype jodne par har switch mein compile error aata hai jab tak handle na kiya jaaye.

Aage aap records, file storage, aur thread-safe counters ko milakar ek complete backend service bana sakte hain.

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
`final` (aage koi subclasses nahi; `record` ke liye implicit), `sealed` (apni `permits` list ke saath), ya `non-sealed` (arbitrary subclassing ke liye us branch ko reopen karta hai).
:::

:::qa
case Student student -> ... kya karta hai?
---
Yeh tab match karta hai jab runtime object `Student` ho aur us arm ke scope mein typed variable `student` bind karta hai, jisse manual casts aur fall-through khatam ho jaate hain.
:::