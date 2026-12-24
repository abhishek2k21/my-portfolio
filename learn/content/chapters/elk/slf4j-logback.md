---
title: "SLF4J and Logback"
slug: slf4j-logback
section: elk
description: "SLF4J API hai, Logback implementation. Yahan runnable code JDK logger se hai, jar ke bina."
tags: [slf4j, logback, logging, java]
---

## Introduction

SLF4J ek logging facade (API) hai jise aapka application code call karta hai, jabki Logback uski ek implementation hai jo har log line ko pattern ke hisaab se format karti hai. Kyunki is site par Logback JAR maujood nahi hai, isliye runnable programs `java.util.logging` aur ek chhote hand-rolled logger ka use karte hain—zyada details ke liye JDK [Logger](https://docs.oracle.com/en/java/javase/21/docs/api/java.logging/java/util/logging/Logger.html) docs dekh sakte ho.

Dono programs ek correlation ID (`ord-1042` ya `pay-77`) print karte hain jo ek hi request ki saari log lines ko aapas mein jodta hai. Yeh sirf lesson placeholders hain, Swiggy ke real order IDs nahi.

## 1. API and implementation

### 1.1 Two jars, one habit

Aapka business logic SLF4J ke `LoggerFactory` se logger maangta hai, aur runtime classpath par jo implementation hoti hai wahi output handle karti hai. Classpath par kabhi Logback aur koi doosri SLF4J implementation ek saath mat rakho, warna binding warning aayegi aur logs galat jagah ja sakte hain. Yahan hum built-in JDK logger use karte hain taaki koi extra JAR download na karna pade.

### 1.2 The pattern

`%level cid=%X{cid} %msg` jaisa common Logback pattern `cid` ko MDC (Mapped Diagnostic Context) se nikalta hai, jo active request ka thread-local map hota hai. Kyunki MDC Logback library ka hissa hai, isliye hamara hand-rolled program seedha `cid` print karta hai. Pattern ko chhota rakho—`level`, `cid`, `service`, aur `msg` kaafi hain—aur stack traces sirf `ERROR` lines par rakho, har `INFO` par nahi.

Yeh hand-rolled logger hai. Logback ka jar is site pe nahi hai, isliye program seedha ek line print karta hai.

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

`CorrLog` ek string jod kar `System.out.println` chalata hai aur `INFO cid=ord-1042 order placed` print karta hai—bina timestamp ke taaki output fixed rahe. Asli app mein hamesha logging API use karo, har jagah haath se strings mat jodo; yahan haath se isliye joda hai taaki log format bina kisi library ke andar chhupe saaf dikhe.

### 2.2 java.util.logging

`JulLine` `Logger.getLogger("pay")` se logger leta hai aur parent handlers band kar deta hai taaki default console handler duplicate line na print kare. Iska custom `Formatter` sirf level aur message likhta hai, aur `handler.flush()` buffered output ko turant print karta hai.

Humne `SimpleFormatter` isliye nahi lagaya kyunki woh har run par badalta hua timestamp jodta hai. Output `INFO cid=pay-77 captured` mein `pay-77` sirf ek placeholder correlation ID hai.

Yeh java.util.logging hai, JDK ke saath aata hai. Formatter time nahi likhta, isliye output stable rehta hai.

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

Log lines kai engineers dekhte hain aur woh lambe samay tak backups mein rehti hain, isliye kabhi card numbers, passwords, OTPs, ya poora customer body mat likho—order ID aur service name kaafi hain. Agar debugging ke liye poora JSON chahiye ho to `DEBUG` sirf local machine par chalao aur production ko `INFO` par rakho.

### 3.2 One line, one event

Har zaroori event ke liye ek alag log line likho—jaise `order placed`, `payment captured`, ya error—ek hi line mein das events mat bharo. Messages ko consistent rakho taaki search sahi chale (`"order placed"` se search aasan hoti hai, jabki `"something broke"` se kuch pata nahi chalta), aur `cid` ko alag field mein rakho.

## 4. Read the XML

### 4.1 Appender and root

`logback.xml` mein `STDOUT` appender console par likhta hai, aur `<root level="INFO">` default mein `DEBUG` logs ko rok deta hai. Yahan XML config sirf syntax example hai, jabki upar wale dono Java programs sach mein run aur verify kiye gaye hain.

### 4.2 Layout docs

Saare pattern tokens aap [Logback layouts](https://logback.qos.ch/manual/layouts.html) mein dekh sakte ho, jahan `%X` MDC se value padhta hai aur `%n` nayi line deta hai. Jab aap baad mein asli Logback JAR lagayein, to line ka shape yahi (`level`, `cid`, `message`) rakho, aur unit tests mein poore timestamp ke bajaye ek log line assert karo.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh Logback XML pattern asli config ka shape hai. Koi cluster stat invent nahi kiya gaya. Neeche ka output example hai, kyunki yeh site Elasticsearch, Logstash, ya Kibana start nahi karti.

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

Example output, CI mein nahi chalta:

```output
INFO cid=ord-1042 order placed
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: SLF4J is the API. Logback is an implementation. | SLF4J API hai. Logback implementation hai.
line: The programs print a correlation id without a Logback jar. | Programs correlation id print karte hain, bina Logback jar ke.
line: ord-1042 is a placeholder, not a real order. | ord-1042 placeholder hai, real order nahi.
line: Do not log a card, a password, or a full body. | Card, password, ya poora body log mat karo.
line: The XML is an example. The Java output really runs. | XML example hai. Java output sach mein chalta hai.
line: Keep the id on every line, not only on errors. | Id har line pe rakho, sirf error pe nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. API and implementation.** Aapka business code SLF4J ke LoggerFactory se logger maangta hai. Kaun si implementation classpath pe hai, yeh runtime decide karti hai. Is page pe woh classpath hai hi nahi, isliye hum JDK ke logger se wahi idea dikhate hain: level, id, message. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti.
- **2. JDK stand-in.** CorrLog ek string jod kar println karta hai. Yeh framework nahi hai. Yeh dikhata hai ki line mein id honi chahiye. Output exact hai: INFO cid=ord-1042 order placed. Time nahi hai, isliye test stable rehta hai. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. What not to log.** Log line aksar kai logon ke saamne hoti hai aur backup mein rehti hai. Card number, password, OTP, ya poora customer body mat likho. Order id aur service name kaafi hain. Swiggy ke real customer data ka koi sample yahan nahi hai. Yeh page Elasticsearch start nahi karti.
- **4. Read the XML.** XML mein STDOUT appender console pe likhta hai. Root level INFO hai, matlab DEBUG default pe nahi jayega. Pattern level, cid, aur message maangta hai. Yeh file tab kaam karegi jab Logback classpath pe ho. Yahan nahi hai.
- **5. Edge.** Do bindings warning deti hain.

## Practice Questions

1. SLF4J aur Logback ka farak?

:::answer
**Jawab:** SLF4J API hai. Logback implementation hai.

1. Code interface pe depend kare.
2. Ek implementation rakho.
3. Yahan jar nahi hai.

**Edges:** Do bindings warning deti hain.
:::

2. Correlation id kya hai?

:::answer
**Jawab:** Ek request ka naam jo har line pe chalta hai.

1. ord-1042 placeholder hai.
2. Sirf error pe mat rakho.
3. Real order id nahi hai.

**Edges:** Message ke andar chhupana search ko mushkil banata hai.
:::

3. SimpleFormatter yahan kyun nahi?

:::answer
**Jawab:** Woh date daalta hai jo har run badalti hai.

1. Custom format stable hai.
2. Flush buffer ke liye hai.
3. Parent handlers band hain.

**Edges:** Output exact match hona chahiye.
:::

4. Log mein card number kyun nahi?

:::answer
**Jawab:** Log kai logon ko dikhti hai aur backup mein rehti hai.

1. Id aur service kaafi hain.
2. OTP bhi mat likho.
3. DEBUG ko production default mat banao.

**Edges:** Poora body mat likho.
:::

5. XML example aur Java output alag kyun hain?

:::answer
**Jawab:** XML run nahi hoti. Java programs chalte hain.

1. Pattern shape dikhata hai.
2. Java output verified hai.
3. Dono ko ek fence mat samjho.

**Edges:** Logback classpath pe nahi hai.
:::

6. MDC kya hai, bina class chalaye?

:::answer
**Jawab:** Request thread pe ek chhota map jisme cid rakhi jaati hai.

1. %X us map ko padhta hai.
2. Yahan woh class nahi chali.
3. Hand-rolled line seedha print karti hai.

**Edges:** Idea same hai, jar alag hai.
:::

## Assignment

Ek chhoti Java file likho jo INFO cid=demo-9 item added print kare, bina kisi extra jar ke. Phir paper pe Logback pattern likho jisme level, cid, aur message hon. Likho ki demo-9 placeholder hai aur card number line mein kyun nahi aayega. Timestamp assert mat karna.

## Q&A

:::qa
SLF4J ko Logback se alag kaise bataoge?
---
SLF4J interface hai jise aapka code call karta hai. Logback us interface ki implementation hai jo pattern se line banati hai. Ek se zyada implementation binding ko tod deti hai.

Is chapter ke programs jar use nahi karte. Woh JDK logger aur ek hand-rolled line se wahi shape dikhate hain: level, cid, message.
:::

:::qa
Correlation id har line pe kyun chahiye?
---
Taaki ek request ki saari lines, info aur error dono, ek id se mil jayein. Sirf error pe id ho to aap usse pehle kya hua woh nahi dhoondh paate.

ord-1042 aur pay-77 placeholders hain. Kisi company ka real id nahi. Inhe production data mat samajhna.
:::

:::qa
Formatter time kyun hataata hai?
---
Kyunki date har run badalti hai aur output match nahi karta. Lesson ko stable line chahiye. Real production pattern mein time hota hai, lekin yahan assert time pe nahi hai.

StreamHandler ko flush chahiye, warna line buffer mein reh jaati hai. Parent handlers band hain taaki doosri line na nikle.
:::

:::qa
Log mein kya nahi likhna chahiye?
---
Password, card, OTP, token, aur poora customer body. Line kai logon ko dikhti hai aur backup mein rehti hai. Id aur short message kaafi hain.

DEBUG pe lamba JSON sirf local pe rakho. Production INFO pe chhodo. Agle chapter mein level order hai.
:::

:::qa
XML ko runnable kyun nahi maante?
---
Is site pe Logback jar nahi hai, isliye XML load nahi hoti. Woh pattern ka shape hai. Java programs alag se compile hote hain aur unka output match hota hai.

Jab aap jar jodoge tab bhi line mein cid rehna chahiye. Library badalne se id mat hatne dena.
:::

:::qa
MDC ko program mein kyun nahi chalaya?
---
MDC Logback ki class hai aur jar yahan nahi hai. Idea yeh hai ki request thread pe ek map cid rakhe. Hand-rolled logger wahi cid seedha print karta hai.

Pattern %X{cid} us map ko padhta hai. Docs layouts page pe hain. Yahan woh class execute nahi hoti.
:::

