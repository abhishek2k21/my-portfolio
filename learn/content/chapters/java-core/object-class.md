---
title: Object class
slug: object-class
section: java-core
description: Har class Object hai, aur toString, equals, aur hashCode print aur same-value check ko theek karte hain.
tags: [object, equals, tostring]
template: concept
---

## Why it matters

Kabhi aisa hua hai ki aapne `System.out.println(card)` likha aur screen par card ke data ke bajaye `Card@5e91993f` jaisa kuch ajeeb sa text aa gaya? Ya phir aapne `Card` mein `equals` likha, do same-id cards ko `HashSet` mein daala, aur set ne phir bhi dono ko rakh liya?

Aisa isliye hota hai kyunki Java mein aap jo bhi class banate ho, woh chupchaap `java.lang.Object` se inherit karti hai. Jab tak aap khud `toString`, `equals`, aur `hashCode` override nahi karte, Java `Object` ke default methods chalata hai—jo aapke fields ko nahi, sirf memory identity ko dekhte hain.

## Definition

**`Object`** Java mein har class ka parent hai. Chahe aap apni class mein `extends` likho ya na likho, compiler use `Object` ka child hi maanta hai.

`Object` ke teen methods lagbhag har Java project mein kaam aate hain: `toString()` object ka readable text deta hai jise `println` print karta hai, `equals(Object)` check karta hai ki kya do objects ek hi logical value rakhte hain, aur `hashCode()` woh integer deta hai jisse `HashSet` aur `HashMap` apna bucket index chunte hain.

## How it works

### Aapki har class pehle se `Object` extend karti hai

Kyunki har class apne aap `Object` extend karti hai, `toString()`, `equals()`, aur `hashCode()` aapke likhne se pehle hi `Card` mein maujood hote hain. `Object` ka default `toString()` class ka naam, `@`, aur ek hex identity hash deta hai jo har run mein badal sakta hai—ise kabhi kisi test mein assert mat karo.

Usi tarah, `Object` ka default `equals()` andar se sirf `==` chalata hai. Jab aap memory mein do alag `new Card("L18")` banate ho, to `==` `false` hota hai, isliye default `equals()` bhi `false` de deta hai chahe dono ki `id` same ho. Jab aap `System.out.println(card)` chalate ho, Java andar se `card.toString()` call karta hai; `toString()` ko override karke `id + " " + name` return karne se `println(card)` aur `println(card.toString())` dono `L18 Meera` print karte hain.

### `equals` aur `hashCode` ko saath mein trace karna

Sabse pehle signature dekho: `equals` ko parameter mein `Object other` lena chahiye, `Card other` nahi. Agar aap `equals(Card other)` likh doge, to woh override nahi balki overload ban jayega, aur `HashSet` ya `ArrayList.contains` aapke method ko chhod kar `Object.equals(Object)` (`==`) hi chalayenge. Hamesha `@Override` lagao taaki aisi galti compile time par hi pakdi jaaye. `equals(Object other)` ke andar pehle `if (!(other instanceof Card)) return false;` check lagao taaki galti se `String` ya `null` aane par `ClassCastException` na aaye, phir `Card` mein cast karke `id` ko `String.equals` se compare karo (`==` se kabhi nahi).

Ab trace karo ki `Card` ko `HashSet` ya `HashMap` key mein daalne par kya hota hai. Collection pehle `hashCode()` se bucket index nikaalti hai, aur *sirf* usi bucket mein baithe objects par `equals()` call karti hai. Yahi **equals-hashCode contract** hai: jab bhi `a.equals(b)` `true` ho, `a.hashCode()` aur `b.hashCode()` ko bilkul same `int` return karna chahiye. Agar aapne `equals` likha aur `hashCode` chhod diya, to do equal `Card("L18")` objects alag-alag identity hash ke kaaran alag buckets mein girengi, aur `HashSet` dono ko rakh lega! `id.hashCode()` return karne se dono ek hi bucket mein aate hain aur `equals` duplicate pakad leta hai. Iska ulta zaroori nahi: do alag cards ka hash same aa sakta hai (ise collision kehte hain), aur tab bucket `equals` se unhe alag pehchan leta hai.

Ek aur zaroori baat: card ko `HashSet` ya `HashMap` mein daalne ke baad uski `id` kabhi mat badlo, kyunki bucket purane hash se chuna gaya tha. `id` ko `final` rakhne se yeh galti compile time par hi ruk jaati hai. Wahin `==` sirf reference identity ke liye hai—yani yeh poochne ke liye ki kya dono variables heap memory mein ek hi object ko point kar rahe hain.

| | == | equals | hashCode |
| --- | --- | --- | --- |
| Kya hai | Wahi object | Wahi value | Us value ka bucket number |
| Syntax | `a == b` | `a.equals(b)` | `id.hashCode()` |
| Kab use karo | Memory mein ek card | Same member id | Jo type HashSet ya HashMap key mein jaaye |
| Speed ya memory | Ek reference check | Jo fields chune unpe chalta hai | Ek int |
| Common pitfall | Ise "same id" samajhna | instanceof bhoolna | equals badalne pe default chhod dena |

Identity check ke liye `==` rakho, logical equality ke liye `equals`, aur har `equals` override ke saath wahi fields (ya unhi ka ek subset) use karke `hashCode` bhi likho. `Object` par ek `getClass()` method bhi hota hai jo exact runtime type batata hai, par `equals` mein `instanceof` zyada common hai kyunki woh subclasses ko allow karta hai jab tak aapko unhe rokne ki khaas wajah na ho.

## Example

Pehle `Card` par `toString` override karo aur dekho `println` use apne aap kaise use karta hai.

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

    @Override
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

Dono lines ek hi output deti hain kyunki `println(card)` private fields khud nahi padhta, balki andar se `card.toString()` call karta hai.

Ab same `id` wale do cards aur ek alag `id` wale card par `==`, `equals`, aur `hashCode` ka farak dekho.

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

    @Override
    public boolean equals(Object other) {
        if (!(other instanceof Card)) {
            return false;
        }
        return id.equals(((Card) other).id);
    }

    @Override
    public int hashCode() {
        return id.hashCode();
    }

    @Override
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

`a` aur `b` heap memory mein do alag objects hain, isliye `a == b` `false` aaya. Lekin dono ki `id` `"L18"` hai, isliye `a.equals(b)` `true` hai aur dono ke `hashCode()` bhi barabar hain, jabki `c` (`"L19"`) ke liye `equals` `false` deta hai.

Aakhiri example mein dekho ki `hashCode()` ke bina `equals()` override karne par `HashSet` `size` `2` deta hai, aur `@Override public int hashCode()` jodne par `size` `1` ho jaata hai.

```java CardHashSet.java run
import java.util.HashSet;

public class CardHashSet {
    public static void main(String[] args) {
        // BrokenCard overrides equals without hashCode -> usually size 2 (unless identity hashes collide)
        HashSet<BrokenCard> broken = new HashSet<>();
        broken.add(new BrokenCard("L18"));
        broken.add(new BrokenCard("L18"));
        System.out.println(broken.size());

        // FixedCard overrides both equals and hashCode -> HashSet deduplicates (size 1)
        HashSet<FixedCard> fixed = new HashSet<>();
        fixed.add(new FixedCard("L18"));
        fixed.add(new FixedCard("L18"));
        System.out.println(fixed.size());
    }
}

class BrokenCard {
    private final String id;

    BrokenCard(String id) {
        this.id = id;
    }

    @Override
    public boolean equals(Object other) {
        return other instanceof BrokenCard && id.equals(((BrokenCard) other).id);
    }
}

class FixedCard {
    private final String id;

    FixedCard(String id) {
        this.id = id;
    }

    @Override
    public boolean equals(Object other) {
        return other instanceof FixedCard && id.equals(((FixedCard) other).id);
    }

    @Override
    public int hashCode() {
        return id.hashCode();
    }
}
```

**Expected output** (typical run; identity hash collision par `BrokenCard` `1` bhi de sakta hai)

```output
2
1
```

### Khud try karo

`println` us `Card` par hai jiska `toString` sirf id return karta hai, aur id `L18` hai. Line kya hai?

:::answer
L18. println toString call karta hai. Woh fields ko khud se print nahi karta. Agar toString id return kare, line id hai. Jab aap method likh do, default toString use nahi hota.
:::

## Common mistakes

- Bina `toString` override kiye object print karna aur readable fields ki ummeed rakhna.
- Do alag `Card` objects same member hain ya nahi, yeh check karne ke liye `==` laga dena.
- `equals` override karna par `hashCode` bhool jaana, jisse `HashSet` aur `HashMap` toot jaate hain.
- `equals` ke andar `String` fields ko `.equals()` ke bajaye `==` se compare karna.
- Object ko `HashSet` ya `HashMap` mein daalne ke baad `hashCode()` mein use hone wale field ko badal dena.
- `@Override` lagana bhool jaana aur galti se `equals(Card other)` overload likh dena, ya `equals` mein `instanceof Card` check kiye bina seedha cast kar dena.

## Summary

- Java mein har class apne aap `Object` extend karti hai, jisse default `toString`, `equals`, aur `hashCode` milte hain.
- `println(obj)` andar se `obj.toString()` call karta hai, isliye `toString` override karne se `@hex` ke bajaye kaam ka text milta hai.
- Memory address ke bajaye logical value compare karne ke liye `equals(Object)` ko `@Override` aur `instanceof` check ke saath likho.
- Jab bhi `a.equals(b)` `true` ho, `a.hashCode()` aur `b.hashCode()` ko same fields (ya unhi ke ek subset) se wahi `int` return karna chahiye.
- `==` ko sirf yeh check karne ke liye rakho ki kya do references memory mein ek hi object ki taraf ishara kar rahe hain.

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
Contract yahan woh rule hai jo dono methods saath follow karein. Agar a.equals(b) true hai, a.hashCode() b.hashCode() ke barabar hona chahiye. HashSet aur HashMap bucket hash se chunte hain aur phir equals call karte hain. Alag hash do equal cards ko alag buckets mein chhupa sakte hain, aur set dono rakhta hai. Same hash aur equals false sirf collision hai. hashCode mein equals wale hi fields (ya unhi ka ek subset) use karo, aur jab object set mein baitha ho un fields ko mat badlo.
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

### Interview me ye bolo:

- "Har class `Object` se inherit karti hai, jiska default `equals()` sirf `==` check karta hai."
- "Contract ke mutabiq agar `a.equals(b)` `true` hai to dono ka `hashCode()` same hona zaroori hai, warna `HashSet`/`HashMap` toot jaate hain."
- "`equals(Object)` par hamesha `@Override` lagana chahiye taaki galti se `equals(MyClass)` overload na ho jaaye."
