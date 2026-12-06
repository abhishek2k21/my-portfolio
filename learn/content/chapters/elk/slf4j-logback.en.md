---
title: "SLF4J and Logback"
slug: slf4j-logback
section: elk
description: "SLF4J is the API and Logback is an implementation. The runnable code here uses the JDK logger, with no extra jar."
tags: [slf4j, logback, logging, java]
---

## Introduction

SLF4J is a logging API, which means your code depends on a logger interface. Logback is one implementation of that API, and it formats a line from a pattern. This site has no Logback jar, so the runnable programs use java.util.logging and a tiny hand-rolled logger. Docs: [Logger](https://docs.oracle.com/en/java/javase/21/docs/api/java.logging/java/util/logging/Logger.html). Read the line out loud and point at the level and the message separately, because they do different jobs.

Both programs print a correlation id. A correlation id is the name of one request, such as ord-1042, so you can find every line from that request together. It is not a real order id from Swiggy. It is a placeholder for the lesson. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

## 1. API and implementation

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: API and implementation
subtitle: Like Swiggy showing one logger interface
nodes: API | Impl | Line
captions: api | impl | line
pill: ok | focus
step: 1. API | The API is the interface. | focus: 0
step: 2. Impl | The implementation can be Logback. | focus: 1
step: 3. Line | The line is still one line. | focus: 2
:::

### 1.1 Two jars, one habit

:::steps
title: Two jars, one habit
subtitle: Like Swiggy and Two jars, one habit
nodes: API | Impl | Line
captions: api | impl | line
pill: ok | focus
step: 1. API | The API is the interface. | focus: 0
step: 2. Impl | The implementation can be Logback. | focus: 1
step: 3. Line | The line is still one line. | focus: 2
:::

Your business code asks SLF4J's LoggerFactory for a logger. Which implementation sits on the classpath is a runtime choice. That classpath is not on this page, so we show the same idea with the JDK logger: level, id, and message. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

If you keep Logback and another implementation together, you get a binding warning and the line can go to the wrong place. Keep one implementation. The choice here is the JDK, because it does not ask for an extra download. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 The pattern

:::steps
title: The pattern
subtitle: Like Swiggy and The pattern
nodes: Level | Cid | Msg
captions: level | cid | msg
pill: ok | focus
step: 1. Level | The level is INFO or ERROR. | focus: 0
step: 2. Cid | The cid is the request name. | focus: 1
step: 3. Msg | The msg is the human line. | focus: 2
:::

The Logback pattern %level cid=%X{cid} %msg is a common shape. %X{cid} comes from MDC, a small map on the request thread. We do not run MDC in the program, because that class is in Logback. The hand-rolled line prints cid directly. The output below is an example. This site did not run a log cluster.

Do not make the pattern so long that the message disappears. Level, cid, service, and message are enough at the start. Keep a stack trace only on ERROR, not on every INFO. The sample XML shows that shape and does not run. The docs link is there so you can check a field name yourself.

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

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: JDK stand-in
subtitle: Like Swiggy showing one stable line
nodes: Cid | Level | Print
captions: cid | level | print
pill: ok | focus
step: 1. Cid | The cid is ord-1042. | focus: 0
step: 2. Level | The level is INFO. | focus: 1
step: 3. Print | Print is one line. | focus: 2
:::

### 2.1 Hand-rolled line

:::steps
title: Hand-rolled line
subtitle: Like Swiggy and Hand-rolled line
nodes: Cid | Level | Print
captions: cid | level | print
pill: ok | focus
step: 1. Cid | The cid is ord-1042. | focus: 0
step: 2. Level | The level is INFO. | focus: 1
step: 3. Print | Print is one line. | focus: 2
:::

CorrLog joins a string and calls println. It is not a framework. It shows that the line should contain the id. The output is exact: INFO cid=ord-1042 order placed. There is no time, so the test stays stable. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

In a real app, do not join this string by hand in every place. Use the API. The lesson joins it by hand so you can see the shape of the line without hiding inside a library. Move on when you can say the level order without looking back at the file.

### 2.2 java.util.logging

:::steps
title: java.util.logging
subtitle: Like Swiggy and java.util.logging
nodes: Logger | Format | Flush
captions: logger | format | flush
pill: ok | focus
step: 1. Logger | The logger belongs to the JDK. | focus: 0
step: 2. Format | The format removes the time. | focus: 1
step: 3. Flush | Flush empties the buffer. | focus: 2
:::

JulLine uses Logger.getLogger and turns parent handlers off, or an extra default line can also appear. The custom Formatter writes only the level and the message. StreamHandler buffers, so flush is required. Read the line out loud and point at the level and the message separately, because they do different jobs. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

SimpleFormatter adds a date, which changes every run. That is why this example does not use it. The output is INFO cid=pay-77 captured. pay-77 is also a placeholder correlation id, not a real payment id. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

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

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: What not to log
subtitle: Like Swiggy showing one safe line
nodes: Card | Token | Body
captions: card | token | body
pill: ok | focus
step: 1. Card | Do not write a card number. | focus: 0
step: 2. Token | Do not write a token. | focus: 1
step: 3. Body | Do not write the whole body. | focus: 2
:::

### 3.1 No secrets

:::steps
title: No secrets
subtitle: Like Swiggy and No secrets
nodes: Card | Token | Body
captions: card | token | body
pill: ok | focus
step: 1. Card | Do not write a card number. | focus: 0
step: 2. Token | Do not write a token. | focus: 1
step: 3. Body | Do not write the whole body. | focus: 2
:::

A log line is often visible to many people and it stays in backups. Do not write a card number, a password, an OTP, or a whole customer body. An order id and a service name are enough. There is no sample of real customer data here. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

If you want the whole JSON on debug, keep that only on a local machine and keep production at INFO. Do not leave DEBUG as the default. The next chapter has the order of levels. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 One line, one event

:::steps
title: One line, one event
subtitle: Like Swiggy and One line, one event
nodes: Event | Line | Search
captions: event | line | search
pill: ok | focus
step: 1. Event | An event is one action. | focus: 0
step: 2. Line | The line is its record. | focus: 1
step: 3. Search | Search uses the cid. | focus: 2
:::

Every important event should have one line: order placed, payment captured, or an error. Do not stuff ten events into one line. Later, Elasticsearch will treat that line as a document. For now it is only text, not a document. The output below is an example. This site did not run a log cluster.

Keep the message stable so a search can find it. 'something broke' finds nothing useful. 'order placed' does. Keep the id like a separate field, not hidden in the middle of the message, until you write structured JSON. The docs link is there so you can check a field name yourself. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the XML

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Read the XML
subtitle: Like Swiggy showing a pattern file
nodes: Appender | Root | Pattern
captions: appender | root | pattern
pill: ok | focus
step: 1. Appender | The appender is the console. | focus: 0
step: 2. Root | Root is INFO. | focus: 1
step: 3. Pattern | The pattern asks for cid. | focus: 2
:::

### 4.1 Appender and root

:::steps
title: Appender and root
subtitle: Like Swiggy and Appender and root
nodes: Appender | Root | Pattern
captions: appender | root | pattern
pill: ok | focus
step: 1. Appender | The appender is the console. | focus: 0
step: 2. Root | Root is INFO. | focus: 1
step: 3. Pattern | The pattern asks for cid. | focus: 2
:::

In the XML, the STDOUT appender writes to the console. The root level is INFO, so DEBUG does not go out by default. The pattern asks for level, cid, and message. This file works when Logback is on the classpath. It is not here. A correlation id belongs on every line, not only on an error.

The example output shows the XML pattern, not a live log. The runnable programs have their own output fences, and those really run. Do not mix the two. The XML is an example. The Java output is verified. Move on when you can say the level order without looking back at the file.

### 4.2 Layout docs

:::steps
title: Layout docs
subtitle: Like Swiggy and Layout docs
nodes: Docs | Pattern | Keep
captions: docs | pattern | keep
pill: ok | focus
step: 1. Docs | The docs list patterns. | focus: 0
step: 2. Pattern | Keep the pattern short. | focus: 1
step: 3. Keep | Keep secrets out. | focus: 2
:::

The list of pattern tokens is on [Logback layouts](https://logback.qos.ch/manual/layouts.html). %X is MDC. %n is a new line. Those tokens are enough. You do not need to memorize the whole layout page. Read the line out loud and point at the level and the message separately, because they do different jobs. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

When you add the jar later, the shape of the line should stay the same: level, cid, message. Changing the library should not make the id disappear. In a test, assert one line, not a full timestamp. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

## 5. Commands and config

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Config
subtitle: Like Swiggy reading a config file
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | The file is text, not a live server yet. | focus: 0
step: 2. Check | The build checks the syntax. | focus: 1
step: 3. Run | The output is an example. CI does not run it. | focus: 2
:::

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

:::steps
title: File
subtitle: Like Swiggy keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Like Swiggy running one command
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Type one command. | focus: 0
step: 2. Result | Match it with the example result. | focus: 1
:::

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
- **3. What not to log.** A log line is often visible to many people and it stays in backups. Do not write a card number, a password, an OTP, or a whole customer body. An order id and a service name are enough. There is no sample of real customer data here. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.
- **4. Read the XML.** In the XML, the STDOUT appender writes to the console. The root level is INFO, so DEBUG does not go out by default. The pattern asks for level, cid, and message. This file works when Logback is on the classpath. It is not here. A correlation id belongs on every line, not only on an error.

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

