---
title: "Pattern instanceof"
slug: pattern-instanceof
section: java-core
description: "instanceof String name type test karta hai aur name bind karta hai. String pe Meera print hota hai."
tags: ["instanceof", "pattern", "java-16"]
code: java
template: concept
---

## Why it matters

Purane `instanceof` mein aap pehle type check karte ho aur phir agle step mein wahi type dobara cast mein likhte ho. Agar test aur cast alag ho jayein, to runtime par `ClassCastException` aa sakti hai. Pattern matching ek hi step mein type check karta hai aur variable bind kar deta hai. Java 17 wali jobs mein yeh Java 16 ka feature expect kiya jaata hai, kyunki 17 uske baad aaya LTS version hai. Asli job mein ek `Object` field kabhi `String` hoti hai aur kabhi nahi, aur aap chahte ho ki typed variable sirf tabhi mile jab check pass ho.

## Definition

Pattern `instanceof` object ka type check karta hai aur check pass hone par ek local variable bind kar deta hai. English mein is feature ko pattern matching for `instanceof` kehte hain. Yeh Java 16 (March 2021) mein final hua tha aur Java 17 (September 2021 LTS) mein shaamil hai—matlab yeh Java 16 mein aaya tha, 17 mein nahi bana tha. Chhota example: agar `value` `"Meera"` hai, to `value instanceof String name` `name` ko bind karta hai aur `Meera` print hota hai.

## How it works

### Test aur cast ek step hain

Purana code pehle `instanceof String` likhta hai aur phir `(String) value` se cast karta hai, yani type do baar likhna padta hai. Agar galti se test mein `Integer` aur cast mein `String` likh diya jaye, to program compile ho jaata hai aur run time par `ClassCastException` de deta hai. Pattern `instanceof String name` test aur binding dono ek saath karta hai: check pass ho to `name` apne aap `String` ban jaata hai, aur fail ho to `if` block chalta hi nahi. Kyunki alag se cast likhni hi nahi padti, test aur cast ke beech mismatch ka chance khatam ho jaata hai.

Neeche ke pehle program mein `value` `"Meera"` hai. Kyunki woh ek `String` hai, `name` bind hota hai aur `Meera` print hota hai. Doosre program mein `value` `Integer.valueOf(4)` hai, jo `String` nahi hai, isliye `else` block chalta hai aur `other` print hota hai. `else` block mein `name` scope mein nahi hota—compiler use wahan allow nahi karta kyunki check ne yeh prove nahi kiya ki `value` ek `String` hai. Isi scoping se binding safe rehti hai.

### null bind nahi hota

`null instanceof String name` bina `NullPointerException` diye `false` deta hai, aur binding hoti hi nahi. Purane manual cast mein `(String) null` allow ho jaata hai aur baad mein method call karne par error aati hai, jabki pattern mein `null` seedha fail branch mein chala jaata hai. Is page ke doosre program mein `value` `null` nahi balki ek `Integer` object hai, isliye `other` print hota hai.

Andar se yeh wahi type check hai jo purana `instanceof` karta tha. Pattern ise tez ya sasta nahi banata; iska asli fayda safety hai, kyunki yeh us alag cast ko hata deta hai jo test se match na karne par bug la sakti thi.

Purane cast ko pattern se badalte waqt pattern ka type wahi hona chahiye jo cast mein tha. Agar purana code `Integer` check karke `String` mein cast kar raha tha, to woh pehle se ek bug tha, aur pattern us galti ko compile time par hi rok deta hai. `else` branch mein aap chaho to koi aur type check karke naya variable bind kar sakte ho, halanki hamare doosre program mein seedha `other` print kiya gaya hai taaki fail branch saaf dikhe.

Java 17 ki jobs mein yeh syntax isliye poocha jaata hai kyunki Java 17 mein Java 16 ke final features maujood hain. Interview mein saaf batayein ki yeh feature Java 16 mein final hua tha aur Java 17 LTS mein carry forward hua.

| | Pattern `instanceof` | `instanceof` aur alag cast |
| --- | --- | --- |
| Kya hai | Test aur binding ek step mein | Test ek line, cast doosri line |
| Syntax | `instanceof String name` | `instanceof String` phir `(String) value` |
| Kab use karo | Naam sirf safal test ke andar chahiye | Purana code jo abhi pattern pe nahi aaya |
| Speed ya memory | Wahi type test. Tez ya sasta nahi. Doosri cast nahi | Wahi type test, aur ek cast jo test se alag ho sakti hai |
| Common pitfall | `else` mein `name` use karna | Test `Integer` ho aur cast `String` ho |

Kaun sa use karein? Naye code mein pattern `instanceof` chuno, kyunki isme variable tabhi milta hai jab test pass ho. Purana cast sirf legacy code mein dikhta hai jahan abhi pattern syntax nahi lagaya gaya hai.

## Example

Yahan `value` mein `"Meera"` hai. Output dekhne se pehle guess karein: `Meera` print hoga ya `else` chalega?

```java NameBind.java run
public class NameBind {
    public static void main(String[] args) {
        // instanceof binds the name when the value is a String
        Object value = "Meera";
        if (value instanceof String name) {
            System.out.println(name);
        }
    }
}
```

**Expected output**

```output
Meera
```

Kyunki `value` ek `String` hai, pattern match ho jaata hai, `name` bind hota hai, aur `Meera` print hota hai. Alag se cast likhne ki zaroorat nahi padti, aur `name` sirf `if` block ke andar hi accessible rehta hai.

Doosre program mein `Integer` rakha gaya hai. Output se pehle guess karein: `Meera` print hoga ya `other`?

```java OtherBind.java run
public class OtherBind {
    public static void main(String[] args) {
        // an Integer is not a String, so the else prints other
        Object value = Integer.valueOf(4);
        if (value instanceof String name) {
            System.out.println(name);
        } else {
            System.out.println("other");
        }
    }
}
```

**Expected output**

```output
other
```

`Integer.valueOf(4)` ek `Integer` object hai, `String` nahi, isliye pattern fail ho jaata hai aur `else` block `other` print karta hai. `else` mein `name` scope ke bahar hota hai, isliye compiler use wahan use karne par error deta hai. Number `4` print nahi hota kyunki yeh program value ka hisaab nahi, balki type check ki branching dikha raha hai.

Khud try karo: agar `value` `null` ho to pattern `true` hoga ya `false`, aur `else` block mein `name` kyun nahi likh sakte?

:::answer
`null instanceof String name` bina `NullPointerException` diye `false` return karta hai aur koi variable bind nahi hota. `else` block mein `name` scope ke bahar rehta hai kyunki check ne `value` ka `String` hona prove nahi kiya. `OtherBind` mein `value` `null` nahi balki ek `Integer` hai, isliye woh `other` print karta hai.
:::

## Common mistakes

- Yeh maanna ki yeh feature Java 17 mein bana tha; asal mein yeh Java 16 mein final hua aur Java 17 mein include kiya gaya.
- `else` block mein `name` use karne ki koshish karna, jahan check fail ho chuka hota hai aur variable scope mein nahi hota.
- Pattern check ke baad bhi alag se manual cast likhna, jisse dobara type mismatch ka risk aa sakta hai.
- `null` par `NullPointerException` ki ummeed rakhna; `null instanceof String name` seedha `false` deta hai.
- Pattern `instanceof` ko purane `instanceof` se zyada tez samajhna; iska fayda speed nahi balki extra cast hatane se milne wali safety hai.

## Summary

- **Ek hi step.** `instanceof String name` ek saath type test karta hai aur match hone par `name` bind kar deta hai.
- **Meera.** Jab `value` `"Meera"` ho, to bina alag cast ke `Meera` print hota hai.
- **other.** Jab `value` ek `Integer` ho, to pattern fail hota hai aur `else` block `other` print karta hai.
- **Tight scope.** `name` sirf wahan scope mein rehta hai jahan compiler ko pakka pata ho ki `value` ek `String` hai, isliye `else` mein yeh nahi milta.
- **Java 16 ka feature.** Yeh March 2021 mein Java 16 ke saath final hua aur Java 17 LTS mein shaamil hai, isliye Java 17 interviews mein poocha jaata hai.

Agla chapter Virtual threads hai, jahan `startVirtualThread` ke baad `join` aata hai aur `main` `done` print karta hai.

## Practice

1. `NameBind` kya print karta hai, aur isme alag cast kahan gayi?

:::answer
Yeh `Meera` print karta hai. Kyunki `value` ek `String` hai, pattern seedha `name` bind karta hai aur `if` block use print kar deta hai. Alag `(String)` cast ki zaroorat nahi padti kyunki test aur binding ek hi step mein ho jaate hain, jisse `ClassCastException` ka risk khatam ho jaata hai.
:::

2. `OtherBind` `other` kyun print karta hai, aur `else` block mein `name` compile kyun nahi hoga?

:::answer
`Integer.valueOf(4)` ek `String` nahi hai, isliye pattern fail ho jaata hai aur `else` block `other` print karta hai. `name` wahan scope ke bahar hai—compiler use reject kar deta hai kyunki test ne `String` hona prove nahi kiya. Is program mein `4` print nahi hota.
:::

## Interview Q&A

:::qa
Pattern instanceof purani cast se kya alag karta hai?
---
Purane tarike mein `instanceof` check ke baad alag se cast likhni padti thi, aur agar test aur cast ke type alag ho jayein to runtime par `ClassCastException` aa sakti thi. `instanceof String name` type check aur variable binding dono ek hi step mein karta hai. `"Meera"` par `name` bind ho kar print hota hai, aur `Integer` par `else` `other` print karta hai—bina kisi doosri cast ke.
:::

:::qa
name else block mein kyun nahi milta?
---
`name` sirf wahin scope mein rehta hai jahan compiler guarantee kar sake ki pattern match hua hai. `else` mein aane ka matlab hai ki test fail hua aur `value` `String` nahi hai, isliye compiler type-safety ke liye wahan `name` ko allow nahi karta.
:::

:::qa
Yeh Java 16 ka feature hai ya Java 17 ka?
---
Pattern matching for `instanceof` Java 16 (March 2021) mein final hua tha aur Java 17 (September 2021 LTS) mein carry forward hua. Java 17 wali jobs mein yeh expected hota hai kyunki woh agla LTS release hai, par interview mein saaf batayein ki yeh Java 16 mein final hua tha.
:::

:::qa
null aur speed ke baare mein kya kehna sahi hai?
---
`null instanceof String name` bina `NullPointerException` diye `false` deta hai aur koi binding nahi hoti. Andar se yeh wahi type check karta hai jo purana `instanceof` karta tha, isliye yeh tez ya sasta nahi hai; iska asli fayda redundant cast hatana hai.
:::
