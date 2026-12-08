---
title: Encapsulation, Static, and Final
slug: encapsulation-static-final
section: java-core
description: Private fields, static members, and final variables.
tags: [encapsulation, static, final]
---

## Why it matters

Encapsulation means keeping data inside the class, and giving the outside only methods. Abhishek, a locker's PIN is that locker's secret. An outsider cannot read the PIN and print it. The outsider only sends a try, and the locker says yes or no. In Java that is built from a `private` field and a method.

The second part of this chapter is `static`. A `static` thing belongs to the class, not to one object. Even if there are a hundred lockers, their count is one number. The third part is `final`. A `final` variable is set once. A `final` method is not overridden. A `final` class is not extended.

In a backend service these three words arrive together. A user's password hash should be `private`. A GST percent should be `static final`, because it is the same rule on every bill and it should not change in the middle of a request. A number that belongs to one object, such as this locker's PIN, should not be static. If you put static in the wrong place, two users start seeing each other's data.

## Definition

Encapsulation keeps fields private and changes them through methods, so a bad value can be rejected in one place. static belongs to the class, not to one object. final means the variable is assigned once. An enum is a class with a fixed set of instances. You do not write new for another one. Each constant can carry fields, and values() lists them.

## Example

Brute force uses public fields and public static final ints for a closed set such as seasons. The better step hides the fields and checks them in a method. The optimal closed set is the enum: the compiler knows every constant, valueOf rejects an unknown name, and a switch on the enum can be exhaustive. static is optimal for a value shared by every object, such as a rate. It is the wrong place for one customer's balance.

#### 1.1 private fields

```text
locker.pin
```

#### 1.2 Methods as the gate

The program below shows the PIN, the count, and the constant together. For now, read `open` as a gate. The next sections open the `static` and `final` parts of the same file.

```java Locker.java run
public class Locker {
    private int pin;
    private static int lockers = 0;
    static final int MAX_TRIES = 3;

    Locker(int pin) {
        this.pin = pin;
        lockers = lockers + 1;
    }

    boolean open(int attempt) {
        return attempt == pin;
    }

    static int count() {
        return lockers;
    }

    public static void main(String[] args) {
        // wrong pin stays false; count is shared by the class
        Locker locker = new Locker(1234);
        System.out.println(locker.open(1234));
        System.out.println(locker.open(1111));
        System.out.println(Locker.count());
        System.out.println(Locker.MAX_TRIES);
    }
}
```

**Expected output**

```output
true
false
1
3
```

`lockers = lockers + 1` is in the constructor. One object was created, and the count became 1. `Locker.count()` returns that shared number. `Locker.MAX_TRIES` prints the constant 3. The four lines are in this order: true, false, 1, 3.

#### 2.1 Class level not object level

A `static` field lives once with the class. Every `new Locker` does not create a new copy of it. `pin` is not static, so each locker can have a different PIN. `lockers` is static, so all lockers see one count. The program has only one `new`, so the count prints as 1.

A static field can also be private. `lockers` is private static. An outside class cannot change it directly. It can only read it through `count()`. Shared does not mean open. Encapsulation applies to static too.

#### 3.1 final variable

A `final` variable receives a value once. After that, the compiler blocks assignment. `MAX_TRIES` is 3 and stays 3. `GST_PERCENT` is 18 and stays 18. Both are `static final`. Static, because this is the class's constant. Final, because no method should change it in the middle.

Capital letters, with `_` between words, is the common style for constants. `MAX_TRIES`, `GST_PERCENT`. Local variables and fields stay in camelCase. A constant should look different from a distance.

Do not stick an extra zero in front of an integer literal. `3` is three. The PIN is `1234`. Writing that lines things up with a glued zero becomes another number system in Java, not decimal. Every number in this chapter is plain decimal.

```java Tax.java run
public class Tax {
    static final int GST_PERCENT = 18;

    static int withTax(int amount) {
        // integer percent, so 100 becomes 118
        return amount + (amount * GST_PERCENT) / 100;
    }

    public static void main(String[] args) {
        System.out.println(withTax(100));
        System.out.println(withTax(50));
    }
}
```

**Expected output**

```output
118
59
```

#### 3.2 final method and class

```text
final boolean open(int attempt) {
    return attempt == pin;
}
```

```text
final class Locker {
}
```

Inside a final class there is less need to mark methods final separately, because the class itself cannot be extended, so there is no chance of an override. Even so, people write final on a method when the class is open and only some methods should be closed.

> Remember this: a private field does not open from the outside, a static count is one shared number for all objects, and a final value is set once.

### Enum

An enum is the closed set of instances. You do not call `new` for another one.

```java Season.java run
public enum Season {
    HOT(40), COLD(5);

    final int temp;

    Season(int temp) {
        this.temp = temp;
    }

    public static void main(String[] args) {
        // the constants are the only instances
        System.out.println(Season.HOT.temp);
        System.out.println(Season.valueOf("COLD"));
        System.out.println(Season.values().length);
    }
}
```

**Expected output**

```output
40
COLD
2
```


## Dry run

Locker prints true when the method accepted the change, or when the private check passed. Read the method that returned the boolean before you treat true as the stored secret. Tax prints 118. Walk the rate and the amount: a static rate applied to a value produced 118. Season prints 40, then COLD, then 2. HOT carries 40. valueOf finds COLD. values() has length 2 because only HOT and COLD exist.

## Common mistakes

- A public field that any code can set to a negative age. The check belongs in one method.
- A static balance. Every object would share one customer's money.
- final on a reference, and then mutating the object it points at. final blocks a new assignment, not a change inside the object.
- Comparing enum constants with equals when == is enough. There is only one HOT.

## Summary

- **1. Encapsulation.** A `private` field is visible only to code in that same class.
- **2. static.** A `static` field lives once with the class.
- **3. final.** A `final` variable receives a value once.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** A wrong try such as `1111` still goes through `open`, the result is `false`, and the pin is still not printed. With one locker, the gate is still `open`. If `locker` is `null`, `open` crashes and the pin stays hidden. Two lockers with pins `1234` and `9999` make each `open` look at its own object's pin. Remove `private` and `main` could read the number, which breaks the point of the gate.

## Practice

1. `Locker`'s `pin` is private. Why can `main` not print the PIN directly, and why can `open`?

:::answer
**Answer:** `Locker`'s `pin` is private, so `main` cannot print it directly. `open` can use it because `open` is code inside `Locker`, where the private field is visible. 1. Private means the field can be read or written only by code in that same class.

```java EncPinAnswer.java run
class Locker {
    private int pin;

    Locker(int pin) {
        this.pin = pin;
    }

    boolean open(int attempt) {
        return attempt == pin;
    }
}

public class EncPinAnswer {
    public static void main(String[] args) {
        // main is outside the locker class, so it calls open instead of reading pin
        Locker locker = new Locker(1234);
        System.out.println(locker.open(1234));
    }
}
```

**Expected output**

```output
true
```
:::

2. Why is `open(1234)` true and `open(1111)` false? Is the PIN being returned, or only a decision?

:::answer
**Answer:** `open(1234)` is true because the try matches the field `1234`. `open(1111)` is false because `1111` does not match. The method does not return the pin. It returns only a `boolean` decision. 1. The constructor stores pin `1234`. `open` takes one `int` try. 2.

```java EncOpenAnswer.java run
class Locker {
    private int pin;

    Locker(int pin) {
        this.pin = pin;
    }

    boolean open(int attempt) {
        return attempt == pin;
    }
}

public class EncOpenAnswer {
    public static void main(String[] args) {
        // open compares the try with the hidden pin and returns only true or false
        Locker locker = new Locker(1234);
        System.out.println(locker.open(1234));
        System.out.println(locker.open(1111));
    }
}
```

**Expected output**

```output
true
false
```
:::

3. `lockers` is static. If there is one more `new Locker`, where does the count grow: only on the new object, or in the shared number everyone sees?

:::answer
**Answer:** `lockers` is static, so another `new Locker` changes the one shared number, not a private count stored only on the new object. 1. A static field lives once on the class. `lockers` starts at `0`. 2.

```java EncCountAnswer.java run
public class EncCountAnswer {
    static class Locker {
        static int lockers = 0;

        Locker() {
            lockers = lockers + 1;
        }
    }

    public static void main(String[] args) {
        // one static counter moves for every new Locker, not a private copy per object
        Locker first = new Locker();
        Locker second = new Locker();
        System.out.println(Locker.lockers);
        System.out.println(first.lockers);
        System.out.println(second.lockers);
    }
}
```

**Expected output**

```output
2
2
2
```
:::

## Interview Q&A

:::qa
What does encapsulation mean?
---
Encapsulation keeps data inside the class and gives methods to the outside. `pin` is private, so `main` cannot read it with a dot. `open` compares it with the PIN from inside and returns only true or false. The secret stays inside the class, and the decision goes outside. That keeps the rule in one place.
:::

:::qa
Is private limited to one object, or to the whole class?
---
`private` is the class boundary. Code in `Locker` can see another `Locker` object's private PIN, because the class is the same. Another class such as `Checkout` cannot write `locker.pin`, even if it holds the object. So do not understand encapsulation only as "this object hides its own data." The compiler looks at the class.
:::

:::qa
Why is a static count not a separate number on every object?
---
A `static` field is created once on the class. `lockers` is one number in that way. The constructor adds one to that same number on every `new`. The program creates one locker, so `Locker.count()` prints 1. If a second locker were created, that same number would be 2, and the first locker would see 2 as well.
:::

:::qa
When is static fine, and when is it a smell?
---
A constant and a pure helper are fine. `GST_PERCENT` is static final because 18 is the same on every bill. `withTax` is static because it builds a new number only from the amount and that constant. It does not need any user's object. Whether the payment is UPI or card, the GST formula here is the same.
:::

:::qa
What do a final variable, a final method, and a final class each close?
---
A `final` variable is set once. After `MAX_TRIES = 3` it cannot be given 4. `GST_PERCENT` is closed in the same way. Integer division with that constant turns 100 into 118 and 50 into 59. No fraction remains, because the type is `int`. A child cannot override a `final` method. Nobody can extend a `final` class.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Enum types](https://docs.oracle.com/javase/tutorial/java/javaOO/enum.html)
2. [Enum](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Enum.html)
3. [Class variables](https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html)
4. [Access control](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html)
5. [Enum in the language spec](https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html)
6. [Objects](https://docs.oracle.com/javase/tutorial/java/javaOO/index.html)
