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

Value `"Meera"` hai. Output se pehle guess karo: print `Meera` hoga ya `else` chalega?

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

`value` `String` hai, isliye pattern safal hota hai. `name` usi string se bind hota hai. Print `Meera` hai. Alag cast nahi hai. `name` sirf `if` ki body mein hai.

Doosra program `Integer` rakhta hai. Output se pehle guess karo: line `Meera` hogi ya `other`?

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

`Integer.valueOf(4)` ek `Integer` object hai. Woh `String` nahi hai, isliye pattern fail hota hai. `else` print `other` karta hai. `name` `else` mein maujood nahi hai. Compiler us naam ko wahan nahi chalne deta. Number `4` print nahi hota, kyunki yeh program type ka farak dikhata hai, value ka hisaab nahi.

Khud try karo. `value` null ho to pattern true hoga ya false, aur `else` mein `name` kyun nahi likh sakte?

:::answer
`null instanceof String name` false hai. Test `NullPointerException` nahi phenkta, aur binding hoti hi nahi. `else` mein `name` scope ke bahar hai, kyunki test ne `String` prove nahi kiya. `OtherBind` null nahi hai. Woh `Integer` hai aur `other` print karta hai.
:::

## Common mistakes

- Is feature ko Java 17 ka janm kehna. Yeh Java 16 mein final hua, aur Java 17 use include karta hai.
- `else` mein `name` use karna. Wahan test fail ho chuka hota hai.
- Test ke baad alag cast likhna, jo pattern se disagree kar sake.
- `null` pe `NullPointerException` ki ummeed rakhna. Pattern null pe false hai.
- Is test ko purane `instanceof` se tez kehna. Wajah doosri cast hatana hai.

## Summary

- **Ek step.** `instanceof String name` test karta hai aur safal hone pe `name` bind karta hai.
- **Meera.** Value `"Meera"` ho to print `Meera` hai, bina alag cast ke.
- **other.** Value `Integer` ho to pattern fail hota hai aur print `other` hai.
- **Scope.** `name` sirf us jagah hai jahan compiler ko `String` pata hai. `else` mein naam nahi hai.
- **Java 16.** Feature March 2021 mein final hua. Java 17 ki job ise isliye maangti hai kyunki 17 LTS uske baad hai.

Agla chapter Virtual threads hai, jahan `startVirtualThread` ke baad `join` aata hai aur `main` `done` print karta hai.

## Practice

1. `NameBind` kya print karta hai, aur alag cast kahan gayi?

:::answer
Print `Meera` hai. Value `String` hai, isliye pattern `name` bind karta hai aur body wahi print karti hai. Alag `(String)` cast nahi hai. Test aur binding ek step hain, isliye cast test se alag ho kar `ClassCastException` nahi phenk sakti.
:::

2. `OtherBind` `other` kyun print karta hai, aur `else` mein `name` kyun nahi chalega?

:::answer
`Integer.valueOf(4)` `String` nahi hai, isliye pattern fail hota hai aur `else` `other` print karta hai. `name` us branch mein scope ke bahar hai. Compiler use reject karta hai, kyunki test ne `String` prove nahi kiya. Number `4` is program ka output nahi hai.
:::

## Interview Q&A

:::qa
Pattern instanceof purani cast se kya alag karta hai?
---
Purana code instanceof ke baad alag cast likhta hai. Test aur cast alag ho jayein to run pe ClassCastException aa sakti hai. instanceof String name test aur binding ek step mein karta hai. Meera pe name bind hota hai aur print Meera hai. Integer pe else other print karta hai. Doosri cast hai hi nahi.
:::

:::qa
name else mein kyun nahi milta?
---
name sirf wahan scope mein hai jahan compiler ko pata hai ki test safal hua. else ka matlab test fail hua, isliye String prove nahi hui. Compiler name ko us branch mein reject karta hai. Yahi scope binding ko safe rakhta hai. Aap aisa naam nahi padh sakte jo test ne diya hi na ho.
:::

:::qa
Yeh Java 16 ka feature hai ya Java 17 ka?
---
Pattern matching for instanceof Java 16, March 2021, mein final hua. Java 17, September 2021, LTS hai aur is feature ko include karta hai, kyunki 17 us release ke baad hai. Feature 17 mein paida nahi hua. Java 17 ki job yeh syntax maangti hai. Interview mein final date Java 16 bolo.
:::

:::qa
null aur speed ke bare mein kya kehna sahi hai?
---
null instanceof String name false hai. Test NullPointerException nahi phenkta, aur binding hoti hi nahi. Yeh wahi type test hai jo purana instanceof karta tha. Pattern use tez ya sasta nahi karta. Woh doosri cast hata deta hai. Wajah yeh hai ki test aur naam ek jagah hon, speed nahi.
:::
