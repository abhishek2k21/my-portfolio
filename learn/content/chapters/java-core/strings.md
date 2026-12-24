---
title: Strings
slug: strings
section: java-core
description: String text rakhta hai aur badalta nahi. equals letters dekhta hai, aur == object dekhta hai.
tags: [string, equals, immutability]
template: concept
---

## Why it matters

Maan lo attendance sheet mein `meera` likha hai, par login box `  meera  ` padhta hai aur spaces ki wajah se reject kar deta hai kyunki `trim()` ka result save nahi hua tha. Aur agar do emails ko `==` se compare kiya jaaye, to test literals pe pass hokar runtime pe dynamically bani strings pe fail ho sakta hai—jisse galat user andar aa jaaye ya sahi user bahar reh jaaye.

Interview mein `String` immutability, String pool, `equals()` vs `==`, aur `trim()`/`replace()` naya `String` kyun return karte hain—yeh sab poocha jaata hai.

Asli job mein yeh yahan dikhega: signup form screen pe bilkul barabar dikhta hai, par trailing spaces ya `==` ki wajah se backend check mein fail ho jaata hai.

## Definition

**`String`** ek immutable object hai jo characters ki sequence rakhta hai. Ek baar banne ke baad iske characters kabhi change nahi hote—jo bhi method edit jaisa dikhe, woh asal mein ek naya `String` return karta hai aur purane ko waisa hi chhod deta hai.

Chhota example: `"  meera  ".trim()` ek naya `String` `"meera"` deta hai, jabki original `"  meera  "` ab bhi wahi rehta hai agar koi variable uspe point kar raha ho.

## How it works

### Text ek object hai

`String` ek class hai, `int` jaisa primitive nahi, isliye `String` variable object ka reference rakhta hai. Double quotes (`"A"`) se `String` banta hai aur single quotes (`'A'`) se `char`—dono bilkul alag types hain.

Kyunki ek `String` variable `null` ho sakta hai, `typed.equals("meera")` likhne par agar `typed` `null` hua to `NullPointerException` aa jayega. Safe aadat yeh hai ki pehle trusted non-null text pe `equals` call karo: `"meera".equals(typed)` `null` hone par bhi bina crash hue `false` deta hai.

Dhyaan rahe: `String` mein `length()` ek method hai (parentheses ke saath), array ke `length` field ki tarah nahi. Index `0` se hi shuru hota hai aur `charAt(i)` ek `char` deta hai.

### Characters kyun nahi badalte

**Immutability** ka matlab hai ki banne ke baad `String` object badla nahi jaa sakta. `trim()`, `toUpperCase()`, `substring()`, aur `replace()` sab naya `String` banakar return karte hain—agar aap return value store nahi karoge (`String clean = raw.trim();`), to aapka variable purane text pe hi atka rahega.

Java `String` ko immutable teen bade reasons se rakhta hai:
1. **Safe sharing & String pool:** Kai variables aur String pool ek hi `"UPI"` object ko bina kisi dar ke share kar sakte hain.
2. **Hash caching:** `String` apna hash code cache karta hai (jise aage `HashMap` use karta hai); agar text badalta to har edit pe cache toot jaata.
3. **Security:** Strings mein file paths, URLs, aur DB credentials hote hain—immutability ensure karti hai ki validation ke baad unhein koi badal na sake.

(`substring(start, end)` `start` se `end - 1` tak slice leta hai, aur Java 7u6 ke baad se sirf woh chhota hissa copy karta hai, poore parent array ko memory mein nahi rokta.)

### Pool, intern, aur ==

String literals pool mein jaate hain. Pool ek shared jagah hai. Same letters ka ek hi object wahan rakha jata hai. Source mein do jagah `"UPI"` likha ho to dono variables ek object pe point karte hain. Isliye `==` true hai. `new String("UPI")` letters ko naye object mein copy karta hai. Woh pooled wala nahi hai. `==` false hai. `equals` true hai. `intern()` pool se un letters ka shared object maangta hai. `intern()` ke baad literal se `==` phir true hai.

Do literals ka join, `"UP" + "I"`, compiler ek literal bana deta hai. Woh bhi pooled hai. Jo join variable use kare, `left + "I"`, program chalte waqt banta hai. Woh result naya `String` hai. Letters `"UPI"` se milte hain. Object nahi milta. Isliye `==` false hai. Do literals wala test pass ho jata hai. Baad mein bana hua text fail ho jata hai. `equals` letters poochta hai. Gate ka sawal wahi hai.

| | == | equals |
| --- | --- | --- |
| Kya hai | Wahi object hai ya nahi | Wahi characters hain ya nahi |
| Syntax | `a == b` | `a.equals(b)` |
| Kab use karo | Sach mein ek object ka sawal ho | Naam, email, city, id |
| Speed ya memory | Ek reference check | Characters pe chalta hai |
| Common pitfall | Do literals pe true, baad mein bane letters pe false | Null variable pe call karna |

Kaun sa chunoon? Text ke liye `equals`. `==` tab jab sawal yeh ho ki do variables ek object share karte hain. Woh pool ka lesson hai. Login check nahi.

`equalsIgnoreCase` case fold karke compare karta hai. `compareTo` `0` deta hai jab letters milen. Negative deta hai jab pehla string pehle sort ho. Positive deta hai jab ulta ho. `"meera".compareTo("rahul")` `-5` hai. `m` , `r` se paanch code units pehle hai. Us `-5` ko boolean mat samajhna. Zero ka matlab equal hai. Baaki sab not equal hai.

### Fresher se jo methods pooche jaate hain

`trim` dono ends se woh code points hatata hai jo space U+0020 ya usse chhote hon. `strip`, Java 11 se, doosre Unicode spaces bhi hatata hai. Form ka ordinary space ho to `trim` dikhana hai. `isEmpty` sirf `""` pe true hai. Length 0 hai. `isBlank` `""` pe bhi true hai. Sirf whitespace wali string pe bhi true hai. Isliye `"  ".isEmpty()` false hai. `"  ".isBlank()` true hai. `contains` sequence dhoondhta hai. `replace` literal sequence badalta hai. Pattern nahi. `indexOf` pehla index deta hai. Piece missing ho to `-1` deta hai. `split` pattern pe kaat-ta hai. Hyphen safe hai. Dot special pattern hai. Yeh chapter `-` pe kaat-ta hai. Dot use nahi karta.

`toUpperCase` aur `toLowerCase` naya string dete hain. Woh edit nahi karte. `+` se jodna bhi naya `String` deta hai. Ek greeting jaisa expression theek hai. Loop jo `plus = plus + name` kare, har pass pe naya `String` banata hai. Purana fenk deta hai. Jo buffer woh copies bachata hai, agla chapter hai. `StringBuilder` wahan seekhoge. Is chapter mein buffer nahi banta.

## Example

Yahan hum do `"UPI"` literals, ek `new String`, aur `+` se runtime pe bane join ko compare karte hain. Output dekhne se pehle har boolean line guess karo.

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

`a` aur `b` ek hi pooled object pe point karte hain, isliye `a == b` `true` hai. `c` ek alag `new String` object hai jismein wahi letters hain (`==` `false` aur `equals` `true`), aur `c.intern()` pooled reference wapas deta hai jisse `==` phir `true` ho jaata hai. `built` runtime pe variable ke saath `+` karke bana hai isliye woh naya object hai (`==` `false`), jabki `equals` `true` hai—isi liye login checks mein hamesha `equals` use karna chahiye.

Agle example mein ek form field aage aur peeche spaces ke saath aati hai. Raw line aur cleaned results guess karo.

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

`raw` mein 9 characters hain (do spaces, paanch letters, do spaces). `trim()` `raw` ko badle bina ek naya `"meera"` return karta hai, `toUpperCase()` `"MEERA"` deta hai, aur `replace()` `clean` ko badle bina `"mira"` deta hai. Dhyaan do: `"  ".isEmpty()` `false` hai (length 2 hai) jabki `"  ".isBlank()` `true` hai (sirf whitespace), aur `compareTo("rahul")` `-5` deta hai (boolean nahi).

Is roll-number example mein `substring(3, 7)` year nikalta hai aur `split("-")` hyphen ke hisaab se parts alag karta hai.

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

`roll` mein 10 characters hain aur index `0` pe `C` hai. `substring(3, 7)` `"2024"` deta hai kyunki index `7` (doosra hyphen) exclusive hai, `indexOf("2024")` `3` deta hai, aur `split("-")` 3 elements ki array (`"CS"`, `"2024"`, `"18"`) banata hai.

### Khud try karo

Maan lo `"  UPI  ".trim().toLowerCase()` ko `id` mein store kiya gaya hai. `id` kya hoga, aur `"upi".equals(id)` kya print karega?

:::answer
`trim()` `"UPI"` deta hai aur `toLowerCase()` `"upi"` deta hai, isliye `id` `"upi"` hoga aur `"upi".equals(id)` `true` print karega. Literal `"upi"` pe `equals` call karna tab bhi safe rehta hai jab `id` kabhi `null` ho.
:::

## Common mistakes

- `raw.trim()` ya `raw.toUpperCase()` call karke uski return value ko kisi variable mein store na karna.
- Chhote test mein do literals pe kaam kar jaane ki wajah se strings compare karne ke liye `==` use kar lena.
- `String` pe bina parentheses ke `.length` likhna (`length` array ka field hai, jabki `String` pe `length()` method hota hai).
- `substring(start, end)` mein `end` index ko included samajh lena—end index hamesha exclusive hota hai.
- Jab `typed` `null` ho sakta ho tab `"meera".equals(typed)` ke bajaye `typed.equals("meera")` call karna.
- `compareTo` ke non-zero return (jaise `-5`) ko boolean samajh lena—sirf `0` ka matlab barabar hota hai.

## Summary

- **Immutable text:** `String` banne ke baad nahi badalta; har method naya `String` return karta hai jise store karna padta hai.
- **String pool:** Literals ek pooled object share karte hain, jabki `new String(...)` aur runtime `+` alag objects banate hain (jab tak `intern()` na ho).
- **`equals` vs `==`:** Characters compare karne ke liye `equals()` use karo; `==` sirf tab jab check karna ho ki dono references ek hi object pe point kar rahe hain ya nahi.
- **Indexes:** `length()` characters ginta hai, `charAt` aur `substring` 0-based index lete hain, aur `substring` ka end index exclusive hota hai.
- **Empty vs blank:** `isEmpty()` sirf length `0` pe `true` hota hai, jabki `isBlank()` sirf whitespace wali strings pe bhi `true` deta hai.

Agle chapter mein aap **`StringBuilder`** seekhoge, jo loop mein har pass pe naya `String` banaye bina text jodta hai.

## Practice

1. Login check `id` ko `new String("upi")` mein rakhta hai aur user input literal `"upi"` hai. `==` aur `equals` kya print karenge?

:::answer
`==` `false` print karega kyunki `new String("upi")` pool se alag ek naya object banata hai, jabki `equals` `true` print karega kyunki characters bilkul match karte hain. Text comparison ke liye hamesha `equals` use karo.
:::

2. Aap `String city = "  Pune";`, phir `city.trim();`, aur phir `System.out.println(city);` likhte ho. Kya print hoga, aur fix kya hai?

:::answer
Screen pe aage ke do spaces ke saath `  Pune` hi print hoga, kyunki `trim()` ne jo naya `String` diya use store nahi kiya gaya. `city = city.trim();` likh kar naya `String` wapas assign karo taaki `Pune` print ho.
:::

## Interview Q&A

:::qa
Java mein String immutable kyun hota hai?
---
Immutability ki wajah se kai variables aur String pool bina kisi dar ke ek hi `"UPI"` object share kar sakte hain. Iske alawa `String` apna hash code cache kar sakta hai (jo `HashMap` ki speed ke liye zaroori hai) aur file paths, URLs, ya credentials validation ke baad change hone se surakshit rehte hain.
:::

:::qa
Same text wali do strings ke liye == kab true deta hai?
---
`==` tabhi `true` deta hai jab dono variables memory mein ek hi object pe point karein—jaise String pool ke do identical literals, ya `intern()` call karne ke baad. `new String(...)` ya runtime `+` se bani strings pe `==` `false` aur `equals()` `true` deta hai.
:::

:::qa
substring(3, 7) mein kaun se indexes aate hain, aur kya yeh parent array ko memory mein rokta hai?
---
Ismein index `3`, `4`, `5`, aur `6` aate hain (end index `7` exclusive hai). Java 7u6 ke baad (JDK 21 samet) `substring` sirf un characters ko naye array mein copy karta hai, poore parent array ko memory mein zinda nahi rakhta.
:::

:::qa
isEmpty, isBlank, aur trim mein kya farak hai?
---
`isEmpty()` sirf tab `true` hai jab `length() == 0` ho, jabki `isBlank()` `""` aur sirf whitespace wali strings dono pe `true` deta hai (`"  ".isEmpty()` `false` hai, par `"  ".isBlank()` `true` hai). `trim()` U+0020 ya usse chhote leading/trailing spaces hatata hai (`strip()` sabhi Unicode spaces hatata hai) aur naya `String` return karta hai.
:::

:::qa
Loop ke andar + se string jodna bura kyun maana jaata hai?
---
Kyunki `String` immutable hai, loop mein `plus = plus + name` har iteration pe ek naya `String` banata hai aur ab tak ka saara text usmein copy karta hai. Ek single greeting ke liye `+` theek hai, par loops mein ek mutable buffer ke liye `StringBuilder` use karo.
:::
