---
title: Sealed classes
slug: sealed-classes
section: java-core
description: sealed un types ka naam leta hai jo ek type ko extend ya implement kar sakte hain. Switch har permitted record likhta hai. Compiler check karta hai ki list poori hai.
tags: [sealed, permits, pattern]
template: concept
---

## Why it matters

Ek open interface ko koi bhi doosri file implement kar sakti hai, jiski wajah se koi `switch` jo samajhta tha ki woh har case jaanta hai, bina compile error ke galat ho sakta hai. `sealed` type pehle hi bata deta hai ki kaun se subtypes allowed hain, taaki compiler `switch` ki completeness check kar sake. Interview mein `permits`, hierarchy ko band rakhne ka fayda, aur `case Student student` jaise pattern arm ke baare mein poocha jata hai. Asli job mein aap pass ko model karte ho jo sirf `Student` (fee `40`) ya `Staff` (fee `0`) ho sakta hai, aur koi teesra hidden type code mein nahi ghus sakta.

## Definition

Sealed type `permits` keyword ke saath un types ki list deta hai jo use extend ya implement kar sakte hain, aur har permitted type ko `final`, `sealed`, ya `non-sealed` hona padta hai (`record` pehle se `final` hota hai). Sealed type par `switch` har permitted type ko handle karke `default` ke bina bhi complete ho sakta hai, aur `case Student student` jaisa pattern arm type test karne ke saath value ko variable mein bind bhi karta hai.

Chhota example: `"Meera"` naam ka `Student` `Meera` print karta hai, aur `"gate"` naam ki `Staff` desk `gate` print karti hai.

## How it works

### Permitted set

`sealed interface Pass permits Student, Staff {}` ka matlab hai ki sirf `Student` aur `Staff` hi `Pass` ko implement kar sakte hain. `record Student(String name) implements Pass {}` aur `record Staff(String desk) implements Pass {}` dono valid hain kyunki unka naam list mein hai, jabki is file mein koi teesra record `implements Pass` likhe to compile nahi hoga.

Jo permitted class `record` nahi hai, use `final` (aage koi subclass nahi), `sealed` (apni khud ki `permits` list ke saath), ya `non-sealed` (us branch ko dubara kholne ke liye) likhna zaroori hai. Kyunki records pehle se `final` hote hain, unpar `final` dubara nahi likhna padta.

`permits` mein likhe gaye types compiler ko dikhne chahiye—ya to isi file mein (jaisa yahan hai) ya alag packages mein `public` hokar.

### Switch jo complete ho

`label` method `Pass` par switch karta hai: jab value `Student` ho to `case Student student -> student.name()` chalta hai aur `"Meera"` return karta hai, aur jab `Staff` ho to `case Staff staff -> staff.desk()` `"gate"` return karta hai. Yahan koi `default` nahi hai kyunki compiler jaanta hai ki `Student` aur `Staff` hi poora permitted set hain—bilkul `enum` switch ki tarah, ek bhi arm hatane par compile error aa jayega.

Switch-expressions chapter ke `case TUE -> "dal"` se alag, yahan `case Student student` ek pattern arm hai jo runtime type check karke variable bind karta hai. Arrow (`->`) ki wajah se fall-through ab bhi nahi hota, isliye har arm sirf ek result deta hai.

`fee` method wahi exhaustive switch use karke naam aur desk ko ignore karta hai, aur `Student` ke liye `40` aur `Staff` ke liye `0` return karta hai. Pattern variable sirf apni arm ke scope mein rehta hai—`student` ko `Staff` arm mein use nahi kar sakte, aur aapko manual cast bhi nahi karna padta.

Ek open interface mein `default` likhna padta hai kyunki baad mein naya implementation aa sakta hai, aur woh `default` naye type ko chhupa deta hai. Hierarchy ko seal karne se naya type jodte hi har switch mein compile error aata hai jab tak aap naya case handle na karein.

| | sealed | open interface | pattern arm |
| --- | --- | --- | --- |
| Kya hai | Types ki band list | Koi bhi implement kar sake | Case jo test kare aur bind kare |
| Syntax | `sealed interface Pass permits Student, Staff` | `interface Pass` | `case Student student -> student.name()` |
| Kab use karo | Pass sirf student ya staff ho | Plugin jo koi bhi jode | Har permitted type ka ek result |
| Speed ya memory | Wahi objects | Wahi | Bina cast, ek arm |
| Common pitfall | permits mein type bhoolna | Switch jo naya type na dekh sake | Default jo missing arm chhupa de |

Kaun sa chunoon? Cards ka fixed set ho to use seal karo aur uspe switch karo. Jo callback koi bhi implement kar sake, use khula chhodo. Phir `default` rakho, ya interface pe method rakho. Type seal karke akeli implementation ko `non-sealed` mat karo jab tak us branch ko kholna na ho.

Records immutable rehte hain. `label` pass nahi badalta. Do calls do alag objects deti hain. Print order calls ka order hai. Pehle Meera, phir gate. Dono calls main pe hoti hain. Is chapter ke samples mein thread nahi hai.

## Example

Yahan `sealed` `Pass` interface par do exhaustive switches hain—pehla label nikalta hai aur doosra fee calculate karta hai. Output lines guess karein.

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

Kyunki `Pass` sirf `Student` aur `Staff` ko permit karta hai, `label` `student` bind karke `"Meera"` aur `staff` bind karke `"gate"` return karta hai, jabki `fee` bina kisi `default` branch ke `40` aur `0` deta hai. Agar koi teesra type `Pass` implement karne ki koshish kare toh woh compile nahi hoga jab tak use `permits` mein jodkar har switch mein handle na kiya jaaye.

Khud try karo: `label(new Student("Meera"))` aur `label(new Staff("gate"))` kya print karenge?

:::answer
`Meera`, phir `gate`. Pehli pattern arm `student` ko bind karke `student.name()` call karti hai, aur doosri `staff` ko bind karke `staff.desk()` call karti hai. Na cast ki zaroorat hai aur na `default` branch ki, aur ek bhi arm hatane par compile error aayega kyunki sealed set poora cover nahi rahega.
:::

## Common mistakes

- `permits` list mein shamil kiye bina kisi class ya record se `Pass` implement karwana.
- Permitted class par `final`, `sealed`, ya `non-sealed` na likhna (sirf `record` apne aap `final` hota hai).
- Aisa `default` branch likhna jo chhupe hue missing subtype arm ko chhupa de.
- Pattern variable ko uske apne `case` arm ke bahar use karne ki koshish karna.
- Jab `case Student student` ne variable pehle hi bind kar diya ho tab manual cast likhna.
- `Pass` ko unsealed chhodkar yeh ummeed karna ki compiler sabhi implementations par `switch` check karega.

## Summary

- **Closed hierarchy:** `sealed interface Pass permits Student, Staff` implementations ko sirf inhi do types tak seemit rakhta hai.
- **Permitted records:** `Student` aur `Staff` `Pass` implement karte hain aur `name()` tatha `desk()` accessors ke saath implicitly `final` hote hain.
- **Exhaustive label switch:** `Student` aur `Staff` match karke bina `default` ke `"Meera"` aur `"gate"` print karta hai.
- **Exhaustive fee switch:** Usi closed set par `Student` ko `40` aur `Staff` ko `0` deta hai.
- **Pattern arms:** `case Student student -> ...` type test karke variable bind karta hai aur fall through nahi karta.

Aage aakhri project ek chhoti service mein record, file storage, aur thread-safe counter ko ek saath rakhta hai.

## Practice

1. `label` `new Student("Meera")` aur `new Staff("gate")` par switch karta hai. Kya print hoga, aur `default` branch ki zaroorat kyun nahi hai?

:::answer
`Meera`, phir `gate`. `case Student student` `student.name()` aur `case Staff staff` `staff.desk()` return karta hai. Kyunki `Pass` `sealed` hai aur sirf `Student` tatha `Staff` ko permit karta hai, compiler jaanta hai ki `default` ke bina bhi switch complete hai.
:::

2. `fee` `Student` ke liye `40` aur `Staff` ke liye `0` return karta hai. Dono output lines kya hongi?

:::answer
`40`, phir `0`. Switch runtime type par match karta hai aur `name` ya `desk` ko nahi padhta. Compiler ko dono arms chahiye hote hain, aur kyunki records immutable hain, `fee` mile hue pass ko badal nahi sakta.
:::

## Interview Q&A

:::qa
Ordinary interface ke mukable sealed interface mein kya badalta hai?
---
Ordinary interface ko kisi bhi file ka koi bhi type implement kar sakta hai, jabki `sealed` interface `permits` ke zariye apne allowed subtypes ka naam tay karta hai (jaise `Pass permits Student, Staff`). Har permitted subtype ko `final`, `sealed`, ya `non-sealed` hona padta hai (`record` apne aap `final` hota hai), aur list se bahar ka koi bhi implementation compile nahi hota.
:::

:::qa
Switch mein default branch kyun nahi hai?
---
Kyunki `Pass` sealed hai, compiler jaanta hai ki `Student` aur `Staff` hi ekmatra possible implementations hain—bilkul `enum` switch ki tarah. `default` lagane se baad mein naya subtype jodne par missing arm chhup sakta hai, jabki `default` na hone par bhoola hua case turant compile error ban jata hai.
:::

:::qa
case Student student -> ... kya karta hai?
---
Yeh ek pattern-matching switch arm hai: agar runtime value `Student` hai, toh yeh match hokar usi arm ke andar typed variable `student` bind karta hai taaki aap bina cast kiye seedha `student.name()` call kar sakein. Variable ka scope sirf apni arm tak rehta hai, aur arrow syntax (`->`) fall-through rokta hai.
:::

:::qa
Yahan permitted subtypes records kyun hain?
---
Kyunki `Pass` simple immutable data (`name` ya `desk`) hai. Records apne aap `equals`, `toString`, aur `final` immutability dete hain—jisse sealed rule bhi poora hota hai aur fee tay hone ke baad pass badal nahi sakta. Alag types (`Student` vs. `Staff`) rakhne se boolean flags ki zaroorat bhi nahi padti.
:::

:::qa
Type ko unsealed kab chhodna chahiye?
---
Jab bahari code ya plugins ko naye implementations jodne ki azaadi chahiye ho; aise mein `switch` ko `default` arm chahiye hoti hai. Kisi permitted subtype par `non-sealed` lagane se sirf woh branch khulti hai, jabki `Pass` ko band rakhne se naya pass type aate hi har switch mein compile-time review pakka hota hai.
:::
