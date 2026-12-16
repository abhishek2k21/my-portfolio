---
title: "Java 8 to 21"
slug: java-8-to-21
section: java-core
description: "A Java release is a dated set of language tools. Interviews ask which release added which tool."
tags: ["java", "release", "lts"]
code: java
template: concept
---

## Why it matters

A Java release is a dated set of language tools, and an interview asks which release added which tool. You already met lambdas, `var`, records, switch expressions, text blocks, and sealed classes in earlier chapters. This chapter is the map, not a second full lesson on each tool. Where you'll see this in a real job: a service that still runs on Java 11 has no record, and the person who names the right release wins the question. The programs on this page run on JDK 21, and they do not teach the older tools again.

## Definition

A Java release is one dated set of language tools. The English term is Java release, and people also say JDK version. March 2014 is Java 8. September 2023 is Java 21. The tools inside a release are the ones you can use when the job runs that JDK. A preview can still change. Final means the shape is stable, so the interview answer names the final date.

Tiny example: `"  ".isBlank()` is a Java 11 tool. `"  ".isEmpty()` is older than that. The second program prints both, so the release boundary is visible. The first program shows a record and a switch expression, and each of those sits on its own final date in this map.

## How it works

Lambdas, `var`, records, switch expressions, text blocks, and sealed classes are already written in earlier chapters. This page places them on a timeline, and it is not a second lesson. An interview hears a tool and asks for the final release. A preview can still change. Final means the shape is stable. Java 9, September 2017, sits between Java 8 and Java 10, and this map does not teach it.

### Java 8, March 2014

Java 8 added lambdas, streams, `Optional`, `java.time`, and default methods on interfaces. Before that, an interface method had no body. A new method with no body broke every old class, because that class would not compile until it wrote the new method. A default method arrives with a body, so the old class still compiles. `java.util.Date` kept a moment and calendar fields in one type. `java.time` put those jobs in separate types.

### Java 10 and Java 11

Java 10, March 2018, added local-variable `var`. The compiler fills the type from the right-hand side. The type does not disappear. The source drops the name only when the right side already shows the type.

Java 11, September 2018, is an LTS. LTS means long-term support: updates arrive for a long stretch. Java 8, Java 11, Java 17, and Java 21 are those names. Java 11 added `isBlank`, `strip`, and `lines` on `String`. `isEmpty` is true only when the length is `0`. `isBlank` is also true when every character is whitespace, so two spaces are blank and not empty. `strip` removes more kinds of space than `trim`. `lines` splits on line breaks. `java Hello.java` compiles one file in memory and runs it. This page compiles with `javac --release 21`. `HttpClient` is in `java.net.http`, so no third-party jar is required, and this page opens no connection.

### Java 14 through Java 17

In Java 14, March 2020, switch expressions became final. A switch expression yields a value, so every path gives one result. The old switch was a statement and could fall into the next case. The first program yields `B` for fee `86`.

In Java 15, September 2020, text blocks became final. A text block is a string that keeps line breaks, written with three quote marks. This page does not open a new block.

In Java 16, March 2021, records became final. A record is a class whose fields are the whole state, and the compiler writes the accessors. `Card` is the record in the first program. `fee()` is the accessor. The name is stored and is not printed.

Java 17, September 2021, is an LTS, and sealed classes became final in it. A sealed class is the list of types allowed to extend it. This page does not declare one. Records became final in Java 16, not in Java 17.

### Java 21, September 2023, LTS

Java 21 finalized pattern matching for switch, record patterns, sequenced collections, and virtual threads. Pattern matching for switch lets a case test a type and bind a name. A record pattern opens a record into its fields. Sequenced collections give lists and deques a shared way to read the first element, the last element, and the reverse order. The code for those three is not on this page.

A virtual thread does not hold a platform thread for the whole wait, so the JDK can run many of them. It does not speed a tight CPU loop. This page does not start one and does not print an id, because an id changes every run.

The compile is on JDK 21. A later release can exist. If the job JDK is 11, a record, a sealed class, and a virtual thread are not in it.

| | Java 8 | Java 11 | Java 17 | Java 21 |
| --- | --- | --- | --- | --- |
| What it is | March 2014: lambda through default methods | September 2018 LTS: `isBlank` and `HttpClient` | September 2021 LTS: sealed final | September 2023 LTS: patterns and virtual threads |
| Syntax | `->` and a default body on an interface | `isBlank`, `java Hello.java` | `sealed` and `permits` | a typed `case`, `getFirst` |
| When to use | The job JDK is 8 | JDK is 11 or later and you need `isBlank` | JDK is 17 or later and you need `sealed` | New code here, on JDK 21 |
| Performance or memory | A stream can allocate more than a tiny loop | `isBlank` walks characters | A sealed check is compile time, not a faster loop | Virtual threads cut waiting cost, not CPU-loop time |
| Common pitfall | Thinking every old class must rewrite a default method | Treating `isBlank` and `isEmpty` as one question | Calling records a Java 17 final. That date is Java 16 | Expecting a virtual thread to speed a CPU loop |

Which one should you pick? In this course pick the Java 21 column, because the compile is on JDK 21 and the earlier final tools are already in it. Pick an older column only when the job JDK is that older release.

## Example

The fee is `86`. Guess before the output: does the switch expression print `B` or `other`?

```java FeeBand.java run
public class FeeBand {
    public static void main(String[] args) {
        // record Card holds a fee; the switch expression prints B for 86
        Card card = new Card("lab", 86);
        String band = switch (card.fee()) {
            case 86 -> "B";
            default -> "other";
        };
        System.out.println(band);
    }
}

record Card(String name, int fee) {}
```

**Expected output**

```output
B
```

`Card` is a record. The name `lab` is stored and is not printed. The `fee()` accessor returns `86`. The switch expression is on that `int`. `case 86` yields `B`, so the print is `B`. `default` runs when the fee is not `86`. This switch expression became final in Java 14. The record became final in Java 16. Both run on JDK 21. This is not Java 21 pattern matching, because there is no type test here, only a plain `int`.

Two spaces and `hi` are the inputs. Guess before the output: what do `isBlank`, `isEmpty`, and `isBlank` on `hi` return?

```java BlankCheck.java run
public class BlankCheck {
    public static void main(String[] args) {
        // two spaces are blank and not empty; hi is not blank
        System.out.println("  ".isBlank());
        System.out.println("  ".isEmpty());
        System.out.println("hi".isBlank());
    }
}
```

**Expected output**

```output
true
false
false
```

The length of `"  "` is `2`, so `isEmpty` is false. Both characters are whitespace, so `isBlank` is true. `"hi"` has letters, so `isBlank` is false. `isBlank` arrived in Java 11. `isEmpty` is older.

Try it yourself. If the fee is `10`, what does the switch expression print, and why is `"  ".isEmpty()` false?

:::answer
Fee `10` is not `case 86`, so `default` runs and the print is `other`. `"  ".isEmpty()` is false because the length is `2`, not `0`. `isBlank` is true for those same two spaces, because every character is whitespace. The record name is still not printed.
:::

## Common mistakes

- Calling records a Java 17 final. Records became final in Java 16. Java 17 finalized sealed classes.
- Treating `isBlank` and `isEmpty` as the same method. Two spaces are blank and not empty.
- Assuming a virtual thread makes a tight CPU loop faster. It lowers the cost of work that waits.
- Naming a preview release as the stable date. In an interview, say the final release.
- Starting a virtual thread on this page to print its id. The id changes every run, and this page does not start a thread.

## Summary

- **Dated set.** A Java release is a dated set of tools, and an interview asks for the release next to the tool.
- **Java 8.** March 2014 added lambdas, streams, `Optional`, `java.time`, and default methods.
- **Java 11.** September 2018, an LTS, added `isBlank`, `strip`, `lines`, single-file launch, and `HttpClient`.
- **Final dates.** Switch expressions are Java 14, text blocks are Java 15, records are Java 16, and sealed classes are Java 17.
- **Java 21.** September 2023, an LTS, finalized switch patterns, record patterns, sequenced collections, and virtual threads.

The next chapter is Maven and Gradle, where a build file fetches libraries and you do not paste jars by hand.

## Practice

1. In which release did records become final, and in which release did sealed classes become final?

:::answer
Records became final in Java 16, March 2021. Sealed classes became final in Java 17, September 2021, and Java 17 is an LTS. Do not call Java 17 the final date for records. Both tools exist on JDK 21, because 21 comes after those releases. If the job JDK is 11, neither tool is there.
:::

2. What are the three lines of `BlankCheck`, and why are the first two different?

:::answer
The lines are `true`, `false`, and `false`. On two spaces `isBlank` is true, because every character is whitespace. `isEmpty` is false, because the length is `2`. `"hi".isBlank()` is false, because there are letters. `isBlank` arrived in Java 11. `isEmpty` was already there. That difference is the release boundary.
:::

## Interview Q&A

:::qa
What is a Java release, and what does an interview ask about it?
---
A Java release is a dated set of language tools. March 2014 is Java 8, September 2018 is Java 11, September 2021 is Java 17, and September 2023 is Java 21. An interview asks which release added which tool. A preview can still change, so the stable answer is the final release.
:::

:::qa
What did Java 8 add, and why did default methods arrive?
---
Java 8, March 2014, added lambdas, streams, Optional, java.time, and default methods on interfaces. Before that, an interface method had no body. A new method with no body broke every old class, because the old class would not compile until it wrote the new method. A default method carries a body, so the old class still compiles. The full lesson on these tools is in earlier chapters.
:::

:::qa
How do isBlank and isEmpty differ, and which release added isBlank?
---
isEmpty is true only when the length is 0. isBlank is true for an empty string and for a string whose characters are all whitespace. Two spaces are blank and not empty, and hi is not blank. isBlank, strip, and lines arrived in Java 11, September 2018. isEmpty is older than that. Java 11 is an LTS, and that same release added single-file source launch and HttpClient.
:::

:::qa
What did Java 21 make final, and does a virtual thread speed a CPU loop?
---
Java 21, September 2023, is an LTS. It finalized pattern matching for switch, record patterns, sequenced collections, and virtual threads. A virtual thread does not hold a platform thread for the whole wait, so the cost of waiting work goes down. A tight CPU loop does not get faster. This page does not start a virtual thread and does not print a thread id, because an id changes on every run.
:::
