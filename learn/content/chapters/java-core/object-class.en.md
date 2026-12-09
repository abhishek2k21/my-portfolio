---
title: Object class
slug: object-class
section: java-core
description: Every class is an Object, and toString, equals, and hashCode fix printing and the same-value check.
tags: [object, equals, tostring]
template: concept
---

## Why it matters

`System.out.println` on a card prints a useless identity when you do not write `toString`. A set that already learned `equals` still breaks when `hashCode` does not use the same id. Every class you have written is already an `Object`, even when the file does not say `extends Object`. An interviewer wants the three methods. They want `==` kept for "the same object". Where you'll see this in a real job: a log line should read `L18 Meera`, not a token nobody can read.

## Definition

`Object` is the parent of every class. `toString` is the object's text, and `println` prints that text. `equals` asks whether two objects are the same value. `hashCode` is the number a hash set uses to choose a bucket. A bucket is the slot in an array where the set stores the object.

Tiny example: on a card that wrote `toString`, `println` prints `L18 Meera`.

## How it works

### You already extend Object

A class with no `extends` still extends `Object`. That is why `equals` and `toString` exist even when you did not write them. The parent `toString` is the class name, `@`, and a hex number. That number changes every run. Do not put it in a test. The parent `equals` is `==`. Two `new Card("L18")` calls make two objects. So the default `equals` is false even when the ids match. The sets chapter already showed that repair. This chapter is the methods those repairs live in.

`println(card)` calls `toString` and prints the result. `card.toString()` is the same call. When the method returns `id + " " + name`, both lines are `L18 Meera`.

### equals and hashCode

`equals` takes `Object`, not `Card`. The caller can pass a string. The first check is `instanceof Card`. When that is false, return false. Then cast, and compare the id with `String.equals`. Do not use `==` on the ids. `new String("L18")` is a different object. The letters are the same.

When `equals` is true, `hashCode` must return the same int. The sets chapter showed size 2 when `hashCode` was left on identity. Return `id.hashCode()` so both cards fall into one bucket. The set then sees that they are equal. The other direction is not required. The same hash does not mean `equals` is true. That is a collision. A collision means two values hash into the same bucket. The set then calls `equals`.

Do not change the id after the card is in the set. The bucket was chosen from the old hash. The id field is `final`.

`==` remains the question "are these two variables the same object?" On two `new` calls, `a == b` is false. When the ids match, `a.equals(b)` is true. Use `equals` for the member. Use `==` for the same piece of plastic.

| | == | equals | hashCode |
| --- | --- | --- | --- |
| What it is | Same object | Same value | Bucket number for that value |
| Syntax | `a == b` | `a.equals(b)` | `id.hashCode()` |
| When to use | One card in memory | Same member id | Any type you put in a HashSet or HashMap key |
| Performance or memory | One reference check | Walks the fields you chose | One int |
| Common pitfall | Treating it as "same id" | Forgetting instanceof | Leaving the default when equals changed |

Which one should you pick? The value check is `equals`. Hash collections also need a matching `hashCode`. `==` is only identity. Identity means the same one object in memory.

`getClass()` returns the class object. That is how you ask for the runtime type. This chapter's program does not need it. `equals` uses `instanceof`, because a subclass can equal the parent when you accept that. `getClass() != other.getClass()` refuses subclasses. Keep `instanceof` until you have a reason to be that strict.

## Example

The print uses your text. Guess both lines.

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

Both lines call the same method. `println` does not know `id` and `name`. It asks the object for text. Without this method the line has `@` and a hex number that changes every run. That is why the method exists.

Two cards, one id. Guess the four lines.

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

`a` and `b` are two objects, so `==` is false. The ids match, so `equals` is true and the hash codes match. `c` is `L19`, so `equals` is false. `instanceof` refuses a non-card before the cast. The fix for a set of cards is this pair, not `==`.

Try it yourself. `println` is on a `Card` whose `toString` returns only the id, and the id is `L18`. What is the line?

:::answer
L18. println calls toString. It does not print the fields by itself. When toString returns the id, the line is the id. Once you write the method, the default toString is not used.
:::

## Common mistakes

- Printing an object and expecting field names. You get `toString`, or the default identity text.
- Asking `==` whether two cards are the same member.
- Writing `equals` and forgetting `hashCode`.
- Using `==` on the ids inside `equals`.
- Changing the id after the card becomes a map key.
- A cast with no `instanceof`, which throws when the other object is not a card.

## Summary

- **Parent.** Every class is an `Object`, even with no `extends`.
- **Text.** `toString` is what `println` prints. Write it, or you get an identity token.
- **Value.** `equals` is the member check. It takes `Object` and starts with `instanceof`.
- **Bucket.** When `equals` is true, `hashCode` must match. Use the same fields.
- **Identity.** `==` is still "this object", not "this id".

Next, a card can sort itself. That is `compareTo`. Another order, such as by marks, is a `Comparator` that does not change the class.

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
A contract here is the rule both methods follow together. If a.equals(b) is true, a.hashCode() must equal b.hashCode(). HashSet and HashMap pick the bucket from the hash and then call equals. Different hashes can hide two equal cards in different buckets, and the set keeps both. The same hash with equals false is only a collision. Compare the same fields in both methods, and do not change those fields while the object sits in the set.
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
