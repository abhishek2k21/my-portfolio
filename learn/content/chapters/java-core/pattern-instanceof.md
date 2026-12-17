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

Purana `instanceof` type test karta hai, aur uske baad alag cast wahi type dobara likhta hai. Test aur cast alag ho jayein to cast `ClassCastException` phenk sakti hai. Pattern ek hi step mein test karta hai aur naam bind karta hai. Java 17 ki job yeh Java 16 wala feature maangti hai, kyunki 17 us release ke baad ka LTS hai. Asli job mein ek `Object` field kabhi `String` hoti hai aur kabhi nahi, aur naam sirf safal test ke andar milta hai.

## Definition

Pattern `instanceof` type test karta hai aur safal test pe variable bind karta hai. English mein is feature ko pattern matching for `instanceof` kehte hain. Yeh Java 16, March 2021, mein final hua. Java 17, September 2021, LTS hai aur is feature ko include karta hai. Feature Java 17 mein paida nahi hua. Chhota example: value `"Meera"` ho to `instanceof String name` `name` bind karta hai aur print `Meera` hai.

## How it works

### Test aur cast ek step hain

Purana code pehle `instanceof String` likhta hai aur phir `(String) value` se cast karta hai. Cast type ko doosri baar likhta hai. Agar test `Integer` kahe aur cast `String` rahe, to program compile ho sakta hai aur run pe `ClassCastException` aati hai. Pattern `instanceof String name` test aur binding ek saath karta hai. Test safal ho to `name` us `String` ka naam hai. Test fail ho to `if` ki body chalti hi nahi. Doosri cast hai hi nahi, isliye test aur cast ka jhagda khatam ho jaata hai.

Pehla program value `"Meera"` rakhta hai. Woh `String` hai, isliye `name` bind hota hai aur print `Meera` hai. Doosra program `Integer.valueOf(4)` rakhta hai. Woh `String` nahi hai, isliye `else` chalta hai aur print `other` hai. `name` us `else` mein scope mein nahi hai. Compiler use wahan reject karta hai, kyunki test ne `String` prove nahi kiya. Scope hi binding ko safe banata hai. Aap aisa naam use nahi kar sakte jise test ne na diya ho.

### null bind nahi hota

`null instanceof String name` false hai. Test `NullPointerException` nahi phenkta. Binding hoti hi nahi, isliye `name` pe call nahi pahunchti. Purane cast mein `null` ko `String` maan lena alag sawal hai, kyunki cast `null` ko allow karti hai aur baad ki call girti hai. Pattern pe null seedha fail branch hai. Is page ka doosra program null nahi hai. Woh `Integer` hai, taaki `other` ek asal object se aaye.

Yeh type test wahi test hai jo purana `instanceof` karta tha. Pattern use tez nahi karta aur sasta bhi nahi karta. Woh doosri cast hata deta hai, jo test se alag ho sakti thi. Wajah safety hai, speed nahi. `Integer` ko `String` naam dena galat hota. `else` wahi galat binding rokta hai.

Purane cast ko pattern se badalte waqt test wahi type hona chahiye jo cast tha. Agar purana code `Integer` check karta tha aur phir `String` cast karta tha, to woh bug tha. Pattern us doosri cast ko likhne deta hi nahi, isliye jhagda compile pe ruk jaata hai. Naya code `else` mein doosri binding laga sakta hai. Is page ka doosra program seedha `other` print karta hai, taaki fail branch ka farak dikhe bina doosre naam ke. Number `4` us branch mein print nahi hota.

Java 17 ki job is syntax ko pehchanti hai kyunki Java 17 mein Java 16 ke final tools maujood hain. Interview mein date Java 16 bolo. Java 17 ko is feature ki janm date mat bolo. Java 17 LTS hai, isliye job us JDK pe yeh code chalati hai.

| | Pattern `instanceof` | `instanceof` aur alag cast |
| --- | --- | --- |
| Kya hai | Test aur binding ek step mein | Test ek line, cast doosri line |
| Syntax | `instanceof String name` | `instanceof String` phir `(String) value` |
| Kab use karo | Naam sirf safal test ke andar chahiye | Purana code jo abhi pattern pe nahi aaya |
| Speed ya memory | Wahi type test. Tez ya sasta nahi. Doosri cast nahi | Wahi type test, aur ek cast jo test se alag ho sakti hai |
| Common pitfall | `else` mein `name` use karna | Test `Integer` ho aur cast `String` ho |

Kaun sa chunoon? Naya code pattern chuno, kyunki naam tabhi milta hai jab test safal ho. Purani cast tab chhodo jab test aur cast alag ho sakte hon.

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
