---
title: Object class
slug: object-class
section: java-core
description: Har class Object hai, aur toString, equals, aur hashCode print aur same-value check ko theek karte hain.
tags: [object, equals, tostring]
template: concept
---

## Why it matters

Agar aap `toString` nahi likhte, to `System.out.println(card)` ek bekar sa identity text print karta hai. Agar `equals` likhne ke baad bhi `hashCode` wahi `id` use na kare, to `HashSet` ya `HashMap` phir bhi toot jata hai. Java mein aap jo bhi class likhte ho woh pehle se `Object` hoti hai, chahe file mein `extends Object` na likha ho. Interview mein aapse yeh teeno methods pooche jate hain, aur yeh bhi ki `==` ko sirf "same object" check karne ke liye kyun rakha jata hai. Asli job mein log line `L18 Meera` dikhni chahiye, na ki koi aisa hex token jo padha hi na ja sake.

## Definition

`Object` har class ka parent hota hai. `toString` object ka text form deta hai, jise `println` print karta hai. `equals` check karta hai ki kya do objects ek hi value dikhate hain, aur `hashCode` woh integer number hai jis se hash collection apna bucket chunta hai. Bucket array ka woh slot hai jahan set ya map us object ko rakhta hai.

Chhota example: jis `Card` mein `toString` likha hota hai, uspe `println` `L18 Meera` print karta hai.

## How it works

### Aap pehle se Object extend karte ho

Jis class mein `extends` nahi likha hota, woh bhi apne aap `Object` extend karti hai. Isi wajah se `equals`, `hashCode`, aur `toString` pehle se maujood hote hain, chahe aapne unhe na likha ho. Parent wala default `toString` class ka naam, `@`, aur ek hex number deta hai jo har run mein badalta hai, isliye use test mein mat daalo. Parent wala default `equals` sirf `==` chalata hai. Do baar `new Card("L18")` likhne se memory mein do alag objects bante hain, isliye default `equals` false deta hai chahe dono ki ids match karti hon. Sets wale chapter mein humne yeh fix dekha tha; is chapter mein hum un teeno methods ko detail mein samjhenge.

`println(card)` andar se `card.toString()` call karta hai aur uska result print karta hai. Agar method `id + " " + name` return kare, to `println(card)` aur `println(card.toString())` dono `L18 Meera` print karte hain.

### equals aur hashCode

`equals` parameter mein `Object` leta hai, `Card` nahi, kyunki caller koi bhi type—yahan tak ki ek `String`—bhi pass kar sakta hai. Pehla check `instanceof Card` hona chahiye; agar woh false ho to turant `false` return kar do. Uske baad cast karo aur `id` ko `String.equals` se compare karo. Ids par `==` mat lagao, kyunki `new String("L18")` ek alag object hota hai chahe uske letters same hon.

Jab bhi `a.equals(b)` true ho, `a.hashCode()` aur `b.hashCode()` ko wahi `int` return karna chahiye. Sets wale chapter mein humne dekha tha ki `hashCode` ko default identity par chhodne se size 2 ho gaya tha, kyunki dono alag buckets mein chale gaye the. `id.hashCode()` return karne se dono cards ek hi bucket mein girte hain aur set `equals` call karke dekh leta hai ki woh barabar hain. Iska ulta zaroori nahi hai: same hash aane ka matlab yeh nahi ki `equals` bhi true hoga. Jab do alag values ka hash ek hi bucket mein girta hai to use collision kehte hain, aur set phir `equals` se confirm karta hai.

Card ke set mein aane ke baad uski `id` mat badlo, kyunki bucket purane hash se chuna gaya tha. `id` field ko `final` rakhne se yeh galti hoti hi nahi.

`==` ab bhi yahi poochta hai: "kya yeh dono variables memory mein ek hi object ki taraf ishara kar rahe hain?" Do `new` calls par `a == b` false hota hai, jabki ids milne par `a.equals(b)` true hota hai. Same member check karne ke liye `equals` use karo, aur same object instance ke liye `==`.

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
