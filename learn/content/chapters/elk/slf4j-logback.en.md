---
title: "SLF4J and Logback"
slug: slf4j-logback
section: elk
description: "SLF4J is the API and Logback is an implementation. The runnable code here uses the JDK logger, with no extra jar."
tags: [slf4j, logback, logging, java]
---

## Introduction

SLF4J is a logging facade (API) that your application code calls, while Logback is an underlying implementation that formats and writes each log line according to a pattern. Because this site does not bundle the Logback JAR, the runnable programs use `java.util.logging` and a tiny hand-rolled logger instead—see the JDK [Logger](https://docs.oracle.com/en/java/javase/21/docs/api/java.logging/java/util/logging/Logger.html) docs for details.

Both programs print a correlation ID (`ord-1042` or `pay-77`), which ties together every log line belonging to a single request. These are lesson placeholders rather than real Swiggy order IDs.

## 1. API and implementation

### 1.1 Two jars, one habit

Your business logic asks SLF4J's `LoggerFactory` for a logger, and whichever binding sits on the runtime classpath handles the output. Never put both Logback and another SLF4J implementation on the classpath together, or SLF4J will emit a binding warning and logs may route to the wrong destination. Here we use the built-in JDK logger so no extra JAR download is needed.

### 1.2 The pattern

A standard Logback pattern like `%level cid=%X{cid} %msg` pulls `cid` from MDC (Mapped Diagnostic Context), a thread-local map for the active request. Because MDC belongs to the Logback library, our hand-rolled program prints `cid` directly. Keep your pattern concise—`level`, `cid`, `service`, and `msg` are enough—and save stack traces for `ERROR` lines rather than every `INFO`.

This is a hand-rolled logger. The site does not ship a Logback jar, so the program prints one line directly.

```java CorrLog.java run
public class CorrLog {
    public static void main(String[] args) {
        // hand-rolled logger, no logback jar
        String cid = "ord-1042";
        System.out.println("INFO cid=" + cid + " order placed");
    }
}
```

**Expected output**

```output
INFO cid=ord-1042 order placed
```

## 2. JDK stand-in

### 2.1 Hand-rolled line

`CorrLog` concatenates a string and calls `System.out.println` to produce `INFO cid=ord-1042 order placed`, omitting a timestamp so the output stays deterministic. In a real application, always use a logging API rather than concatenating strings by hand—we only do it here so the log format stays transparent without hiding behind a library.

### 2.2 java.util.logging

`JulLine` obtains a logger via `Logger.getLogger("pay")` and disables parent handlers so the default console handler does not print a duplicate line. Its custom `Formatter` outputs only the level and message, and `handler.flush()` ensures buffered output appears immediately.

We skip `SimpleFormatter` because it prepends a changing timestamp on every run. The output `INFO cid=pay-77 captured` uses `pay-77` purely as a placeholder correlation ID.

This is java.util.logging, which ships with the JDK. The formatter skips the time, so the output stays stable.

```java JulLine.java run
import java.util.logging.Formatter;
import java.util.logging.Level;
import java.util.logging.LogRecord;
import java.util.logging.Logger;
import java.util.logging.StreamHandler;

public class JulLine {
    public static void main(String[] args) {
        // java.util.logging prints one stable line with a correlation id
        Logger log = Logger.getLogger("pay");
        log.setUseParentHandlers(false);
        log.setLevel(Level.INFO);
        StreamHandler handler = new StreamHandler(System.out, new Formatter() {
            @Override
            public String format(LogRecord record) {
                return record.getLevel() + " cid=" + record.getMessage() + "\n";
            }
        });
        handler.setLevel(Level.INFO);
        log.addHandler(handler);
        log.info("pay-77 captured");
        handler.flush();
    }
}
```

**Expected output**

```output
INFO cid=pay-77 captured
```

## 3. What not to log

### 3.1 No secrets

Log lines are visible to many engineers and persist in long-term backups, so never log card numbers, passwords, OTPs, or full customer payloads—an order ID and service name are enough. If you need full JSON payloads while debugging, keep `DEBUG` enabled locally and leave production at `INFO`.

### 3.2 One line, one event

Emit one log line per key event—such as `order placed`, `payment captured`, or an error—rather than cramming ten events onto a single line. Keep messages consistent so searches work reliably (`"order placed"` is searchable, whereas `"something broke"` tells you nothing), and keep `cid` as its own distinct field.

## 4. Read the XML

### 4.1 Appender and root

In `logback.xml`, the `STDOUT` appender writes to the console, and `<root level="INFO">` filters out `DEBUG` logs by default. While the XML config itself does not run here, the two Java programs above are actually executed and verified.

### 4.2 Layout docs

You can check all pattern tokens in [Logback layouts](https://logback.qos.ch/manual/layouts.html), where `%X` reads from MDC and `%n` adds a newline. When you later add the real Logback JAR, keep the same `level`, `cid`, `message` shape, and in unit tests assert a single log line rather than a full wall-clock timestamp.

## 5. Commands and config

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

This Logback XML pattern is the shape of real config. No cluster stat was invented. The output below is an example, because this site does not start Elasticsearch, Logstash, or Kibana.

```xml logback.xml
<configuration>
  <appender name="STDOUT" class="ch.qos.logback.core.ConsoleAppender">
    <encoder>
      <pattern>%level cid=%X{cid} %msg%n</pattern>
    </encoder>
  </appender>
  <root level="INFO">
    <appender-ref ref="STDOUT"/>
  </root>
</configuration>
```

Example output, not run in CI:

```output
INFO cid=ord-1042 order placed
```

### 5.2 What you type next

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: SLF4J is the API. Logback is an implementation. | Use this to separate the two names.
line: The programs print a correlation id without a Logback jar. | Use this about the runnable code.
line: ord-1042 is a placeholder, not a real order. | Use this before someone treats it as data.
line: Do not log a card, a password, or a full body. | Use this as the safety line.
line: The XML is an example. The Java output really runs. | Use this to separate the fences.
line: Keep the id on every line, not only on errors. | Use this about correlation.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. API and implementation.** Your business code asks SLF4J's LoggerFactory for a logger. Which implementation sits on the classpath is a runtime choice. That classpath is not on this page, so we show the same idea with the JDK logger: level, id, and message. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.
- **2. JDK stand-in.** CorrLog joins a string and calls println. It is not a framework. It shows that the line should contain the id. The output is exact: INFO cid=ord-1042 order placed. There is no time, so the test stays stable. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.
- **3. What not to log.** A log line is often visible to many people and it stays in backups. Do not write a card number, a password, an OTP, or a whole customer body. An order id and a service name are enough. There is no sample of real customer data here. This page does not start Elasticsearch.
- **4. Read the XML.** In the XML, the STDOUT appender writes to the console. The root level is INFO, so DEBUG does not go out by default. The pattern asks for level, cid, and message. This file works when Logback is on the classpath. It is not here.
- **5. Edge.** Two bindings produce a warning.

## Practice Questions

1. What is the difference between SLF4J and Logback?

:::answer
**Answer:** SLF4J is the API. Logback is an implementation.

1. Code depends on the interface.
2. Keep one implementation.
3. There is no jar here.

**Edges:** Two bindings produce a warning.
:::

2. What is a correlation id?

:::answer
**Answer:** The name of one request that travels on every line.

1. ord-1042 is a placeholder.
2. Do not keep it only on errors.
3. It is not a real order id.

**Edges:** Hiding it inside the message makes search harder.
:::

3. Why is SimpleFormatter not used here?

:::answer
**Answer:** It adds a date that changes every run.

1. The custom format is stable.
2. Flush is for the buffer.
3. Parent handlers are off.

**Edges:** The output has to match exactly.
:::

4. Why is a card number not in the log?

:::answer
**Answer:** The log is visible to many people and stays in backups.

1. An id and a service are enough.
2. Do not write an OTP either.
3. Do not make DEBUG the production default.

**Edges:** Do not write the whole body.
:::

5. Why are the XML example and the Java output different?

:::answer
**Answer:** The XML does not run. The Java programs do.

1. The pattern shows the shape.
2. The Java output is verified.
3. Do not treat them as one fence.

**Edges:** Logback is not on the classpath.
:::

6. What is MDC, without running the class?

:::answer
**Answer:** A small map on the request thread that holds the cid.

1. %X reads that map.
2. That class did not run here.
3. The hand-rolled line prints it directly.

**Edges:** The idea is the same. The jar is different.
:::

## Assignment

Write a small Java file that prints INFO cid=demo-9 item added, with no extra jar. Then on paper write a Logback pattern that has level, cid, and message. Write that demo-9 is a placeholder and why a card number will not enter the line. Do not assert a timestamp.

## Q&A

:::qa
How do you tell SLF4J apart from Logback?
---
SLF4J is the interface your code calls. Logback is an implementation of that interface that builds a line from a pattern. More than one implementation breaks the binding.

The programs in this chapter do not use the jar. They show the same shape with the JDK logger and a hand-rolled line: level, cid, message.
:::

:::qa
Why does a correlation id belong on every line?
---
So every line of one request, both info and error, can be found by one id. If the id is only on the error, you cannot find what happened before it.

ord-1042 and pay-77 are placeholders. They are not a real id from a company. Do not treat them as production data.
:::

:::qa
Why does the formatter remove the time?
---
Because the date changes every run and the output would not match. The lesson wants a stable line. A real production pattern includes the time, but this assert is not on the time.

StreamHandler needs a flush, or the line stays in the buffer. Parent handlers are off so a second line does not appear.
:::

:::qa
What should you not write in a log?
---
A password, a card, an OTP, a token, and a whole customer body. The line is visible to many people and stays in backups. An id and a short message are enough.

Keep a long JSON only on a local debug setting. Leave production at INFO. The next chapter has the level order.
:::

:::qa
Why do you not treat the XML as runnable?
---
This site has no Logback jar, so the XML is not loaded. It is the shape of a pattern. The Java programs compile separately and their output matches.

When you add the jar later, the line should still contain the cid. Do not let a library change remove the id.
:::

:::qa
Why did the program not run MDC?
---
MDC is a Logback class and the jar is not here. The idea is a map on the request thread that holds the cid. The hand-rolled logger prints that cid directly.

The pattern %X{cid} reads that map. The layouts docs are linked. That class does not execute here.
:::

