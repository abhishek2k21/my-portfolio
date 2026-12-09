---
title: The Object Class
slug: object-class
section: java-core
description: Every class is an Object. toString is the print text. equals and hashCode must agree, and == is still the object itself.
tags: [object, equals, tostring]
template: concept
---

## Why it matters

`System.out.println` on a card prints a useless identity if you never write `toString`. A set that already learned `equals` still breaks when `hashCode` does not use the same id. Every class you have written is already an `Object`, even when the file never says `extends Object`. Interviewers want the three methods, and they want `==` kept for "same object". Where you'll see this in a real job: a log line that should say `L18 Meera`, not a token you cannot read.

## Definition

`Object` is the parent of every class. `toString` is the text of the object. `equals` asks whether two objects count as the same value. `hashCode` is the number a hash set uses to find a bucket.

Think of a library card. The printed line on the card is `toString`. Two cards with the same id are the same member, which is `equals`. The drawer number is `hashCode`. `==` only asks whether you are holding the exact same piece of plastic.

Tiny example: `println` on a card that defines `toString` prints `L18 Meera`.

## How it works

### You already extend Object

A class with no `extends` still extends `Object`. That is why `equals` and `toString` exist before you write them. The inherited `toString` is the class name, `@`, and a hex number that changes every run. Do not put that text in a test. The inherited `equals` is `==`. Two `new Card("L18")` calls are two objects, so the default `equals` is false even when the ids match. The sets chapter already showed the repair. This chapter is where the methods live.

`println(card)` calls `toString` and prints the result. Writing `card.toString()` is the same call. If the method returns `id + " " + name`, both lines are `L18 Meera`.

### equals and hashCode

`equals` takes `Object`, not `Card`. The caller might pass a string. The first check is `instanceof Card`. If that is false, return false. Then cast and compare the id with `String.equals`. Do not use `==` on the ids. A `new String("L18")` is a different object with the same letters.

If `equals` is true, `hashCode` must return the same int. The sets chapter showed size 2 when `hashCode` was left as the identity. Return `id.hashCode()` so both cards land in one bucket and the set can see they are equal. The other direction is not required: the same hash does not mean `equals` is true. That is a collision. The set then calls `equals`.

Do not change the id after the card is in a set. The bucket was chosen from the old hash. The id field is `final`.

`==` stays the question "are these two variables the same object?" `a == b` is false for two `new` calls. `a.equals(b)` is true when the ids match. Use `equals` for the member. Use `==` for the plastic.

| | == | equals | hashCode |
| --- | --- | --- | --- |
| What it is | Same object | Same value | Bucket number for that value |
| Syntax | `a == b` | `a.equals(b)` | `id.hashCode()` |
| When to use | One card in memory | Same member id | Any type you put in a HashSet or HashMap key |
| Performance or memory | One reference check | Walks the fields you chose | One int |
| Common pitfall | Treating it as "same id" | Forgetting instanceof | Leaving the default when equals changed |

Which one should you pick? Value checks use `equals`. Hash collections also need a matching `hashCode`. `==` is only identity.

`getClass()` returns the class object. It is how you ask the runtime type. This chapter does not need it in a program. `instanceof` is the check inside `equals`, because a subclass should still be able to equal a parent when you decide that is honest. `getClass() != other.getClass()` rejects subclasses. Prefer `instanceof` unless you have a reason to be that strict.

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

Both lines call the same method. `println` does not know about `id` and `name`. It asks the object for text. Without this method the line would contain `@` and a hex value that changes every run. That is why the method exists.

Two cards, one id. Guess four lines.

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

`a` and `b` are two objects, so `==` is false. The ids match, so `equals` is true and the hash codes match. `c` is `L19`, so `equals` is false. `instanceof` rejects a non-card before the cast. The fix for a set of cards is this pair of methods, not `==`.

Try it yourself. `println` is called on a `Card` whose `toString` returns the id only, and the id is `L18`. What is the line?

:::answer
L18. println calls toString. It does not print the fields by magic. If toString returns the id, the line is the id. The default toString is not used once you write the method.
:::

## Common mistakes

- Printing an object and expecting field names. You get `toString`, or the default identity text.
- Using `==` to ask whether two cards are the same member.
- Writing `equals` and forgetting `hashCode`.
- Comparing ids with `==` inside `equals`.
- Changing the id after the card is a map key.
- Casting without `instanceof`, which throws when the other object is not a card.

## Summary

- **Parent.** Every class is an `Object`, even with no `extends`.
- **Text.** `toString` is what `println` prints. Write it or you get an identity token.
- **Value.** `equals` is the member check. It takes `Object` and starts with `instanceof`.
- **Bucket.** If `equals` is true, `hashCode` must match. Use the same fields.
- **Identity.** `==` is still "this exact object", not "this id".

Next, a card can sort itself. That is `compareTo`. A second order, such as by marks, is a `Comparator` that does not edit the class.

## Practice

1. Two `new Card("L18")` values are `a` and `b`. What do `a == b` and `a.equals(b)` print when `equals` uses the id?

:::answer
== prints false because the two new calls made two objects. equals prints true because both ids are L18 and String.equals compares the letters. hashCode on both should also match if it returns id.hashCode(). A set of these cards keeps one.
:::

2. `println` is used on a card and the output contains `@` and hex digits. What method is missing?

:::answer
toString. The inherited method prints the class name, @, and an identity that changes every run. Write toString to return the id and the name, and println will show that text instead. Do not assert the default text in a test.
:::

## Interview Q&A

:::qa
Why does every class have toString and equals?
---
Every class extends Object, even when the source never writes extends Object. Object defines toString, equals, and hashCode. The defaults are identity: toString includes a hex token that changes every run, and equals is the same as ==. You override them when the value matters. println calls toString, so a card with no override is unreadable in a log.
:::

:::qa
What is the equals and hashCode contract?
---
If a.equals(b) is true, a.hashCode() must equal b.hashCode(). HashSet and HashMap pick a bucket from the hash and only then call equals. Different hashes can hide two equal cards in different buckets, and the set keeps both. The same hash with equals false is only a collision. Compare the same fields in both methods, and do not change those fields while the object sits in the set.
:::

:::qa
Why does equals take Object?
---
The method on Object is equals(Object). Your override must use that signature or it does not replace the parent method. The argument might not be a Card, so instanceof comes first and a false result returns false. The cast is safe after that check. A method equals(Card) is an overload, not the override, and collections will not call it.
:::

:::qa
When is == the right check?
---
When you mean one object in memory. Two new Card calls are never ==, even with the same id. Use == for "is this the card I just created" and equals for "is this the same member". Strings taught the same split: == can be true for two literals and false for new String. Cards do not share a pool. == on two cards is almost always false.
:::

:::qa
What is wrong with the default toString in a test?
---
It contains an identity hash that changes every run, so the expected output cannot be a fixed string. Write toString to return the fields you care about, such as the id and the name. println and an explicit toString call then print the same stable line. Leave the default for objects you never print.
:::
