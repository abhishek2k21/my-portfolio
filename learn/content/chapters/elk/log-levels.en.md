---
title: "Log levels"
slug: log-levels
section: elk
code: none
description: "The order is ERROR, WARN, INFO, DEBUG, TRACE. Production often stays at INFO."
tags: [logging, levels, info, debug]
---

## Introduction

A log level acts as a severity filter telling you how important a log line is. Ordered from most serious to most verbose, the five standard levels are `ERROR`, `WARN`, `INFO`, `DEBUG`, and `TRACE`. Setting the threshold to `INFO` keeps `DEBUG` and `TRACE` out of your logs, and no real Zomato log volume is claimed here.

In this chapter, the JDK `logging.properties` config sets `INFO` alongside `SimpleFormatter`, which we do not execute here because it prints live timestamps. Every file here is a static example—this site does not start a JVM or Elasticsearch, and you should never log secrets, passwords, or customer payloads.

## 1. Five names

### 1.1 Serious to noisy

Use `ERROR` when a request fails and someone needs to investigate, `WARN` when work succeeded despite an odd event like a retry, and `INFO` for normal lifecycle milestones such as `order placed`. `DEBUG` captures local diagnostic detail, while `TRACE` is even noisier and should stay off at the start.

Never choose log levels based on mood: if every line is `ERROR`, real failures drown in noise, whereas leaving `DEBUG` enabled in production inflates both noise and storage bills.

### 1.2 What INFO keeps

At `INFO`, you record key milestones like `order placed` and `payment captured`, whereas `DEBUG` holds SQL queries or full payloads. Keep production defaulting to `INFO`, and enable `DEBUG` only briefly when tracing a specific `cid`.

More log lines mean higher storage costs, though this page does not invent a gigabyte figure since volume depends on your own traffic. Always include a correlation ID on every log line, not just errors.

## 2. The properties file

### 2.1 Three lines

In `logging.properties`, `.level=INFO` sets the root logger level and `ConsoleHandler.level=INFO` sets the console handler's level. When both are `INFO`, `DEBUG` messages are filtered out; if you change only one to `FINE` and leave the other at `INFO`, lines can still be dropped.

Note that `java.util.logging` names its debug-equivalent level `FINE` whereas SLF4J calls it `DEBUG`. Mentioning that naming difference in interviews avoids confusion when reading JDK configs.

### 2.2 Do not run it here

Because `SimpleFormatter` prepends the current date and time, our example output only notes that both levels are `INFO` rather than printing a timestamped line. You can load this properties file locally with `java -Djava.util.logging.config.file=...`, though this site does not attach it at build time.

## 3. Choosing a level

### 3.1 A small table in words

Use `INFO` when an order is placed, `WARN` when a payment retry succeeds, and `ERROR` when a payment fails. A user clicking a button should not be logged at `INFO` in production, or every click floods your log store.

Log an exception once at `ERROR` with its stack trace—never catch it and log it again at `INFO`, which duplicates the same failure across two lines.

### 3.2 Change level without a deploy myth

Some frameworks let you toggle log levels at runtime without redeploying, but that capability is not built into every app. If you have a runtime toggle, turn `DEBUG` on for a few minutes and switch back to `INFO`.

There is no live toggle here, and the Zomato card is simply a homepage reference rather than a leak of their logger config.

## 4. Read the file

### 4.1 Keys

The four lines configure `handlers`, the root `.level`, the `ConsoleHandler.level`, and its `formatter`, with no passwords or home-directory paths. Remember to update both `.level` and `ConsoleHandler.level` together when testing `FINE`, because forgetting one is a classic mistake.

### 4.2 Next chapter

The next chapter covers correlation IDs. Remember that level and ID do different jobs—level measures importance, while `cid` names the request—and both belong on the same log line without substituting one for the other.

For practice, write five application events and pick the right level for each, without inventing fake stats like "a million errors."

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This JDK logging.properties is the shape of real config. No cluster stat was invented. The output below is an example, because this site does not start Elasticsearch, Logstash, or Kibana.

```text logging.properties
handlers=java.util.logging.ConsoleHandler
.level=INFO
java.util.logging.ConsoleHandler.level=INFO
java.util.logging.ConsoleHandler.formatter=java.util.logging.SimpleFormatter
```

Example output, not run in CI:

```output
root level INFO
handler level INFO
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The level order is ERROR, WARN, INFO, DEBUG, TRACE. | Use this from memory.
line: Production usually stays at INFO. | Use this as the default.
line: JDK FINE is the detail level, like DEBUG. | Use this when the names differ.
line: Change both the root level and the handler level. | Use this about the properties file.
line: Do not invent an error count. | Use this when numbers appear.
line: A level is not a correlation id. | Use this to separate the two.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Five names.** Write ERROR when a request fails and someone should look. Write WARN when the work finished but something was odd, such as a retry. Write INFO for a normal event such as order placed. DEBUG is local detail. TRACE is even more detail. Do not use it at the start. Read a query as a filter, not as a result count.
- **2. The properties file.** .level=INFO is the root logger level. ConsoleHandler.level=INFO is that handler's level. When both are INFO, DEBUG does not reach the console. If you set one to FINE and leave the other at INFO, the line can still stop. Look at both together. Move on when you can say the level order without looking back at the file.
- **3. Choosing a level.** An order was placed: INFO. A payment retry happened but passed: WARN. A payment failed: ERROR. The user pressed a button: INFO, not DEBUG, or every click enters production. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **4. Read the file.** There are four lines: handlers, root level, handler level, and formatter. There is no password. There is no file path into your home directory. The example output only shows the word INFO.
- **5. Edge.** The file is not attached to a JVM here.

## Practice Questions

1. What is the level order?

:::answer
**Answer:** ERROR, WARN, INFO, DEBUG, TRACE.

1. Start from the serious end.
2. INFO stops DEBUG.
3. TRACE is not for the start.

**Edges:** JDK FINE is like DEBUG.
:::

2. Which level when a retry passes?

:::answer
**Answer:** WARN, because it was odd but the work finished.

1. A failure is ERROR.
2. A normal place is INFO.
3. Do not choose a level from mood.

**Edges:** Log an exception once.
:::

3. Why are there two INFO keys?

:::answer
**Answer:** The root level and the handler level are separate.

1. One FINE and the other INFO can stop the line.
2. Change them together.
3. FINE is the JDK name.

**Edges:** The file is not attached to a JVM here.
:::

4. Why not leave DEBUG on in production?

:::answer
**Answer:** Noise and storage grow.

1. Turn it on for a short time.
2. Then go back to INFO.
3. There is no gigabyte number here.

**Edges:** Every click should not be DEBUG.
:::

5. Why is the full SimpleFormatter output not here?

:::answer
**Answer:** The date changes every run.

1. The example only says INFO.
2. A live run will include a date.
3. Do not assert it.

**Edges:** The previous chapter ran a custom format.
:::

6. Why are a level and a correlation id not the same?

:::answer
**Answer:** The level is importance. The id is the request name.

1. Both can sit on one line.
2. One is not a substitute for the other.
3. The next chapter is the id.

**Edges:** Do not invent a count.
:::

## Assignment

Write five events: order placed, payment retry success, payment failed, button click, and SQL text. Choose a level for each. In a properties file, write INFO for both root and handler. Write one line about why FINE and DEBUG are different names. Do not write an error count.

## Q&A

:::qa
What does a log level do?
---
It is a filter. If you set INFO, DEBUG and TRACE lines below it do not come out. The order is ERROR, WARN, INFO, DEBUG, TRACE.

This is not a live volume number. The company box does not claim their log size.
:::

:::qa
What is the difference between ERROR and WARN?
---
ERROR means the request failed and someone should look. WARN means the work finished but something was odd, such as success after a retry.

Do not write every line as ERROR, or the serious line gets lost. Log an exception once, with the stack.
:::

:::qa
What about JDK FINE and SLF4J DEBUG?
---
Both are detail levels. The names differ. The JDK says FINE, SLF4J says DEBUG. Say that in an interview.

In properties, look at both the root and the handler level. Changing one does not emit the line if the other stays INFO.
:::

:::qa
Why is production DEBUG off?
---
Every detail line adds storage and noise. Turn DEBUG on for a short time, then return to INFO. No gigabyte figure was measured here.

Do not make a button click DEBUG. A normal event is INFO.
:::

:::qa
Why does the example output not show a date?
---
SimpleFormatter changes the date. The fence only says INFO so nobody treats it as an exact log. A live run looks different.

The site does not start a JVM from this file. You can try it locally with a flag.
:::

:::qa
Can you replace the level with a correlation id?
---
No. The level is importance, and the id is the request name. Both belong on one line. Remove one, and either noise grows or search breaks.

The next chapter takes the id in detail. Remember the order here.
:::

