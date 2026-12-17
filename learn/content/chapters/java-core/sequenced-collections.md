---
title: "Sequenced collections"
slug: sequenced-collections
section: java-core
description: "Java 21 list ko getFirst, getLast, aur reversed deta hai. Meera phir Asha pe pehli, aakhri, aur reversed ki pehli Asha hai."
tags: ["sequenced", "list", "java-21"]
code: java
template: concept
---

## Why it matters

`get(0)` pehla element maangta hai, par `0` yeh nahi kehta ki aap pehla chahte ho. `get(size() - 1)` aakhri maangta hai, aur khali list pe `size() - 1` minus one ban jaata hai. Java 21 ne in dono siron ka naam diya, aur `reversed` ulta order ek view se dikhata hai. Asli job mein naam ki list Meera se shuru hoti hai aur Asha pe khatam hoti hai, aur pehla, aakhri, aur ulta pehla teen seedhe calls hain.

## Definition

Sequenced collection woh collection hai jiska pehla element, aakhri element, aur ulta order ek shared tarike se milta hai. English mein ise sequenced collection kehte hain. `List` is interface ko extend karti hai, aur yeh Java 21 ka final tool hai. Khali list pe `getFirst` exception deta hai, `null` nahi. Chhota example: list pehle `Meera` rakhti hai aur phir `Asha`. `getFirst` `Meera` deta hai, `getLast` `Asha` deta hai, aur `reversed().getFirst()` bhi `Asha` deta hai.

## How it works

### Naam index se seedha hai

`get(0)` ArrayList pe pehla element hai, kyunki index zero se shuru hota hai. Padhne wale ko yaad rakhna padta hai ki zero pehla hai. `getFirst` wahi element maangta hai aur naam mein pehla likha hai. `getLast` aakhri element maangta hai. `get(size() - 1)` wahi element tab deta hai jab list khali na ho. Khali list pe `size() - 1` `-1` hai, aur `get(-1)` `IndexOutOfBoundsException` phenkta hai. `getFirst` aur `getLast` khali list pe `NoSuchElementException` phenkte hain. Dono girte hain. Farq yeh hai ki sequenced naam khali list ko out-of-range index ki tarah nahi likhta. Woh kehta hai ki element hai hi nahi.

`get(0)` aur `getFirst` ArrayList pe ek hi element dete hain jab list mein naam ho. Farak padhne wale ke liye hai aur khali list ki exception ka hai. `size() - 1` likhne mein ek off-by-one chhup sakta hai, kyunki aakhri index length se ek kam hota hai. `getLast` woh hisaab method ke andar rakhta hai. Aap length khud nahi ghatate. `reversed` ke saath `getFirst` aakhri element ka naam ban jaata hai, bina index ke. Yahi teen lines ka reason hai.

Is page ki list khali nahi hai. Usme `Meera` hai, phir `Asha`. Pehli line `Meera` hai. Doosri line `Asha` hai. Teesri line bhi `Asha` hai, kyunki woh reversed view ka pehla element hai. Original list ka order nahi badla. View use peeche se padhta hai.

### reversed copy nahi hai

`reversed` naya list nahi banata jisme elements copy hon. Woh view hai. View ka pehla original ka aakhri hai, isliye `Asha` aata hai. View ka aakhri original ka pehla hai, isliye doosra program `Meera` print karta hai. Original list ab bhi `Meera` phir `Asha` hai. View usi elements ko ulta dikhata hai.

View mein likhoge to original list badalti hai, kyunki elements wahi hain. `add` view pe original ke doosre sir pe lagta hai. Yeh pitfall hai. Is page ke programs view mein likhte nahi. Woh sirf padhte hain, taaki teen lines `Meera`, `Asha`, aur `Asha` rahein aur doosra program `Meera` rahe.

ArrayList pe `getFirst` seedha index zero hai aur `getLast` seedha aakhri index hai. Dono ek step hain. `reversed` copy nahi karta, isliye doosri list ki memory nahi lagti. Ek loop jo naya list bhare har element copy karta hai. LinkedList pe `get(size() - 1)` aakhri tak chalta hai, jabki `getLast` tail use karta hai. Sequenced naam list ko woh sasta sira use karne deta hai jo uske paas pehle se hai. Yahan "sasta" index ki walk ke against hai, kisi method call ke against nahi. Program ArrayList use karta hai, isliye dono sire seedhe hain.

| | `getFirst`, `getLast`, `reversed` | `get(0)`, `get(size() - 1)`, copy |
| --- | --- | --- |
| Kya hai | Pehla, aakhri, aur ulta order ke shared naam | Index aur ek naya list |
| Syntax | `getFirst()`, `getLast()`, `reversed().getFirst()` | `get(0)`, `get(size() - 1)`, loop se copy |
| Kab use karo | Sira naam se chahiye, Java 21 pe | Purana code jo abhi index pe hai |
| Speed ya memory | ArrayList pe dono sire seedhe. View copy nahi karta. LinkedList ka `getLast` tail hai | `size() - 1` LinkedList pe walk hai. Copy doosri list hai |
| Common pitfall | Khali list pe `NoSuchElementException`, ya view mein likh kar original badalna | Khali list pe `get(-1)`, ya copy ko view samajhna |

Kaun sa chunoon? Java 21 pe sequenced naam chuno, kyunki pehla aur aakhri index ka hisaab nahi maangte aur `reversed` copy nahi karta. Purana JDK ho to index chuno, kyunki `getFirst` usme hai hi nahi.

## Example

List `Meera` phir `Asha` hai. Output se pehle guess karo: teen lines kya hongi?

```java NameEnds.java run
import java.util.ArrayList;
import java.util.List;

public class NameEnds {
    public static void main(String[] args) {
        // Meera then Asha: first, last, and first of the reversed view
        List<String> names = new ArrayList<>();
        names.add("Meera");
        names.add("Asha");
        System.out.println(names.getFirst());
        System.out.println(names.getLast());
        System.out.println(names.reversed().getFirst());
    }
}
```

**Expected output**

```output
Meera
Asha
Asha
```

`getFirst` `Meera` deta hai, kyunki woh list ka pehla element hai. `getLast` `Asha` deta hai, kyunki woh aakhri hai. `reversed()` view ka pehla original ka aakhri hai, isliye teesri line bhi `Asha` hai. Original order `Meera` phir `Asha` rehta hai.

Doosra program view ka aakhri padhta hai. Output se pehle guess karo: line `Meera` hogi ya `Asha`?

```java ReversedLast.java run
import java.util.ArrayList;
import java.util.List;

public class ReversedLast {
    public static void main(String[] args) {
        // the last of the reversed view is the original first name
        List<String> names = new ArrayList<>();
        names.add("Meera");
        names.add("Asha");
        System.out.println(names.reversed().getLast());
    }
}
```

**Expected output**

```output
Meera
```

View `Asha` phir `Meera` dikhata hai. Uska aakhri `Meera` hai, jo original ka pehla hai. `getLast` us view pe yahi deta hai. Naya list nahi bana. Original ab bhi `Meera` se shuru hota hai.

Khud try karo. Khali `ArrayList` pe `getFirst` kaun si exception deta hai, aur `get(0)` kaun si?

:::answer
`getFirst` `NoSuchElementException` deta hai, kyunki element hai hi nahi. `get(0)` `IndexOutOfBoundsException` deta hai. Dono khali list pe girte hain. Sequenced naam index `-1` nahi banata. `NameEnds` khali nahi hai, isliye uski lines `Meera`, `Asha`, aur `Asha` hain.
:::

## Common mistakes

- `reversed` ko copied list samajhna. Woh view hai, aur usme likhna original ko badalta hai.
- Khali list pe `getFirst` ko `null` samajhna. Woh `NoSuchElementException` phenkta hai.
- `get(size() - 1)` ko hamesha sasta aakhri maan lena. LinkedList pe woh walk hai.
- Teen lines ko original order badalne ka saboot maan lena. Original `Meera` phir `Asha` rehta hai.
- `getFirst` ko Java 11 ka kehna. Yeh Java 21 ka hai.

## Summary

- **Shared naam.** Java 21 ki sequenced collection pehla, aakhri, aur ulta order ek tarike se deti hai.
- **Teen lines.** `Meera` phir `Asha` pe `getFirst` `Meera` hai, `getLast` `Asha` hai, aur reversed ka pehla bhi `Asha` hai.
- **View.** `reversed` copy nahi karta. View ka aakhri original ka pehla hai, isliye `Meera` aata hai.
- **Khali list.** `getFirst` `NoSuchElementException` deta hai. `get(0)` `IndexOutOfBoundsException` deta hai.
- **ArrayList.** Is list pe dono sire seedhe hain. View doosri list ki memory nahi leta.

Agla chapter Maven aur Gradle hai, jahan `pom.xml` aur `build.gradle` libraries laate hain aur tests chalate hain.

## Practice

1. `NameEnds` ki teen lines kya hain, aur teesri line original ka aakhri kyun hai?

:::answer
Lines `Meera`, `Asha`, aur `Asha` hain. `getFirst` pehla naam deta hai. `getLast` aakhri naam deta hai. `reversed().getFirst()` view ka pehla padhta hai, aur view ka pehla original ka aakhri hai. Original list ka order nahi badla.
:::

2. `ReversedLast` `Meera` kyun print karta hai, aur view mein `add` original ko kya karta hai?

:::answer
View `Asha` phir `Meera` dikhata hai, isliye `getLast` `Meera` deta hai. Yeh naya list nahi hai. View mein likha hua add original list ko badalta hai, kyunki elements wahi hain. Is page ka program view mein likhta nahi. Woh sirf padhta hai.
:::

## Interview Q&A

:::qa
getFirst get(0) se kya alag kehta hai?
---
get(0) pehla element tab deta hai jab list khali na ho, par 0 yeh shabd nahi kehta ki aap pehla chahte ho. getFirst wahi sira naam se maangta hai. Khali list pe getFirst NoSuchElementException phenkta hai. get(0) IndexOutOfBoundsException phenkta hai. Meera phir Asha pe getFirst Meera hai aur getLast Asha hai.
:::

:::qa
reversed copy hai ya view?
---
reversed view hai. Woh elements copy karke naya list nahi banata. Meera phir Asha pe view ka pehla Asha hai, isliye NameEnds ki teesri line Asha hai. View ka aakhri Meera hai, isliye ReversedLast Meera print karta hai. View mein likhoge to original badalta hai. Is page ke programs sirf padhte hain.
:::

:::qa
LinkedList pe getLast aur get(size() - 1) ek jaise kyun nahi hain?
---
LinkedList ka getLast tail use karta hai, isliye aakhri element seedha milta hai. get(size() - 1) list ke andar chalta hai. Sequenced naam list ko woh sira use karne deta hai jo uske paas pehle se hai. ArrayList pe dono sire seedhe index hain. Is page ka program ArrayList hai. Copy wala reverse doosri list ki memory leta hai. View nahi leta.
:::

:::qa
Yeh methods kis release ke hain?
---
getFirst, getLast, aur reversed Java 21 ke sequenced collections hain. List unhe SequencedCollection se leti hai. Java 11 mein yeh naam nahi hain. Khali list pe exception aati hai, null nahi. Is chapter ki list khali nahi hai. Usme Meera hai aur uske baad Asha hai.
:::
