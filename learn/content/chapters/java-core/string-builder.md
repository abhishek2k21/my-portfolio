---
title: StringBuilder
slug: string-builder
section: java-core
description: StringBuilder ek mutable character buffer deta hai taaki loops har pass par naya String banaye bina text jod sakein.
tags: [stringbuilder, stringbuffer, append]
template: concept
---

## Why it matters

Loop ke andar `plus = plus + name` se CSV row ya receipt banane par har iteration mein poora text naye `String` mein copy hota hai—jisse load mein dher saare temporary garbage objects bante hain.

Asli job mein yeh yahan dikhega: loops mein multi-line logs, CSV exports, ya dynamic queries banana, aur interviews mein `StringBuilder` vs `StringBuffer` samjhana.

## Definition

**`StringBuilder`** ek mutable character buffer hai jo `append`, `insert`, `delete`, aur `reverse` se text ko in-place edit karta hai, aur end mein `.toString()` se immutable `String` deta hai.

## How it works

### 1. In-Place Buffer vs Loop Copies

Kyunki `String` immutable hai, loop mein `s = s + item` har pass par naya object banata hai. `StringBuilder` ek hi internal buffer ke spare slots mein likhta hai aur zaroorat padne par hi resize karta hai.

### 2. `length()` vs `capacity()`

- **`length()`:** Abhi kitne characters store hain.
- **`capacity()`:** Total allocated buffer size. `new StringBuilder()` `16` se shuru hota hai; `new StringBuilder("idli")` `4 + 16 = 20` se. Cross hone par capacity `(oldCapacity * 2) + 2` se badhti hai (`16` -> `34`).
- **`toString()`:** Sirf `length()` characters ko `String` mein copy karta hai aur builder ko clear nahi karta.

### 3. `String` vs `StringBuilder` vs `StringBuffer`

| | `String` | `StringBuilder` | `StringBuffer` |
| --- | --- | --- | --- |
| Mutability | Immutable | Mutable, unsynchronized | Mutable, `synchronized` |
| Best for | Constants, keys, fixed text | Single thread par loops/dynamic text | Multiple threads mein shared buffer |
| Overhead | Har join par naya object | Fast in-place edits | Har call par lock overhead |
| Common pitfall | Loop mein `+` use karna | `.toString()` bhoolna | Single thread par aadat se lena |

Kaun sa chunein? Fixed text ke liye `String`, loops mein text banane ke liye default `StringBuilder`, aur `StringBuffer` sirf tab jab multiple threads ek hi buffer mutate karein.

## Example

Pehle loop mein names jodne ke liye `+` aur `StringBuilder` compare karo.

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

- Output same hai, lekin `box.append(...)` ne har pass par naye `String` allocations bachaye.

Ab `insert`, `delete` (exclusive end), `append`, aur `reverse` se ek buffer in-place edit karo.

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

- `delete(0, 6)` indexes `0` se `5` tak hatata hai, jisse `"paneer"` bachta hai.

Aakhir mein `length()`, `capacity()` growth (`16` -> `34`), aur `StringBuffer` dekho.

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

- Capacity `16` cross karne par (length `17` par) buffer `(16 * 2) + 2 = 34` ho jaata hai.

### Khud try karo

Ek `StringBuilder` mein `"idli"` hai. Aap `append(" vada")` call karke `toString()` do baar print karte ho. Kya print hoga?

:::answer
Dono lines `idli vada` print karengi, kyunki `toString()` `StringBuilder` ko clear kiye bina buffer ka snapshot `String` mein deta hai.
:::

## Common mistakes

- **Loops mein `+` use karna:** Har iteration par unnecessary temporary `String` objects bante hain.
- **`length()` aur `capacity()` mein confuse hona:** `length()` stored characters hain; `capacity()` allocated buffer room hai.
- **`delete(start, end)` ko inclusive samajhna:** `substring` ki tarah `end` exclusive hota hai.
- **Single thread par `StringBuffer` lena:** Bina fayde ke `synchronized` lock overhead lagta hai.

## Summary

- `StringBuilder` ek hi character buffer ko in-place mutate karta hai (`append`, `insert`, `delete`, `reverse`).
- Loops mein O(n²) temporary `String` allocations se bachne ke liye `+` ki jagah `StringBuilder` use karo.
- `length()` stored characters ginta hai; `capacity()` `16` se shuru hokar `(old * 2) + 2` se badhti hai.
- `.toString()` builder ko clear kiye bina immutable `String` return karta hai.
- `StringBuffer` `synchronized` thread-safe version hai; single thread par `StringBuilder` chuno.

Aage aap reusable logic ko parameters aur return values ke saath **Methods** mein organize karna seekhoge.

## Practice

1. Ek `StringBuilder` ki `length() == 6` aur `capacity() == 16` hai, aur aap ek character append karte ho. Uske baad `length()` aur `capacity()` kya honge?

:::answer
`length()` `7` ho jayegi aur `capacity()` `16` hi rahegi, kyunki `7 <= 16`. Capacity `34` tabhi hogi jab `length()` `16` se zyada hogi.
:::

## Interview Q&A

:::qa
Loops mein + ki jagah StringBuilder kyun prefer kiya jaata hai?
---
`String` immutable hai, isliye loop mein `+` har pass par naya `String` allocate karke saare purane characters copy karta hai. `StringBuilder` ek hi mutable buffer mein in-place append karta hai.
:::

:::qa
StringBuilder mein length() aur capacity() mein kya farak hai?
---
`length()` abhi buffer mein maujood characters ki ginti hai, jabki `capacity()` resize hone se pehle total allocated size hai (default `16`, jo `(old * 2) + 2` se badhti hai).
:::

:::qa
StringBuilder ki jagah StringBuffer kab use karein?
---
Sirf tab jab multiple threads ek hi buffer share aur mutate karein, kyunki `StringBuffer` ke methods `synchronized` hote hain. Single thread par `StringBuilder` lock overhead se bachata hai.
:::

:::qa
Kya toString() call karne se StringBuilder clear ho jaata hai?
---
Nahi. `toString()` current `length()` characters ko naye `String` mein copy karta hai aur buffer ko waise hi rehne deta hai.
:::
