---
title: Strings
slug: strings
section: java-core
description: String methods, equals versus ==, immutability, and StringBuilder.
tags: [string, equals, stringbuilder]
---

## Why it matters

`String` holds text, and it sits outside the primitive types. It is a class. The variable holds a reference to that object. A literal in double quotes, such as `"Abhishek"`, builds a `String` object. Single quotes belong only to `char`. `"A"` and `'A'` are two different values.

This chapter answers three questions. Why is a `String` immutable, and why does `trim` leave the old text untouched? Why do `equals` and `==` ask different questions? Why is `+` expensive inside a loop, and how does `StringBuilder` avoid that copy?

The examples clean a name, then compare two separate objects, then join the name of a city. Both files are complete. The output sits below. Call the methods, then ask: did the old variable change, or did a new object appear?

In backend work, a name, an email, and a city arrive as a `String` on every request. Compare an email with `==` and it will look right some of the time and wrong at other times. `equals` looks at the letters. This chapter puts that difference in your hands, so a login check can be trusted.

## Definition

A String is an object that holds text. It is immutable: a method such as toUpperCase returns a new String and leaves the old one unchanged. == compares references, not the characters. equals compares the characters. StringBuilder is the mutable buffer you use when you are assembling a lot of text in a loop.

## Example

Brute force builds a long text with + inside a loop. Each + copies the text so far into a new String. The better and optimal tool for that loop is StringBuilder, which appends into one buffer. For a single comparison, the optimal check is equals, not ==. == is the brute mistake that passes only when both variables point at the same object.

#### 1.1 Immutability

Immutable means this: after the object is built, the letters inside it stay as they are. `trim`, `toLowerCase`, and `substring` leave the old `String` unedited. They return a new `String`. You keep the new reference. The old reference still points at the old object.

#### 1.2 Useful methods

`substring(0, 0)` gives an empty string. `substring(0, 8)` gives the whole `"Abhishek"`, because the end is allowed to equal the length. `substring(0, 9)` crashes with `StringIndexOutOfBoundsException`. Stay inside the length. The crashing call is absent from this chapter's program.

```java UserName.java run
public class UserName {
    public static void main(String[] args) {
        // trim removes spaces on both sides
        String raw = "  Abhishek  ";
        String clean = raw.trim();
        System.out.println(clean);
        System.out.println(clean.length());
        System.out.println(clean.toLowerCase());
        System.out.println(clean.substring(0, 3));
    }
}
```

**Expected output**

```output
Abhishek
8
abhishek
Abh
```

Zomato trims a dish name and keep the raw text for a log. The clean name is a new object. The raw name still has its spaces. Store the return value, or the cleanup disappears.

### 2. Comparing text

Two names can look the same. The question is whether you are comparing letters, or whether both variables point at one object. In Java those are two different tools.

#### 2.1 equals

`equals` is a method. `String` uses it to compare letters. Same characters, same order, and same length give `true`. One different letter gives `false`. Case matters too. `"Java".equals("java")` is false. When you want to ignore case, take a new string from `toLowerCase()` first, then call `equals`.

Keep `equals` apart from `=`. `=` assigns. `equals` asks a question and gives a `boolean`. An `if` condition needs that `boolean`. A name check, a city check, and a code check all go through `equals`.

#### 2.2 The == trap

```text
String a = new String("java");
String b = new String("java");
boolean sameObject = a == b;
boolean sameLetters = a.equals(b);
```

`sameObject` stays false. `sameLetters` stays true. The program prints both of those lines, and it also runs a `StringBuilder`. The builder belongs to the next section. The file arrives there, once the reason for `append` is clear.

> Remember this: when you compare text, use `equals`. `==` asks whether the reference points at the same object.

Zomato compares a typed dish name with a stored dish name by letters. Two boxes can hold `"java"` and still be two objects. `equals` answers the letter question. `==` answers the "one object" question. A menu check wants the letters.

### 3. Building text

Joining a name, joining a path, and joining a log line are everyday work. In a small place, `+` is fine. Inside a loop, that same `+` lines up a series of new objects.

#### 3.1 Why + in a loop is costly

A `String` is immutable, so `line + i` leaves the old `line` at its old length. It builds a new `String`. Every old letter is copied into the new object, and then the new piece is copied too. The old object is left behind.

```text
String line = "";
for (int i = 0; i < 1000; i++) {
    line = line + i;
}
```

This is a sketch. The chapter keeps it out of a runnable file. Each `+` is a new `String`. `line` points at the new object every time. The old objects later become garbage. The result is correct. The path is expensive.

#### 3.2 StringBuilder

The comparison program shows both ideas together. First two `String` objects, `==` false, `equals` true. Then the city name from the builder.

```java CompareNames.java run
public class CompareNames {
    public static void main(String[] args) {
        // two objects, same letters, different references
        String a = new String("java");
        String b = new String("java");
        System.out.println(a == b);
        System.out.println(a.equals(b));
        StringBuilder city = new StringBuilder("Ben");
        city.append("galuru");
        System.out.println(city);
    }
}
```

**Expected output**

```output
false
true
Bengaluru
```

`false` is the reference's answer. `true` is the letters' answer. `Bengaluru` is the builder's buffer. Three lines are three questions. Keep them as three results.

Zomato grows a dish line in one buffer: a short start, then `append` for the rest. A loop that uses `+` would copy the whole line on every pass. The builder changes one buffer. Call `toString()` once when a real `String` is required.

## Dry run

UserName prints Abhishek. That is the text after the method the file calls, such as trim or a case change. Compare the variable before the call and the value that is printed. CompareNames prints false. The characters did not match, or the code used a comparison that does not look at characters. Read which method produced false before you change it.

## Common mistakes

- Comparing text with == and calling it equal because it worked once in a pool.
- Expecting toUpperCase to change the original variable. You must use the returned String.
- Calling a method on a null String. That throws NullPointerException.
- Building a big report with + in a loop and wondering why it is slow.

## Summary

- **1. String is an object.** When the type is a class, the value does not sit directly in the box.
- **2. Comparing text.** The question is whether you are comparing letters, or whether both variables point at one object.
- **3. Building text.** Joining a name, joining a path, and joining a log line are everyday work.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** `trim` on `""` still returns blank text. A string of only spaces becomes `""` after `trim`. A space in the middle, as in `"Abhi shek"`, stays. `trim()` on `null` throws `NullPointerException`. Two calls can make two new results while the original `raw` stays one object.

## Practice

1. Call `raw.trim()` and then print `raw`. Why do the spaces remain? Where did the result go?

:::answer
**Answer:** The spaces stay on `raw` because `trim` does not edit the old text. The result is a new String, and that call never stored it in a variable. 1. `raw` holds `" Abhishek "`. There are two spaces on each side.

```java StrTrimAnswer.java run
public class StrTrimAnswer {
    public static void main(String[] args) {
        // trim returns a new String; raw still points at the old text
        String raw = "  Abhishek  ";
        raw.trim();
        System.out.println(raw);
        String clean = raw.trim();
        System.out.println(clean);
    }
}
```

**Expected output**

```output
  Abhishek  
Abhishek
```
:::

2. On `"Abhishek"`, why is `substring(0, 3)` equal to `"Abh"`? Why is index `3` left out?

:::answer
**Answer:** On `"Abhishek"`, `substring(0, 3)` is `"Abh"` because the end index `3` is not inside the range. The indexes that are copied are `0`, `1`, and `2`: `A`, `b`, and `h`. 1. Characters are counted from zero.

```java StrSubAnswer.java run
public class StrSubAnswer {
    public static void main(String[] args) {
        // end index 3 is excluded, so only indexes 0, 1, and 2 are copied
        String name = "Abhishek";
        System.out.println(name.substring(0, 3));
        System.out.println(name.charAt(3));
    }
}
```

**Expected output**

```output
Abh
i
```
:::

3. `length()` wants parentheses, and an array's `length` leaves them off. What is the difference?

:::answer
**Answer:** `length()` needs parentheses because it is a method on a String. An array's `length` is a field, so `steps.length` is written without parentheses. 1. A method call means: ask the object to do work and return a result. `"Abhishek".length()` counts eight characters and returns `8`. 2.

```java StrLenAnswer.java run
public class StrLenAnswer {
    public static void main(String[] args) {
        // length() is a method on the String; length on an array is a field
        String name = "Abhishek";
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        System.out.println(name.length());
        System.out.println(steps.length);
    }
}
```

**Expected output**

```output
8
7
```
:::

## Interview Q&A

:::qa
What does it mean for a String to be immutable?
---
Immutable means the letters inside the object stay as they were. `trim` and `toLowerCase` leave the old `String` unedited. They return a new `String`. Save the new reference and you have the new text. The old variable still shows the old text. Java does this because many variables can share one `String` object.
:::

:::qa
Why does substring(0, 3) give "Abh"?
---
The start index of `substring` is inside the range, and the end index is outside it. Start at `0` and stop before `3`, and the indexes are `0`, `1`, and `2`. In `"Abhishek"` those are `A`, `b`, and `h`. `i` sits at index `3`, so this call leaves it out.
:::

:::qa
Why are equals and == different on text?
---
`equals` compares letters. In this method, `String` looks at the characters, the order, and the length. The same text gives `true`. `==` compares references on objects. Both variables point at one object, and the result is `true`. Separate objects with the same letters keep `==` false, and `equals` stays true.
:::

:::qa
What is the right light way to understand the string pool?
---
The JVM can keep the literal `"java"` in a pool, so the same text does not have to become a new object the second time. Two variables that take the same literal without `new` can make `==` true. That is sharing of storage. Letter equality is a separate question, and `equals` is what answers it.
:::

:::qa
Why is + costly inside a loop?
---
Every `+` builds a new `String`, because the old `String` cannot change. The new object copies every old letter, then the new piece. The next pass of the loop copies again. As the passes grow, the copying grows. Joining two or three pieces keeps this cost small. `first + " " + last` is fine.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Strings](https://docs.oracle.com/javase/tutorial/java/data/strings.html)
2. [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html)
3. [StringBuilder](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/StringBuilder.html)
4. [Comparing strings](https://docs.oracle.com/javase/tutorial/java/data/comparestrings.html)
5. [Characters](https://docs.oracle.com/javase/tutorial/java/data/characters.html)
6. [Numbers and strings](https://docs.oracle.com/javase/tutorial/java/data/index.html)
