---
title: StringBuilder
slug: string-builder
section: java-core
description: StringBuilder ek badalne wala buffer hai, taaki loop har pass pe naya String na banaye.
tags: [stringbuilder, stringbuffer, append]
template: concept
---

## Why it matters

Agar aap loop ke andar `plus = plus + name` karke naamon ko jodte ho, to har iteration mein ab tak ka poora text ek naye `String` mein copy hota hai. Teen naamon mein farak nahi dikhta, par sau naamon pe hazaaron temporary garbage objects ban jaate hain—output sahi dikhta hai, isliye asli bug galat answer nahi balki bekaar memory aur speed cost hai.

Interview mein `+` loop mein copy kyun banata hai, `length()` aur `capacity()` mein kya farak hai, aur `StringBuffer` pe lock kab chahiye—yeh sab poocha jaata hai.

Asli job mein yeh yahan dikhega: order items ke loop mein multi-line receipt ya CSV row banana.

## Definition

**`StringBuilder`** ek mutable character buffer hai jismein aap `append`, `insert`, `delete`, aur `reverse` se usi buffer ko in-place edit kar sakte ho, bina har baar naya object banaye. Jab aakhir mein ek immutable `String` chahiye ho, tab `.toString()` call kar lo.

Chhota example: `new StringBuilder().append("chai").append(" 20").toString()` ek `String` `"chai 20"` banata hai.

## How it works

### Loop copy kyun karta hai

Kyunki `String` immutable hai, `plus = plus + name` purane `plus` ko edit nahi kar sakta—woh har baar ek naya `String` banata hai, `plus` ko uspe point karta hai, aur purane ko garbage collection ke liye chhod deta hai. (Ek line ki greeting mein `+` use karna bilkul theek hai; dikkat loop ke andar `+=` repeat karne mein hai.)

`StringBuilder` ke paas ek internal character buffer aur used slots ka count hota hai. `append` seedha khali slots mein likh deta hai—ek hi buffer, kai edits, aur aakhir mein ek `.toString()`.

### length aur capacity

`length()` batata hai abhi kitne characters store hain, jabki `capacity()` batata hai resize hone se pehle buffer mein kul kitni jagah hai. `new StringBuilder()` `length() == 0` aur `capacity() == 16` se start hota hai; `"samosa"` append karne ke baad `length()` `6` ho jaati hai aur `capacity()` `16` hi rehti hai.

Jab text current capacity se zyada ho jaaye, to JDK buffer ko `(oldCapacity * 2) + 2` formula se badhata hai (yani `16` se seedha `34`). `new StringBuilder("idli")` ki starting capacity `4 + 16 = 20` hoti hai. Agar aapko pehle se pata ho ki text lamba hoga to `ensureCapacity(...)` call kar sakte ho, warna yeh khud bhi grow ho jaata hai. Yaad rakho: `toString()` sirf `length()` wale characters copy karta hai, extra spare capacity nahi.

### Edits

`append(...)` aakhir mein jodta hai, `insert(index, text)` baaki text ko right shift karke beech mein daalta hai, `delete(start, end)` `[start, end - 1]` range hatata hai (`substring` ki tarah end exclusive), aur `reverse()` buffer ko in-place palat deta hai. Har operation usi `StringBuilder` object ko badalta hai.

`toString()` call karne se builder khali **nahi** hota—aap uske baad bhi aur `append` karke dubara `toString()` le sakte ho.

### String, StringBuilder, aur StringBuffer

`StringBuffer` mein bilkul wahi methods hain jo `StringBuilder` mein hain, bas uska har method `synchronized` (locked) hota hai taaki multiple threads ek hi buffer ko bina data kharab kiye share kar sakein. Single thread pe woh lock sirf extra cost hai, isliye jab tak do threads ek buffer share na karein, `StringBuilder` hi use karo.

| | String | StringBuilder | StringBuffer |
| --- | --- | --- | --- |
| Kya hai | Immutable text | Mutable buffer, bina lock | Mutable buffer, lock ke saath |
| Syntax | `"chai" + " 20"` | `box.append("chai")` | `box.append("chai")` |
| Kab use karo | Naam, ID, constant jo badlega nahi | Single thread pe loop mein text jodna | Jab multiple threads ek hi buffer share karein |
| Speed ya memory | Har join pe naya object | Spare capacity mein in-place edit | Wahi edits, plus synchronization lock |
| Common pitfall | Loop mein `+` use karna | `String` chahiye hone par `.toString()` bhoolna | Single thread pe aadat se use karna |

Kaun sa chunoon? Fixed text ke liye `String`, single thread pe loop mein text banane ke liye `StringBuilder`, aur sirf jab multiple threads ek hi buffer mutate karein tab `StringBuffer`.

Method mein `StringBuilder` pass karne par Java reference ki copy bhejta hai—isliye method ke andar `append()` caller ke buffer ko badal deta hai, jabki `box = new StringBuilder()` sirf local parameter ko naye buffer pe point karta hai.

## Example

Yahan hum teen naamon ko ek baar `+` se aur ek baar `StringBuilder` se jodte hain. Output aur `equals` ka result guess karo.

```java JoinNames.java run
public class JoinNames {
    public static void main(String[] args) {
        // + builds a new String each pass; append keeps one buffer
        String[] names = {"Meera", "Rahul", "Aman"};
        String plus = "";
        for (int i = 0; i < names.length; i++) {
            if (i > 0) {
                plus = plus + ", ";
            }
            plus = plus + names[i];
        }
        StringBuilder box = new StringBuilder();
        for (int i = 0; i < names.length; i++) {
            if (i > 0) {
                box.append(", ");
            }
            box.append(names[i]);
        }
        System.out.println(plus);
        System.out.println(box.toString());
        System.out.println(plus.equals(box.toString()));
    }
}
```

**Expected output**

```output
Meera, Rahul, Aman
Meera, Rahul, Aman
true
```

Dono bilkul same text banate hain (`equals` `true` hai), isliye 3-item ka chhota test asli cost chhupa deta hai: `+` ne har pass pe ek naya `String` banaya, jabki `append` ne seedha `box` ke ek hi buffer mein likha. Simple one-line expressions ke liye `+` rakho aur loops mein `StringBuilder` use karo.

Agle example mein `insert`, `delete`, `append`, aur `reverse` ek hi `StringBuilder` ko in-place edit karte hain. Teeno output lines guess karo.

```java EditSlip.java run
public class EditSlip {
    public static void main(String[] args) {
        // insert, delete, and reverse edit this buffer
        StringBuilder slip = new StringBuilder("paneer");
        slip.insert(0, "extra ");
        System.out.println(slip.toString());
        slip.delete(0, 6);
        slip.append(" roll");
        System.out.println(slip.toString());
        slip.reverse();
        System.out.println(slip.toString());
    }
}
```

**Expected output**

```output
extra paneer
paneer roll
llor reenap
```

`insert(0, "extra ")` `"paneer"` ko right shift karta hai, aur `delete(0, 6)` un 6 characters (`0` se `5`, end exclusive) ko hata kar `"paneer"` chhodta hai. `append(" roll")` aakhir mein jodta hai, aur `reverse()` buffer ko in-place palat deta hai—sab kuch ek hi object pe.

Is capacity example mein `capacity()` allocated jagah batata hai jabki `length()` stored text batata hai, aur `StringBuffer` wahi API synchronization ke saath dikhata hai.

```java CapacityNote.java run
public class CapacityNote {
    public static void main(String[] args) {
        // capacity is the room; length is how much text sits in it
        StringBuilder box = new StringBuilder();
        System.out.println(box.capacity());
        box.append("samosa");
        System.out.println(box.length());
        System.out.println(box.capacity());
        box.append("0123456789!");
        System.out.println(box.length());
        System.out.println(box.capacity());
        StringBuilder named = new StringBuilder("idli");
        System.out.println(named.capacity());
        StringBuffer twin = new StringBuffer();
        twin.append("gate");
        twin.append(" A");
        System.out.println(twin.toString());
    }
}
```

**Expected output**

```output
16
6
16
17
34
20
gate A
```

Khali `StringBuilder` `16` capacity aur `0` length se shuru hota hai. `"samosa"` append karne par `6` slots bharte hain aur capacity `16` rehti hai; 11 aur characters jodne par length `17` ho jaati hai, jisse capacity badh kar `(16 * 2) + 2 = 34` ho jaati hai. `new StringBuilder("idli")` `4 + 16 = 20` capacity se start hota hai, aur `StringBuffer` bhi bilkul waise hi `"gate A"` print karta hai (single thread pe bina zaroorat ke lock overhead ke saath).

### Khud try karo

Ek `StringBuilder` mein `"idli"` hai. Aap `append(" vada")` call karke beech mein bina kisi edit ke do baar `toString()` print karte ho. Dono lines kya hongi?

:::answer
Dono lines `idli vada` print hongi. `toString()` current buffer ko ek `String` mein copy karta hai aur builder ko khali nahi karta, isliye doosri `toString()` call ko bhi `"idli vada"` hi milta hai.
:::

## Common mistakes

- 3-item ke chhote test mein fast dikhne ki wajah se loop ke andar `plus = plus + name` use karte rehna.
- `capacity()` (buffer ki jagah) ko text ki `length()` samajh lena.
- Jahan `String` chahiye wahan `.toString()` call kiye bina seedha `StringBuilder` pass kar dena.
- `delete(start, end)` mein `end` index ko included samajhna: `substring` ki tarah `end` exclusive hota hai.
- Single thread pe bina zaroorat ke `StringBuilder` ki jagah `StringBuffer` use karna.
- Yeh sochna ki `append()` naya `StringBuilder` deta hai jise reassign karna zaroori hai: yeh usi buffer ko in-place edit karta hai aur sirf chaining ke liye `this` return karta hai.

## Summary

- **Mutable buffer:** `append`, `insert`, `delete`, aur `reverse` sab ek hi `StringBuilder` ko in-place edit karte hain.
- **Avoid loop copies:** Loop ke andar `plus = plus + name` har pass pe naya `String` banata hai, jabki `StringBuilder` ek hi buffer reuse karta hai.
- **Length vs capacity:** `length()` use ho rahe characters ginta hai; `capacity()` buffer ka size hai jo `(old * 2) + 2` se badhta hai.
- **`toString()`:** Builder ko khali kiye bina ek immutable `String` snapshot deta hai.
- **Thread safety:** `StringBuffer` mein wahi API `synchronized` locks ke saath milti hai; single thread pe `StringBuilder` hi use karo.

Agle chapter mein aap **Methods** seekhoge, jinse aap reusable code blocks ko naam dekar unmein inputs pass kar sakte ho aur result wapas le sakte ho.

## Practice

1. `String line = "";` ko `{"chai", "idli"}` ke loop mein `line = line + item;` se joda jaata hai. Loop ke baad `line` mein kya hoga, aur assignments ne kitne naye `String` objects banaye (do literals ke alawa)?

:::answer
`line` mein `"chaiidli"` hoga. Pehli assignment `"chai"` banati hai aur doosri use `"chaiidli"` mein copy karti hai—kul do naye `String` objects—jabki `StringBuilder` dono ko ek buffer mein append karke sirf ek baar `toString()` call karta hai.
:::

2. Ek `StringBuilder` ki `length()` `6` aur `capacity()` `16` hai, aur aap ek character append karte ho. Uske baad `length()` aur `capacity()` kya hongi?

:::answer
`length()` `7` ho jaayegi aur `capacity()` `16` hi rahegi, kyunki `7` abhi bhi 16-slot ke buffer mein fit hai. Capacity `34` tabhi hogi jab length `16` se aage (17 pe) jaayegi.
:::

## Interview Q&A

:::qa
Jab ek single + expression theek hai, to loop ke andar + copy kyun karta hai?
---
Kyunki `String` immutable hai, loop ke andar `plus = plus + name` har iteration pe naya `String` allocate karta hai aur ab tak ke saare characters copy karta hai. `"Hello, " + name` jaisa ek expression sirf ek baar copy karta hai, jabki loop woh copy `N` baar dohrata hai—`StringBuilder` ek mutable buffer mein append karke isse bachata hai.
:::

:::qa
StringBuilder mein length() aur capacity() mein kya farak hai?
---
`length()` batata hai abhi kitne characters store hain, jabki `capacity()` resize hone se pehle buffer ka total size batata hai. Khali `StringBuilder` `length() == 0` aur `capacity() == 16` se start hota hai; `length()` `16` se upar jaane par capacity `(oldCapacity * 2) + 2` (yani `34`) se badhti hai, aur `toString()` sirf `length()` characters copy karta hai.
:::

:::qa
Aap StringBuilder ki jagah StringBuffer kab chunoge?
---
`StringBuffer` sirf tab chuno jab multiple threads ek hi buffer ko share aur mutate kar rahe hon, kyunki iske methods `synchronized` hote hain. Single thread pe woh synchronization bekaar overhead hai, isliye `StringBuilder` hi sahi choice hai.
:::

:::qa
Kya toString() StringBuilder ko khali kar deta hai?
---
Nahi. `toString()` current characters ko ek naye immutable `String` mein copy karta hai aur buffer ko waisa hi chhod deta hai, isliye aage ki `append()` calls usi mein judti hain. (Buffer khali karne ke liye `setLength(0)` ya naya `StringBuilder` use karo.)
:::

:::qa
delete(0, 6) index 1 ke bajaye 0 se 5 tak kyun hatata hai?
---
Java mein indexes 0-based hote hain aur end index exclusive hota hai—bilkul `substring(start, end)` ki tarah. Isliye `delete(0, 6)` pehle chhe characters (indexes `0` se `5`) ko in-place hata deta hai.
:::
