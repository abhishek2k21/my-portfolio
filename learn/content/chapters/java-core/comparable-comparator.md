---
title: Comparable aur Comparator
slug: comparable-comparator
section: java-core
description: Comparable type ka apna order hai, aur Comparator doosra order deta hai bina class badle.
tags: [comparable, comparator, sort]
template: concept
---

## Why it matters

Strings par `Collections.sort` isliye chal gaya kyunki `String` apna order pehle se jaanta hai, lekin ek custom `Card` class nahi jaanti. Agar aap cards ki list sort karne ki koshish karoge, to program tab tak fail hoga jab tak aap yeh nahi batate ki ek card doosre se "chhota" kab hai. Yahan `id` natural order hai—yani type ka apna default sort—aur `marks` ek screen ke liye doosra order hai, jiske liye `Card` ko dubara likhne ki zaroorat nahi hai. Interviewer yeh sunna chahta hai ki `compareTo` `equals` ke saath match karna chahiye, aur `Comparator` original class ko bina chhede naya order deta hai. Asli job mein member list default roop se `id` se sort hoti hai, aur wahi cards rank page par `marks` se sort hote hain.

## Definition

`Comparable` kisi type ka apna natural order hota hai, jisme `compareTo` ek negative number, zero, ya positive number return karta hai. `Comparator` ek alag object hota hai jo kisi doosre rule se do values ko compare karta hai, aur iske liye original class ko badalna nahi padta.

Chhota example: `L20` aur `L18` cards sort hokar `L18` phir `L20` ban jaate hain.

## How it works

### compareTo

`class Card implements Comparable<Card>` likhne ka matlab hai ki yeh class `compareTo(Card)` method zaroor degi. Angle brackets (`<>`) agle chapter ka topic hain; yahan inka seedha matlab hai "main cards ko cards se compare karta hoon." Isme `id.compareTo(other.id)` return karo—negative ka matlab yeh card pehle aayega, zero ka matlab dono order mein barabar hain, aur positive ka matlab doosra card pehle aayega.

`Collections.sort` isi method ko call karta hai aur list ko usi jagah (in place) sort kar deta hai, jaisa Collections chapter mein dekha tha. Sort ke baad index `0` par sabse chhoti `id` aa jati hai.

`compareTo` ka `equals` se milna bahut zaroori hai: jab `equals` `true` de, to `compareTo` ko `0` dena chahiye. Jab `compareTo` `0` deta hai to `TreeSet` un values ko duplicate maan leta hai, isliye `id` par based `compareTo` aur `id` par based `equals` aapas mein bilkul sahi baithte hain. Agar `equals` `id` check karta hai, to `compareTo` ke andar `marks` se sort mat karo, warna same marks aur alag `id` wale do cards `TreeSet` ko ek jaise lagenge jabki `HashSet` unhe alag rakhega.

Do `int` values ko safely compare karne ke liye `Integer.compare(a, b)` use karo. `a - b` likhne par integer overflow ho sakta hai, yani number `int` ki limit se bahar nikal kar apna sign ulta kar sakta hai. Kyunki humari IDs strings hain, isliye natural order ke liye `String.compareTo` kaafi hai.

### Comparator

`Comparator<Card>` ke paas `compare(Card a, Card b)` method hota hai, jo `Card` class ke andar nahi rehta. `ByMarks` `marks()` padh kar `Integer.compare` se comparison karta hai, isliye `cards.sort(new ByMarks())` marks ke hisaab se sort kar deta hai jabki `compareTo` `id` par hi rehta hai. Class ko bina edit kiye alag order dena hi iska asli fayda hai—kal koi nayi screen aaye to woh apna alag comparator la sakti hai.

`TreeSet` bhi default roop se natural order use karta hai jab tak aap constructor ko koi comparator pass na karo. Yeh chapter lists sort karta hai, jabki sets wale chapter ne strings sort ki thin jo pehle se `Comparable` hoti hain.

| | Comparable | Comparator |
| --- | --- | --- |
| Kya hai | Type ka apna order | Alag order |
| Syntax | `implements Comparable<Card>` aur `compareTo` | `implements Comparator<Card>` aur `compare` |
| Kab use karo | Id, jis order se file karte ho | Marks, naam, fee, ek screen ka rule |
| Speed ya memory | Class pe ek method | Har rule ka ek chhota object |
| Common pitfall | equals false ho to bhi 0 dena | Ints ko minus karke overflow |

Kaun sa chunoon? Filing order class par rakho. Baaki har order comparator mein. Rules badalne ke liye `compareTo` mein boolean mat daalo.

## Example

Yahan natural order card `id` hai. Dono output lines guess karein.

```java SortById.java run
import java.util.ArrayList;
import java.util.Collections;

public class SortById {
    public static void main(String[] args) {
        // natural order is the id
        ArrayList<Card> cards = new ArrayList<Card>();
        cards.add(new Card("L20", 70));
        cards.add(new Card("L18", 90));
        Collections.sort(cards);
        System.out.println(cards.get(0).id());
        System.out.println(cards.get(1).id());
    }
}

class Card implements Comparable<Card> {
    private final String id;
    private final int marks;

    Card(String id, int marks) {
        this.id = id;
        this.marks = marks;
    }

    String id() {
        return id;
    }

    int marks() {
        return marks;
    }

    public int compareTo(Card other) {
        return id.compareTo(other.id);
    }
}
```

**Expected output**

```output
L18
L20
```

Bhale hi `"L20"` pehle add hua tha, `Collections.sort` `compareTo` call karta hai aur `"L18"` ko index `0` par le aata hai kyunki `"L18"` alphabetically `"L20"` se pehle aata hai. Is natural sort mein `marks` ignore hote hain, isliye `90` order ko nahi badalta.

Agle example mein `ByMarks` `Card` ko badle bina ek alag `Comparator` deta hai. Dono output lines guess karein.

```java SortByMarks.java run
import java.util.ArrayList;
import java.util.Comparator;

public class SortByMarks {
    public static void main(String[] args) {
        // Comparator does not change Card
        ArrayList<Card> cards = new ArrayList<Card>();
        cards.add(new Card("L20", 70));
        cards.add(new Card("L18", 90));
        cards.sort(new ByMarks());
        System.out.println(cards.get(0).marks());
        System.out.println(cards.get(1).marks());
    }
}

class Card {
    private final String id;
    private final int marks;

    Card(String id, int marks) {
        this.id = id;
        this.marks = marks;
    }

    int marks() {
        return marks;
    }
}

class ByMarks implements Comparator<Card> {
    public int compare(Card a, Card b) {
        return Integer.compare(a.marks(), b.marks());
    }
}
```

**Expected output**

```output
70
90
```

`ByMarks` `Card` se alag ek class hai, aur `cards.sort(new ByMarks())` `Integer.compare` use karke `70` ko `90` se pehle rakhta hai taaki subtraction se overflow na ho. Yahan `Card` mein `compareTo` likhne ki zaroorat bhi nahi padi, aur koi doosri screen bina `Card` ko chhede apna alag comparator la sakti hai.

Khud try karo: `compareTo` `id` par chalta hai, aur cards `L20` (marks `70`) aur `L18` (marks `90`) hain. `Collections.sort` ke baad index `0` par kaun si `id` hogi?

:::answer
`"L18"`. Alphabetical string order `"L18"` ko `"L20"` se pehle rakhta hai, aur `compareTo` `marks` ko nahi dekhta. `ByMarks` comparator `70` (`L20`) ko pehle rakhta, jabki `id` se natural sort `L18` ko pehle rakhta hai.
:::

## Common mistakes

- `Card` mein `Comparable` implement kiye bina (ya `Comparator` pass kiye bina) `Collections.sort` call karna.
- Jab `equals` `id` check karta ho, tab `compareTo` mein equal `marks` par `0` return karna—isse `TreeSet` ek card ko duplicate samajh kar gira dega.
- `compare` mein `a.marks - b.marks` likhna, jo bade `int` values par overflow kar sakta hai—hamesha `Integer.compare` use karein.
- Alag `Comparator` classes banane ke bajaye `compareTo` ke andar boolean flag se multiple sort rules daalna.
- Yeh bhool jaana ki `sort` list ko in-place badalta hai aur purana order khatam ho jata hai.
- `compareTo` ya `equals` ke andar string IDs par `==` use karna.

## Summary

- **Natural order:** `Comparable` aur `compareTo` class ka default filing order tay karte hain, jaise `id` se sort karna.
- **Return sign:** Negative ka matlab yeh object pehle aayega, `0` ka matlab barabar, aur positive ka matlab doosra object pehle aayega.
- **equals ke saath match:** Jab `equals` `true` de tab `compareTo` ko `0` dena chahiye.
- **Alag orders:** `Comparator` bina `Card` ko badle screen-specific sort rules (jaise `marks` se sort) deta hai.
- **Safe int comparison:** Overflow se bachne ke liye `a - b` ke bajaye `Integer.compare(a, b)` use karein.

Aage generics chapter `Comparable<Card>` ke angle brackets aur yeh batayega ki compiler strings ke box ko ints ke box se alag kaise rakhta hai.

## Practice

1. Cards `L20` (`70`) aur `L18` (`90`) mein `compareTo` `id` par likha hai. `Collections.sort` ke baad index `0` par kaun sa card hoga?

:::answer
`L18`. `compareTo` `id` par `String.compareTo` call karta hai, aur `"L18"` `"L20"` se pehle aata hai. Marks nahi padhe jaate, aur kyunki `Collections.sort` list ko in-place badalta hai, `"L20"` index `1` par chala jata hai.
:::

2. Wahi do cards `ByMarks` se sort kiye jaate hain. Index `0` par kaun sa mark hoga, aur kya `Card` class badli?

:::answer
Index `0` par `70` (`L20` card) hoga. `ByMarks` ek alag `Comparator` class hai, isliye `Card` mein koi naya method nahi jodna pada aur aage koi bhi screen alag comparator pass kar sakti hai.
:::

## Interview Q&A

:::qa
Comparable aur Comparator mein kya farak hai?
---
`Comparable` class ke andar `compareTo` ke zariye uska apna natural order batata hai—jaise `Card` ka `id` se sort hona jab `Collections.sort(cards)` chale. `Comparator` ek alag object hai jo `compare(a, b)` implement karke `Card` ko badle bina ek naya order deta hai—jaise `ByMarks` ka `marks` se sort karna. Default filing order ke liye `Comparable` aur har extra screen rule ke liye `Comparator` use karein.
:::

:::qa
compareTo ki teen return values ka kya matlab hota hai?
---
Negative integer ka matlab current object argument se pehle aata hai, `0` ka matlab sort order mein dono barabar hain, aur positive integer ka matlab argument pehle aata hai. `String.compareTo` IDs ke liye sahi sign deta hai, aur `Integer.compare(a, b)` bina overflow risk ke `int` values ke liye wahi kaam karta hai. `Collections.sort` aur `TreeSet` dono isi sign contract par chalte hain.
:::

:::qa
compareTo ko equals se match karna kyun zaroori hai?
---
Agar `equals` kehta hai ki do cards ek hi member ke hain, toh `compareTo` ko `0` return karna chahiye. `TreeSet` duplicates pakadne ke liye `compareTo == 0` use karta hai; isliye agar `equals` `id` check kare aur `compareTo` equal `marks` par `0` de de, toh `TreeSet` ek alag card ko bhi gira dega jise `HashSet` rakhta. `compareTo` ko `id` par rakhna aur `marks` ko `Comparator` mein daalna is galti se bachata hai.
:::

:::qa
compare mein do ints ko minus kyun nahi karna chahiye?
---
Bade positive `int` mein se bada negative `int` minus karne par 32-bit `int` range overflow ho jaati hai aur sign ulat jata hai, jisse bina kisi exception ke galat sorting ho jaati hai. `Integer.compare(a, b)` use karne (jaisa `ByMarks` karta hai) se hamesha sahi sign safe tareeke se milta hai.
:::

:::qa
Kya sort ek nayi list return karta hai?
---
Nahi. `Collections.sort` aur `List.sort` dono di gayi list ko in-place modify karte hain. `SortById` ke baad index `0` par `L18` aa jata hai aur purana insertion order overwrite ho jata hai, isliye agar original order bhi chahiye toh pehle list ki copy bana lein.
:::
