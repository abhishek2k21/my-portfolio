---
title: Strings
slug: strings
section: java-core
description: String text rakhta hai aur badalta nahi. equals letters dekhta hai, == object dekhta hai.
tags: [string, equals, immutability]
template: concept
---

## Why it matters

Attendance sheet pe `meera` hai. Gate `  meera  ` padhta hai aur phir bhi reject karta hai, kyunki spaces characters hain aur trim ka result store nahi hua. Do emails pe `==` kabhi literals pe pass ho jata hai aur wahi letters runtime pe banne pe fail. Exception nahi aata. Backend request mein naam, city, aur UPI id hoti hai. Galat compare se galat insaan andar chala jata hai, ya sahi wala bahar reh jata hai. Interviewer immutability, pool, `equals` versus `==`, aur woh methods maangta hai jo naya `String` dete hain. Asli job mein signup form screen pe barabar dikhta hai aur check mein barabar nahi hota.

## Definition

`String` ek object hai jo characters ka fixed sequence rakhta hai. Object banne ke baad uske characters nahi badalte. Jo method edit jaisa dikhe, woh naya `String` deta hai aur purana waisa hi chhodta hai.

Canteen ka printed token socho. Aap uspe naya naam nahi kuredte. Counter se doosra token maangte ho. Pehla token doosre haath mein ab bhi hai, agar aapne use rakha ho.

Chhota example: `"  meera  ".trim()` naya text `meera` hai. Original, spaces samet, ab bhi wahi hai agar koi variable uspe point kare.

## How it works

### Text ek object hai

`String` class hai, `int` jaisa primitive slot nahi. Variable object ka reference rakhta hai. Double quotes `String` banate hain. Single quotes `char` banate hain. `"A"` aur `'A'` alag type hain. `String` `null` ho sakta hai, matlab variable kisi object pe point nahi karta. `null` pe method call throw karti hai. Woh crash neeche ke programs mein nahi hai. Safe aadat: `equals` us text pe call karo jise aap pehle se jaante ho. `"meera".equals(typed)` tab false hai jab `typed` `null` ho, aur crash nahi hota.

`length()` method hai, isliye parentheses hain. Array ki `length` field hai, parentheses nahi. Count mein spaces aate hain. Index `0` pehla character hai, array wala hi rule. `charAt` ek character padhta hai. Woh `String` return nahi karta.

### Characters kyun nahi badalte

Immutability ka matlab object edit nahi hone deta. `trim`, `toUpperCase`, `substring`, aur `replace` purane object ko nahi likhte. Woh naya object banate hain. Agar aap return value chhod do, variable purane text pe hi rehta hai aur gate ko spaces dikhte hain. Naya reference store karo: `String clean = raw.trim();`.

Language ise isliye aise rakhti hai. Kai variables ek hi `String` share kar sakte hain, pool bhi. Agar ek login shared object ke letters badal de, baaki har login bhi badal jaaye. `String` apna hash cache karta hai. Baad ke maps usi pe tikte hain. Maps aage ke chapter ka topic hai. Yahan itna hai ki fixed text share karna safe hai.

`substring` woh characters copy karta hai jo woh rakhta hai. Purani kitaabein kehti hain ki woh parent array share karta hai aur badi text memory mein atak sakti hai. Woh sharing Java 7 update 6 mein khatam hui. JDK 21 pe copy hi rule hai, isliye chhota slice poore parent ko zinda nahi rakhta. End index exclusive hai: `substring(3, 7)` index 3, 4, 5, aur 6 leta hai. `length()` se aage ka end, ya aakhri index ke baad `charAt`, `StringIndexOutOfBoundsException` throw karta hai. Woh calls yahan samjhaye gaye hain, run nahi kiye.

### Pool, intern, aur ==

String literals pool mein jaate hain. Source mein do jagah `"UPI"` likha ho to dono variables ek object pe point karte hain, isliye `==` true hai. `new String("UPI")` letters ko naye object mein copy karta hai jo pooled wala nahi hai. `==` false hai aur `equals` true hai. `intern()` pool se un letters ka shared object maangta hai. `intern()` ke baad literal se `==` phir true hai.

Do literals ka join, `"UP" + "I"`, compiler ek literal bana deta hai, isliye woh bhi pooled hai. Jo join variable use kare, `left + "I"`, program chalte waqt banta hai. Woh result naya `String` hai. Letters `"UPI"` se milte hain aur object nahi milta, isliye `==` false hai. Isliye do literals wala test pass ho jata hai aur baad mein bana hua text fail. `equals` letters poochta hai. Gate ka sawal wahi hai.

| | == | equals |
| --- | --- | --- |
| Kya hai | Wahi object hai ya nahi | Wahi characters hain ya nahi |
| Syntax | `a == b` | `a.equals(b)` |
| Kab use karo | Sach mein ek object ka sawal ho | Naam, email, city, id |
| Speed ya memory | Ek reference check | Characters pe chalta hai |
| Common pitfall | Do literals pe true, baad mein bane letters pe false | Null variable pe call karna |

Kaun sa chunoon? Text ke liye `equals`. `==` tab jab sawal yeh ho ki do variables ek object share karte hain. Woh pool ka lesson hai, login check nahi.

`equalsIgnoreCase` case fold karke compare karta hai. `compareTo` `0` deta hai jab letters milen, negative jab pehla string pehle sort ho, aur positive jab ulta ho. `"meera".compareTo("rahul")` `-5` hai kyunki `m` , `r` se paanch code units pehle hai. Us `-5` ko boolean mat samajhna. Zero ka matlab equal. Baaki sab not equal.

### Fresher se jo methods pooche jaate hain

`trim` dono ends se woh code points hatata hai jo space U+0020 ya usse chhote hon. `strip`, Java 11 se, doosre Unicode spaces bhi hatata hai. Form ka ordinary space ho to `trim` dikhana hai. `isEmpty` sirf `""` pe true hai, length 0. `isBlank` `""` pe bhi true hai aur sirf whitespace wali string pe bhi, isliye `"  ".isEmpty()` false hai aur `"  ".isBlank()` true hai. `contains` sequence dhoondhta hai. `replace` literal sequence badalta hai, pattern nahi. `indexOf` pehla index deta hai, ya `-1` jab piece missing ho. `split` pattern pe kaat-ta hai. Hyphen safe hai. Dot special pattern hai, isliye yeh chapter `-` pe kaat-ta hai aur dot use nahi karta.

`toUpperCase` aur `toLowerCase` naya string dete hain. Woh edit nahi karte. `+` se jodna bhi naya `String` deta hai. Ek greeting jaisa expression theek hai. Loop jo `plus = plus + name` kare, har pass pe naya `String` banata hai aur purana fenk deta hai. Jo buffer woh copies bachata hai, agla chapter hai. `StringBuilder` wahan seekhoge. Is chapter mein buffer nahi banta.

## Example

Do `"UPI"` literals, ek `new String`, aur ek join jo variable se guzarta hai. Output se pehle har line guess karo. Chauthi line `intern` hai. Paanchvi join hai.

```java PoolCheck.java run
public class PoolCheck {
    public static void main(String[] args) {
        // literals share one pooled object; new and + do not
        String a = "UPI";
        String b = "UPI";
        String c = new String("UPI");
        String left = "UP";
        String built = left + "I";
        System.out.println(a == b);
        System.out.println(a == c);
        System.out.println(a.equals(c));
        System.out.println(a == c.intern());
        System.out.println(a == built);
        System.out.println(a.equals(built));
    }
}
```

**Expected output**

```output
true
false
true
true
false
true
```

`a` aur `b` wahi pooled object hain, isliye pehli line true hai. `c` alag object hai, letters wahi hain, isliye `==` false hai aur `equals` true hai. `intern` pooled object deta hai, isliye chauthi line true hai. `built` runtime pe banta hai, isliye naya object hai. Letters phir bhi milte hain, aakhri line wahi hai. Login ka fix `equals` hai. Yeh program dono jawab print karta hai taaki dikhe aapne kaun sa sawal poocha.

Form field mein spaces hain. Raw line guess karo, spaces samet, phir stored results.

```java NameClean.java run
public class NameClean {
    public static void main(String[] args) {
        // trim and case methods return a new String
        String raw = "  meera  ";
        String clean = raw.trim();
        String loud = clean.toUpperCase();
        System.out.println(raw);
        System.out.println(clean);
        System.out.println(loud);
        System.out.println(raw.length());
        System.out.println(clean.length());
        System.out.println(clean.equals("meera"));
        System.out.println(clean.equalsIgnoreCase("MEERA"));
        System.out.println(clean.contains("ee"));
        System.out.println(clean.replace("ee", "i"));
        System.out.println(clean.isEmpty());
        System.out.println("  ".isEmpty());
        System.out.println("  ".isBlank());
        System.out.println(clean.compareTo("rahul"));
    }
}
```

**Expected output**

```output
  meera  
meera
MEERA
9
5
true
true
true
mira
false
false
true
-5
```

`raw` nau characters hai: do spaces, paanch letters, do spaces. `trim` `meera` deta hai aur `raw` nahi badalta, isliye pehli line mein spaces ab bhi hain. `loud` teesra object hai. `replace` `mira` deta hai aur `clean` ko edit nahi karta. `isEmpty` `meera` pe bhi false hai aur do spaces pe bhi. `isBlank` do spaces pe true hai. `compareTo` `-5` hai, pass ya fail ka flag nahi. Agar aap `raw.trim();` likh kar `raw` print karte, spaces ab bhi rehti. Fix `clean` mein assignment hai.

Roll number ek `String` hai, hyphens ke saath. Year slice aur aakhri piece guess karo.

```java RollSlice.java run
public class RollSlice {
    public static void main(String[] args) {
        // end index is exclusive; split cuts on the hyphen
        String roll = "CS-2024-18";
        System.out.println(roll.length());
        System.out.println(roll.charAt(0));
        System.out.println(roll.substring(3, 7));
        System.out.println(roll.indexOf("2024"));
        String[] parts = roll.split("-");
        System.out.println(parts.length);
        System.out.println(parts[0]);
        System.out.println(parts[2]);
    }
}
```

**Expected output**

```output
10
C
2024
3
3
CS
18
```

Das characters, index 0 `C` hai, aur `substring(3, 7)` `2024` hai kyunki index 7, agla hyphen, shamil nahi. `indexOf` `2024` ko index 3 pe milta hai. `split` teen slots ka array deta hai. Slot 0 course hai, slot 2 `18` hai. `parts[3]` range se bahar hota. Woh call run nahi ki.

Khud try karo. `"  UPI  ".trim().toLowerCase()` `id` mein store hai. `id` kya hai, aur `"upi".equals(id)` kya print karega?

:::answer
`trim` `UPI` deta hai aur `toLowerCase` `upi` deta hai, isliye `id` `upi` hai. `"upi".equals(id)` `true` print karta hai. Original spaced text nahi badalta agar doosra variable ab bhi uspe point kare. Literal pe `equals` call karna safe hai, chahe doosri side null ho.
:::

## Common mistakes

- `trim` ya `toUpperCase` ka return chhod dena aur purana variable print karna.
- `==` isliye lagana kyunki do literals wale chhote test mein chal gaya.
- `length` bina parentheses ke likhna. Woh compile nahi hota. Bina parentheses wala array ka field hai.
- `substring` mein end index shamil samajhna. End exclusive hai.
- `typed.equals("meera")` jab `typed` null ho sakta hai. `equals` literal pe call karo.
- `compareTo` ka `-5` boolean padhna. Sirf `0` ka matlab wahi letters hai.

## Summary

- **Fixed text.** `String` nahi badalta. Methods naya object dete hain, aur woh reference store karna padta hai.
- **Pool.** Literals ek object share karte hain. `new String` aur runtime `+` nahi, jab tak `intern` na ho.
- **equals.** Letters ke liye `equals` use karo. `==` sirf usi object ke liye.
- **Indexes.** `length()` characters ginta hai, `charAt` aur `substring` indexes use karte hain, aur end index exclusive hai.
- **Empty aur blank.** `isEmpty` length 0 hai. `isBlank` tab bhi true hai jab har character whitespace ho.

Aage aap loop mein naam jodoge bina har pass pe poora text copy kiye. Woh buffer `StringBuilder` hai.

## Practice

1. Gate `id` ko `new String("upi")` rakhta hai aur typed value literal `"upi"` hai. `==` aur `equals` kya print karte hain?

:::answer
`==` `false` print karta hai kyunki `new String` pooled literal se alag object hai. `equals` `true` print karta hai kyunki letters milte hain. Login ko `equals` chahiye. Stored id pe `intern` `==` ko bhi true bana dega, aur woh pool ki trick hai, form ka check nahi.
:::

2. `String city = "  Pune";` aur agla line `city.trim();` hai, phir `System.out.println(city)`. Kya print hota hai, aur fix kya hai?

:::answer
Print `  Pune` hai, do leading spaces ke saath. `trim` ne naya `String` diya aur program ne use chhod diya, isliye `city` purane object pe hi hai. Fix `city = city.trim();` hai, ya naya variable jo return value rakhe. Us assignment ke baad print `Pune` hai.
:::

## Interview Q&A

:::qa
String immutable kyun hai?
---
Characters fixed hain taaki kai variables, pool samet, ek object safe share kar saken. Agar method un letters ko edit kar sake, baaki har reference ko woh edit dikhe. String apna hash cache kar sakta hai kyunki letters neeche se nahi badalte. trim aur toUpperCase naya object dete hain, aur caller us reference ko tab store karta hai jab naya text hi rakhna ho.
:::

:::qa
== kab true hota hai jab do strings same dikhte hain?
---
== tab true hai jab dono variables ek object pe point karein. Same letters ke do literals pool share karte hain, isliye == true hai. new String aur variable wala join alag object banate hain, isliye == false hai aur equals true hai. intern pooled object deta hai. Login equals call kare, kyunki sawal letters ka hai, identity ka nahi.
:::

:::qa
substring(3, 7) kya leta hai, aur parent text zinda rehta hai?
---
Yeh index 3, 4, 5, aur 6 leta hai. End index exclusive hai. JDK 21 pe slice un characters ko copy karta hai. Parent ka array share nahi hota. Woh sharing Java 7 update 6 mein hati thi. length se aage ka end StringIndexOutOfBoundsException throw karta hai, aur yeh chapter woh call nahi chalata.
:::

:::qa
isEmpty, isBlank, aur trim mein farak kya hai?
---
isEmpty sirf tab true hai jab length 0 ho. isBlank empty string pe true hai aur us string pe bhi jiske saare characters whitespace hon, isliye do spaces blank hain aur empty nahi. trim un ends ko hatata hai jinka code point ordinary space ya usse chhota ho. strip doosre Unicode spaces bhi hatata hai. Form ke normal space ke liye trim call karo, aur jo woh return kare use store karo.
:::

:::qa
Plus legal hai, phir loop mein plus se lambi line kyun nahi banani chahiye?
---
Har plus naya String deta hai. Loop mein plus = plus + name ab tak ka text naye object mein copy karta hai aur purana chhod deta hai. Ek greeting sasti hai. Sau naam ki roll call sasti nahi. Ek buffer rakhne wala tool StringBuilder hai, aur woh agla chapter hai, isliye yeh chapter use banata nahi.
:::
