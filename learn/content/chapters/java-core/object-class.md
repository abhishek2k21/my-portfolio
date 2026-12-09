---
title: Object class
slug: object-class
section: java-core
description: Har class Object hai, aur toString, equals, aur hashCode print aur same-value check ko theek karte hain.
tags: [object, equals, tostring]
template: concept
---

## Why it matters

Card par `System.out.println` bekar identity print karta hai agar aap `toString` na likho. Set jo `equals` seekh chuka hai phir bhi toot ta hai jab `hashCode` wahi id use na kare. Har class jo aapne likhi hai pehle se `Object` hai, chahe file `extends Object` na kahe. Interviewer teen methods chahta hai. Woh `==` ko "wahi object" ke liye rakhna chahta hai. Asli job mein log line `L18 Meera` honi chahiye. Aisa token nahi jo padha na ja sake.

## Definition

`Object` har class ka parent hai. `toString` object ka text hai, jo `println` print karta hai. `equals` poochta hai kya do objects ek hi value hain. `hashCode` woh number hai jis se hash set bucket choose karta hai. Bucket array ka woh khana hai jahan set object rakhta hai.

Chhota example: jis card ne `toString` likha hai, us par `println` `L18 Meera` print karta hai.

## How it works

### Aap pehle se Object extend karte ho

Jis class ka `extends` nahi, woh bhi `Object` extend karti hai. Isliye `equals` aur `toString` tab bhi hain jab aapne na likhe hon. Parent wala `toString` class ka naam, `@`, aur hex number hai. Woh number har run badalta hai. Use test mein mat daalo. Parent wala `equals` `==` hai. Do `new Card("L18")` do objects hain. Isliye default `equals` false hai chahe ids milen. Sets wale chapter ne yeh repair dikha di thi. Yeh chapter woh methods hain jahan woh rehte hain.

`println(card)` `toString` call karta hai aur result print karta hai. `card.toString()` wahi call hai. Agar method `id + " " + name` return kare, dono lines `L18 Meera` hain.

### equals aur hashCode

`equals` `Object` leta hai, `Card` nahi. Caller string bhej sakta hai. Pehla check `instanceof Card` hai. False ho to false return karo. Phir cast karo aur id ko `String.equals` se compare karo. Ids par `==` mat use karo. `new String("L18")` alag object hai. Letters wahi hain.

Agar `equals` true hai, `hashCode` wahi int de. Sets wale chapter ne size 2 dikhaya tha jab `hashCode` identity par chhoda gaya. `id.hashCode()` return karo taaki dono cards ek bucket mein giren. Set dekhe ki woh equal hain. Ulti disha zaroori nahi. Same hash ka matlab `equals` true nahi. Woh collision hai. Collision ka matlab do values ka hash ek hi bucket mein girna. Set phir `equals` call karta hai.

Set mein aane ke baad id mat badlo. Bucket purane hash se chuna gaya tha. Id field `final` hai.

`==` sawal rehta hai "kya yeh do variables wahi object hain?" Do `new` par `a == b` false hai. Ids milen to `a.equals(b)` true hai. Member ke liye `equals`. Wahi plastic piece ke liye `==`.

| | == | equals | hashCode |
| --- | --- | --- | --- |
| Kya hai | Wahi object | Wahi value | Us value ka bucket number |
| Syntax | `a == b` | `a.equals(b)` | `id.hashCode()` |
| Kab use karo | Memory mein ek card | Same member id | Jo type HashSet ya HashMap key mein jaaye |
| Speed ya memory | Ek reference check | Jo fields chune unpe chalta hai | Ek int |
| Common pitfall | Ise "same id" samajhna | instanceof bhoolna | equals badalne pe default chhod dena |

Kaun sa chunoon? Value check `equals` hai. Hash collections ko milta hua `hashCode` bhi chahiye. `==` sirf identity hai. Identity ka matlab memory mein wahi ek object.

`getClass()` class object deta hai. Runtime type yahi poochti hai. Is chapter ke program ko iski zaroorat nahi. `equals` ke andar `instanceof` hai, kyunki subclass parent ke barabar ho sake jab aap yeh maan lo. `getClass() != other.getClass()` subclasses ko mana karta hai. `instanceof` rakho jab tak itna sakht hone ki wajah na ho.

## Example

Print aapka text use karti hai. Dono lines guess karo.

```java CardPrint.java run
public class CardPrint {
    public static void main(String[] args) {
        // println calls toString
        Card card = new Card("L18", "Meera");
        System.out.println(card.toString());
        System.out.println(card);
    }
}

class Card {
    private final String id;
    private final String name;

    Card(String id, String name) {
        this.id = id;
        this.name = name;
    }

    public String toString() {
        return id + " " + name;
    }
}
```

**Expected output**

```output
L18 Meera
L18 Meera
```

Dono lines wahi method call karti hain. `println` `id` aur `name` nahi jaanta. Woh object se text maangta hai. Bina is method ke line mein `@` aur hex hota hai jo har run badalta hai. Method isliye hai.

Do cards, ek id. Chaar lines guess karo.

```java CardSame.java run
public class CardSame {
    public static void main(String[] args) {
        // == is the object; equals and hashCode use the id
        Card a = new Card("L18");
        Card b = new Card("L18");
        Card c = new Card("L19");
        System.out.println(a == b);
        System.out.println(a.equals(b));
        System.out.println(a.equals(c));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Card {
    private final String id;

    Card(String id) {
        this.id = id;
    }

    public boolean equals(Object other) {
        if (!(other instanceof Card)) {
            return false;
        }
        return id.equals(((Card) other).id);
    }

    public int hashCode() {
        return id.hashCode();
    }

    public String toString() {
        return id;
    }
}
```

**Expected output**

```output
false
true
false
true
```

`a` aur `b` do objects hain, isliye `==` false hai. Ids milti hain, isliye `equals` true hai aur hash codes milte hain. `c` `L19` hai, isliye `equals` false hai. `instanceof` cast se pehle non-card ko mana karta hai. Cards ke set ka fix yeh jodi hai, `==` nahi.

Khud try karo. `println` us `Card` par hai jiska `toString` sirf id return karta hai, aur id `L18` hai. Line kya hai?

:::answer
L18. println toString call karta hai. Woh fields ko khud se print nahi karta. Agar toString id return kare, line id hai. Jab aap method likh do, default toString use nahi hota.
:::

## Common mistakes

- Object print karke field names ki ummeed. `toString` milta hai, ya default identity text.
- Do cards same member hain ya nahi, yeh `==` se poochna.
- `equals` likh kar `hashCode` bhoolna.
- `equals` ke andar ids par `==`.
- Card map key banne ke baad id badalna.
- Bina `instanceof` cast, jo throw karta hai jab doosra object card na ho.

## Summary

- **Parent.** Har class `Object` hai, chahe `extends` na ho.
- **Text.** `toString` wahi hai jo `println` print karta hai. Likho, warna identity token milta hai.
- **Value.** `equals` member check hai. Woh `Object` leta hai aur `instanceof` se shuru hota hai.
- **Bucket.** `equals` true ho to `hashCode` milna chahiye. Wahi fields use karo.
- **Identity.** `==` ab bhi "yahi object" hai, "yahi id" nahi.

Aage card khud sort ho sakta hai. Woh `compareTo` hai. Doosra order, jaise marks se, `Comparator` hai jo class ko nahi badalta.

## Practice

1. Do `new Card("L18")` `a` aur `b` hain. `equals` id use kare to `a == b` aur `a.equals(b)` kya print karte hain?

:::answer
== false print karta hai kyunki do new ne do objects banaye. equals true print karta hai kyunki dono ids L18 hain aur String.equals letters compare karta hai. hashCode bhi milna chahiye agar woh id.hashCode() return kare. In cards ka set ek rakhta hai.
:::

2. Card par `println` hai aur output mein `@` aur hex digits hain. Kaun si method gayab hai?

:::answer
toString. Parent wali method class ka naam, @, aur identity print karti hai jo har run badalti hai. toString likho jo id aur naam return kare, aur println wahi text dikhayega. Default text ko test mein assert mat karo.
:::

## Interview Q&A

:::qa
Har class ke paas toString aur equals kyun hain?
---
Har class Object extend karti hai, chahe source extends Object na likhe. Object toString, equals, aur hashCode define karta hai. Defaults identity hain. toString mein hex token hai jo har run badalta hai, aur equals == jaisa hai. Jab value maayne rakhe, aap unhe override karte ho. println toString call karta hai, isliye bina override wala card log mein padha nahi jata.
:::

:::qa
equals aur hashCode ka contract kya hai?
---
Contract yahan woh rule hai jo dono methods saath follow karein. Agar a.equals(b) true hai, a.hashCode() b.hashCode() ke barabar hona chahiye. HashSet aur HashMap bucket hash se chunte hain aur phir equals call karte hain. Alag hash do equal cards ko alag buckets mein chhupa sakte hain, aur set dono rakhta hai. Same hash aur equals false sirf collision hai. Dono methods mein wahi fields compare karo, aur jab object set mein baitha ho un fields ko mat badlo.
:::

:::qa
equals Object kyun leta hai?
---
Object par method equals(Object) hai. Aapka override wahi signature use kare warna woh parent method ki jagah nahi leta. Argument Card na ho, isliye instanceof pehle aata hai aur false par false return hota hai. Us check ke baad cast safe hai. equals(Card) overload hai, override nahi, aur collections use nahi bulayengi.
:::

:::qa
== sahi check kab hai?
---
Jab matlab memory mein ek object ho. Do new Card kabhi == nahi, chahe id same ho. == "kya yeh wahi card hai jo maine abhi banaya" ke liye hai aur equals "kya yeh wahi member hai" ke liye. Strings ne wahi farak dikhaya tha. == do literals par true ho sakta hai aur new String par false. Cards ka pool nahi hota. Do cards par == lagbhag hamesha false hai.
:::

:::qa
Test mein default toString kyun galat hai?
---
Usme identity hash hai jo har run badalta hai, isliye expected output fixed string nahi ho sakti. toString likho jo woh fields return kare jin ki parwah hai, jaise id aur naam. println aur seedha toString call phir wahi stable line print karte hain. Default un objects ke liye chhod do jinhe aap kabhi print nahi karte.
:::
