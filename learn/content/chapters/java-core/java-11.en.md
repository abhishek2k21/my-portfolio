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

Two spaces in a form look like filled text, and `isEmpty` treats them as non-empty because the string length is `2`. Even though the user typed no letters, `isBlank` returns `true` on that same string because every character is whitespace. Without understanding this difference, your validation can accidentally accept an empty name as valid. Interviewers often ask for the exact difference between these two methods. Where you'll see this in a real job: form validation on a name field uses `isBlank`, while `isEmpty` is used only when you strictly need to check whether the length is zero.

## Definition

Blank and empty do not ask the same question. Empty means the string has a length of `0`, whereas blank means the string is either empty or contains only whitespace characters. `isEmpty` is the older method, while `isBlank`, `strip`, and `lines` were added in Java 11 (the September 2018 LTS release). Tiny example: `"  ".isBlank()` is `true`, whereas `"  ".isEmpty()` is `false` because two spaces are blank, not empty.

## How it works

### Length and whitespace are different questions

`isEmpty` only checks the length of the string and returns `true` when the length is `0`. Even a single space makes `isEmpty` return `false` because the length becomes `1`, and two spaces give a length of `2`. This method existed before Java 11 and does not inspect individual characters, so spaces count as content.

`isBlank` returns `true` for an empty string and also for any string whose characters are all whitespace. Two spaces are blank, while `"hi"` is not blank because it contains letters. If a user types only spaces into a name field, they have not entered any real text even though the length is non-zero. `isEmpty` cannot catch that case, whereas `isBlank` is designed specifically for it. Both methods exist side by side because they answer different questions.

`isEmpty` simply reads the length and returns immediately. `isBlank` inspects the characters and stops as soon as it finds the first non-whitespace character. On a short string like two spaces, both are equally fast, so the choice is never about speed—it is about whether spaces should count as missing text.

### strip removes spaces, and lines splits

Java 11 also introduced `strip` and `lines`. `strip` removes whitespace from both the front and the back of a string, so `"  meera  ".strip()` returns `meera` without touching the characters in the middle. The older `trim` method only treats characters with code point `U+0020` or smaller as whitespace, while `strip` uses `Character.isWhitespace`. They behave identically on ordinary spaces, but an em space (`U+2003`) is left behind by `trim` and removed by `strip`, so new code prefers `strip` when all Unicode whitespace should go.

`lines` splits a string into a stream of lines on `\n`, `\r`, and `\r\n`, without keeping the line terminator in the result. `"a\nb"` has two lines (`a` and `b`), so `count` is `2`. By contrast, `"a\n"` has a `count` of `1` because a trailing newline does not create an extra empty line—unlike `split`, which can leave a trailing empty element. `lines` returns a stream, and `count` counts the lines in that stream.

`var`, records, text blocks, sealed classes, and switch expressions are covered in their own chapters, so this page focuses strictly on how Java 11 string methods distinguish blank from empty and handle whitespace and lines.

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
