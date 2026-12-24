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

List mein pehle `Meera` aur phir `Asha` hai. Output dekhne se pehle guess karein ki teen lines kya print hongi.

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

`getFirst()` pehla element `Meera` deta hai aur `getLast()` aakhri element `Asha` deta hai. Kyunki `reversed()` view ka pehla element original list ka aakhri element hota hai, isliye teesri line bhi `Asha` aati hai, aur original list ka order `Meera` phir `Asha` hi rehta hai.

Doosra program reversed view ka aakhri element padhta hai. Output se pehle guess karein: `Meera` print hoga ya `Asha`?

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

Reversed view mein order `Asha` phir `Meera` dikhta hai, isliye `getLast()` par `Meera` milta hai jo original list ka pehla element hai. Isme koi nayi list nahi banti aur original list ab bhi `Meera` se hi shuru hoti hai.

Khud try karo: khaali `ArrayList` par `getFirst()` kaun si exception throw karta hai, aur `get(0)` kaun si?

:::answer
`getFirst()` `NoSuchElementException` throw karta hai kyunki koi element maujood nahi hai, jabki `get(0)` `IndexOutOfBoundsException` deta hai. Dono khaali list par fail hote hain, par sequenced method galat index ke bajay missing element batata hai. Kyunki `NameEnds` khaali nahi hai, iska output `Meera`, `Asha`, aur `Asha` aata hai.
:::

## Common mistakes

- `reversed()` ko copied list samajh lena; yeh ek live view hai, isliye iske zariye koi change karne par original list bhi badal jaati hai.
- Khaali list par `getFirst()` se `null` return hone ki ummeed rakhna; yeh `NoSuchElementException` throw karta hai.
- `get(size() - 1)` ko har list par fast maan lena; `LinkedList` par yeh poori list walk karta hai, jabki `getLast()` seedha tail node use karta hai.
- Teeno output lines ko dekh kar yeh samajhna ki original list ka order badal gaya; `names` ab bhi `Meera` phir `Asha` hi hai.
- `getFirst()` ko Java 11 ka method batana; yeh Java 21 ke sequenced collections ka part hai.

## Summary

- **Ek jaise endpoints.** Java 21 ka `SequencedCollection` lists aur doosre sequenced collections ko `getFirst()`, `getLast()`, aur `reversed()` methods deta hai.
- **Teen lines.** `Meera` phir `Asha` par `getFirst()` `Meera`, `getLast()` `Asha`, aur `reversed().getFirst()` bhi `Asha` deta hai.
- **Live view.** `reversed()` elements copy nahi karta; reversed view par `getLast()` original ka pehla element (`Meera`) return karta hai.
- **Khaali list ka behavior.** `getFirst()` `NoSuchElementException` throw karta hai, jabki `get(0)` `IndexOutOfBoundsException` deta hai.
- **ArrayList efficiency.** `ArrayList` par dono ends par direct index lookup hota hai aur `reversed()` doosri list ki memory kharch nahi karta.

Agla chapter Maven aur Gradle hai, jahan `pom.xml` aur `build.gradle` libraries laate hain aur tests chalate hain.

## Practice

1. `NameEnds` ki teen output lines kya hain, aur teesri line original list ka aakhri element kyun hai?

:::answer
Program `Meera`, `Asha`, aur `Asha` print karta hai. `getFirst()` pehla naam deta hai, `getLast()` aakhri naam deta hai, aur `reversed().getFirst()` reversed view ka pehla element padhta hai—jo original list ka aakhri element hota hai, bina original list ka order badle.
:::

2. `ReversedLast` `Meera` kyun print karta hai, aur reversed view par `add` karne se original list par kya asar padta hai?

:::answer
Reversed view `Asha` phir `Meera` dikhata hai, isliye `getLast()` `Meera` return karta hai. Kyunki `reversed()` nayi copy nahi balki original list par bana ek view hai, view ke zariye `add` karne par original list mein bhi badlav hota hai. Is page ke programs sirf view se read karte hain.
:::

## Interview Q&A

:::qa
getFirst() get(0) se kya alag aur saaf batata hai?
---
`get(0)` non-empty list ka pehla element deta hai, par `0` dekh kar padhne wale ko khud samajhna padta hai ki aap pehla element chahte ho. `getFirst()` seedha naam se apna intent batata hai. Khaali list par `getFirst()` `NoSuchElementException` deta hai jabki `get(0)` `IndexOutOfBoundsException` phenkta hai. `Meera` phir `Asha` par `getFirst()` `Meera` aur `getLast()` `Asha` deta hai.
:::

:::qa
reversed() copy hai ya view?
---
`reversed()` original list par bana ek view hai, copy nahi. `Meera` phir `Asha` par view ka pehla element `Asha` hota hai (jo `NameEnds` ki teesri line hai) aur aakhri element `Meera` hota hai (jo `ReversedLast` print karta hai). View ke zariye likhne par original list badalti hai, halanki yahan ke programs sirf read karte hain.
:::

:::qa
LinkedList par getLast() aur get(size() - 1) ek jaise kyun nahi hain?
---
`LinkedList` par `getLast()` seedha tail node ka use karta hai, jabki `get(size() - 1)` ko list ke nodes traverse karne padte hain. Named methods hone se har list implementation apna sabse tez tarika use kar sakti hai. `ArrayList` (jo is chapter mein use hui hai) par dono ends direct index lookup hain, aur `reversed()` doosri list copy karne ki memory bachata hai.
:::

:::qa
Yeh methods kis Java release mein aaye hain?
---
`getFirst()`, `getLast()`, aur `reversed()` Java 21 mein sequenced collections ke saath aaye hain, jinhe `List` `SequencedCollection` se inherit karta hai. Yeh Java 11 mein maujood nahi hain, aur khaali list par `null` dene ke bajay `NoSuchElementException` throw karte hain.
:::
