---
title: Strings
slug: strings
section: java-core
description: String methods, equals versus ==, immutability, and StringBuilder.
tags: [string, equals, stringbuilder]
---

## Introduction

`String` holds text, and it sits outside the primitive types. It is a class. The variable holds a reference to that object. A literal in double quotes, such as `"Abhishek"`, builds a `String` object. Single quotes belong only to `char`. `"A"` and `'A'` are two different values.

This chapter answers three questions. Why is a `String` immutable, and why does `trim` leave the old text untouched? Why do `equals` and `==` ask different questions? Why is `+` expensive inside a loop, and how does `StringBuilder` avoid that copy?

The examples clean a name, then compare two separate objects, then join the name of a city. Both files are complete. The output sits below. Call the methods, then ask: did the old variable change, or did a new object appear?

In backend work, a name, an email, and a city arrive as a `String` on every request. Compare an email with `==` and it will look right some of the time and wrong at other times. `equals` looks at the letters. This chapter puts that difference in your hands, so a login check can be trusted.

## 1. String is an object

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: dish name trim karke naya text bana hai, purana naam chhedhe bina.
en: Swiggy trims a dish name into new text and leave the old name as it was. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Clean a dish name
subtitle: Like Swiggy trimming the edges of a dish name
nodes: Raw name | trim | Clean name
captions: extra spaces | new object | letters only
pill: ok | name clean
step: 1. Old object | The name with spaces stays as it was | focus: 0
step: 2. New object | trim returns a new String | focus: 1
step: 3. Clean name | In "Clean a dish name", Clean name is the last stop, after trim. The note "letters only" is what you check on this stop: Clean name means letters only at this moment. | focus: 2
:::

When the type is a class, the value does not sit directly in the box. The box holds a reference. The reference says where the object is. Two variables can point at one object. Two variables can also point at two separate objects that hold the same letters. That difference will matter later for `==`.

### 1.1 Immutability

:::steps
title: Immutability
subtitle: Like a worked trace of Immutability
nodes: trim | toLowerCase | substring | String
captions: start | check | result | edge
pill: ok | trace
step: 1. trim | Immutable means this: after the object is built, the letters inside it stay as they are. | focus: 0
step: 2. toLowerCase | trim, toLowerCase, and substring leave the old String unedited. | focus: 1
step: 3. substring | You keep the new reference. | focus: 2
step: 4. String | The old reference still points at the old object. | focus: 3
:::

Immutable means this: after the object is built, the letters inside it stay as they are. `trim`, `toLowerCase`, and `substring` leave the old `String` unedited. They return a new `String`. You keep the new reference. The old reference still points at the old object.

That is why `raw.trim()` followed by a print of `raw` still shows the spaces. You never stored the result of `trim` in a variable. A new object was built, and then it was lost, because no reference held it. The right line is `String clean = raw.trim();`. `raw` is still `"  Abhishek  "`. `clean` is a new object, `"Abhishek"`.

Java keeps `String` immutable because many references can share one object. If some method changed the letters in the middle, that change would show up everywhere, including in code that never asked for it. Build a new object and the old references stay safe. The same reason makes a pool possible. The next section looks at the pool lightly. For now this is enough: when a method seems to "change" text, what you actually received is new text.

A `String` can also be `null`. Call `trim()` on `null` and a `NullPointerException` arrives, because the reference points at no object. The empty string `""` is a different value. Its length is `0`, and `trim()` can return a new object of that same empty text. An empty form input is often `""`. A missing value is often `null`.

### 1.2 Useful methods

`trim()` removes spaces on both sides. It leaves a space in the middle alone. `"  Abhishek  "` becomes `"Abhishek"`. On `"Abhi shek"` the space in the middle stays. Only the edges are cleaned. Since Java 11 there is also `strip()`, which removes Unicode spaces as well. This program uses `trim`. Learn that one.

`length()` is a method, so it has parentheses. On an array, `length` was a field. On a `String`, it is a method. `"Abhishek"` has `8` characters. The indexes run from `0` through `7`. A space counts only when it is inside the string. The spaces are already gone from `clean`, so the length is `8`, and `12` would count the spaces that are no longer there.

`toLowerCase()` gives a new string whose letters are lowercase. `"Abhishek"` becomes `"abhishek"`. `clean` itself keeps its capitals, because the method never edited it. The program prints the return value straight away. It keeps no separate variable for that lowercase text. After the print, that new object is also dropped. `clean` is still the same text.

`substring(0, 3)` starts at index `0` and stops before index `3`. The end index is exclusive. So the characters at `0`, `1`, and `2` arrive: `A`, `b`, `h`. The result is `"Abh"`. `"Abhi"` would include `i`, and `i` sits at index `3`, which is outside this range. This rule returns again and again. The start is inside. The end is outside.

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

The first line is the trimmed text, with the quotes left off the output. The second line is the method `length()`. The third line is a new lowercase string. The fourth line is three characters, with the end index left out. `raw` was never printed. Print it and the spaces on the edges would show.

Zomato trims a dish name and keep the raw text for a log. The clean name is a new object. The raw name still has its spaces. Store the return value, or the cleanup disappears.

## 2. Comparing text

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: do dish names ko letters se compare karta hai, yeh dekhe bina ki dono ek hi object hain.
en: Netflix compares two dish names by their letters, not by whether both boxes point at one object. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Letters or the same object
subtitle: Like Netflix matching two dish names with equals
nodes: Dish one | Dish two | Letter match
captions: new object | new object | equals
pill: ok | same letters
step: 1. == asks one question | Do both boxes point at one object | focus: 0
step: 2. equals asks another | Same letters give true | focus: 1
step: 3. Letter match | In "Letters or the same object", Letter match is the last stop, after Dish two. The note "equals" is what you check on this stop: Letter match means equals at this moment. | focus: 2
:::

Two names can look the same. The question is whether you are comparing letters, or whether both variables point at one object. In Java those are two different tools.

### 2.1 equals

:::steps
title: equals
subtitle: Like a worked trace of equals
nodes: equals | String | true | false
captions: start | check | result | edge
pill: ok | trace
step: 1. equals | uses it to compare letters. | focus: 0
step: 2. String | Same characters, same order, and same length give true. | focus: 1
step: 3. true | One different letter gives false. | focus: 2
step: 4. false | When you want to ignore case, take a new string from toLowerCase() first, then call equals. | focus: 3
:::

`equals` is a method. `String` uses it to compare letters. Same characters, same order, and same length give `true`. One different letter gives `false`. Case matters too. `"Java".equals("java")` is false. When you want to ignore case, take a new string from `toLowerCase()` first, then call `equals`.

`a.equals(b)` is fine when `a` is not null. When `a` is `null`, the method call throws `NullPointerException`, because no method runs on `null`. The reverse order is safe when one side is a literal: `"java".equals(a)`. The literal's object is never null. When `a` is null, `equals` returns false, and it returns that false without a crash. Use that order on form input.

Keep `equals` apart from `=`. `=` assigns. `equals` asks a question and gives a `boolean`. An `if` condition needs that `boolean`. A name check, a city check, and a code check all go through `equals`.

### 2.2 The == trap

`==` compares references when both sides are objects. The question is: do both variables point at one object? `==` leaves the letter question alone. `new String("java")` builds a new object every time. `a` and `b` have the same letters, and the objects are separate. `a == b` is therefore `false`. `a.equals(b)` is `true`.

The idea of a pool arrives here, lightly. When you write `String x = "java";` without `new`, Java can keep that literal in a pool. Write the same literal a second time and you may receive the same object, and `==` may be true. That is a scheme for saving memory. It is outside your comparison rule. `new` breaks the pool's sharing, which is why `==` is false in this program. In an interview, one line is enough: the pool can share the same literal. In code, write `equals` for text. Leave the pool out of the decision.

```text
String a = new String("java");
String b = new String("java");
boolean sameObject = a == b;
boolean sameLetters = a.equals(b);
```

`sameObject` stays false. `sameLetters` stays true. The program prints both of those lines, and it also runs a `StringBuilder`. The builder belongs to the next section. The file arrives there, once the reason for `append` is clear.

> Remember this: when you compare text, use `equals`. `==` asks whether the reference points at the same object.

Zomato compares a typed dish name with a stored dish name by letters. Two boxes can hold `"java"` and still be two objects. `equals` answers the letter question. `==` answers the "one object" question. A menu check wants the letters.

## 3. Building text

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: kitchen line dish ke tukde ek StringBuilder buffer mein jod hai.
en: IRCTC joins pieces of a dish line in one StringBuilder buffer. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Join the dish line
subtitle: Like IRCTC joining name pieces in one buffer
nodes: Start text | append | Full line
captions: Ben | buffer grows | Bengaluru
pill: ok | line built
step: 1. Plus in a loop | Each join copies into a new String | focus: 0
step: 2. Builder | append keeps the letters in the same buffer | focus: 1
step: 3. Full line | In "Join the dish line", Full line is the last stop, after append. The note "Bengaluru" is what you check on this stop: Full line means Bengaluru at this moment. | focus: 2
:::

Joining a name, joining a path, and joining a log line are everyday work. In a small place, `+` is fine. Inside a loop, that same `+` lines up a series of new objects.

### 3.1 Why + in a loop is costly

:::steps
title: Why + in a loop is costly
subtitle: Like a worked trace of Why + in a loop is costly
nodes: String | line + i | line | first + " " + last
captions: start | check | result | edge
pill: ok | trace
step: 1. String | A is immutable, so leaves the old at its old length. | focus: 0
step: 2. line + i | Every old letter is copied into the new object, and then the new piece is copied too. | focus: 1
step: 3. line | The old object is left behind. | focus: 2
step: 4. first + " " + last | Three pieces, a few small objects, and the work is done. | focus: 3
:::

A `String` is immutable, so `line + i` leaves the old `line` at its old length. It builds a new `String`. Every old letter is copied into the new object, and then the new piece is copied too. The old object is left behind.

Writing `first + " " + last` once is fine. Three pieces, a few small objects, and the work is done. Inside a loop the same thing happens on every pass. First 1 character is copied, then 2, then 3, and so on. As the passes grow, the copying grows. At a thousand passes that copy happens again and again. The program will give the right result, and it will do needless work. A small file hides this. Build a large report inside a request and it shows up.

```text
String line = "";
for (int i = 0; i < 1000; i++) {
    line = line + i;
}
```

This is a sketch. The chapter keeps it out of a runnable file. Each `+` is a new `String`. `line` points at the new object every time. The old objects later become garbage. The result is correct. The path is expensive.

### 3.2 StringBuilder

:::steps
title: StringBuilder
subtitle: Like a worked trace of StringBuilder
nodes: StringBuilder | append | String | "Ben"
captions: start | check | result | edge
pill: ok | trace
step: 1. StringBuilder | joins letters into that same builder. | focus: 0
step: 2. append | Each join skips the full copy of the old text into a new String. | focus: 1
step: 3. String | In the city program the builder starts as "Ben". | focus: 2
step: 4. "Ben" | puts the remaining letters into that same buffer. | focus: 3
:::

`StringBuilder` is mutable. Its buffer can change. `append` joins letters into that same builder. Each join skips the full copy of the old text into a new `String`. In the city program the builder starts as `"Ben"`. `append("galuru")` puts the remaining letters into that same buffer. The print shows `Bengaluru`.

When `println` prints a builder, it takes the builder's text. You do not have to write `toString()` yourself in the middle, unless you want a `String` variable. `String done = city.toString();` builds one `String` there, once. It does that once, and it skips the per-pass copy of the loop.

`append` also returns the builder's reference, so a chain can run: `city.append("ga").append("luru")`. The program uses no chain. One `append`, then a print. That is easier to read. The builder itself changed. The starting content `"Ben"` is no longer a separate object you can see on its own. A `String` would have kept `"Ben"` safe and built a new object. That is the difference.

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

## Summary

- **1. String is an object.** When the type is a class, the value does not sit directly in the box.
- **2. Comparing text.** The question is whether you are comparing letters, or whether both variables point at one object.
- **3. Building text.** Joining a name, joining a path, and joining a log line are everyday work.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Call `raw.trim()` and then print `raw`. Why do the spaces remain? Where did the result go?

:::answer
**Answer:** The spaces stay on `raw` because `trim` does not edit the old text. The result is a new String, and that call never stored it in a variable.

1. `raw` holds `"  Abhishek  "`. There are two spaces on each side. Immutable means the letters inside an object do not change after it is built.
2. `raw.trim()` builds a new String, `"Abhishek"`. The old object stays as it was.
3. A bare call does not change the reference in `raw`. A reference is the object a variable points at. `raw` still points at the old object, so the print still shows the spaces.
4. `String clean = raw.trim();` keeps the new reference. Printing `clean` shows no side spaces. `raw` still has them.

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

**Edges:** `trim` on `""` still returns blank text. A string of only spaces becomes `""` after `trim`. A space in the middle, as in `"Abhi shek"`, stays. `trim()` on `null` throws `NullPointerException`. Two calls can make two new results while the original `raw` stays one object.
:::

2. On `"Abhishek"`, why is `substring(0, 3)` equal to `"Abh"`? Why is index `3` left out?

:::answer
**Answer:** On `"Abhishek"`, `substring(0, 3)` is `"Abh"` because the end index `3` is not inside the range. The indexes that are copied are `0`, `1`, and `2`: `A`, `b`, and `h`.

1. Characters are counted from zero. `A` is index `0`, `b` is `1`, `h` is `2`, and `i` is `3`.
2. In `substring`, the start is included and the end is excluded. An exclusive end means the end index is not copied. The copy stops before it.
3. Index `3` holds `i`, so the result is not `"Abhi"`. The result is the three-character String `"Abh"`.
4. `charAt(3)` shows `i` on its own. That character was left out of this range. It was not deleted from the name.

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

**Edges:** `substring(0, 0)` returns an empty string. `substring(0, 8)` returns the whole `"Abhishek"`, because the end may equal the length. `substring(0, 9)` throws `StringIndexOutOfBoundsException`. On a one-character string `"A"`, `substring(0, 1)` is `"A"` and `substring(0, 2)` crashes. `substring` on `null` crashes.
:::

3. `length()` wants parentheses, and an array's `length` leaves them off. What is the difference?

:::answer
**Answer:** `length()` needs parentheses because it is a method on a String. An array's `length` is a field, so `steps.length` is written without parentheses.

1. A method call means: ask the object to do work and return a result. `"Abhishek".length()` counts eight characters and returns `8`.
2. A field means: read a number stored on the object. The `length` field of a seven-step array is `7`.
3. `name.length` does not compile, because a String has no field by that name. `steps.length()` does not compile, because an array has no method by that name.
4. Both report a length. One is a call, and the other is a direct read.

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

**Edges:** `length()` on `""` is `0`. On one character `"A"`, `length()` is `1`. A space counts, so `"  Abhishek  "` has length `12`, not `8`. `length()` on `null` crashes. An empty array's field is `0`, still with no parentheses.
:::

4. Build `new String("java")` twice. Why is `==` false, and why is `equals` true?

:::answer
**Answer:** Building `new String("java")` twice makes two different objects, so `==` is false. The letters match, so `equals` is true.

1. `new` builds a fresh object on the heap each time. `a` is one object and `b` is another. A reference comparison asks: do both variables point at one object?
2. `a == b` asks that question. The objects differ, so the result is false.
3. `equals` looks at the letters, their order, and the length. Both sides are `j`, `a`, `v`, `a`, with length `4`, so the result is true.
4. Decide text with `equals`. `==` only asks "same object?".

```java StrEqAnswer.java run
public class StrEqAnswer {
    public static void main(String[] args) {
        // new builds a fresh object each time, so the references differ
        String a = new String("java");
        String b = new String("java");
        System.out.println(a == b);
        System.out.println(a.equals(b));
    }
}
```

**Expected output**

```output
false
true
```

**Edges:** `new String("")` twice can still make `==` false and `equals` true. If the receiver is `null`, `a.equals(b)` crashes. `"java".equals(null)` returns false and does not crash. A different case, `"Java"` and `"java"`, makes `equals` false. Matching letters on two objects do not make `==` true.
:::

5. Why should the string pool stay out of your comparison rule?

:::answer
**Answer:** The string pool should not be your comparison rule, because `==` can be true for one shared literal and false after `new`. The letter check is `equals`, not the pool.

1. The pool means the JVM may share one object for the same literal text, so a second use does not build another object.
2. `String x = "java"` and `String y = "java"`, written without `new`, often point at that one pooled object, so `x == y` can be true.
3. `String z = new String("java")` deliberately builds a separate object. The letters match, `x == z` is false, and `x.equals(z)` is true.
4. A login or city check that depends on `==` will pass on some runs and fail on others. Keep the rule as `equals`.

```java StrPoolAnswer.java run
public class StrPoolAnswer {
    public static void main(String[] args) {
        // the same literal may share one object; new refuses that share
        String x = "java";
        String y = "java";
        String z = new String("java");
        System.out.println(x == y);
        System.out.println(x == z);
        System.out.println(x.equals(z));
    }
}
```

**Expected output**

```output
true
false
true
```

**Edges:** The empty literal `""` may also be shared, and the text check is still `equals`. `new String("java")` twice is always two objects. `==` is true for two `null` references, and that says nothing about letters. Two different literals, `"java"` and `"Java"`, stay apart in the pool, and `equals` is false.
:::

6. Why does `line = line + i` inside a loop build a new object on every pass?

:::answer
**Answer:** `line = line + i` builds a new object on every pass because a String is immutable. `+` copies the old letters into a new String. It does not stretch the old `line`.

1. `line` starts as `""`. On the first pass `i` is `0`. `"" + 0` builds a new String `"0"`. The old `""` and the new `"0"` are different objects, so `==` is false.
2. On the second pass the old `"0"` is copied and `1` is added. The new object is `"01"`. The old `"0"` is left behind.
3. On the third pass `"01"` is copied into `"012"`. Each time, `line` stores a new reference.
4. Three small passes are enough to see it. A thousand passes repeat that copy as `1 + 2 + 3 + ...` characters.

```java StrPlusAnswer.java run
public class StrPlusAnswer {
    public static void main(String[] args) {
        // each + copies the old letters into a brand new String
        String line = "";
        for (int i = 0; i < 3; i++) {
            String before = line;
            line = line + i;
            System.out.println(before == line);
            System.out.println(line);
        }
    }
}
```

**Expected output**

```output
false
0
false
01
false
012
```

**Time and space:** Joining `n` pieces is `O(n^2)` time, because each new String copies every earlier letter again. The final String takes `O(n)` space. The old objects in the middle become garbage later.

**Edges:** Zero passes leave `line` as `""`, with no join. One pass builds a single new String. If `line` is `null`, `null + i` joins the word `null` and does not crash, so the result can look like `"null0"`. The same digit twice is copied twice, and the first object is still not edited.
:::

7. How is `StringBuilder` mutable, and why does `append` leave the old `String` unedited?

:::answer
**Answer:** A `StringBuilder` is mutable because its buffer can change. `append` adds letters into that same buffer. The old `String` is a separate object, so it is not edited.

1. Mutable means the data inside the object can change later. A `String` does not work that way. A `StringBuilder` does.
2. `start` is `"Ben"`, a String. The builder keeps a copy of that text in its buffer. A buffer is the place where the builder stores letters.
3. `append("galuru")` adds those letters at the end of the buffer. It does not copy all of `"Ben"` into a new String on every add.
4. Printing `start` still shows `Ben`. Printing the builder shows `Bengaluru`. They are two different objects.

```java StrBuildAnswer.java run
public class StrBuildAnswer {
    public static void main(String[] args) {
        // append edits the builder buffer and leaves the old String alone
        String start = "Ben";
        StringBuilder city = new StringBuilder(start);
        city.append("galuru");
        System.out.println(start);
        System.out.println(city);
    }
}
```

**Expected output**

```output
Ben
Bengaluru
```

**Edges:** `append("Ben")` on an empty builder stores only those letters. Appending one character still changes that same buffer. Appending a `null` String inserts the word `null`. Appending `"ga"` twice shows `"ga"` twice in the buffer. If the builder itself is `null`, `append` crashes.
:::

## Assignment

Write `Platform.java`. Keep a `String raw` whose value is `"  Majestic "`, with spaces on the edges. Store the result of `trim` in `clean`. Print `clean`, then print `clean.length()`, then print `substring(0, 3)`.

Then build a second object with `new String("majestic")`. Print `clean.toLowerCase().equals(...)`. After that, print `==` between that same lowercase text and the second object. The letters should match. The object should be a different object.

At the end, start a `StringBuilder` from `"Maje"` and append `"stic Station"`. Print the builder.

On these steps the output should have this shape:

```text
Majestic
8
Maj
true
false
Majestic Station
```

Rules:

- Store the result of `trim` in a variable. A bare call followed by a print of `raw` shows the old spaces.
- Compare text with `equals`. Show `==` on a separate line, so the file itself shows the difference.
- The end index of `substring` is exclusive. `3` means three characters.
- Write the file yourself, then match the output. The solution is the output shape, and the code is yours to write.

Bonus: set `clean` to `null` and try the reversed `equals` order, only in your notebook. `"majestic".equals(clean)` will not crash. `clean.equals(...)` will. Leave the null crash out of the runnable file.

## Q&A

:::qa
What does it mean for a String to be immutable?
---
Immutable means the letters inside the object stay as they were. `trim` and `toLowerCase` leave the old `String` unedited. They return a new `String`. Save the new reference and you have the new text. The old variable still shows the old text.

Java does this because many variables can share one `String` object. Let one method change a letter in the middle and everyone else would see that change. Build a new object and the old references stay safe. That is why the method's result has to be assigned.
:::

:::qa
Why does substring(0, 3) give "Abh"?
---
The start index of `substring` is inside the range, and the end index is outside it. Start at `0` and stop before `3`, and the indexes are `0`, `1`, and `2`. In `"Abhishek"` those are `A`, `b`, and `h`. `i` sits at index `3`, so this call leaves it out.

The end may equal the length, and it may not go past the length. `substring(0, 8)` gives the whole name. `substring(0, 9)` throws `StringIndexOutOfBoundsException`. When you write a range, treat the end as "one past the last index you want". Many Java APIs use that same exclusive end.
:::

:::qa
Why are equals and == different on text?
---
`equals` compares letters. In this method, `String` looks at the characters, the order, and the length. The same text gives `true`. `==` compares references on objects. Both variables point at one object, and the result is `true`. Separate objects with the same letters keep `==` false, and `equals` stays true.

`new String("java")` builds two objects on purpose, so `==` is false. Without `new`, the same literal can sometimes give the same pooled object. That coincidence is outside your logic. For a name, an email, and a city, write `equals`.
:::

:::qa
What is the right light way to understand the string pool?
---
The JVM can keep the literal `"java"` in a pool, so the same text does not have to become a new object the second time. Two variables that take the same literal without `new` can make `==` true. That is sharing of storage. Letter equality is a separate question, and `equals` is what answers it.

`new String("java")` can build an object apart from the pool. The letters stay the same and `==` becomes false. In an interview, one sentence about the pool is enough. In an application's `if`, leave the pool out of your assumptions. Assume `equals`.
:::

:::qa
Why is + costly inside a loop?
---
Every `+` builds a new `String`, because the old `String` cannot change. The new object copies every old letter, then the new piece. The next pass of the loop copies again. As the passes grow, the copying grows.

Joining two or three pieces keeps this cost small. `first + " " + last` is fine. When you have a thousand pieces to join, take a `StringBuilder`. The builder changes one buffer. The whole text does not move into a new `String` on every pass.
:::

:::qa
How is StringBuilder different from String?
---
`StringBuilder` is mutable. `append` joins letters into that same object's buffer. After `"Ben"`, append `"galuru"` and the same builder shows `Bengaluru`. A new `String` is not built on every `append`. When you want a `String`, call `toString()` once. `println` does that work for you.

A `String` has no matching append. `+` gives a new object and leaves the old one behind. Keep a small join on `String`, because it reads straight. Keep a loop and a large joining job on `StringBuilder`. They are two tools. Pick the one that matches the size of the join.
:::
