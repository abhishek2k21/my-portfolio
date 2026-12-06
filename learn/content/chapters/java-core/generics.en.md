---
title: Generics
slug: generics
section: java-core
description: A type-safe box, generic methods, and a simple bound.
tags: [generics, type-safety]
---

## Introduction

Generics ask the compiler for a promise about a type. Abhishek, a box that sometimes stores a name and sometimes a score, with no label, falls over later on a bad cast. `Box<String>` says the box holds a `String`. `get` returns that same type. You do not write `(String)` yourself. The compiler stops the wrong type before the program compiles.

This chapter has three parts. First, what happens when a type is lost, and what the compiler checks. Then a generic class, `Box<T>`, and the reason `new T()` is not a simple line. Last, a bound: `T extends Comparable<T>`, so `bigger` can take a number and can also take text. A short note on wildcards sits at the end. That note stays short.

On a backend, a list of orders, a list of payments, and a helper that picks the larger of two amounts all rest on generics. `List<String>` and `List<Integer>` are different promises. A UPI id is text. A card fee is a number. Put both into one raw list and a later cast becomes a meeting you did not want. A generic list stops that meeting at compile time.

There are two programs. The first is a box with two types. The second is a method that can compare. Run both and match the output. Treat the angle brackets as part of the type.

## 1. Why generics

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: ek box mein kabhi String aur kabhi Integer rakhta hai, type ke saath.
en: IRCTC keeps a typed box of items. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: A typed box
subtitle: Like IRCTC locking a box so it only holds books
nodes: Box | Book | Count
captions: T | String | Integer
pill: ok | type safe
step: 1. Box of books | The wrong kind of item stays out | focus: 0
step: 1. Box of counts | An integer lives in a different box | focus: 0
step: 2. Book | In "A typed box", Book sits between Box and Count. The note "String" is what you check on this stop: Book means String at this moment. | focus: 1
step: 3. Count | In "A typed box", Count is the last stop, after Book. The note "Integer" is what you check on this stop: Count means Integer at this moment. | focus: 2
:::

### 1.1 Raw types lose the type

:::steps
title: Raw types lose the type
subtitle: Like a worked trace of Raw types lose the type
nodes: Object | String | ClassCastException | Box
captions: start | check | result | edge
pill: ok | trace
step: 1. Object | Before generics, collections held Object. | focus: 0
step: 2. String | You put a in, took an out, and cast it yourself. | focus: 1
step: 3. ClassCastException | A wrong cast throws at runtime. | focus: 2
step: 4. Box | The program had already compiled. | focus: 3
:::

Before generics, collections held `Object`. You put a `String` in, took an `Object` out, and cast it yourself. A correct cast runs. A wrong cast throws `ClassCastException` at runtime. The program had already compiled. It fell over on a customer request.

A raw type is the old spelling, where you write `Box` and leave off `<String>`.

```text
Box name = new Box("Abhishek");
```

On this line the compiler does not know that a `String` sits inside. `get` gives you a loose result in the shape of `Object`. You can also treat that box as if it held a number. The compiler may warn you, and it does not have the full power to stop you. In new code, do not write a raw type. Do not file the warning under "we will look later." Later is when that cast falls over.

The moment you write `Box<String>`, the type of `get` is `String`. The `get` of `Box<Integer>` is `Integer`. Both classes are built from one source, and the compiler keeps two separate promises. On `name.get()` you can think of `String` work such as `.length()`. On `score.get()` you can think of a number. An attempt to put one into the other stops at compile time.

A raw type is still in the compiler because old code must keep running. Your new `Box` should stay off that road. If a library returns a raw type, do not scatter it straight into your own list. Attach a type at the boundary, then use the generic form inside.

### 1.2 The compiler checks

The generic check belongs to compile time. At runtime the JVM often sees `Box<String>` and `Box<Integer>` as the same `Box`. That is called type erasure. The compiler uses the brackets to stop a bad assignment, then removes that extra type from the bytecode. A bad cast never reaches runtime when you write the brackets correctly.

Erasure has a direct cost. You cannot build a new object from `T` at runtime, because the real class name has been erased. The second subsection of the next section opens that cost. For now: the safety belongs to the compiler. The running program does not keep those brackets.

A `Box<String>` cannot be handed over in place of a `Box<Object>`. The relationship does not grow past "a String is an Object." If someone dropped an `Integer` into the parent box, the code that believed it had a `String` box would break. The compiler closes that door. The rule is called invariance. `String` stands in a parent-child relation with `Object`. `Box<String>` does not stand in that relation with `Box<Object>`.

The benefit shows up when a method is long. If the list inside `charge` is `List<Integer>`, you cannot put `"UPI"` into it. Without generics that string would sit in the list, and later the fee sum would fall over on a cast. One line from the compiler is cheaper than that whole debug. Writing the brackets is the price of that cheap line.

Ignore the warning and mix a raw type with a generic, and the compiler says "unchecked." It is saying: after this assignment I no longer take responsibility for the type. Keep that spot small. Outside the boundary, put a raw type into a generic variable on purpose, and keep an eye on that line.

## 2. A generic class

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: ek box mein kabhi String aur kabhi Integer rakhta hai, type ke saath.
en: Uber keeps a typed box of items. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Store, do not construct
subtitle: Like Uber receiving the value from the caller instead of building T
nodes: Caller | Box | Field
captions: value | T | final
pill: ok | stored
step: 1. The caller supplies the value | The string and the integer already exist | focus: 0
step: 2. The box keeps a reference | new T() does not compile | focus: 1
step: 3. Field | In "Store, do not construct", Field is the last stop, after Box. The note "final" is what you check on this stop: Field means final at this moment. | focus: 2
:::

### 2.1 Box of T

:::steps
title: Box of T
subtitle: Like a worked trace of Box of T
nodes: T | <T> | Box | String
captions: start | check | result | edge
pill: ok | trace
step: 1. T | Write after the class name and, inside the class, behaves as a type. | focus: 0
step: 2. <T> | Box stores it, returns it, and does not know whether T is String or Integer. | focus: 1
step: 3. Box | Whoever writes will say which one. | focus: 2
step: 4. String | The constructor receives the value, for example a String. | focus: 3
:::

`T` is a type parameter. Write `<T>` after the class name and, inside the class, `T` behaves as a type. `Box` stores it, returns it, and does not know whether `T` is `String` or `Integer`. Whoever writes `new` will say which one.

```java BoxDemo.java run
class Box<T> {
    private final T value;

    Box(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class BoxDemo {
    public static void main(String[] args) {
        // same Box class, two different type arguments
        Box<String> name = new Box<>("Abhishek");
        Box<Integer> score = new Box<>(10);
        System.out.println(name.get());
        System.out.println(score.get());
    }
}
```

**Expected output**

```output
Abhishek
10
```

`name` is a `Box<String>`. The constructor receives `"Abhishek"`. `get` returns that same text. `score` is a `Box<Integer>`. `10` is autoboxed into an `Integer` first, then it goes into the box. `println` shows that `Integer` as `10`. Those are the two lines.

In `new Box<>("Abhishek")` the brackets on the right are empty. That is called the diamond. The compiler reads `String` from the left side. You can also write `new Box<String>("Abhishek")`. The diamond removes that repetition. You cannot leave the brackets empty on the left side. `Box name` would be raw.

`value` is private and final. After the constructor it cannot be changed. `get` returns it. There is no separate rule here about making a copy. `String` and `Integer` are both immutable, so outside code cannot change the number inside the box. If your own object is mutable, `get` hands out that same reference. That is a separate responsibility. The value in this program does not change.

`Box<int>` does not compile. A type parameter asks for a reference type. Write `Integer` in place of `int`. The moment you write `10`, it is autoboxed, the way it happened for `score`. Keep a UPI id in a `Box<String>`. Keep a card fee in a `Box<Integer>`. Do not put both into one `Box<Object>` and cast afterwards.

### 2.2 You cannot new T easily

`T item = new T();` does not compile. After erasure the compiler cannot see a real constructor for `T`. `T` might be the name of any class. Some have an empty constructor. Some do not. `Integer` does not have the empty `new` you would want here. The compiler does not guess.

```text
T item = new T();
```

This line is not allowed inside a generic class. `Box` avoids the problem because it never builds a new `T`. The caller builds the value and hands it over. `"Abhishek"` is already a `String`. `10` becomes an `Integer` before the call. The constructor only does `this.value = value`.

If you truly need a new object inside, take a factory from the caller, or take a `Class<T>` token and use its documented methods. That is the next level. The box in this chapter stores. It is not a factory. When an error appears on an attempt to get by with `new T()`, do not break it with "a small cast." Hand the design back to the caller: build the value outside, and let the box hold it inside.

An array also cannot be built with `new T[10]`. Erasure needs the array's runtime component type, and `T` does not have it. For this chapter, one line about that array limit is enough. `Box` holds one value, not an array of `T`.

`private final T value` is fine because `T` here is the type of a field, not a new instance. A field holds a reference. `new` is an attempt to create a reference. Keep those two ideas apart. Storing still works after erasure. `new T()` does not.

## 3. Bounds

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: ek box mein kabhi String aur kabhi Integer rakhta hai, type ke saath.
en: Google Maps keeps a typed box of items. In public, a person searches a place and the map draws a route.
:::

:::steps
title: The bigger value
subtitle: Like Google Maps choosing the larger of two prices with a bound
nodes: Left | Bound | Right
captions: compare | extends | winner
pill: ok | bounded
step: 1. The bound opens compare | Only a Comparable type can enter | focus: 0
step: 2. The larger result comes back | 8 and jdk are the winners | focus: 1
step: 3. Right | In "The bigger value", Right is the last stop, after Bound. The note "winner" is what you check on this stop: Right means winner at this moment. | focus: 2
:::

### 3.1 extends Comparable

:::steps
title: extends Comparable
subtitle: Like a worked trace of extends Comparable
nodes: <T extends Comparable<T>> | T | Comparable | extends
captions: start | check | result | edge
pill: ok | trace
step: 1. <T extends Comparable<T>> | A bound puts a limit on the type parameter. | focus: 0
step: 2. T | means: is a type that can be compared with its own kind. | focus: 1
step: 3. Comparable | In a generic bound you still write extends, and you do not write implements. | focus: 2
step: 4. extends | returns a negative number when the left side is smaller, zero when the two are equal, and a positive number when the left side is larger. | focus: 3
:::

A bound puts a limit on the type parameter. `<T extends Comparable<T>>` means: `T` is a type that can be compared with its own kind. `Comparable` is an interface. In a generic bound you still write `extends`, and you do not write `implements`. That is a spelling rule. `implements` will not compile here.

`compareTo` returns a negative number when the left side is smaller, zero when the two are equal, and a positive number when the left side is larger. `bigger` returns `a` when `a.compareTo(b) >= 0`. Otherwise it returns `b`. On a tie the left one stays, because the test is `>=`.

```java MaxNumber.java run
public class MaxNumber {
    static <T extends Comparable<T>> T bigger(T a, T b) {
        if (a.compareTo(b) >= 0) {
            return a;
        }
        return b;
    }

    public static void main(String[] args) {
        // the bound lets us call compareTo
        System.out.println(bigger(3, 8));
        System.out.println(bigger("java", "jdk"));
    }
}
```

**Expected output**

```output
8
jdk
```

In `bigger(3, 8)`, `3` and `8` become `Integer`, because `Integer` is `Comparable<Integer>`. `3.compareTo(8)` is negative, so the method returns `8`. The print is `8`. `bigger("java", "jdk")` runs on `String`, because `String` is also `Comparable<String>`. The first character that differs is `a` against `d`. `a` comes first, so `"java"` is smaller and the method returns `"jdk"`.

The method itself is generic, and the class is not. `<T extends Comparable<T>>` is written after `static`, before the return type `T`. That is called a generic method. `Box` gives `T` to the whole class. `bigger` gives `T` only to this method. Both forms exist for the job they do. The type of one box lives on the class. The type of one comparison lives on the call.

Without the bound, `compareTo` is not available on `T`. The compiler only knows that `T` is some reference type. `Object` has no `compareTo`. The bound makes that method call legal. `String` and `Integer` both satisfy the bound, so one method accepts text and also accepts a number. Your own class enters this method only when it implements `Comparable`.

`compareTo` will fall over on `null`. `bigger` does not check for null. Ask the caller for non-null values, or write the check inside the method. Two card fees can be passed to this method as `Integer`. Two UPI ids that are text can take the `String` path. `"java"` and `"jdk"` are a small demo of that text comparison. A different case produces a different order, because `compareTo` looks at character codes.

### 3.2 A one-line note on wildcards

:::steps
title: A one-line note on wildcards
subtitle: Like a worked trace of A one-line note on wildcards
nodes: ? | List<?> | String | ? extends Number
captions: start | check | result | edge
pill: ok | trace
step: 1. ? | The wildcard means "some type, and I am not naming it." is a list whose item type is unknown. | focus: 0
step: 2. List<?> | You can ask for the size. | focus: 1
step: 3. String | You cannot put a in, because the compiler does not know whether is legal in that place. | focus: 2
step: 4. ? extends Number | extends Number means the list is of some subtype of Number, such as Integer or Double. | focus: 3
:::

The wildcard `?` means "some type, and I am not naming it." `List<?>` is a list whose item type is unknown. You can ask for the size. You cannot put a `String` in, because the compiler does not know whether `String` is legal in that place.

`? extends Number` means the list is of some subtype of `Number`, such as `Integer` or `Double`. You can read, in the shape of `Number`. Writing stays closed, because the subtype is unknown. In this chapter your work is `Box<T>` and `<T extends Comparable<T>>`. Recognizing the wildcard at this level is enough. The long PECS story waits.

> Remember: the compiler checks the promise in Box<T>. new T() cannot be built because of erasure. In a bound you write extends, even when the limit is an interface.

## Summary

- **1. Why generics.** Before generics, collections held `Object`.
- **2. A generic class.** Write `<T>` after the class name and, inside the class, `T` behaves as a type.
- **3. Bounds.** A bound puts a limit on the type parameter.
- the compiler checks the promise in Box<T>. new T() cannot be built because of erasure. In a bound you write extends, even when the limit is an interface.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why does the type of `get` disappear with a raw `Box`? What exception does a wrong cast throw at runtime?

:::answer
**Answer:** With a raw `Box`, the type of `get` disappears because the code never writes `<String>`. The compiler keeps no promise that the inside is a `String`. After erasure, `get` looks like a loose `Object`. A wrong cast, such as treating that text as an `Integer`, throws `ClassCastException` at runtime.

1. `new LooseBox("Abhishek")` stores a `String`, but the variable is raw. The brackets are gone.
2. The matching cast `(String) raw.get()` works. The first line is `Abhishek`.
3. `(Integer) raw.get()` draws a warning from the compiler, because a raw type is where it stopped taking responsibility.
4. At runtime the object is a `String` and the cast demands an `Integer`. The second line is `ClassCastException`.
5. Casting `null` to `Integer` does not throw. The third line is `null`. The damage shows up when the inside is the wrong non-null type.

Leave raw types out of new code. On a `Box<String>`, this wrong cast does not compile.

```java RawCastAnswer.java run
class LooseBox<T> {
    private final T value;

    LooseBox(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class RawCastAnswer {
    public static void main(String[] args) {
        // a raw box forgets the type, so a wrong cast fails at runtime
        LooseBox raw = new LooseBox("Abhishek");
        System.out.println((String) raw.get());
        try {
            Integer score = (Integer) raw.get();
            System.out.println(score);
        } catch (ClassCastException ex) {
            System.out.println(ex.getClass().getSimpleName());
        }
        LooseBox rawNull = new LooseBox(null);
        System.out.println(String.valueOf((Integer) rawNull.get()));
    }
}
```

**Expected output**

```output
Abhishek
ClassCastException
null
```

**Edges:** An empty box from `new LooseBox(null)` does not fail the cast. One matching value prints as the first line. A second wrong cast is a `ClassCastException` whenever the value is a `String` and the cast asks for an `Integer`. Do not postpone the warning. That cast fails later, on a real request.
:::

2. Why does the compiler stop you from passing a `Box<String>` in place of a `Box<Object>`?

:::answer
**Answer:** The compiler refuses to pass a `Box<String>` where a `Box<Object>` is required, because a generic type is invariant. `String` is a subtype of `Object`. `Box<String>` is not a subtype of `Box<Object>`. If that assignment were allowed, some code could put an `Integer` into the object box, and the code that still believed it had a string box would break later.

1. `Slot<String> name` stores only a `String`. The type of `get` is `String`. The first line is `Abhishek`.
2. `Slot<Object> slot` is a different promise. It holds the `Integer` `10`. The second line is `10`.
3. Writing `slot = name` stops the compiler. The brackets differ, so the variables are different types.
4. The `10` is already an `Integer`. Trying to put it into the `name` box stops at compile time too.
5. The program keeps the two boxes apart. The output is two separate values, not one shared box.

That refusal is what keeps a long fee list of `List<Integer>` free of a text value such as `"UPI"`.

```java BoxInvarianceAnswer.java run
class Slot<T> {
    private final T value;

    Slot(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class BoxInvarianceAnswer {
    public static void main(String[] args) {
        // Box<String> and Box<Object> stay separate types
        Slot<String> name = new Slot<>("Abhishek");
        Slot<Object> slot = new Slot<>(Integer.valueOf(10));
        System.out.println(name.get());
        System.out.println(slot.get());
    }
}
```

**Expected output**

```output
Abhishek
10
```

**Edges:** `null` can sit in a `Slot<String>`, and that box is still not a `Slot<Object>`. A one-item box returns that same item from `get`. The constructor asks for a value, so `new Slot<>()` with no value does not compile. A wildcard `Slot<?>` is a separate question about reading. Writing into it stays closed.
:::

3. In `BoxDemo`, why does `name.get()` return `Abhishek`, and who turns the `10` in `score` into an `Integer`?

:::answer
**Answer:** `name.get()` returns `Abhishek` because the constructor stored that `String` and `get` returns it. Autoboxing turns the `10` in `score` into an `Integer`. The constructor wants `T`, `T` here is `Integer`, and `int` cannot be the type argument. The compiler inserts `Integer.valueOf(10)`.

1. `get` on `NameBox<String> name` returns a `String`. The first line is `Abhishek`.
2. In the source, `10` is a primitive literal.
3. `new NameBox<>(10)` reads `Integer` from the diamond. Autoboxing builds an `Integer` object from `10` and the field stores it.
4. `println` shows that object as `10`. The second line is `10`.
5. `getClass().getSimpleName()` reports the runtime class `Integer`. The third line is that name. The value did not stay an `int`.

Both boxes are built from one class, `NameBox`. The promise is in the brackets.

```java TypedBoxAnswer.java run
class NameBox<T> {
    private final T value;

    NameBox(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class TypedBoxAnswer {
    public static void main(String[] args) {
        // 10 is autoboxed to Integer before the box stores it
        NameBox<String> name = new NameBox<>("Abhishek");
        NameBox<Integer> score = new NameBox<>(10);
        System.out.println(name.get());
        System.out.println(score.get());
        System.out.println(score.get().getClass().getSimpleName());
    }
}
```

**Expected output**

```output
Abhishek
10
Integer
```

**Edges:** `new NameBox<Integer>(null)` stores null. `get` returns null, and `getClass()` on that null throws. A one-character name such as `"A"` is still a `String`. A second `get` returns the same stored value, not a fresh number. `NameBox<int>` does not compile.
:::

4. How does the diamond `new Box<>("Abhishek")` read the type on the left? What does a bare `Box` without brackets become?

:::answer
**Answer:** The diamond `new Box<>("Abhishek")` reads the type on the left. `Box<String> name` has already said that `T` is `String`, so the empty `<>` means `Box<String>`. A bare `Box` with no brackets becomes a raw type. For the compiler, `get` on that raw variable is a loose `Object`, even while the value inside is still a `String`.

1. The left side is `OpenBox<String>`.
2. `new OpenBox<>("Abhishek")` has empty brackets. The compiler fills in `String` from the left.
3. `get()` returns that text. The first line is `Abhishek`.
4. `OpenBox raw = name` drops the brackets. That variable is raw.
5. At compile time `raw.get()` looks like `Object`. The runtime class is still `String`. The second line is `String`.

The diamond removes a repeated type argument. A raw type removes the promise.

```java DiamondReadAnswer.java run
class OpenBox<T> {
    private final T value;

    OpenBox(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class DiamondReadAnswer {
    public static void main(String[] args) {
        // the diamond copies the type argument from the left
        OpenBox<String> name = new OpenBox<>("Abhishek");
        OpenBox raw = name;
        System.out.println(name.get());
        System.out.println(raw.get().getClass().getSimpleName());
    }
}
```

**Expected output**

```output
Abhishek
String
```

**Edges:** The left side cannot keep an empty `<>`. `OpenBox name` with no brackets is raw. An empty string `""` is still a `String`, and `get` returns it. Store null and `getClass()` throws, which is why the second line above uses a non-null value. One box seen through two variables, one typed and one raw, is still one object.
:::

5. Why does `new T()` fail to compile inside a generic class? How does `Box` receive a new value?

:::answer
**Answer:** `new T()` does not compile inside a generic class because, after erasure, the compiler cannot see a real constructor for `T`. `T` might be any class. Some classes have a no-arg constructor and some do not. `Box` never builds a new value. The caller builds the value and passes it in, and the constructor only does `this.value = value`.

1. `"Abhishek"` is already a `String` before the call. `Held` stores it.
2. `get` returns that same reference. The first line is `Abhishek`.
3. Writing `new T()` stops the compile. `Integer` has no empty `new` that belongs here.
4. An empty string `""` is a real value. `isEmpty()` is true. The second line is `true`. That is different from null.
5. `null` can be stored too, because `T` is a reference. The third line is `null`. The box did not build it. The caller passed it.

Storing a reference still works after erasure. `new T()` does not.

```java CallerValueAnswer.java run
class Held<T> {
    private final T value;

    Held(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class CallerValueAnswer {
    public static void main(String[] args) {
        // the caller builds the value; the box only stores the reference
        Held<String> name = new Held<>("Abhishek");
        System.out.println(name.get());
        System.out.println(new Held<>("").get().isEmpty());
        System.out.println(String.valueOf(new Held<String>(null).get()));
    }
}
```

**Expected output**

```output
Abhishek
true
null
```

**Edges:** Call `get` twice on one value and the same text comes back. In `new Held<Integer>(10)`, the `10` is autoboxed on the caller side. The box does not hand-write `new Integer`. `new T[10]` fails for this same erasure. If the inside truly needs a fresh object, take a factory from the caller instead of `new T()`.
:::

6. Why is `extends` written when the bound is the `Comparable` interface? Why does `bigger(3, 8)` return `8`?

:::answer
**Answer:** `extends` is written even though the bound is the `Comparable` interface, because `extends` is the keyword for a type-parameter bound. `implements` does not compile in that position. `bigger(3, 8)` returns `8` because `3.compareTo(8)` is negative, the test `>= 0` fails, and the method returns `b`.

`compareTo` is negative when the left value is smaller, zero when the two are equal, and positive when the left value is greater.

1. `3` and `8` become `Integer`. `Integer` implements `Comparable<Integer>`, so the bound is satisfied.
2. `Integer.valueOf(3).compareTo(8)` is `-1`. The first line is `-1`. The left value is smaller.
3. Inside `bigger`, `if (a.compareTo(b) >= 0)` is false. `return b` runs. The second line is `8`.
4. On `bigger(8, 8)`, `compareTo` is zero. `>= 0` is true, so the left value stays. The third line is `8`.
5. Without the bound, `compareTo` is not available on `T`, because `Object` has no such method.

The left side wins a tie because the test is `>=`, not a strict `>`.

```java BoundBiggerAnswer.java run
public class BoundBiggerAnswer {
    static <T extends Comparable<T>> T bigger(T a, T b) {
        if (a.compareTo(b) >= 0) {
            return a;
        }
        return b;
    }

    public static void main(String[] args) {
        // 3 compared with 8 is negative, so the method returns 8
        System.out.println(Integer.valueOf(3).compareTo(8));
        System.out.println(bigger(3, 8));
        System.out.println(bigger(8, 8));
    }
}
```

**Expected output**

```output
-1
8
8
```

**Edges:** `compareTo` on null throws `NullPointerException`. `bigger` does not check null. One number, `bigger(8, 8)`, keeps the left side. `String` satisfies this same bound, and the next question uses that. A class that does not implement `Comparable` cannot enter this method.
:::

7. Why does `bigger` choose `"jdk"` between `"java"` and `"jdk"`? Where does `compareTo` look at the first character that differs?

:::answer
**Answer:** `bigger` chooses `"jdk"` because `"java".compareTo("jdk")` is negative. `compareTo` looks at the first character that differs. Both strings start with `j`. The second characters are `a` and `d`. `a` comes first, so `"java"` is smaller and the method returns the right-hand string.

1. Index `0` is `j` on both sides. The first line is `j`. There is no difference there.
2. At index `1`, `"java"` has `a`. The second line is `a`.
3. At index `1`, `"jdk"` has `d`. The third line is `d`.
4. In the character codes, `a` is below `d`. The gap is `97 - 100`, which is `-3`. The fourth line is `-3`.
5. A negative result fails `>= 0`. `bigger` returns `"jdk"`. The fifth line is `jdk`.

A different case produces a different order, because this compare reads character codes, not a softened dictionary.

```java TextBiggerAnswer.java run
public class TextBiggerAnswer {
    static <T extends Comparable<T>> T bigger(T a, T b) {
        if (a.compareTo(b) >= 0) {
            return a;
        }
        return b;
    }

    public static void main(String[] args) {
        // the first different character is a versus d
        System.out.println("java".charAt(0));
        System.out.println("java".charAt(1));
        System.out.println("jdk".charAt(1));
        System.out.println("java".compareTo("jdk"));
        System.out.println(bigger("java", "jdk"));
    }
}
```

**Expected output**

```output
j
a
d
-3
jdk
```

**Edges:** When both strings are equal, `compareTo` is zero and `bigger` keeps the left one. A one-character pair `"a"` and `"d"` already differs at index `0`. An empty string `""` is smaller than `"jdk"`, because the first string ends while it is still a prefix of the second. `compareTo` throws on null.
:::

## Assignment

Write `Pair.java`. A generic class `Pair<T>` keeps two fields, `left` and `right`, both private and final. The constructor takes both values. `getLeft` and `getRight` return them. Do not write `new T()` inside. The caller supplies both values.

In `main`, build a `Pair<String>` whose left is `"UPI"` and whose right is a sample handle, such as `"abhi@upi"`. Build a `Pair<Integer>` whose left is `10` and whose right is `15`, such as two card fees. Print four values, each value on its own line.

As a bonus, copy `bigger` and write a `smaller` with the same bound. When `compareTo` is negative, return the left side, otherwise return the right side. `smaller(3, 8)` should produce `3`. `smaller("java", "jdk")` should produce `"java"`. This assignment does not need a wildcard.

Rules:

- Do not build a raw `Pair`. Write the type inside the brackets.
- Do not write `Pair<int>`. Use `Integer` for a number.
- Keep the fields private and final. Do not change a field directly from outside.
- The full solution is not here. The fields, the methods, and the two pairs are above.
- The program should compile, and the values should arrive in the order of your print calls.

## Q&A

:::qa
How does a type stay safe with generics?
---
`Box<String>` tells the compiler that text sits inside. `get` returns a `String`, and it returns an `Object` only when you asked for a raw box. You do not write the cast yourself. An attempt to put text into a `Box<Integer>` stops at compile time. The `ClassCastException` of a bad cast never reaches that request.

A raw `Box` removes this promise. `get` becomes loose and a warning appears. Old code was written in that style. Write new code with the brackets. A UPI id stays in a `Box<String>`. A card fee stays in a `Box<Integer>`. Keep the two out of one raw box.
:::

:::qa
What effect does type erasure have on Box?
---
The compiler checks with the brackets, then in the bytecode `Box<String>` and `Box<Integer>` often become the same `Box`. At runtime the real type parameter has been erased. The check belongs to compile time, and it is not a separate check on every `get` inside the JVM.

Because of erasure, `new T()` does not work. The compiler does not know which constructor of `T` to call, and every `T` does not even have an empty constructor. `Box` takes a value from outside and stores it. It does not try to build a new `T`. Storing works. `new T()` does not.
:::

:::qa
Why is Box<String> not a Box<Object>?
---
A `String` is an `Object`, and a `Box<String>` is still its own type. If it were a `Box<Object>`, someone could put an `Integer` into that box, and the code that expected a `String` would fall over on a cast. The compiler closes this conversion. The name of the rule is invariance.

You cannot put `name` into `score`. Both are a `Box`, and the type parameter differs. If a method only wants the size of any box, a small tool such as `List<?>` exists. The `Box` in this chapter keeps its `T` by name. Do not force it into the box that holds `Object`.
:::

:::qa
Why can we not write new T()?
---
`T item = new T();` does not compile. Erasure removes the class name of `T`, and the language cannot assume that every type has an empty constructor. `Integer` is not built by that guess. An array `new T[10]` belongs to the same family of limits.

`Box` therefore takes the value in the constructor. The caller builds `"Abhishek"`. `10` arrives from the caller after autoboxing. The box holds a reference. Building a new instance by taking a factory or a `Class<T>` from the caller is the next topic. In this chapter, do not "fix" `new T()` away from the error. Supply the value from outside.
:::

:::qa
Why does a Comparable bound use extends, and not implements?
---
The limit of a type parameter is written with `extends`, whether the limit is a class or an interface. `T extends Comparable<T>` is correct. `T implements Comparable<T>` will not run as a generic bound. `Comparable` is an interface. The keyword in the spelling is still `extends`.

After the bound, a `compareTo` call is legal. `bigger(3, 8)` runs on `Integer` and returns `8`, because 3 is smaller. `bigger("java", "jdk")` returns `"jdk"`, because `"java"` is smaller at the first character that differs. Without the bound, `compareTo` does not compile on `T`.
:::

:::qa
How much of a wildcard belongs in this chapter?
---
`?` means an unknown type. On `List<?>` you can read the size. You cannot add a `String`, because the compiler does not know the item type. `? extends Number` is for reading a list of some subtype of `Number`. Writing stays closed there too.

`Box<T>` and the bound on `bigger` are your real tools. Keep the wildcard as a recognition, and leave the long design for later. When a method only wants the size of a list and the type name is useless, `?` will come back to mind. When you must return the type, keep a named `T`.
:::
