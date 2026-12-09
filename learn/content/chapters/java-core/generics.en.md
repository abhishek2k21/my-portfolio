---
title: Generics
slug: generics
section: java-core
description: A Box of String is not a Box of Integer. The compiler checks the element type. At run time the type argument is erased. Do not use a raw Box.
tags: [generics, erasure, bounds]
template: concept
---

## Why it matters

`ArrayList<String>` already refused a wrong `add`. That check is generics. Without it, a list of names can hide an integer until a cast blows up at the desk. A box that says `Box<String>` cannot hold 86. Interviewers want the compiler check, erasure, and a simple bound such as `T extends Comparable<T>`. Where you'll see this in a real job: one method that returns the smaller of two marks or two names, instead of a copy of the method for each type.

## Definition

A generic type has a type parameter. `Box<T>` means the box holds one `T`. `Box<String>` is a box of strings. The compiler rejects a use that treats the value as the wrong type.

Think of a labelled tin. The label says sugar. You do not put salt in and hope the cook notices at dinner. The label is the type argument. After the shop packs the tin, the label is not a second object inside, which is erasure.

Tiny example: `new Box<String>("Meera")` then `get` prints `Meera`.

## How it works

### The parameter

`class Box<T>` introduces `T`. The field is `T value`. `get` returns `T`. `Box<String> box = new Box<String>("Meera")` fixes `T` as `String` for that variable. `box.get()` is a `String`. You do not cast. `ArrayList<String>` and `HashMap<String, Integer>` are the same mechanism you have already been using. This chapter names it.

A raw `Box` with no argument turns the check off. `get` comes back as `Object`, and a wrong value waits until a cast. Do not write a raw type. The lists chapter said the same about `ArrayList` with no brackets. The fix is the argument.

`Comparable<Card>` from the last chapter is this idea. `compareTo` takes a `Card`, not an `Object` you must cast. The interface is generic so the method is specific.

### Erasure

At run time the `T` is gone. `Box<String>` and `Box<Integer>` are both just `Box` in the bytecode. The check happened when the file compiled. That is erasure. You cannot write `box instanceof Box<String>`. The runtime does not keep the argument. You cannot write `new T()`. There is no `T` class to construct. Pass the value in through the constructor, which `NameBox` does.

Erasure is also why two methods that differ only by a type argument are not a real overload. After erasure they are the same method. Keep one `get`. The compiler still stops the wrong call in the source, before the program runs.

### A bound

`static <T extends Comparable<T>> T smaller(T a, T b)` means this method has its own `T`, and that `T` must have `compareTo`. `Integer` and `String` both do. `smaller(80, 55)` is 55. `smaller("Meera", "Aman")` is `Aman`, because `A` comes before `M`. A class with no `compareTo` does not compile as an argument. The bound is the promise. It is not a parent you extend for the whole program.

Leave wildcards for later. `?` is another reading of generics. This chapter uses a named `T` and one bound.

| | generic | raw |
| --- | --- | --- |
| What it is | A type argument the compiler checks | The same class with the check off |
| Syntax | `Box<String>` | `Box` |
| When to use | Every new collection and box | Never |
| Performance or memory | The check is compile time. Run time is one Box | A cast, and a crash if the guess is wrong |
| Common pitfall | `new T()`, which erasure cannot do | An Integer hiding in a list of names |

Which one should you pick? Write the type argument. A raw box is the old mistake, not a shorter style.

## Example

One string in a box. Guess the line.

```java NameBox.java run
public class NameBox {
    public static void main(String[] args) {
        // the box holds a String and only a String
        Box<String> box = new Box<String>("Meera");
        System.out.println(box.get());
    }
}

class Box<T> {
    private final T value;

    Box(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}
```

**Expected output**

```output
Meera
```

`T` is `String` on this variable. `get` needs no cast. A constructor call with 86 does not compile. That line is not here. Two different values need two boxes, or a type that is honestly one thing.

One method, marks and names. Guess both lines.

```java SmallerMark.java run
public class SmallerMark {
    public static void main(String[] args) {
        // one method, two types that already compare
        System.out.println(smaller(80, 55));
        System.out.println(smaller("Meera", "Aman"));
    }

    static <T extends Comparable<T>> T smaller(T a, T b) {
        if (a.compareTo(b) <= 0) {
            return a;
        }
        return b;
    }
}
```

**Expected output**

```output
55
Aman
```

`80` and `55` are integers, and 55 is smaller. `"Meera"` and `"Aman"` are strings, and `Aman` comes first. The method is written once. The bound is why a type with no `compareTo` cannot be passed. `compareTo` returning `<= 0` picks `a`. Otherwise it picks `b`.

Try it yourself. `smaller(10, 10)` uses the same method. What is the result?

:::answer
10. compareTo returns 0, and the test is <= 0, so the method returns a, which is also 10. A tie returns the first argument. The types are still Integer. No cast appears at the call.
:::

## Common mistakes

- A raw `Box` or `ArrayList` so the compiler stops watching the element.
- Casting the result of `get` because a raw list forced you to.
- `new T()` inside `Box`. Erasure has no class to construct.
- `instanceof Box<String>`. The argument is not kept at run time.
- Two methods that differ only by `T` and `String`. After erasure they collide.
- A bound you do not need. `T extends Comparable<T>` belongs on `smaller`, not on every box.

## Summary

- **The argument.** `Box<String>` holds a string. The compiler rejects a mismatch.
- **No raw types.** A bare `Box` turns the check off. Do not write one.
- **Erasure.** At run time the argument is gone. The check already happened.
- **No new T.** Construct the value outside and pass it in.
- **A bound.** `<T extends Comparable<T>>` is how one method serves marks and names.

Next is an order book: a list of orders, sorted by id, with a total. It uses the generic list and `Comparable` you already have.

## Practice

1. `Box<String>` is constructed with `"Meera"`. What does `get` print, and why is `new Box<String>(86)` illegal?

:::answer
get prints Meera. T is String, so get returns a String with no cast. 86 is an int, not a String, so the constructor call does not compile. The failure is at compile time, which is the point of the type argument. A raw Box would have accepted the int and failed later.
:::

2. `smaller(80, 55)` and `smaller("Meera", "Aman")`. What are the two results?

:::answer
55 and Aman. Integer and String both implement Comparable, so the bound is satisfied. 55 is less than 80. Aman comes before Meera in string order. One method body serves both calls. A class with no compareTo would not compile as an argument.
:::

## Interview Q&A

:::qa
What problem do generics solve?
---
They move a type mistake from run time to compile time. ArrayList<String> rejects an int. Box<String> rejects 86. Without the argument, get returns Object and a cast can throw ClassCastException in front of a user. The lists you have already written were generic. This chapter is the name of that check, plus a class and a method of your own.
:::

:::qa
What is erasure?
---
The type argument is checked while compiling and then removed. Box<String> and Box<Integer> are both Box when the program runs. That is why instanceof Box<String> is illegal and new T() is illegal. There is no T class at run time. Pass a real value into the constructor. The safety is the compiler error you get before the program starts, not a second object stored in the box.
:::

:::qa
Why are raw types rejected?
---
A raw Box or ArrayList accepts any element and returns Object. The next cast is a guess. If the guess is wrong, the program throws. Generics exist so that guess is unnecessary. Do not silence a warning by dropping the brackets. Write Box<String> or List<Order>. The fix is the argument, not a cast.
:::

:::qa
What does a bound do?
---
T extends Comparable<T> means the method may call compareTo. smaller uses that to return the first argument when compareTo is <= 0, otherwise the second. Integer and String both qualify, so one method handles 80 versus 55 and Meera versus Aman. A type that is not Comparable does not compile at the call. The bound is local to the method. Box itself has no bound, because a box does not sort.
:::

:::qa
How is Comparable<Card> generic?
---
Comparable is an interface with a type parameter. Comparable<Card> means compareTo takes a Card. You do not cast the argument. That is the same mechanism as Box<String>. The last chapter used it so sort could order cards by id. This chapter is why the brackets were there. A raw Comparable would take Object again and give the cast back.
:::
