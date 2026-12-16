---
title: "JMeter Plan Shape"
slug: jmeter
section: performance-testing
description: "A JMeter plan has a thread group, a sampler, and a listener. The GUI is not open here. A sampler with no path is rejected."
tags: ["jmeter", "sampler", "thread-group"]
code: java
template: concept
---

## Why it matters

A screenshot of a plan shows buttons, and it does not say who the users are, which request ran, or where the result was saved. Without those three names you cannot read a graph, because you do not know which question the graph answers. An interviewer asks for the thread group, the sampler, and the listener as separate parts, and also asks what to do when the path is empty. Where you'll see this in a real job: the review is of the plan file that lives in the repo. A screenshot of the GUI does not replace that file, and the GUI is not open on this page.

## Definition

A JMeter plan has three parts: a thread group, a sampler, and a listener. The thread group is the users. The sampler is the request. The listener saves the result. The English names are thread group, sampler, and listener. The GUI is not open on this page. You learn the names, not the buttons.

Tiny example: the sampler path is an empty string. The program prints `reject`. Without a path you cannot tell whether the request was checkout or the home page. A saved row cannot be read later.

## How it works

### The thread group is the users

The thread group is the first part because, without a count, the sampler does not say how big the question is. One request can be a functional check. The performance question starts when many scripts send that same request together. The thread group holds that count. It does not send the request itself. It only says how many scripts will run. No number inside a thread group was measured on this page. If you write a count later, call it a lesson assumption. It is not a company's traffic. A closed GUI does not delete the part. The name of the part stays in the file. That is the name you say.

### The sampler is the request, and the path is required

The sampler is one request. The request is incomplete when the path is empty. The path is the part that says which URL should run. Checkout and the home page are different questions. If you put both into one empty sampler, the result row cannot say which question was asked. That is why the program says `reject` on an empty path. Reject means the plan is not ready to save. You write the path first, then you talk about the rest of the plan. The sampler does not read the response here. That reading belongs to the row the listener saved. The sampler's job is to write the shape of the request: a method and a path. A request is also incomplete without a method, but the program on this page checks only the path, because the path is the part that separates two pages.

### The listener saves the result

The listener does not send the request. It saves the row so that later you can read samples, errors, and time. Without a listener the run can happen and leave nothing to read. Then you say from memory that it was fast. Memory is a feeling. A saved row stays. That is why the three parts are one set. The thread group gives the count, the sampler gives the request, and the listener keeps the row. If one is missing, the question changes. A listener can draw a graph, but this page has no graph. You only learn that saving the result is part of the plan, not an optional later chore.

The outline below is an example. It is not a file JMeter opened. The GUI is not open here, and no plan ran.

```text
thread group: users
sampler: GET /checkout
listener: save the row
```

### Why the order is in the file

The three names are in the order you read a plan. First you learn how many scripts there are, then you learn the path of the request, then you learn where the row will be saved. Read them backward and you guess the count from the result. A guess is reading the plan backward. The order is part of the file. A GUI can hide this order inside buttons. The text fence does not hide it. That is why the outline is read from top to bottom. No number in this outline was measured. `/checkout` is a lesson path. Do not join it to a company's traffic.

| | Thread group | Sampler | Listener |
| --- | --- | --- | --- |
| What it is | The count of users | One request | The saved result |
| Syntax | `thread-group` | `sampler` plus a path | `listener` |
| When to use | You are writing the size of the question | You are writing which path it is | You need the row later |
| Speed or memory | It does not send the request | One path, one request | It keeps the row, it does not send |
| Common pitfall | Calling the count a company's traffic | Leaving the path empty | Calling the run a pass from memory |

Keep all three, because the count, the request, and the saved row are different jobs. Without one of them the plan's question stays incomplete.

No number on this page is a measured result. `/checkout` in the outline is a lesson path. JMeter did not open it. You recognize the shape. You do not claim a dashboard.

## Example

The first program prints three names. Before the output, guess: what is the first line?

```java PlanParts.java run
public class PlanParts {
    public static void main(String[] args) {
        // three parts of a JMeter plan, named without the GUI
        System.out.println("thread-group");
        System.out.println("sampler");
        System.out.println("listener");
    }
}
```

**Expected output**

```output
thread-group
sampler
listener
```

The first line is the users. The second is the request. The third is the saved result. The program does not open a GUI. It only keeps the three names in the order you read a plan: count, then request, then row.

The second program looks at an empty path. The path is `""`. What will the line be?

```java SamplerPath.java run
public class SamplerPath {
    public static void main(String[] args) {
        // a sampler with no path is rejected
        String path = "";
        if (path.isEmpty()) {
            System.out.println("reject");
        } else {
            System.out.println("keep");
        }
    }
}
```

**Expected output**

```output
reject
```

`isEmpty` is true, so the line is `reject`. `keep` happens when the path has something in it. An empty path is a reject because the saved row could not say later which request it was. This is not a live error dialog from JMeter. It is the lesson rule, in plain Java.

Try it yourself. If the path is `"/checkout"`, which line does the program print, and why?

:::answer
The path is not empty, so the line is `keep`. The sampler has a path, so the shape of the request can be written. This is still not a JMeter run. The GUI is not open. `keep` only says that a path is present.
:::

## Common mistakes

- Treating the GUI buttons as the plan. The plan is three names, not a screenshot.
- Saving a sampler with no path. An empty path is `reject`.
- Thinking the listener is optional. Without a saved row the result stays a memory.
- Calling the thread group's count a company's traffic. This page has no measurement.
- Folding the three names into the one word plan. An interview asks for three separate parts.

## Summary

- **Three parts.** A plan has a thread group, a sampler, and a listener. The GUI is not open on this page.
- **Thread group.** This is the users, meaning how many scripts will run. It does not send the request itself.
- **Sampler.** This is the request. An empty path makes the plan `reject`, because the row cannot be read later.
- **Listener.** This saves the result. Without it the run stays a memory.
- **Example outline.** The text fence is an example. It is not a file JMeter opened.

The next chapter is k6 Script Shape. There you will separate the function from the options, and you will call 10 virtual users a lesson option.

## Practice

1. What does the thread group, the sampler, and the listener each do, in one line?

:::answer
The thread group holds the count of users. The sampler is one request, and it needs a path. The listener saves the result row. The three are separate. The GUI is not open on this page, and the outline is example text, not a file JMeter opened.
:::

2. What does the program print when the sampler path is empty, and why?

:::answer
The program prints `reject`. An empty path does not say whether the request was checkout or the home page. The saved row would later be read as the wrong question. A sampler is ready to keep only after the path is written. This is not a live dialog from JMeter.
:::

## Interview Q&A

:::qa
What are the three parts of a JMeter plan?
---
The thread group, the sampler, and the listener. The thread group is the users, meaning how many scripts will run. The sampler is the request, and it has a path. The listener saves the result so the row can be read later. The GUI is not open on this page. You say the names, not the buttons.
:::

:::qa
Why do you not leave the sampler path empty?
---
The path says which request ran. Checkout and the home page are different questions. On an empty path they look the same, so the lesson says `reject`. The saved row could not say later what the question was. Write the path first, then talk about the rest of the plan.
:::

:::qa
Why does the listener not send the request?
---
The listener's job is to save the row. The sampler sends the request. If the listener also sent requests, you could not say where the result came from. Without a listener the run can happen and leave nothing to read. Then fast stays a memory, not a saved row.
:::

:::qa
Why does JMeter not start on this page?
---
The question on this page is the shape of a plan, not pressing a button. The GUI is not open. The outline in the text fence is an example. It is not a file JMeter opened. You recognize the thread group, the sampler, and the listener. A live graph is not the result of this chapter.
:::
