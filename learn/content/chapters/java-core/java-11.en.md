---
title: "Java 11 strings"
slug: java-11
section: java-core
description: "In Java 11, isBlank treats spaces as empty of text. isEmpty is true only when the length is 0."
tags: ["java-11", "isBlank", "strip"]
code: java
template: concept
---

## Why it matters

Two spaces in a form look filled, and `isEmpty` treats them as filled because the length is `2`. The user typed no letter. `isBlank` is true on that same string, because every character is whitespace. Without this difference you accept an empty name as valid. An interview asks for the difference between the two methods. Where you'll see this in a real job: a name field uses `isBlank`, and `isEmpty` runs only when the question is the length.

## Definition

Blank and empty are not the same question. In English, empty means the length is `0`, and blank means the string is empty or holds only whitespace. `isEmpty` is the older method. `strip` and `lines` are string tools from that same release. `isBlank` is a Java 11 method, from September 2018, and Java 11 is an LTS. Tiny example: `"  ".isBlank()` is true and `"  ".isEmpty()` is false. Two spaces are blank and they are not empty.

## How it works

### Length and whitespace are different questions

`isEmpty` only looks at the length. It is true when the length is `0`. One space makes it false, because the length is `1`. Two spaces have length `2`, so `isEmpty` is false. This method is older than Java 11. It does not read the characters. Spaces count as content for it.

`isBlank` is true for an empty string, and it is also true for a string whose every character is whitespace. Two spaces are blank. `"hi"` is not blank, because it has letters. If a form name is only spaces, the user typed nothing, even when the length is not zero. `isEmpty` does not ask that question. `isBlank` does. The two methods stay side by side for that reason. Do not give one the other's name.

`isEmpty` reads the length and stops. `isBlank` can look at characters and can stop at the first character that is not whitespace. On two spaces both are small. There is no faster choice here. The question is whether spaces should count as no text.

### strip removes spaces, and lines splits

Java 11 also added `strip` and `lines`. `strip` removes whitespace from the front and the back. The result of `"  meera  "` is `meera`. It does not remove the letters in the middle. The older `trim` treats a character as space only when its code point is `U+0020` or smaller. `strip` uses `Character.isWhitespace`. On an ordinary space they agree. An em space, `U+2003`, stays after `trim` and `strip` removes it. New code writes `strip` when all whitespace should go.

`lines` splits a string into lines. The split is on `\n`, `\r`, and `\r\n`. The line terminator is not part of the result. `"a\nb"` has two lines, `a` and `b`, so `count` is `2`. The count of `"a\n"` is `1`. A trailing newline does not create an extra empty line. This differs from `split`, which can leave a trailing empty piece. `lines` returns a stream and `count` counts those lines. The print here is `2`.

`var`, records, text blocks, sealed classes, and switch expressions already have earlier chapters, so this page does not teach them again. The question on this page is only that blank is not empty, and the Java 11 string tools show that difference.

| | `isBlank` | `isEmpty` |
| --- | --- | --- |
| What it is | Empty, or only whitespace | Length `0` |
| Syntax | `"  ".isBlank()` | `"  ".isEmpty()` |
| When you use it | Spaces should count as an empty name | The question is only a zero length |
| Speed or memory | Can read characters, and can stop at the first real text | Reads the length and stops. Both are small on a small input |
| Common pitfall | Treating it as a new name for `isEmpty` | Treating two spaces as empty |

Which one should you pick? Pick `isBlank` when spaces should count as no text, because length `2` can still be blank. Pick `isEmpty` when you only want a zero length, because it does not ask about characters.

## Example

There are two spaces. Before you look at the output, guess whether `isBlank` is true or `isEmpty` is true.

```java BlankCheck.java run
public class BlankCheck {
    public static void main(String[] args) {
        // two spaces are blank and are not empty
        System.out.println("  ".isBlank());
        System.out.println("  ".isEmpty());
    }
}
```

**Expected output**

```output
true
false
```

The first line is true, because both characters are whitespace. The second line is false, because the length is `2`, not `0`. `isBlank` is from Java 11. `isEmpty` is older. The two lines sit together so the difference shows on one string.

The second program shows `strip` and `lines`. Before you look at the output, guess whether the first line is `meera`, and whether the count is `2` or `1`.

```java StripLines.java run
public class StripLines {
    public static void main(String[] args) {
        // strip removes the spaces around meera; lines counts two lines
        System.out.println("  meera  ".strip());
        System.out.println("a\nb".lines().count());
    }
}
```

**Expected output**

```output
meera
2
```

`strip` removes the two spaces in front and the two spaces at the back. `meera` stays in the middle, so the first line is `meera`. `"a\nb"` is `a`, then a newline, then `b`. `lines` returns two lines and `count` is `2`. The terminator is not in the print.

Try it yourself. What does `"hi".isBlank()` return, and why is `"a\n".lines().count()` not `2`?

:::answer
`"hi".isBlank()` is false, because letters are not whitespace. `"a\n".lines().count()` is `1`. A trailing newline does not create an extra empty line. `lines` does not keep the terminator as part of a line. On two spaces, `isEmpty` stays false, because the length is `2`.
:::

## Common mistakes

- Treating `isBlank` and `isEmpty` as one method. Two spaces are blank and they are not empty.
- Treating `strip` and `trim` as the same on every kind of whitespace. An em space stays after `trim`.
- Expecting the count of `"a\n"` to be `2`. A trailing newline does not add a line.
- Reading `var`, records, or sealed classes again between the Java 11 string tools. Those chapters already exist.
- Picking `isBlank` because it seems faster. The question is whitespace, not speed.

## Summary

- **Two questions.** Blank includes whitespace only. Empty means the length is `0`.
- **Two spaces.** `"  ".isBlank()` is true and `"  ".isEmpty()` is false.
- **strip.** `"  meera  ".strip()` returns `meera`. An em space survives `trim` and `strip` removes it.
- **lines.** `"a\nb".lines().count()` is `2`. A trailing newline does not add a line.
- **Java 11.** These methods arrived in the September 2018 LTS. `isEmpty` is older.

The next chapter is Pattern instanceof, where `instanceof String name` binds the name and Meera prints.

## Practice

1. What are the two lines of `BlankCheck`, and why is the first different from the second?

:::answer
The lines are `true` and `false`. On two spaces, `isBlank` is true because every character is whitespace. `isEmpty` is false because the length is `2`. `isBlank` arrived in Java 11. `isEmpty` already looked at the length before that. They are not one question.
:::

2. What does `StripLines` print, and why does the count of `"a\n"` stay `1`?

:::answer
The lines are `meera` and `2`. `strip` removes the spaces around `meera`. `"a\nb"` has two lines, so the count is `2`. In `"a\n"` the trailing newline does not create an extra empty line, so the count is `1`. `trim` returns the same `meera` on ordinary spaces, but `strip` differs on an em space.
:::

## Interview Q&A

:::qa
What is the difference between isBlank and isEmpty?
---
isEmpty is true only when the length is 0. isBlank is true for an empty string and also for a string whose every character is whitespace. Two spaces are blank and they are not empty. isBlank is from Java 11, September 2018, and that release is an LTS. isEmpty is older and does not read the characters. A form name made of spaces needs isBlank.
:::

:::qa
When is strip different from trim, and what happens to meera?
---
strip removes whitespace from the front and the back, using Character.isWhitespace. trim treats a character as space only when its code point is U+0020 or smaller. On ordinary spaces, the spaces around meera leave meera, in both methods. An em space, U+2003, stays after trim and strip removes it. New code writes strip when all whitespace should go.
:::

:::qa
Why is the lines count 2, and why does a trailing newline not add a line?
---
a, a newline, and b are two lines. lines splits on \n, \r, or \r\n and does not keep the terminator in the result. The count is 2. A single newline after a leaves the count at 1, because a trailing terminator does not create an extra empty line. This differs from split, which can leave a trailing empty piece.
:::

:::qa
Why are var and records not on this Java 11 page?
---
var, records, text blocks, sealed classes, and switch expressions already have earlier chapters. This page does not teach them again. This page has one question: blank is not empty. The programs show isBlank, isEmpty, strip, and lines. Java 11 is the September 2018 LTS, and these string tools belong to that release.
:::
