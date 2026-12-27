---
title: StringBuilder
slug: string-builder
section: java-core
description: StringBuilder ek mutable character buffer deta hai taaki loops har pass par naya String banaye bina text jod sakein.
tags: [stringbuilder, stringbuffer, append]
template: concept
---

## Why it matters

Maan lo aap ek `for` loop ke andar `plus = plus + name` likh kar 1,000 names ki comma-separated list bana rahe ho. Kyunki `String` immutable hai, Java `plus` ke peeche `name` nahi jod sakta—har ek iteration par woh ek bilkul naya `String` object banata hai, ab tak ke saare characters usme copy karta hai, naye characters jodta hai, aur purane object ko garbage collector ke liye chhod deta hai.

Isse ek simple dikhne wala loop `1 + 2 + 3 + ... + N` copies kar baithta hai, yani O(n²) kaam aur dher saare waste objects. `StringBuilder` isi problem ko solve karta hai—yeh aapko ek single resizable buffer deta hai jise aap in-place edit kar sakte ho.

## Definition

**`StringBuilder`** Java mein ek mutable character sequence hai jo `append`, `insert`, `delete`, aur `reverse` jaise methods se text ko in-place edit karta hai, bina har baar naya object banaye. Jab poora text taiyar ho jaaye, tab `.toString()` call karke aap usse ek standard immutable `String` nikaal sakte ho.

## How it works

### Loop copies ke bajaye ek mutable buffer

`StringBuilder` ko ek aise whiteboard ki tarah samjho jiske right side mein khaali jagah bachi hai, jabki `String` ek printed page hai. Jab aap `box.append(name)` call karte ho, to `StringBuilder` bas apne internal array ke khaali slots mein naye characters likh deta hai. Woh naya bada array sirf tab banata hai jab khaali slots khatam ho jayein.

### `length()` aur `capacity()` ka farak

Log aksar in dono mein confuse hote hain, isliye inhe alag samjho:
- `length()` batata hai ki buffer mein **abhi kitne characters store hain**.
- `capacity()` batata hai ki resize hone se pehle internal array mein **total kitne slots allocated hain**.

Default `new StringBuilder()` `16` slots ke saath banta hai. Agar aap initial text do jaise `new StringBuilder("idli")`, to Java `4 + 16 = 20` slots allocate karta hai. Jab bhi koi `append` `length()` ko `capacity()` se aage le jaata hai, to OpenJDK ka `StringBuilder` aam taur par `(oldCapacity * 2) + 2` formula se buffer badhata hai (yeh ek implementation detail hai, jisse `16` `34` ban jaata hai)—ya agar ek hi bada append zyada jagah maange (jaise 100 characters append karna), to capacity seedha `>= 100` par chali jaati hai, `34` par nahi. `.toString()` call karne par sirf `length()` active characters naye `String` mein copy hote hain aur `StringBuilder` clear nahi hota.

### `String`, `StringBuilder`, aur `StringBuffer` ki tulna

| | `String` | `StringBuilder` | `StringBuffer` |
| --- | --- | --- | --- |
| Mutability | Immutable | Mutable, unsynchronized | Mutable, `synchronized` |
| Kab sahi hai | Constants, keys, fixed text | Single thread par loops aur dynamic text | Multiple threads mein shared buffer |
| Overhead | Har join par naya object | Fast in-place edits | Har call par lock overhead |
| Common pitfall | Loop mein `+` use karna | `.toString()` bhoolna | Single thread par aadat se lena |

Simple rule yeh hai: jab text fixed ho to `String` rakho, loops ya multiple steps mein text jodna ho to default `StringBuilder` chuno, aur `StringBuffer` sirf tab use karo jab multiple threads ek saath ek hi buffer ko mutate kar rahe hon. Yeh bhi yaad rakho ki `StringBuilder` ne `Object.equals()` override nahi kiya hai—isliye `sb1.equals(sb2)` text nahi balki object identity (`==`) check karta hai; text compare karne ke liye `.toString().equals(...)` lagao.

## Example

Pehle array ke names jodne ke liye `+` aur `StringBuilder` ko compare karo.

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

Dono `"Meera, Rahul, Aman"` print karte hain aur `plus.equals(box.toString())` `true` hai, lekin `box` ne har iteration par naye `String` objects banane ke bajaye ek hi internal buffer reuse kiya.

Ab dekho `insert`, `delete`, `append`, aur `reverse` kaise ek hi buffer ko seedha mutate karte hain.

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

Dhyan do `slip.delete(0, 6)` indexes `0` se `5` (`"extra "`) hatata hai aur `"paneer"` chhodta hai—`substring` ki tarah yahan bhi end index exclusive hai. Aur `String` methods ke ulat, aapko `slip = slip.reverse();` likhne ki zaroorat nahi hai kyunki `slip` khud in-place badal jaata hai.

Aakhir mein `length()` aur `capacity()` ko `16` cross karte hue dekho, saath mein ek `StringBuffer` example bhi.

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

Numbers trace karo: `"samosa"` `16` mein se `6` slots leta hai, isliye `capacity()` `16` hi rehti hai. Phir `"0123456789!"` (11 characters) jodne par `length()` `17` ho jaati hai, jo `16` ko cross karke OpenJDK ke resize formula `(16 * 2) + 2 = 34` ko trigger karti hai (jabki ek saath 100 characters append karne par capacity `>= 100` ho jaati).

Ek classic trap yaad rakho: **`StringBuilder` ne `Object.equals()` override nahi kiya hai**, isliye `a.equals(b)` text nahi balki reference identity (`==`) check karta hai. Content compare karne ke liye `a.toString().equals(b.toString())` likho:

```java BuilderEquals.java run
public class BuilderEquals {
    public static void main(String[] args) {
        // StringBuilder inherits Object.equals() -> checks identity, not text
        StringBuilder a = new StringBuilder("java");
        StringBuilder b = new StringBuilder("java");
        System.out.println(a.equals(b));
        System.out.println(a.toString().equals(b.toString()));
    }
}
```

**Expected output**

```output
false
true
```

### Khud try karo

Ek `StringBuilder` mein `"idli"` hai. Aap `append(" vada")` call karke `toString()` do baar print karte ho. Kya print hoga?

:::answer
Dono lines `idli vada` print karengi. `toString()` current `length()` characters ko ek naye `String` mein copy karta hai aur `StringBuilder` ko clear ya change nahi karta.
:::

## Common mistakes

- Loop ke andar `StringBuilder` ke bajaye `+` se `String` jodna, jisse O(n²) temporary allocations bante hain.
- `length()` (abhi stored characters) aur `capacity()` (total allocated buffer room) ko ek samajhna.
- `delete(start, end)` mein `end` ko inclusive maan lena, jabki `substring` ki tarah `end` exclusive hota hai.
- Seedha `sb1.equals(sb2)` call karna—`StringBuilder` `Object.equals()` inherit karta hai (reference identity), isliye same text wale do builders bhi `false` dete hain; compare karne ke liye `sb1.toString().equals(sb2.toString())` use karo.
- Single-threaded code mein `StringBuffer` use karna, jisse bina kisi fayde ke har `append` par `synchronized` lock overhead lagta hai.

## Summary

- `StringBuilder` ek hi mutable buffer mein `append`, `insert`, `delete`, aur `reverse` se text ko in-place edit karta hai.
- Loops mein `+` ki jagah `StringBuilder` use karne se O(n²) temporary `String` allocations aur copying bachti hai.
- `length()` stored characters ginta hai, jabki `capacity()` `16` (ya `initial.length() + 16`) se shuru hokar OpenJDK mein aam taur par `(oldCapacity * 2) + 2` se badhti hai (ya 100-char jaise bade appends par seedha `>= newLength` ho jaati hai).
- `.toString()` current characters ka ek immutable `String` snapshot deta hai aur builder ko clear nahi karta—text compare karne ke liye `a.toString().equals(b.toString())` use karo kyunki `StringBuilder.equals()` reference identity check karta hai.
- `StringBuffer` `synchronized` thread-safe version hai; normal single-threaded code mein `StringBuilder` hi use karo.

## Practice

1. Ek `StringBuilder` ki `length() == 6` aur `capacity() == 16` hai, aur aap ek character append karte ho. Uske baad `length()` aur `capacity()` kya honge?

:::answer
`length()` `7` ho jayegi aur `capacity()` `16` hi rahegi, kyunki `7` abhi bhi `16` ke andar fit hota hai. Buffer OpenJDK mein tabhi resize hoga (chhote overflow par `34`, ya bade append par `>= newLength`) jab `length()` `16` se zyada hogi.
:::

## Interview Q&A

:::qa
Loops mein + ki jagah StringBuilder kyun prefer kiya jaata hai?
---
Kyunki `String` immutable hai, loop mein `s = s + item` har pass par ek naya `String` allocate karke ab tak ke saare characters copy karta hai. `StringBuilder` ek hi mutable buffer mein in-place likhta hai, jisse loop linear time mein chalta hai.
:::

:::qa
StringBuilder mein length() aur capacity() mein kya farak hai?
---
`length()` buffer mein abhi maujood characters ki ginti hai, jabki `capacity()` resize hone se pehle total allocated slots hain (default `16`, aur OpenJDK implementation mein chhote overflow par `(oldCapacity * 2) + 2` ya 100-char jaise bade append par `>= 100` tak badhti hai).
:::

:::qa
StringBuilder ki jagah StringBuffer kab use karein?
---
Sirf tab jab multiple threads ek hi buffer ko share aur mutate kar rahe hon, kyunki `StringBuffer` ke methods `synchronized` hote hain. Single thread par `StringBuilder` bina lock overhead ke zyada fast chalta hai.
:::

:::qa
Kya toString() call karne se StringBuilder clear ho jaata hai?
---
Nahi. `toString()` current `length()` characters ko ek naye immutable `String` mein copy karta hai aur `StringBuilder` buffer ko waise hi chhod deta hai.
:::

:::qa
Same text hone par bhi sb1.equals(sb2) false kyun deta hai?
---
`StringBuilder` ne `Object.equals()` override nahi kiya hai, isliye `equals()` characters ke bajaye reference identity (`==`) check karta hai. Text compare karne ke liye `sb1.toString().equals(sb2.toString())` (ya `CharSequence.compare(sb1, sb2) == 0`) call karo.
:::

### Interview me ye bolo:

- "Loop ke andar `+` se string jodne par baar-baar naye copies bante hain (`O(n^2)`), jabki `StringBuilder` ek hi mutable buffer mein `O(n)` mein append karta hai."
- "`StringBuilder` ne `equals()` override nahi kiya hai, isliye do builders ka content `toString().equals(...)` se compare karna chahiye."
- "Single thread ke andar `StringBuilder` fast hota hai kyunki usmein `StringBuffer` jaisa synchronization overhead nahi hota."
