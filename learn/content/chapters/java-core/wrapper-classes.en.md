---
title: Wrapper Classes
slug: wrapper-classes
section: java-core
description: Integer and the other wrappers, autoboxing, parsing, and the cache trap.
tags: [wrapper, autoboxing, integer]
---

## Why it matters

A primitive type holds a value directly. `int` is a number, not an object. It has no method, and it cannot be `null`. In many places Java wants an object: a collection, a generic type, and an API that keeps `null` to show "the value is missing." A wrapper class is the object form of that primitive. The wrapper of `int` is `Integer`.

This chapter has three parts. First, why wrappers exist, and why a collection asks for them. Then boxing: how the compiler slides a value between a primitive and a wrapper, and why the program falls the moment you turn `null` into an `int`. At the end, `parseInt`, `valueOf`, and the `Integer` cache that can make `==` look true for a lie from `-128` to `127`.

Abhishek, in payment code this trap does direct damage. Two `Integer` objects can both be 200, and `==` can say false. A card fee and a UPI amount can be the same as numbers, and not the same as references. If you compare with the wrong tool, a correct payment will be rejected too. The cache program in this chapter shows that.

## Definition

A wrapper is an object for a primitive. Integer wraps int, Double wraps double, Boolean wraps boolean. Autoboxing converts a primitive to a wrapper when a method wants an object. Unboxing converts back. Unboxing null throws NullPointerException. Integer.parseInt reads text and returns a primitive. The small Integer cache means some == checks pass by accident.

## Example

Brute force stores every number as text and parses it at every use. The better step parses once into an int. The optimal choice is the primitive for arithmetic and the wrapper only where an object is required, such as a list of numbers. Comparing wrappers with == is the brute mistake. equals or a primitive comparison is the optimal check.

#### 1.1 Object form of a primitive

`int age = 24` is a primitive. `Integer age = Integer.valueOf(24)` is an object of that same number. The object has methods. The primitive does not. `Integer.parseInt` and `Integer.valueOf` are static methods of the class. You cannot write `parseInt` on an `int`, because `int` is not a class.

Each primitive has one wrapper name. `int` has `Integer`, `char` has `Character`, `boolean` has `Boolean`. In the spelling, `int` is small and `Integer` is a class, so the I is capital. The wrapper of `char` is not called `Char`. `Character` is the full word. A wrong name becomes "cannot find symbol."

`equals` on a wrapper compares the number. `==` compares the reference, when both sides are objects. On a primitive `int`, `==` compares the number, because there is no reference there. The tool depends on the type. Treating a wrapper as a primitive and applying `==` is the biggest trap in this chapter.

#### 1.2 Collections need objects

So a wrapper is not an "extra class." It is the ticket into a collection. Without the ticket, a number cannot sit in the list at all. Later chapters will show `List<Integer>` and `Box<Integer>`. There, `int` will not become a type parameter directly. From here, remember this: a reference type goes inside generic angle brackets.

A form on a site such as IRCTC can type an age as text. The list that stores passengers still wants objects. The wrapper is the bridge from that form number to the list.

#### 2.1 Autobox and unbox

`FormAge` shows both conversions, parsing, and the cache in one file. The first two prints are parsing and box-unbox. The last two prints are the cache, which the next section will open. Read the program here, and note the cache lines for now.

```java FormAge.java run
public class FormAge {
    public static void main(String[] args) {
        // 127 stays in the Integer cache, 200 does not
        String typed = "24";
        int age = Integer.parseInt(typed);
        Integer boxed = age;
        int again = boxed;
        System.out.println(age);
        System.out.println(again);
        System.out.println(Integer.valueOf(127) == Integer.valueOf(127));
        System.out.println(Integer.valueOf(200) == Integer.valueOf(200));
    }
}
```

**Expected output**

```output
24
24
true
false
```

`typed` is text, not a number. `parseInt` turns it into the `int` 24. `boxed = age` is an autobox. `again = boxed` is an unbox. Both prints are 24, because the number survived. A wrapper can go around and become a primitive again, as long as it is not `null`.

#### 2.2 null unbox crashes

```java UnboxTrap.java run
public class UnboxTrap {
    public static void main(String[] args) {
        // unboxing a null Integer throws NullPointerException
        Integer empty = null;
        String result;
        try {
            int value = empty;
            result = String.valueOf(value);
        } catch (NullPointerException ex) {
            result = "null unbox";
        }
        System.out.println(result);
    }
}
```

**Expected output**

```output
null unbox
```

`null` and `0` are different. `intValue` does not give zero on `null`. It falls. An old habit can think that empty means zero. Java's unbox does not accept that. If you want zero, write it yourself: if null then 0, otherwise `intValue`. Your code should make that decision, not a silent conversion.

#### 3.1 parseInt and valueOf

`Integer.valueOf(String)` returns an `Integer` object. Inside, it parses and then boxes. `Integer.valueOf(int)` returns an object directly, and the cache path is here. The name is the same, and the parameter is different. That is an overload. The String version is a parse. The int version is a box.

#### 3.2 Integer cache from -128 to 127

`equals` looks at the number. `Integer.valueOf(200).equals(Integer.valueOf(200))` will be true, even if `==` is false. Match a payment, a fee, and an age on a wrapper with `equals`, or unbox and use `==` on `int`. Leave `==` only when you are asking about identity on purpose. On an everyday number you are not asking about identity.

> Remember this: the Integer cache runs from -128 to 127. Outside that range, == can call two wrappers different, even when the number is the same. For a number, use equals.

## Dry run

FormAge prints 24. The form text was parsed into a number, and 24 is that number. If the text had not been a whole number, parseInt would throw. UnboxTrap prints null unbox. The code caught the failure of unboxing a null Integer. The word null in that line is the lesson: the wrapper was null, and the primitive conversion could not run.

## Common mistakes

- Integer a = 200; Integer b = 200; and trusting a == b. The cache does not promise that.
- Unboxing a null Integer into an int.
- Using a wrapper in a tight arithmetic loop and paying for boxing on every step.
- parseInt on blank text. It throws NumberFormatException. Check the text first.

## Summary

- **1. Why wrappers.** `Integer age = Integer.valueOf(24)` is an object of that same number.
- **2. Boxing.** Autoboxing is the conversion in which the compiler turns a primitive into a wrapper.
- **3. Parsing and cache.** `Integer.parseInt(String)` returns a primitive `int`.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** One null `Integer` inside a list is one item, size `1`, and the value is null. An empty list has size `0`, and that list is a real object. Unboxing with `int value = blank` throws `NullPointerException` on null. If the code wants zero, write that choice: null becomes `0`, otherwise use the number.

## Practice

1. Why can `int` not be `null`, and why can `Integer`? Which type is better for an empty age on a form?

:::answer
**Answer:** `int` cannot be `null` because a primitive has no reference. It always holds some number. `Integer` is an object, so its reference can be `null`, which means there is no object.

```java NullAgeAnswer.java run
public class NullAgeAnswer {
    public static void main(String[] args) {
        // a blank form age fits in Integer; int must hold a number
        Integer blank = null;
        int filled = 24;
        int zero = 0;
        System.out.println(blank == null);
        System.out.println(filled);
        System.out.println(zero);
    }
}
```

**Expected output**

```output
true
24
0
```
:::

2. Why does `ArrayList<int>` not compile? If you want to keep a number in a list, what type will you write?

:::answer
**Answer:** `ArrayList<int>` does not compile because a type argument has to be a reference type. `int` is a primitive, not a class. To keep a number in a list, write `List<Integer>` or `ArrayList<Integer>`. On `add(24)` the compiler turns `24` into an `Integer`. 1.

```java ListIntegerAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class ListIntegerAnswer {
    public static void main(String[] args) {
        // a list stores Integer objects, not the primitive int
        List<Integer> ages = new ArrayList<>();
        ages.add(24);
        System.out.println(ages.get(0));
        System.out.println(ages.size());
        System.out.println(new ArrayList<Integer>().isEmpty());
    }
}
```

**Expected output**

```output
24
1
true
```
:::

3. Which method does the compiler insert on `Integer boxed = age`? Which method on `int again = boxed`?

:::answer
**Answer:** On `Integer boxed = age` the compiler inserts `Integer.valueOf(age)`. That conversion is autoboxing: primitive to wrapper. On `int again = boxed` the compiler inserts `boxed.intValue()`. That conversion is unboxing: wrapper to primitive. `age` holds `24`. 1. `int age = 24` is a primitive.

```java BoxUnboxAnswer.java run
public class BoxUnboxAnswer {
    public static void main(String[] args) {
        // the short assignments are valueOf and intValue
        int age = 24;
        Integer boxed = Integer.valueOf(age);
        int again = boxed.intValue();
        Integer shortForm = age;
        int shortAgain = shortForm;
        System.out.println(age);
        System.out.println(again);
        System.out.println(shortAgain);
    }
}
```

**Expected output**

```output
24
24
24
```
:::

## Interview Q&A

:::qa
How is a wrapper class different from a primitive?
---
A primitive is a direct value. `int`, `double`, and `boolean` cannot be null and they have no methods. A wrapper is the object of that value. `Integer` is the object of `int`, `Character` is the object of `char`, and `Boolean` is the object of `boolean`.
:::

:::qa
What do autoboxing and unboxing do?
---
Autoboxing turns a primitive into a wrapper. Behind `Integer boxed = age` is `Integer.valueOf(age)`. Unboxing turns a wrapper into a primitive. Behind `int again = boxed` is `boxed.intValue()`. In `FormAge`, the print after both is still 24. This conversion falls when the wrapper is null.
:::

:::qa
What is the difference between parseInt and valueOf?
---
`Integer.parseInt("24")` returns the primitive 24. If the text is bad, a `NumberFormatException` arrives. `Integer.valueOf("24")` returns an `Integer` object. `Integer.valueOf(24)` also returns an object, and it uses the cache from `-128` to `127`. The name is one, and the parameter says whether a parse or a box is happening.
:::

:::qa
How does the Integer cache fool ==?
---
`valueOf` can give the same cached object from `-128` to `127`. In `FormAge`, `valueOf(127) == valueOf(127)` is true, because both references point at one object. `valueOf(200) == valueOf(200)` is false, because 200 is outside that promise and two different objects can be created. The number is the same, and `==` is false.
:::

:::qa
What happens when null is placed into an int?
---
The compiler writes an unbox, which means `intValue()`. That call on `null` is a `NullPointerException`. `UnboxTrap` does this inside the try, and the catch keeps `null unbox`. The `String.valueOf` line never runs, because the fall happens before it. `null` is not zero. Unbox does not fill in zero.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Number classes](https://docs.oracle.com/javase/tutorial/java/data/numberclasses.html)
2. [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html)
3. [Numbers and strings](https://docs.oracle.com/javase/tutorial/java/data/index.html)
4. [Autoboxing](https://docs.oracle.com/javase/tutorial/java/data/autoboxing.html)
5. [Primitive types](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)
6. [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
