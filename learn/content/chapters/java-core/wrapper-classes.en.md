---
title: Wrapper Classes
slug: wrapper-classes
section: java-core
description: Integer and the other wrappers, autoboxing, parsing, and the cache trap.
tags: [wrapper, autoboxing, integer]
---

## Introduction

A primitive type holds a value directly. `int` is a number, not an object. It has no method, and it cannot be `null`. In many places Java wants an object: a collection, a generic type, and an API that keeps `null` to show "the value is missing." A wrapper class is the object form of that primitive. The wrapper of `int` is `Integer`.

This chapter has three parts. First, why wrappers exist, and why a collection asks for them. Then boxing: how the compiler slides a value between a primitive and a wrapper, and why the program falls the moment you turn `null` into an `int`. At the end, `parseInt`, `valueOf`, and the `Integer` cache that can make `==` look true for a lie from `-128` to `127`.

Abhishek, in payment code this trap does direct damage. Two `Integer` objects can both be 200, and `==` can say false. A card fee and a UPI amount can be the same as numbers, and not the same as references. If you compare with the wrong tool, a correct payment will be rejected too. The cache program in this chapter shows that.

The wrappers in `java.lang` are available without an import. `Integer`, `Long`, `Double`, `Float`, `Short`, `Byte`, `Character`, `Boolean`. Every primitive has one wrapper. In everyday code, `Integer`, `Double`, and `Boolean` show up the most. Recognise the rest, so you can read a signature.

## 1. Why wrappers

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: form age ko Integer object bana hai jab list object maange.
en: IRCTC turns a form age into an Integer object when a list needs an object. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Why a wrapper
subtitle: Like IRCTC turning an age into an Integer for a list
nodes: int | Integer | List
captions: primitive | object | tickets
pill: ok | boxed
step: 1. An int cannot be null | An empty age can be a null Integer | focus: 0
step: 1. A list does not take int | The form age sits there as an Integer | focus: 0
step: 2. Integer | In "Why a wrapper", Integer sits between int and List. The note "object" is what you check on this stop: Integer means object at this moment. | focus: 1
step: 3. List | In "Why a wrapper", List is the last stop, after Integer. The note "tickets" is what you check on this stop: List means tickets at this moment. | focus: 2
:::

### 1.1 Object form of a primitive

:::steps
title: Object form of a primitive
subtitle: Like a worked trace of Object form of a primitive
nodes: int age = 24 | Integer age = Integer.valueO | Integer.parseInt | Integer.valueOf
captions: start | check | result | edge
pill: ok | trace
step: 1. int age = 24 | is an object of that same number. | focus: 0
step: 2. Integer age = Integer.valueO | and are static methods of the class. | focus: 1
step: 3. Integer.parseInt | You cannot write parseInt on an int, because int is not a class. | focus: 2
step: 4. Integer.valueOf | If an age is empty on a form, Integer can show that emptiness with null. | focus: 3
:::

`int age = 24` is a primitive. `Integer age = Integer.valueOf(24)` is an object of that same number. The object has methods. The primitive does not. `Integer.parseInt` and `Integer.valueOf` are static methods of the class. You cannot write `parseInt` on an `int`, because `int` is not a class.

A wrapper can be `null`. A primitive cannot. If an age is empty on a form, `Integer` can show that emptiness with `null`. An `int` must be given some number. `0` and "the user wrote nothing" are not the same thing. That difference returns again and again between a NULL column in a database and a Java primitive.

Each primitive has one wrapper name. `int` has `Integer`, `char` has `Character`, `boolean` has `Boolean`. In the spelling, `int` is small and `Integer` is a class, so the I is capital. The wrapper of `char` is not called `Char`. `Character` is the full word. A wrong name becomes "cannot find symbol."

A wrapper object lives on the heap. A primitive variable holds its own value. The assignment `Integer boxed = age` creates a new reference, which is not as direct as copying a number. The next section's autobox makes the compiler do this work. Even if you do not write `valueOf` yourself, that call can still happen.

`equals` on a wrapper compares the number. `==` compares the reference, when both sides are objects. On a primitive `int`, `==` compares the number, because there is no reference there. The tool depends on the type. Treating a wrapper as a primitive and applying `==` is the biggest trap in this chapter.

### 1.2 Collections need objects

Collections such as `ArrayList` hold objects. A primitive is not allowed inside a generic type. `ArrayList<int>` does not compile. `ArrayList<Integer>` does. You write `add(24)`, and the compiler turns 24 into an `Integer` and stores it. If you ask for an `int` back from `get`, the compiler unwraps the object into a primitive. That unwrap falls when the inside is `null`.

So a wrapper is not an "extra class." It is the ticket into a collection. Without the ticket, a number cannot sit in the list at all. Later chapters will show `List<Integer>` and `Box<Integer>`. There, `int` will not become a type parameter directly. From here, remember this: a reference type goes inside generic angle brackets.

Outside a collection, many APIs also return `Integer`, so a missing value can be `null`. A query that returns an optional count, if it returns `int`, makes 0 and missing the same thing. If it returns `Integer`, `null` means missing, and `0` means the count is zero. Check for `null` before you unbox. The program that forgets the check is in the next section.

A map key is an object too. If an `int` must become a key, it goes in as an `Integer`. Two keys are not matched with `==`. They are matched with `equals` and `hashCode`. `Integer` arrives with these methods written correctly. Your own UPI id class will not match correctly until you write `equals`. That is a point of the collections chapter. Here, this is enough: a wrapper is a ready-made object whose number `equals` is already written.

A form on a site such as IRCTC can type an age as text. The list that stores passengers still wants objects. The wrapper is the bridge from that form number to the list.

## 2. Boxing

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: typed age ko box karke baad mein wapas int mein khol hai.
en: Uber boxes a typed age and later unbox it back into an int. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Box and unbox
subtitle: Like Uber boxing age 24 and stopping on a null age
nodes: age | boxed | null
captions: int 24 | Integer | crash
pill: warn | unbox
step: 1. Autobox calls valueOf | Unbox turns the object back into 24 | focus: 0
step: 3. A null goes into an int | intValue throws NullPointerException | focus: 2
step: 2. boxed | In "Box and unbox", boxed sits between age and null. The note "Integer" is what you check on this stop: boxed means Integer at this moment. | focus: 1
:::

### 2.1 Autobox and unbox

:::steps
title: Autobox and unbox
subtitle: Like a worked trace of Autobox and unbox
nodes: Integer boxed = age | age | int | Integer.valueOf(age)
captions: start | check | result | edge
pill: ok | trace
step: 1. Integer boxed = age | Autoboxing is the conversion in which the compiler turns a primitive into a wrapper. | focus: 0
step: 2. age | Unboxing is the reverse: from wrapper to primitive. | focus: 1
step: 3. int | When Integer boxed = age and age is an int, the compiler inserts Integer.valueOf(age). | focus: 2
step: 4. Integer.valueOf(age) | On int again = boxed, the compiler inserts boxed.intValue(). | focus: 3
:::

Autoboxing is the conversion in which the compiler turns a primitive into a wrapper. Unboxing is the reverse: from wrapper to primitive. When `Integer boxed = age` and `age` is an `int`, the compiler inserts `Integer.valueOf(age)`. On `int again = boxed`, the compiler inserts `boxed.intValue()`. Your line looks short. In the bytecode there is a method call.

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

`valueOf(127) == valueOf(127)` is true. `valueOf(200) == valueOf(200)` is false. Both lines use `==`, which looks at the reference on an `Integer`. 127 is the same object because of the cache. 200 is two different objects. The number is the same both times. The answer of `==` is not the same. That is the full topic of the next numbered section. Take this from here: autobox happens through `valueOf`, so the cache applies to autobox too.

`Integer a = 127; Integer b = 127;` also touches this cache, because the assignment is an autobox. On `Integer a = 200; Integer b = 200;`, `a == b` can be false. A payment amount of 200 is outside this range. Do not match it with `==`. Use `equals`, or unwrap both into `int` and then use `==`. On a primitive, `==` is the number. On a wrapper, `==` is identity.

### 2.2 null unbox crashes

`Integer empty = null` is a reference that points at no object. The moment you put it into an `int`, the compiler writes `empty.intValue()`. A method call on `null` is a `NullPointerException`. This does not stop at compile time, because the type is `Integer` and `null` is a valid value of that type. The fall happens at runtime.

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

`int value = empty` is what falls. The program never reaches `String.valueOf(value)`. The catch catches `NullPointerException` and gives `result` the text `"null unbox"`. That is what is printed. The exception chapter's `try` is here to show a crash we already understand. In real code, check `null` first, and do not put every unbox in a try.

If a database column is NULL, the query returns `Integer`, and you drop it straight into an `int` field, the whole request falls right there. An optional UPI fee, which was never set, can be `null`. A required card fee can be an `int`, because it always exists. Before you unbox an optional thing, write `if (empty == null)`. Only after that, make the `int`.

`null` and `0` are different. `intValue` does not give zero on `null`. It falls. An old habit can think that empty means zero. Java's unbox does not accept that. If you want zero, write it yourself: if null then 0, otherwise `intValue`. Your code should make that decision, not a silent conversion.

A `null` can be added to a list when the type is `Integer`. Later a loop will write `int x = list.get(i)` and fall on the null in the middle. A try outside the loop will stop the whole list. Checking the item and moving on is cleaner. The price of a wrapper is that `null` is possible. That same price is damage without a check.

## 3. Parsing and cache

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: form text "24" ko parseInt se int bana hai.
en: Google Maps parses form text such as "24" into an int. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Parse the form text
subtitle: Like Google Maps parsing form text "24" into an int
nodes: "24" | parseInt | equals
captions: form text | int 24 | safe compare
pill: ok | parsed
step: 2. parseInt turns "24" into 24 | valueOf returns an object and can hit the cache | focus: 1
step: 3. 200 sits outside the cache | == can be false while equals stays true | focus: 2
step: 1. "24" | In "Parse the form text", "24" is the first stop, before parseInt. The note "form text" is what you check on this stop: "24" means form text at this moment. | focus: 0
:::

### 3.1 parseInt and valueOf

:::steps
title: parseInt and valueOf
subtitle: Like a worked trace of parseInt and valueOf
nodes: Integer.parseInt(String) | int | NumberFormatException | "24"
captions: start | check | result | edge
pill: ok | trace
step: 1. Integer.parseInt(String) | If the text is not a number, a arrives, and it is unchecked. | focus: 0
step: 2. int | "ab" does not, as the exception chapter showed with -1. | focus: 1
step: 3. NumberFormatException | does not work either, because a point is not integer format. | focus: 2
step: 4. "24" | Spaces at the front or the back are not welcome either. | focus: 3
:::

`Integer.parseInt(String)` returns a primitive `int`. If the text is not a number, a `NumberFormatException` arrives, and it is unchecked. `"24"` works. `"ab"` does not, as the exception chapter showed with `-1`. `"24.0"` does not work either, because a point is not integer format. Spaces at the front or the back are not welcome either. Trim the form string, then parse it.

`Integer.valueOf(String)` returns an `Integer` object. Inside, it parses and then boxes. `Integer.valueOf(int)` returns an object directly, and the cache path is here. The name is the same, and the parameter is different. That is an overload. The String version is a parse. The int version is a box.

`FormAge` called `parseInt` on the string, then boxed through assignment. You could also have written `Integer.valueOf(typed)` and taken the object directly. Both give the same number when the text is correct. The difference is the return type: `int` from `parseInt`, `Integer` from `valueOf`. If a method asks for a primitive, `parseInt` sits there directly. If a method asks for an object or a collection, `valueOf` sits there directly.

`intValue()` is the method that turns a wrapper into a primitive. Unbox is this call. `doubleValue()` and `longValue()` are useful when the type must change. If you want a `double` from an `Integer`, the method is easy to see. A quiet `(double) boxed` also unboxes and converts. At the start, remember the three names `parseInt`, `valueOf`, and `intValue` as different. Do not call all three "make a number."

Boolean parsing is `Boolean.parseBoolean`. It treats only `"true"` as true, with a little softness on case, and on other text it returns false, not an exception. `Integer.parseInt` is not that soft. It throws on bad text. Do not read both wrappers with one habit. Around a method that gives an exception, think and keep a catch or a validation. Do not swallow `NumberFormatException` with an empty catch.

On a passenger form, the age box often holds the characters `2` and `4`. That is text. `parseInt` is the step that turns `"24"` into the int 24. IRCTC does that when a form field is submitted as text and the booking rule wants a number. The analogy stops there. It is not a claim about IRCTC's private code.

### 3.2 Integer cache from -128 to 127

:::steps
title: Integer cache from -128 to 127
subtitle: Like a worked trace of Integer cache from -128 to 127
nodes: Integer.valueOf | -128 | 127 | valueOf(127)
captions: start | check | result | edge
pill: ok | trace
step: 1. Integer.valueOf | Java can return the same cached objects from Integer.valueOf for values from -128 to 127. | focus: 0
step: 2. -128 | This range is a promise of the language. | focus: 1
step: 3. 127 | is inside it, so two calls are one object and is true. | focus: 2
step: 4. valueOf(127) | Two calls can create two objects, so is false. | focus: 3
:::

Java can return the same cached objects from `Integer.valueOf` for values from `-128` to `127`. This range is a promise of the language. `127` is inside it, so two `valueOf(127)` calls are one object and `==` is true. `200` is outside this range. Two calls can create two objects, so `==` is false. The last two lines of `FormAge` are exactly this: true, then false.

`equals` looks at the number. `Integer.valueOf(200).equals(Integer.valueOf(200))` will be true, even if `==` is false. Match a payment, a fee, and an age on a wrapper with `equals`, or unbox and use `==` on `int`. Leave `==` only when you are asking about identity on purpose. On an everyday number you are not asking about identity.

A larger cache range can exist on some JDK, through a system property. Do not trust that. The promise is from `-128` to `127`, both edges included. Do not treat `128` as the same object the way you treat `127`. `FormAge` chose `200` because it is outside the promise and the output shows false. Your card amount will often be larger than this range too. Do not use an `Integer` line of `200 == 200` as proof that the amounts are different.

`Long.valueOf` also keeps a cache, around that same small range. `Boolean` reuses two objects, `TRUE` and `FALSE`. `Character` caches small codes. The rule is one: `==` on a wrapper is stable only when you know the cache promise. If you do not know it, write `equals`. On a `String`, `==` is also the reference and `equals` is the text. Bring that same habit to `Integer`.

Autobox passes through this cache, because autobox is `valueOf`. `Integer a = 10; Integer b = 10; a == b` can be true, and that line teaches you the wrong lesson. You think `==` is the number. Then the habit breaks on `Integer a = 200`. `FormAge` shows both cases together so the habit does not form. Small demo numbers are often inside 127. Do not see `==` come out true on those and then write production's 200 the same way.

> Remember this: the Integer cache runs from -128 to 127. Outside that range, == can call two wrappers different, even when the number is the same. For a number, use equals.

## Summary

- **1. Why wrappers.** `Integer age = Integer.valueOf(24)` is an object of that same number.
- **2. Boxing.** Autoboxing is the conversion in which the compiler turns a primitive into a wrapper.
- **3. Parsing and cache.** `Integer.parseInt(String)` returns a primitive `int`.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why can `int` not be `null`, and why can `Integer`? Which type is better for an empty age on a form?

:::answer
**Answer:** `int` cannot be `null` because a primitive has no reference. It always holds some number. `Integer` is an object, so its reference can be `null`, which means there is no object. For an empty age on a form, `Integer` is the better type, because a blank and `0` are different facts.

1. `int filled = 24` stores the number `24` in the variable. The print is `24`.
2. `int zero = 0` is a real number too. The third line is `0`. That is different from "the user typed nothing".
3. `Integer blank = null` points at no object. `blank == null` is true. The first line is `true`.
4. `int blank = null` does not compile. A primitive has nowhere to keep null.
5. A NULL database column is this same blank. Bring it home as `Integer`. A required age, one that always exists, can stay an `int`.

Do not make `0` the language of a blank field.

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

**Edges:** One null `Integer` inside a list is one item, size `1`, and the value is null. An empty list has size `0`, and that list is a real object. Unboxing with `int value = blank` throws `NullPointerException` on null. If the code wants zero, write that choice: null becomes `0`, otherwise use the number.
:::

2. Why does `ArrayList<int>` not compile? If you want to keep a number in a list, what type will you write?

:::answer
**Answer:** `ArrayList<int>` does not compile because a type argument has to be a reference type. `int` is a primitive, not a class. To keep a number in a list, write `List<Integer>` or `ArrayList<Integer>`. On `add(24)` the compiler turns `24` into an `Integer`.

1. `List<Integer> ages` is a promise: each value in this list is an `Integer`.
2. `new ArrayList<>()` reads `Integer` from the left side through the diamond.
3. `ages.add(24)` boxes the primitive `24` into an object and stores it at index `0`.
4. `get(0)` returns that object. The print is `24`. The size is `1` because there was one add.
5. Writing `ArrayList<int>` stops the compiler. It does not accept `<int>` as a type argument.

The third line is an empty list. `isEmpty()` is true. A number shows up only after `add`.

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

**Edges:** A list can store null, because `Integer` can be null. Later, `int x = ages.get(i)` throws on that null. One number keeps the size at `1`. A second `add(24)` makes the size `2`, because a list keeps duplicates. A primitive array `int[]` is a different container. It is not this list.
:::

3. Which method does the compiler insert on `Integer boxed = age`? Which method on `int again = boxed`?

:::answer
**Answer:** On `Integer boxed = age` the compiler inserts `Integer.valueOf(age)`. That conversion is autoboxing: primitive to wrapper. On `int again = boxed` the compiler inserts `boxed.intValue()`. That conversion is unboxing: wrapper to primitive.

`age` holds `24`.

1. `int age = 24` is a primitive. The first line is `24`.
2. `Integer.valueOf(24)` builds an object, under the cache rule. `boxed` holds that object.
3. `boxed.intValue()` pulls the primitive `24` back out. The second line is `24`.
4. `Integer shortForm = age` quietly does the same `valueOf`. The source never wrote the method name. The compiler did.
5. `int shortAgain = shortForm` quietly does the same `intValue`. The third line is `24` again.

The number survives. The change is the type, until the wrapper is null.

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

**Edges:** If `boxed` is null, `int again = boxed` throws `NullPointerException`, because `intValue` cannot be called on null. One value `24` can print twice, as it does above. `0` boxes too. `valueOf(0)` does not return null. A blank form and zero stay different.
:::

4. Why does `UnboxTrap` print `"null unbox"`? Does `String.valueOf(value)` run before that crash, or not?

:::answer
**Answer:** `UnboxTrap` prints `"null unbox"` because `int value = empty` tries to turn a null wrapper into a primitive and throws `NullPointerException`. `String.valueOf(value)` does not run before that crash. That line sits after `value` inside `try`, and control has already jumped to `catch`.

1. `Integer empty = null` is a reference with no object.
2. To the compiler, `int value = empty` is `empty.intValue()`.
3. A method call on `null` is a `NullPointerException`. `value` is never set.
4. `String.valueOf(value)` is skipped. The catch sets `result` to `"null unbox"`.
5. The first printed line is that text.
6. `Integer zero = 0` is a real object. `intValue()` returns `0` and `String.valueOf` does run. The second line is `0`.

The crash is on the assignment, not on the print.

```java NullUnboxAnswer.java run
public class NullUnboxAnswer {
    public static void main(String[] args) {
        // unboxing null throws before String.valueOf can run
        Integer empty = null;
        String result;
        try {
            int value = empty;
            result = String.valueOf(value);
        } catch (NullPointerException ex) {
            result = "null unbox";
        }
        System.out.println(result);
        Integer zero = 0;
        System.out.println(String.valueOf(zero.intValue()));
    }
}
```

**Expected output**

```output
null unbox
0
```

**Edges:** An empty catch would be the wrong fix here, because then even `"null unbox"` would disappear. One item, `Integer.valueOf(24)`, unboxes to `24` with no throw. A null sitting in the middle of a list fails on this same line. Split an optional fee with `if (empty == null)` before the unbox.
:::

5. How is the return type of `parseInt` different from `valueOf`? What is built from `"24"` on each?

:::answer
**Answer:** The return type of `parseInt` is the primitive `int`. The return type of `valueOf(String)` is an `Integer` object. On `"24"` both build the number `24`. The difference is the type, not the digits in the print.

1. `"24"` is text. The first character is `2` and the second is `4`. Both are digits.
2. `Integer.parseInt("24")` returns the `int` `24` directly. The first line is `24`.
3. `Integer.valueOf("24")` parses and then boxes, returning an `Integer`. `intValue()` brings back `24`. The second line is `24`.
4. A method that wants a primitive can take `parseInt` directly. A method that wants an object or a list can take `valueOf` directly.
5. `"ab"` has no digits that form an int. `parseInt` throws `NumberFormatException`. The third line is `bad text`.

`valueOf(int)` is a different overload. It does not parse. It boxes. The `String` overload is the one that parses.

```java ParseVersusValueAnswer.java run
public class ParseVersusValueAnswer {
    public static void main(String[] args) {
        // parseInt returns int; valueOf(String) returns Integer
        int primitive = Integer.parseInt("24");
        Integer object = Integer.valueOf("24");
        System.out.println(primitive);
        System.out.println(object.intValue());
        try {
            Integer.parseInt("ab");
            System.out.println("parsed");
        } catch (NumberFormatException ex) {
            System.out.println("bad text");
        }
    }
}
```

**Expected output**

```output
24
24
bad text
```

**Edges:** An empty string `""` and `" 24"` with a space both fail inside `parseInt`. `"24.0"` fails too, because a point is not part of the integer format. One digit `"7"` becomes `7`. `valueOf("ab")` throws the same `NumberFormatException`, even though its return type is different.
:::

6. Why is `valueOf(127) == valueOf(127)` true, and why is `valueOf(200) == valueOf(200)` false?

:::answer
**Answer:** `valueOf(127) == valueOf(127)` is true because `127` sits inside the cache and both calls return that one object. `valueOf(200) == valueOf(200)` is false because `200` sits outside the cache and the two calls can build two objects. On a wrapper, `==` looks at the reference.

The promised cache runs from `-128` through `127`, and both ends are included.

1. `127` is on the edge and still inside. Two `valueOf(127)` calls share the cached object. The first line is `true`.
2. `200` is outside the promise. Two objects, two references. The second line is `false`.
3. `equals` looks at the number. `200` and `200` match. The third line is `true`.
4. `-128` is the inside edge. The fourth line is `true`.
5. `128` is the first value past the promise. The fifth line is `false`.

The last two lines of `FormAge` are the first two lines of this pair: true, then false.

```java IntegerCacheAnswer.java run
public class IntegerCacheAnswer {
    public static void main(String[] args) {
        // the promised cache is -128 through 127
        System.out.println(Integer.valueOf(127) == Integer.valueOf(127));
        System.out.println(Integer.valueOf(200) == Integer.valueOf(200));
        System.out.println(Integer.valueOf(200).equals(Integer.valueOf(200)));
        System.out.println(Integer.valueOf(-128) == Integer.valueOf(-128));
        System.out.println(Integer.valueOf(128) == Integer.valueOf(128));
    }
}
```

**Expected output**

```output
true
false
true
true
false
```

**Edges:** Some JDKs can stretch the cache past `127`. Do not trust that extra range. The promise is `-128` through `127`. One single `valueOf(200)` compared with itself by `==` is true, because both sides are the same reference. The question is two separate calls. `null == null` is true, and that check is not a number comparison.
:::

7. Two card amounts are `Integer` and both are 200. Why is comparing them with `==` a bad idea?

:::answer
**Answer:** Comparing two card amounts that are both `Integer` `200` with `==` is a bad idea because `==` looks at the reference. `200` is outside the cache, so two autoboxes can build two objects and `==` can be false even though the number matches. For the number, use `equals`, or unbox both sides to `int` and then use `==`.

1. `Integer card = 200` is an autobox, which is `Integer.valueOf(200)` inside.
2. `Integer other = 200` is a second call. A second object can appear.
3. `card == other` is false. The first line is `false`. The amounts did not become different. The references did.
4. `card.equals(other)` matches the number `200`. The second line is `true`.
5. `intValue()` pulls a primitive from each side. On a primitive, `==` is the number. The third line is `true`.
6. `127` is cached, so `==` returns true. The fourth line is `true`. That small value teaches the wrong habit. A production amount of `200` then breaks the habit.

A payment amount is often past `127`. Do not teach `==` on that wrapper.

```java EqualsAmountAnswer.java run
public class EqualsAmountAnswer {
    public static void main(String[] args) {
        // 200 is outside the cache, so == can miss equal amounts
        Integer card = 200;
        Integer other = 200;
        System.out.println(card == other);
        System.out.println(card.equals(other));
        System.out.println(card.intValue() == other.intValue());
        System.out.println(Integer.valueOf(127) == Integer.valueOf(127));
    }
}
```

**Expected output**

```output
false
true
true
true
```

**Edges:** If both variables hold one shared object, `==` becomes true because of identity, not because it suddenly reads the number. Do not call `equals` on a null amount. Check null first. One amount of `200` and another of `201` make `equals` false, and that false is the real number result. The cached `127` is not reliable proof for this question.
:::

## Assignment

Write `AgeCheck.java`. Keep three `String` variables: `"18"`, `"ab"`, and `"127"`. Try `Integer.parseInt` on each. Put correct text into an `ArrayList<Integer>`. If `ArrayList` still feels new, three `Integer` variables will also run, but if the assignment wording needs a list, write `import java.util.ArrayList` and `import java.util.List`. On bad text, do not swallow the exception. Increase a counter named `bad`, and move on.

At the end, make two `Integer` values with `valueOf(200)` and compare them with `equals`, then print the result. Also compare with `==`, so the cache trap shows up in your run. The print should make it clear that `equals` is true. Do not write the later code as if the `==` result were true.

Parse one UPI amount from the string `"200"` and keep it in an `int`. Keep the card fee in an `Integer`, value 10. When you add the two, unbox the fee only when it is not null. If it is null, do not build the sum, and print one line `missing fee`.

Rules:

- Do not make a business decision about two `Integer` values with `==`.
- Do not put `parseInt`'s `NumberFormatException` in an empty catch. There should be a counter or a message.
- Do not drop a null `Integer` straight into an `int`.
- The full file's solution is not here. The cases are above.
- The program should compile. `"ab"` should not crash the whole run.

## Q&A

:::qa
How is a wrapper class different from a primitive?
---
A primitive is a direct value. `int`, `double`, and `boolean` cannot be null and they have no methods. A wrapper is the object of that value. `Integer` is the object of `int`, `Character` is the object of `char`, and `Boolean` is the object of `boolean`. An object can be null, and it has methods such as `equals`, `intValue`, and the static `parseInt`.

These classes are available automatically in `java.lang`. You do not write an import. A generic and a collection do not hold a primitive, so you write `ArrayList<Integer>`, not `ArrayList<int>`. A wrapper is the ticket that lets a number sit in an object API.
:::

:::qa
What do autoboxing and unboxing do?
---
Autoboxing turns a primitive into a wrapper. Behind `Integer boxed = age` is `Integer.valueOf(age)`. Unboxing turns a wrapper into a primitive. Behind `int again = boxed` is `boxed.intValue()`. In `FormAge`, the print after both is still 24.

This conversion falls when the wrapper is null. `int value = empty` ends up calling `intValue` on null, and a `NullPointerException` arrives. `UnboxTrap` catches that crash and prints `null unbox`. Check an optional fee or an empty age for null first, then unbox.
:::

:::qa
What is the difference between parseInt and valueOf?
---
`Integer.parseInt("24")` returns the primitive 24. If the text is bad, a `NumberFormatException` arrives. `Integer.valueOf("24")` returns an `Integer` object. `Integer.valueOf(24)` also returns an object, and it uses the cache from `-128` to `127`. The name is one, and the parameter says whether a parse or a box is happening.

A method that asks for `int` can be given `parseInt` directly. A collection that asks for `Integer` can be given `valueOf` directly. `FormAge` parses and then boxes through assignment. Both paths give the same number on correct text. The return type is different, so the next step is different.
:::

:::qa
How does the Integer cache fool ==?
---
`valueOf` can give the same cached object from `-128` to `127`. In `FormAge`, `valueOf(127) == valueOf(127)` is true, because both references point at one object. `valueOf(200) == valueOf(200)` is false, because 200 is outside that promise and two different objects can be created. The number is the same, and `==` is false.

`equals` calls 200 and 200 true. Match an amount, a fee, and an age with `equals`, or unwrap them into `int` and compare. The cache can be larger on some JDK. Do not rely on that. The promise is only from `-128` to `127`. A card's 200 is not inside that promise.
:::

:::qa
What happens when null is placed into an int?
---
The compiler writes an unbox, which means `intValue()`. That call on `null` is a `NullPointerException`. `UnboxTrap` does this inside the try, and the catch keeps `null unbox`. The `String.valueOf` line never runs, because the fall happens before it.

`null` is not zero. Unbox does not fill in zero. A NULL column from a database arrives in an `Integer` and falls when it is dropped straight into an `int` field. Write a check. If it is null, show a message, such as missing fee. If there is a value, then make the `int`. Wrapping every unbox in try-catch hides the nulls you should see.
:::

:::qa
Why should payment amounts not be matched with == on Integer?
---
`==` looks at two `Integer` references, not at their number, unless the cache has made them one object. Small demo values sit inside 127, so `==` shows true and builds a habit. On 200 that same habit returns false. The last line of `FormAge` is that false.

Whether a UPI amount and a card amount are equal is a question for `equals`, or a question for a primitive `int`. Unwrap both into `int` and use `==`, or call `equals`. A reference compare can reject a correct payment. Do not turn the cache into a business rule.
:::
