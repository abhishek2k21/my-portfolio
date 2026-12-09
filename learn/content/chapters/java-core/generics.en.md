---
title: Generics
slug: generics
section: java-core
description: A generic type parameter lets the compiler check the element type, and that argument is gone at run time.
tags: [generics, erasure, bounds]
template: concept
---

## Why it matters

`ArrayList<String>` already refuses a wrong `add`. That check is generics. Without it, a list of names can hide an integer until a cast breaks at the desk. `Box<String>` cannot hold 86. An interviewer wants the compiler check. They want erasure. Erasure means the type argument is removed after compile. They want a simple bound, such as `T extends Comparable<T>`. A bound is a condition on the type. Where you'll see this in a real job: one method returns the smaller of two marks or two names, with no separate copy for each type.

## Definition

A generic type has a type parameter. `Box<T>` means the box holds one `T`. `Box<String>` is a box of strings only. The compiler rejects a use that treats the value as the wrong type.

Tiny example: after `new Box<String>("Meera")`, `get` prints `Meera`.

## How it works

### The parameter

`class Box<T>` introduces `T`. The field is `T value`. `get` returns `T`. `Box<String> box = new Box<String>("Meera")` fixes `T` as `String` for this variable. `box.get()` is a `String`. There is no cast. `ArrayList<String>` and `HashMap<String, Integer>` are the same mechanism you have already used. This chapter names it.

A raw `Box` with no argument turns the check off. `get` comes back as `Object`. A wrong value waits until the cast. Do not write a raw type. The lists chapter said the same thing about an `ArrayList` with no brackets. The fix is the argument.

`Comparable<Card>` from the previous chapter is this idea. `compareTo` takes a `Card`, not an `Object` you must cast. The interface is generic so the method can be specific.

### Erasure

At run time `T` is gone. `Box<String>` and `Box<Integer>` are both `Box` in the bytecode. Bytecode is the form the compiler builds from the file and the JVM runs. The check happened when the file compiled. That is erasure. You cannot write `box instanceof Box<String>`. The runtime does not keep the argument. You cannot write `new T()`. There is no class of `T` to construct. Pass the value in through the constructor, which is what `NameBox` does.

Erasure also means two methods that differ only by the type argument are not a real overload. After erasure they are one method. Keep one `get`. The compiler stops the wrong call in the source, before the program runs.

### A bound

`static <T extends Comparable<T>> T smaller(T a, T b)` means this method has its own `T`. That `T` must have `compareTo`. `Integer` and `String` both have it. `smaller(80, 55)` is 55. `smaller("Meera", "Aman")` is `Aman`, because `A` comes before `M`. A class with no `compareTo` cannot be the argument. The bound is the promise. It is not the parent of the whole program.

Leave wildcards for later. `?` is the next reading in generics. This chapter uses a named `T` and one bound.

| | generic | raw |
| --- | --- | --- |
| What it is | A type argument the compiler checks | The same class with the check off |
| Syntax | `Box<String>` | `Box` |
| When to use | Every new collection and box | Never |
| Performance or memory | The check is compile time. Run time is one Box | A cast, and a crash if the guess is wrong |
| Common pitfall | `new T()`, which erasure cannot do | An Integer hiding in a list of names |

Which one should you pick? Write the type argument. A raw box is an old mistake, not a short style.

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

On this variable `T` is `String`. `get` needs no cast. A constructor with 86 does not compile. That line is not here. Two different values need two boxes, or one type that really is one thing.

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

`80` and `55` are integers, and 55 is smaller. `"Meera"` and `"Aman"` are strings, and `Aman` comes first. The method is written once. The bound is there so a type with no `compareTo` cannot be passed. When `compareTo` is `<= 0`, it chooses `a`. Otherwise it chooses `b`.

Try it yourself. `smaller(10, 10)` uses the same method. What is the result?

:::answer
10. compareTo returns 0, and the test is <= 0, so the method returns a, which is also 10. On a tie the first argument is the one you get. The types are still Integer. There is no cast at the call.
:::

## Common mistakes

- A raw `Box` or `ArrayList` so the compiler does not look at the element.
- Casting the result of `get` because a raw list forced you.
- `new T()` inside `Box`. Erasure has no class.
- `instanceof Box<String>`. The argument is not there at run time.
- Two methods that differ only by `T` and `String`. After erasure they clash.
- A bound you do not need. `T extends Comparable<T>` is on `smaller`, not on every box.

## Summary

- **The argument.** `Box<String>` holds a string. The compiler rejects a mismatch.
- **Not raw.** A bare `Box` turns the check off. Do not write it.
- **Erasure.** The argument is gone at run time. The check already happened.
- **No new T.** Build the value outside and pass it in.
- **The bound.** `<T extends Comparable<T>>` lets one method handle marks and names.

Next is an order book. A list of orders, a sort by id, and a total. It uses the generic list and `Comparable` you already have.

## Practice

1. A `Box<String>` is built from `"Meera"`. What does `get` print, and why is `new Box<String>(86)` illegal?

:::answer
get prints Meera. T is String, so get returns a String with no cast. 86 is an int, not a String, so the constructor does not compile. The failure is at compile time, which is the point of the type argument. A raw Box would accept the int and fail later.
:::

2. `smaller(80, 55)` and `smaller("Meera", "Aman")`. What are the two results?

:::answer
55 and Aman. Integer and String both implement Comparable, so the bound is met. 55 is smaller than 80. Aman comes before Meera in string order. One method body serves both calls. A class with no compareTo will not be an argument.
:::

## Interview Q&A

:::qa
What problem do generics solve?
---
They move a type mistake from run time to compile time. ArrayList<String> rejects an int. Box<String> rejects 86. With no argument, get returns Object and a cast can throw ClassCastException in front of the user. The lists you have already written were generic. This chapter names that check, and it is your own class and method.
:::

:::qa
What is erasure?
---
The type argument is checked while the file compiles and then removed. Box<String> and Box<Integer> are both Box while the program runs. That is why instanceof Box<String> is illegal and new T() is illegal. At run time T is not a class. Pass the real value into the constructor. The safety is the compiler error you get before the program starts, not a second object inside the box.
:::

:::qa
Why are raw types refused?
---
A raw Box or ArrayList accepts any element and returns Object. The next cast is a guess. When the guess is wrong, the program throws. Generics exist so the guess is not needed. Do not silence the warning by deleting the brackets. Write Box<String> or List<Order>. The fix is the argument, not a cast.
:::

:::qa
What does a bound do?
---
T extends Comparable<T> means the method can call compareTo. smaller uses it so the first argument is chosen when compareTo is <= 0, and the second otherwise. Integer and String both qualify, so one method handles 80 versus 55 and Meera versus Aman. A type that is not Comparable does not compile at the call. The bound belongs to the method. The box has no bound, because the box does not sort.
:::

:::qa
How is Comparable<Card> generic?
---
Comparable is an interface with a type parameter. Comparable<Card> means compareTo takes a Card. You do not cast the argument. That is the same mechanism as Box<String>. The previous chapter used it so a sort could order cards by id. This chapter says why the brackets were there. A raw Comparable takes Object again and the cast comes back.
:::
