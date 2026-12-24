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

`get(0)` se pehla element milta hai, par `0` dekh kar turant yeh nahi samajh aata ki aap pehla element chahte ho. Isi tarah `get(size() - 1)` aakhri element maangta hai, aur khaali list par `size() - 1` `-1` ban jaata hai. Java 21 ne dono siron ko saaf naam diye, aur `reversed()` diya jo bina copy banaye ulta order ek view ke zariye dikhata hai. Asli job mein agar naam ki list Meera se shuru ho kar Asha par khatam hoti hai, to pehla, aakhri, aur reversed ka pehla element teen seedhi calls se mil jaate hain.

## Definition

Sequenced collection aisa collection hai jisme pehla element, aakhri element, aur ulta order paane ka ek common tarika milta hai. English mein ise sequenced collection kehte hain. `List` is interface ko extend karta hai, aur yeh Java 21 mein final hua. Khaali list par `getFirst()` `null` return karne ke bajay exception throw karta hai. Chhota example: agar list mein pehle `Meera` aur phir `Asha` hai, to `getFirst()` `Meera` deta hai, `getLast()` `Asha` deta hai, aur `reversed().getFirst()` bhi `Asha` deta hai.

## How it works

### Naam index se zyada seedha hai

`ArrayList` par `get(0)` pehla element deta hai kyunki index zero se shuru hota hai, isliye padhne wale ko yaad rakhna padta hai ki `0` ka matlab pehla hai. `getFirst()` wahi element seedha naam se maangta hai, aur `getLast()` bina kisi index calculation ke aakhri element deta hai. `get(size() - 1)` likhne par khaali list mein index `-1` ban jaata hai, jisse `IndexOutOfBoundsException` aati hai, jabki `getFirst()` aur `getLast()` khaali list par `NoSuchElementException` dete hain—yani yeh batate hain ki element maujood hi nahi hai.

Jab list mein elements hon to `get(0)` aur `getFirst()` `ArrayList` par ek hi result dete hain, par `size() - 1` likhte waqt off-by-one galti hone ka chance rehta hai kyunki aakhri index size se ek kam hota hai. `getLast()` woh calculation method ke andar hi sambhal leta hai, aur `reversed().getFirst()` bina index likhe aakhri element padhne ka saaf tarika ban jaata hai.

Is page ki list khaali nahi hai; usme pehle `Meera` aur phir `Asha` hai. Pehli line `Meera` print hoti hai, doosri `Asha`, aur teesri bhi `Asha` kyunki woh reversed view ka pehla element hai. Original list ka order nahi badalta—view bas use peeche se padhta hai.

### reversed copy nahi hai

`reversed()` elements ko copy karke nayi list nahi banata, balki ek view return karta hai. View ka pehla element original ka aakhri element (`Asha`) hota hai, aur view ka aakhri element original ka pehla element (`Meera`) hota hai, jo doosra program print karta hai. Original list ab bhi `Meera` aur phir `Asha` hi rehti hai.

Kyunki yeh ek view hai, iske zariye koi change karne par original list bhi badal jaati hai—jaise view par `add()` call karne se element original list ke doosre end par jud jaata hai. Yeh ek common pitfall hai jiska dhyan rakhna chahiye. Is page ke programs view mein kuch likhte nahi, sirf padhte hain, isliye pehle program ka output `Meera`, `Asha`, `Asha` aur doosre ka `Meera` rehta hai.

`ArrayList` par `getFirst()` seedha index `0` aur `getLast()` seedha aakhri index ek step mein padhta hai, aur `reversed()` nayi list ki memory kharch nahi karta. `LinkedList` par `get(size() - 1)` ko list mein traverse karna padta hai, jabki `getLast()` seedha tail node ka use karta hai. Named methods hone se har list implementation apna sabse tez tarika use kar sakti hai. Hamare example mein `ArrayList` hai, isliye dono ends par access seedha hota hai.

| | `getFirst`, `getLast`, `reversed` | `get(0)`, `get(size() - 1)`, copy |
| --- | --- | --- |
| Kya hai | Pehla, aakhri, aur ulta order ke shared naam | Index aur ek naya list |
| Syntax | `getFirst()`, `getLast()`, `reversed().getFirst()` | `get(0)`, `get(size() - 1)`, loop se copy |
| Kab use karo | Sira naam se chahiye, Java 21 pe | Purana code jo abhi index pe hai |
| Speed ya memory | ArrayList pe dono sire seedhe. View copy nahi karta. LinkedList ka `getLast` tail hai | `size() - 1` LinkedList pe walk hai. Copy doosri list hai |
| Common pitfall | Khali list pe `NoSuchElementException`, ya view mein likh kar original badalna | Khali list pe `get(-1)`, ya copy ko view samajhna |

Kaun sa use karein? Java 21 par sequenced methods chuno, kyunki `getFirst()` aur `getLast()` mein index calculation nahi karni padti aur `reversed()` copy nahi banata. Purane JDK par index hi use karna hoga, kyunki wahan `getFirst()` maujood nahi hai.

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
