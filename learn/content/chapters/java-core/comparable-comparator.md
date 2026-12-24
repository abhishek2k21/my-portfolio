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

Natural order id hai. Dono lines guess karo.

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

`L20` pehle add hua. Sort `compareTo` poochta hai. `L18` chhota hai, isliye index 0 par chala jata hai. Marks ignore hote hain. 90, 70 se aage nahi koodta, kyunki yeh order id hai.

Marks comparator hain. Dono lines guess karo.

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

`ByMarks` `Card` nahi hai. List 70 ko 90 se pehle rakhti hai. `Integer.compare` subtraction overflow se bachata hai. Is file mein class ka `compareTo` nahi hai. Doosri screen doosra comparator likh sakti hai. Card card rehta hai.

Khud try karo. `compareTo` id use karta hai. Cards `L20` marks 70 aur `L18` marks 90 hain. `Collections.sort` ke baad index 0 par kaun si id hai?

:::answer
L18. String order L18 ko L20 se pehle rakhta hai. Zyada marks compareTo ko nahi dikhte. ByMarks comparator 70 ko pehle rakhta, jo L20 card hai. Natural sort woh nahi karta.
:::

## Common mistakes

- `compareTo` se pehle `Card` list sort karna. Compile nahi hota, ya raw sort run par fail hota hai.
- Same marks par `compareTo` se 0 dena jab `equals` id use kare. `TreeSet` ek card gira dega.
- `a.marks - b.marks` use karna. Bade ints overflow karte hain. `Integer.compare` use karo.
- Har screen ka order flag ke saath `compareTo` mein daalna.
- Bhoolna ki `sort` list edit karta hai. Purana order gaya.
- `compareTo` ke andar ids par `==`.

## Summary

- **Natural order.** `Comparable` aur `compareTo` filing rule hain, aksar id.
- **Sign.** Negative ka matlab yeh pehle. Zero ka matlab barabar. Positive ka matlab doosra pehle.
- **equals se milo.** `compareTo` ki barabari `equals` jaisi honi chahiye.
- **Doosre orders.** `Comparator` marks se sort karta hai bina `Card` ko badle.
- **Integer.compare.** Ints ke liye yeh use karo. Minus mat karo.

Aage `Comparable<Card>` ke angle brackets ka apna chapter hai. Strings ka box ints ka box nahi hai, aur compiler yeh keh sakta hai.

## Practice

1. Cards `L20` / 70 aur `L18` / 90 id par `compareTo` karte hain. `Collections.sort` ke baad index 0 kya hai?

:::answer
L18. compareTo strings se poochta hai, aur L18 L20 se pehle aata hai. Marks nahi padhe jaate. List usi jagah edit hoti hai, isliye jo card pehle add hua tha woh index 0 par nahi rehta.
:::

2. Wahi do cards `ByMarks` se sort hote hain. Index 0 par kaun sa mark hai, aur kya `Card` badla?

:::answer
Index 0 par 70 hai, L20 card. ByMarks alag class hai. Card par nayi method nahi. Integer.compare ints order karta hai. Baad ki screen doosra comparator de sakti hai aur card class waisi hi rehti hai.
:::

## Interview Q&A

:::qa
Comparable aur Comparator mein farak kya hai?
---
Comparable type ka apna order hai. Card Comparable implement karta hai aur compareTo id order deta hai. Collections.sort wahi method use karta hai jab aap koi aur rule na do. Comparator alag object hai. ByMarks.compare marks padhta hai aur Card ko edit nahi karta. Filing order ke liye Comparable. Har extra screen ke liye Comparator. compareTo ke andar flag kamzor design hai.
:::

:::qa
compareTo ki teen return values ka matlab kya hai?
---
Negative number ka matlab yeh object pehle aata hai. Zero ka matlab order unhe barabar maanta hai. Positive number ka matlab doosra object pehle aata hai. id.compareTo(other.id) strings ke liye wahi sign de chuka hai. Ints ke liye Integer.compare wahi karta hai bina overflow wale subtraction ke. Collections.sort aur TreeSet dono sign par bharosa karte hain.
:::

:::qa
compareTo equals se kyun milna chahiye?
---
Agar equals kahe do cards ek member hain, compareTo 0 de. TreeSet duplicates faisla karne ke liye order use karta hai. compareTo jo equal marks par 0 de, jab equals id use kare, woh card gira dega jo hash set rakhta. Is chapter ka natural order id hai, wahi field jo Object chapter mein equals ne use ki. Marks comparator par rehte hain taaki tree se jhoot na bolein.
:::

:::qa
compare mein do ints ko minus kyun nahi?
---
Bada positive minus bada negative int mein nahi samaata. Sign ulat jata hai aur sort galat hai, bina exception ke. Integer.compare(a, b) sahi sign deta hai. ByMarks use karta hai. String ids ko iski zaroorat nahi, kyunki String.compareTo pehle se hai.
:::

:::qa
Kya sort nayi list return karta hai?
---
Nahi. Collections.sort aur List.sort us list ko edit karte hain jo aap dete ho. SortById ke baad index 0 L18 hai aur purana pehla card hil chuka hai. Arrival order chahiye to doosri list rakho. Collections chapter ne strings ke liye yahi in-place rule dikhaya tha. In-place ka matlab wahi list badalti hai. Cards usi par chalte hain jab compareTo maujood ho.
:::
