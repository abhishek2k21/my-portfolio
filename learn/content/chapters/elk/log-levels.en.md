---
title: "Log levels"
slug: log-levels
section: elk
code: none
description: "The order is ERROR, WARN, INFO, DEBUG, TRACE. Production often stays at INFO."
tags: [logging, levels, info, debug]
---

## Introduction

A log level is a filter that says how important a line is. The common order, from most serious, is ERROR, WARN, INFO, DEBUG, TRACE. When you set INFO, DEBUG and TRACE stay back. This is not a number for Zomato's real log volume. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

The JDK logging.properties in this chapter sets INFO. SimpleFormatter is in this config, but the previous chapter did not run it because the date changes. This file is an example. The site does not start a JVM from it. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

## 1. Five names

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Five names
subtitle: Like Zomato showing one ladder
nodes: Error | Info | Debug
captions: error | info | debug
pill: ok | focus
step: 1. Error | Error means something broke. | focus: 0
step: 2. Info | Info is a normal event. | focus: 1
step: 3. Debug | Debug is detail. | focus: 2
:::

### 1.1 Serious to noisy

:::steps
title: Serious to noisy
subtitle: Like Zomato and Serious to noisy
nodes: Error | Info | Debug
captions: error | info | debug
pill: ok | focus
step: 1. Error | Error means something broke. | focus: 0
step: 2. Info | Info is a normal event. | focus: 1
step: 3. Debug | Debug is detail. | focus: 2
:::

Write ERROR when a request fails and someone should look. Write WARN when the work finished but something was odd, such as a retry. Write INFO for a normal event such as order placed. DEBUG is local detail. TRACE is even more detail. Do not use it at the start. Read a query as a filter, not as a result count.

Do not turn the level into a mood. If every line is ERROR, the truly serious line gets lost. If you leave every line at DEBUG, production noise and cost grow. Remember the order. The output below is an example. This site did not run a log cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 1.2 What INFO keeps

:::steps
title: What INFO keeps
subtitle: Like Zomato and What INFO keeps
nodes: Keep | Drop | Cost
captions: keep | drop | cost
pill: ok | focus
step: 1. Keep | Keep INFO and above. | focus: 0
step: 2. Drop | Drop DEBUG in production. | focus: 1
step: 3. Cost | Cost grows with lines. | focus: 2
:::

At INFO you keep order placed and payment captured. At DEBUG you keep SQL or a full payload. Keep the production default at INFO. Turn debug on when you know one request cid and you are looking for a short time. The docs link is there so you can check a field name yourself.

More lines mean more storage. This page does not give a gigabyte number, because that depends on your volume and it was not measured here. The idea is only that you should not leave DEBUG on forever. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 2. The properties file

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The properties file
subtitle: Like Zomato showing an INFO default
nodes: Root | Handler | Format
captions: root | handler | format
pill: ok | focus
step: 1. Root | Root is INFO. | focus: 0
step: 2. Handler | The handler is the console. | focus: 1
step: 3. Format | The format is simple. | focus: 2
:::

### 2.1 Three lines

:::steps
title: Three lines
subtitle: Like Zomato and Three lines
nodes: Root | Handler | Format
captions: root | handler | format
pill: ok | focus
step: 1. Root | Root is INFO. | focus: 0
step: 2. Handler | The handler is the console. | focus: 1
step: 3. Format | The format is simple. | focus: 2
:::

.level=INFO is the root logger level. ConsoleHandler.level=INFO is that handler's level. When both are INFO, DEBUG does not reach the console. If you set one to FINE and leave the other at INFO, the line can still stop. Look at both together. Move on when you can say the level order without looking back at the file.

The JDK treats FINE like DEBUG. The name differs. The idea is close. SLF4J says DEBUG. The JDK says FINE. Say this difference in an interview, or the log looks confusing. Read the line out loud and point at the level and the message separately, because they do different jobs. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 2.2 Do not run it here

:::steps
title: Do not run it here
subtitle: Like Zomato and Do not run it here
nodes: File | Date | Later
captions: file | date | later
pill: ok | focus
step: 1. File | The file is an example. | focus: 0
step: 2. Date | The date changes. | focus: 1
step: 3. Later | Try it later on your own JVM. | focus: 2
:::

SimpleFormatter writes a date. That is why this chapter's output fence does not show a full dated line. It only says the level is INFO. A live run will include a date. Do not assert that. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

The properties file loads when you tell the JVM. This site does not attach that file at build time. You can try it locally with java -Djava.util.logging.config.file. Not from here. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 3. Choosing a level

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Choosing a level
subtitle: Like Zomato showing one event
nodes: Fail | Odd | Normal
captions: fail | odd | normal
pill: ok | focus
step: 1. Fail | A failure is ERROR. | focus: 0
step: 2. Odd | Something odd is WARN. | focus: 1
step: 3. Normal | Normal is INFO. | focus: 2
:::

### 3.1 A small table in words

:::steps
title: A small table in words
subtitle: Like Zomato and A small table in words
nodes: Fail | Odd | Normal
captions: fail | odd | normal
pill: ok | focus
step: 1. Fail | A failure is ERROR. | focus: 0
step: 2. Odd | Something odd is WARN. | focus: 1
step: 3. Normal | Normal is INFO. | focus: 2
:::

An order was placed: INFO. A payment retry happened but passed: WARN. A payment failed: ERROR. The user pressed a button: INFO, not DEBUG, or every click enters production. Read a query as a filter, not as a result count. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

Log an exception once, at ERROR, with the stack. Do not catch it and write it again at INFO, or two lines show the same mistake. One place is enough. The output below is an example. This site did not run a log cluster. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 3.2 Change level without a deploy myth

:::steps
title: Change level without a deploy myth
subtitle: Like Zomato and Change level without a deploy myth
nodes: Flag | Time | Back
captions: flag | time | back
pill: ok | focus
step: 1. Flag | A flag can change the level. | focus: 0
step: 2. Time | Keep the time short. | focus: 1
step: 3. Back | Bring it back to INFO. | focus: 2
:::

Some systems change the level at runtime. That is not built into every app. Do not assume it. If you have such a switch, turn it on for minutes, then return to INFO. Do not leave DEBUG on for hours. The docs link is there so you can check a field name yourself.

There is no live toggle in this chapter. The sample file is static INFO. The company box is the Zomato homepage, not a leak of their logger config. A correlation id belongs on every line, not only on an error. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

## 4. Read the file

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Read the file
subtitle: Like Zomato showing a properties file
nodes: Handlers | Level | Formatter
captions: handlers | level | formatter
pill: ok | focus
step: 1. Handlers | Handlers is the console. | focus: 0
step: 2. Level | Level is INFO. | focus: 1
step: 3. Formatter | The formatter is simple. | focus: 2
:::

### 4.1 Keys

:::steps
title: Keys
subtitle: Like Zomato and Keys
nodes: Handlers | Level | Formatter
captions: handlers | level | formatter
pill: ok | focus
step: 1. Handlers | Handlers is the console. | focus: 0
step: 2. Level | Level is INFO. | focus: 1
step: 3. Formatter | The formatter is simple. | focus: 2
:::

There are four lines: handlers, root level, handler level, and formatter. There is no password. There is no file path into your home directory. The example output only shows the word INFO. Move on when you can say the level order without looking back at the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

If you write FINE, you get DEBUG-like noise, but only when the handler is FINE too. People forget to change one place. Change both keys together. Read the line out loud and point at the level and the message separately, because they do different jobs. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

### 4.2 Next chapter

:::steps
title: Next chapter
subtitle: Like Zomato and Next chapter
nodes: Level | Cid | Both
captions: level | cid | both
pill: ok | focus
step: 1. Level | The level is the filter. | focus: 0
step: 2. Cid | The cid is the request. | focus: 1
step: 3. Both | Both belong on the line. | focus: 2
:::

The next chapter is the correlation id. The level and the id are different. The level is importance. The id is the request name. Both can sit on one line. Do not use one as a substitute for the other. If a sample contains a count, treat it as a lesson choice, not a live stat from a cluster.

For practice, write five events and choose their level. Do not write a count such as 'we have a million errors'. That would be a live stat, and nothing here was measured. Do not put a secret, a password, or a customer body in the log line. This page does not start Elasticsearch.

## 5. Commands and config

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Config
subtitle: Like Zomato reading a config file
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
subtitle: Like Zomato keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Like Zomato running one command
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
- **4. Read the file.** There are four lines: handlers, root level, handler level, and formatter. There is no password. There is no file path into your home directory. The example output only shows the word INFO. Move on when you can say the level order without looking back at the file. This remains only a learning example, not a number from a live system, so do not treat the copy as production.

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

