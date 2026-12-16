---
title: "Profiling"
slug: profiling
section: java-core
description: "A profiler samples a running program and shows which method spent the time."
tags: ["profiler", "jfr", "sampling"]
code: java
template: concept
---

## Why it matters

On a slow page anyone can change a method, and often that method was not the slow one. A profiler samples a running program and shows which method was on the stack, so you change that method. Without a sample you are only guessing. Where you'll see this in a real job: the profile comes first, and the edit comes after. A laptop profile is not a production load, because many requests arrive together there and the hot method can change.

## Definition

A profiler stops a running program from time to time and looks at which method was running. The English term is profiler. The method that shows up in more samples spent more of the time. You change that method. A guess spends the time on a method that was not even on the stack.

Tiny example: `80` samples are labeled `add` and `20` are labeled `io`. The first program counts that fixed list and prints `add:80` then `io:20`. It does not sample a live process. The numbers stay the same on every run.

## How it works

### A sample writes who is on the stack

A sampling profiler stops the program many times a second and writes down the method on the stack. That write is a sample. If `add` is in `80` samples and `io` is in `20`, more of the time went to `add`. You change `add`. You do not guess at `io`. Java Flight Recorder, also called JFR, is that kind of sampler and it can record events too. async-profiler takes samples by interrupting the process. VisualVM, `jcmd`, and Java Flight Recorder are tools you run outside this page. `jcmd` can start a JFR recording on a process you own. This page does not start those tools.

The first program does not attach to a live process. It puts the label `add` on a list `80` times and the label `io` `20` times, then counts them. That is a fixed account in the shape of a sample report. A real sampler looks at a running method. Here the list is written in advance, so the output does not change.

### A short method can hide between samples

The sampler is asleep between two samples. A method that starts and finishes between those two never appears in the report. That is why a sample can miss a very short method. `cold` runs once. It can stay invisible. `hot` runs one thousand times, so the chance it is on the stack is much higher. The second program counts those calls. The loop goes from `0` through `999`, each call adds `1`, so `hot` is `1000`. `cold` adds `1` once. This does not measure time. Raw `nanoTime` is not printed because that number changes every run and the output fence would not match.

### Instrumentation and a hand timer

Instrumentation rewrites a method so every entry and every exit is recorded. A short method is not missed, because there is no wait for the next sample. The cost is that the rewrite itself takes time. The numbers you read are not the numbers of the untouched program. Use it when you need a count of every call and you can accept the extra time.

A hand timer is code you insert yourself, often `nanoTime` around one region. It answers only the interval you wrapped. A method you forgot is not in the report at all. This page does not give the raw number. The programs give call counts, which stay the same on every run.

### A laptop is not a production load

A laptop is one machine, one user, and one quiet program. A production load means many requests at once. A method that looks hot on the laptop can be quiet under that load, and a method that waits can become the hot one. The report is about the run you measured. It is not a fact about every machine. Run VisualVM, `jcmd`, and Java Flight Recorder on the machine whose load is the question, and run them outside this page.

| | Sampling profiler | Instrumentation | Hand timer |
| --- | --- | --- | --- |
| What it is | Writes the stack from time to time. JFR and async-profiler do this | Rewrites a method so every entry and exit is recorded | One interval you wrapped yourself |
| Syntax | JFR, async-profiler, VisualVM, `jcmd` | A record inside the method | A count, not raw `nanoTime` |
| When to use | See which method spent the time, without rewriting the program | You need a count of every call | One region you chose |
| Performance or memory | Small pauses, and a short method can be missed | Writes every call and adds its own time | Only the wrapped region |
| Common pitfall | Reading a miss as "it never ran" | Treating the numbers as the untouched program | A forgotten method, or printing raw `nanoTime` |

Which one should you pick? Pick a sampling profiler when you want to see which method spent the time, because the program is not rewritten. The programs on this page are a hand count, because JFR does not start here and raw `nanoTime` is not printed.

## Example

The list has `80` labels `add` and `20` labels `io`. Guess before the output: what are the two lines?

```java SampleCount.java run
import java.util.ArrayList;
import java.util.List;

public class SampleCount {
    public static void main(String[] args) {
        // count a fixed list of eighty add labels and twenty io labels
        List<String> labels = new ArrayList<>();
        for (int i = 0; i < 80; i = i + 1) {
            labels.add("add");
        }
        for (int i = 0; i < 20; i = i + 1) {
            labels.add("io");
        }
        int add = 0;
        int io = 0;
        for (String label : labels) {
            if (label.equals("add")) {
                add = add + 1;
            } else {
                io = io + 1;
            }
        }
        System.out.println("add:" + add);
        System.out.println("io:" + io);
    }
}
```

**Expected output**

```output
add:80
io:20
```

The first loop puts `add` on the list `80` times. The second loop puts `io` on the list `20` times. The third loop counts with `equals`. `add:80` is the first line. `io:20` is the second. This is not a live sample. The list is fixed, so the numbers do not change. A real report comes from VisualVM, `jcmd`, or Java Flight Recorder, outside this page.

`hot` adds `1` one thousand times. `cold` adds once. Guess before the output: what is the `hot` line?

```java HotCold.java run
public class HotCold {
    public static void main(String[] args) {
        // hot adds one a thousand times; cold adds once
        int hot = 0;
        for (int i = 0; i < 1000; i = i + 1) {
            hot = hot(hot);
        }
        int cold = cold(0);
        System.out.println("hot:" + hot);
        System.out.println("cold:" + cold);
    }

    static int hot(int value) {
        return value + 1;
    }

    static int cold(int value) {
        return value + 1;
    }
}
```

**Expected output**

```output
hot:1000
cold:1
```

The loop runs `1000` times. Each time `hot` adds `1`, so the first line is `hot:1000`. `cold` runs once, so the line is `cold:1`. You can count the loop. There is no `nanoTime` here. A count is not time. A sampler can miss `cold` because it is very short and it runs once. `hot` runs so many times that a sample can see it. This program counts that chance. It does not measure time.

Try it yourself. If the loop runs `3` times, what is the `hot` line, and what does `cold` stay?

:::answer
The `hot` line is `hot:3`, because each call adds `1` and the loop runs three times. `cold:1` stays as it is, because `cold` still runs once. This is a count, not time. Raw `nanoTime` is not printed in this run, because it changes every time.
:::

## Common mistakes

- Changing the method you suspect before any profile. Show which method was on the stack first.
- Reading a missed short method as a method that never ran.
- Treating instrumentation numbers as the time of the untouched program. The rewrite takes time of its own.
- Printing raw `nanoTime`. It changes every run, so this page prints a count.
- Treating a laptop profile as a production load. Many requests at once can change the hot method.

## Summary

- **Sample.** A profiler stops a running program and writes the stack, so you change the method that spent the time.
- **Counts.** A fixed list prints `add:80` and `io:20`, and this is not a live sampler.
- **Miss.** A sample can skip a very short method. `hot` runs `1000` times, and `cold` runs once.
- **Two other tools.** Instrumentation writes every call and adds time. A hand timer sees only the wrapped region, not raw `nanoTime`.
- **Run outside.** VisualVM, `jcmd`, and Java Flight Recorder run outside this page, and a laptop is not a production load.

The next chapter is Spring kya hai, in the Spring Boot course.

## Practice

1. What are the two lines of `SampleCount`, and why does this program not sample a live process?

:::answer
The lines are `add:80` and `io:20`. The list holds `add` eighty times and then `io` twenty times. The program counts those labels. It does not attach to a live process, so the numbers stay the same on every run. A real sample comes from VisualVM, jcmd, or Java Flight Recorder, and those tools run outside this page.
:::

2. `cold` runs once and `hot` runs one thousand times. Which of them can a sampler miss, and why?

:::answer
A sampler can miss `cold`. It can start and finish between two samples, and then it is not in the report. `hot` runs one thousand times, so the chance it shows up on the stack is higher. The second program does not measure time. It counts calls: `hot:1000` and `cold:1`. Raw nanoTime is not printed here.
:::

## Interview Q&A

:::qa
What does a profiler do, and why do you not change a method from a guess?
---
A profiler stops a running program many times and writes the method on the stack into a sample. The method with more samples spent more of the time. You change that method. Without a sample you can touch a method that is not slow at all. The first program counts 80 add labels and 20 io labels so the account stays fixed.
:::

:::qa
How can a sample miss a short method?
---
The sampler is asleep between two samples. A method that starts and finishes in that gap never appears in the report. cold runs once, so it can be missed. hot runs one thousand times, so the chance it is seen is higher. This page counts those calls and does not measure time. Raw nanoTime changes every run, so it is not printed.
:::

:::qa
How do a sampling profiler, instrumentation, and a hand timer differ?
---
A sampling profiler, such as JFR or async-profiler, writes the stack from time to time and can miss a short method. Instrumentation records every entry, but the rewrite adds its own time. A hand timer sees only the region you wrapped, and a forgotten method never shows. The timer on this page is a count, not raw nanoTime. VisualVM, jcmd, and Java Flight Recorder run outside this page.
:::

:::qa
Why is a laptop profile not a production load?
---
A laptop is one user and one quiet program. A production load is many requests at once. A method that looks hot on the laptop can be quiet under that load, and a method that waits can become the hot one. The report is about the run you measured. Run VisualVM, jcmd, or Java Flight Recorder on the machine whose load is the question. This page does not start those tools.
:::
