---
title: Object class
slug: object-class
section: java-core
description: Every class is an Object, and toString, equals, and hashCode fix printing and the same-value check.
tags: [object, equals, tostring]
template: concept
---

## Why it matters

Have you ever passed a custom object like `Card` to `System.out.println(card)` and seen `Card@5e91993f` instead of the card's actual data? Or overridden `equals` on `Card`, dropped two identical cards into a `HashSet`, and watched the set stubbornly keep both?

That happens because every class you write in Java silently inherits from `java.lang.Object`. Until you override `toString`, `equals`, and `hashCode`, Java falls back to `Object`'s defaults—which only care about memory identity, not your fields.

## Definition

**`Object`** is the root parent class of every class in Java. Even if your class declaration has no `extends` keyword, the compiler treats it as extending `Object`.

Three methods on `Object` show up in almost every Java codebase: `toString()` returns the text representation that `println` prints, `equals(Object)` checks whether two objects represent the same logical value, and `hashCode()` returns the integer that hash-based collections (`HashSet`, `HashMap`) use to pick a bucket in their internal array.

## How it works

### Every class already extends `Object`

Because every class implicitly extends `Object`, methods like `toString()`, `equals()`, and `hashCode()` already exist on your `Card` class before you write a single line of them. `Object`'s default `toString()` returns the class name, `@`, and an unsigned hex identity hash that can change on every run—never assert that output in a test.

Similarly, `Object`'s default `equals()` simply runs `==`. When you create two separate `new Card("L18")` objects in memory, `==` is `false`, so the default `equals()` returns `false` even though both cards share the same `id`. When you call `System.out.println(card)`, Java calls `card.toString()` under the hood; overriding `toString()` to return `id + " " + name` makes both `println(card)` and `println(card.toString())` print `L18 Meera`.

### Tracing `equals` and `hashCode` together

First, look at the method signature: `equals` must accept `Object other`, not `Card other`. If you write `equals(Card other)`, you have overloaded the method instead of overriding `Object.equals(Object)`, and `HashSet` or `ArrayList.contains` will ignore yours and call the parent `==` version. Always annotate with `@Override` so accidental overloading fails at compile time. Inside `equals(Object other)`, check `if (!(other instanceof Card)) return false;` first so a stray `String` or `null` never causes a `ClassCastException`, then cast to `Card` and compare `id` with `String.equals` (never `==`).

Now trace what happens when `Card` goes into a `HashSet` or acts as a `HashMap` key. The collection first calls `hashCode()` to pick a bucket index, and *only* calls `equals()` on objects sitting in that same bucket. That is the **equals-hashCode contract**: whenever `a.equals(b)` is `true`, `a.hashCode()` and `b.hashCode()` must return the exact same `int`. If you override `equals` without overriding `hashCode`, two equal `Card("L18")` objects inherit different identity hash codes, land in different buckets, and `HashSet` keeps both! Returning `id.hashCode()` puts equal cards in the same bucket so `equals` can catch the duplicate. The reverse is not required: two unequal cards can produce the same hash code (a collision), and the bucket simply calls `equals` to tell them apart.

Also, never mutate `id` after putting a card into a `HashSet` or `HashMap`—the bucket was picked using the old hash, so changing `id` strands the object. Making `id` `final` prevents that bug at compile time. Meanwhile, `==` remains strictly for reference identity: asking whether two variables point to the exact same object in heap memory.

| | == | equals | hashCode |
| --- | --- | --- | --- |
| What it is | Same object | Same value | Bucket number for that value |
| Syntax | `a == b` | `a.equals(b)` | `id.hashCode()` |
| When to use | One card in memory | Same member id | Any type you put in a HashSet or HashMap key |
| Performance or memory | One reference check | Walks the fields you chose | One int |
| Common pitfall | Treating it as "same id" | Forgetting instanceof | Leaving the default when equals changed |

Keep `==` for identity checks, `equals` for logical equality, and pair every `equals` override with a matching `hashCode` using the same fields (or a subset of them). You will also see `getClass()` on `Object` for checking exact runtime types; in `equals`, `instanceof` is usually preferred because it allows subclasses to participate in equality unless you specifically want to forbid them.

## Example

First, override `toString` on `Card` and see how `println` uses it automatically.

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

Both lines produce the exact same output because `println(card)` delegates to `card.toString()` under the hood instead of reading private fields directly.

Next, compare `==`, `equals`, and `hashCode` across two cards with the same `id` and one with a different `id`.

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

`a` and `b` are two distinct objects in heap memory, so `a == b` is `false`. Because both share `"L18"`, `a.equals(b)` is `true` and their `hashCode()` values match as well, while `c` (`"L19"`) returns `false`.

Finally, see what happens in a `HashSet`: overriding `equals` without `hashCode` leaves `size()` at `2`, whereas overriding both with `@Override` collapses it to `1`.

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

**Expected output** (typical run; an identity hash collision on `BrokenCard` could theoretically print `1`)

```output
2
1
```

### Try it yourself

`println` is on a `Card` whose `toString` returns only the id, and the id is `L18`. What is the line?

:::answer
L18. println calls toString. It does not print the fields by itself. When toString returns the id, the line is the id. Once you write the method, the default toString is not used.
:::

## Common mistakes

- Printing a custom object and expecting readable fields without overriding `toString`.
- Using `==` to check whether two separate `Card` instances represent the same member.
- Overriding `equals` without overriding `hashCode`, which breaks `HashSet` and `HashMap` lookups.
- Comparing `String` fields with `==` instead of `.equals()` inside your `equals` method.
- Mutating a field used by `hashCode()` after inserting the object into a `HashSet` or `HashMap`.
- Omitting `@Override` and accidentally writing an `equals(Card other)` overload that collections ignore, or casting `other` to `Card` without checking `instanceof Card` first.

## Summary

- Every class in Java implicitly extends `Object`, inheriting default `toString`, `equals`, and `hashCode` methods.
- `println(obj)` calls `obj.toString()`, so overriding `toString` replaces the unreadable `@hex` default with useful text.
- Override `equals(Object)`—with `@Override` and an `instanceof` check—to compare logical values instead of memory addresses.
- Whenever `a.equals(b)` is `true`, `a.hashCode()` and `b.hashCode()` must return the same `int` using the same fields (or a subset of them).
- Keep `==` strictly for checking whether two references point to the exact same object in memory.

## Practice

1. Two `new Card("L18")` values are `a` and `b`. When `equals` uses the id, what do `a == b` and `a.equals(b)` print?

:::answer
== prints false because two new calls made two objects. equals prints true because both ids are L18 and String.equals compares the letters. hashCode must match too when it returns id.hashCode(). A set of these cards keeps one.
:::

2. `println` is on a card and the output has `@` and hex digits. Which method is missing?

:::answer
toString. The parent method prints the class name, @, and an identity that changes every run. Write toString so it returns the id and the name, and println will show that text. Do not assert the default text in a test.
:::

## Interview Q&A

:::qa
Why does every class have toString and equals?
---
Every class extends Object, even when the source does not write extends Object. Object defines toString, equals, and hashCode. The defaults are identity. toString has a hex token that changes every run, and equals behaves like ==. When the value matters, you override them. println calls toString, so a card with no override cannot be read in a log.
:::

:::qa
What is the contract of equals and hashCode?
---
A contract here is the rule both methods follow together. If a.equals(b) is true, a.hashCode() must equal b.hashCode(). HashSet and HashMap pick the bucket from the hash and then call equals. Different hashes can hide two equal cards in different buckets, and the set keeps both. The same hash with equals false is only a collision. Use the same fields (or a subset of them) in hashCode as in equals, and do not change those fields while the object sits in the set.
:::

:::qa
Why does equals take Object?
---
The method on Object is equals(Object). Your override must use that signature or it does not replace the parent method. The argument might not be a Card, so instanceof comes first and false returns false. After that check the cast is safe. equals(Card) is an overload, not an override, and collections will not call it.
:::

:::qa
When is == the right check?
---
When you mean one object in memory. Two new Card calls are never ==, even when the id is the same. == is for "is this the card I just made" and equals is for "is this the same member". Strings showed the same split. == can be true for two literals and false for new String. Cards are not pooled. == on two cards is almost always false.
:::

:::qa
Why is the default toString wrong in a test?
---
It contains an identity hash that changes every run, so the expected output cannot be a fixed string. Write toString so it returns the fields you care about, such as the id and the name. println and a direct toString call then print the same stable line. Leave the default for objects you never print.
:::

### Say this in the interview:

- "Every Java class implicitly extends `Object`, whose default `equals()` checks reference identity (`==`) and default `toString()` prints `ClassName@hexHash`."
- "The `equals` / `hashCode` contract requires equal objects (`a.equals(b)`) to return the exact same `hashCode()`, though unequal objects may still collide."
- "Always annotate `toString()`, `equals(Object)`, and `hashCode()` with `@Override` so accidental overloading like `equals(Card)` fails at compile time."
