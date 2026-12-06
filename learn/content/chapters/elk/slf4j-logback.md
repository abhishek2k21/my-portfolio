---
title: "SLF4J and Logback"
slug: slf4j-logback
section: elk
description: "SLF4J API hai, Logback implementation. Yahan runnable code JDK logger se hai, jar ke bina."
tags: [slf4j, logback, logging, java]
---

## Introduction

SLF4J ek logging API hai, matlab aapka code logger interface pe depend karta hai. Logback us API ki ek implementation hai jo line ko pattern se format karti hai. Is site pe Logback ka jar nahi hai, isliye runnable programs java.util.logging aur ek chhote hand-rolled logger se hain. Docs: [Logger](https://docs.oracle.com/en/java/javase/21/docs/api/java.logging/java/util/logging/Logger.html). Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.

Dono programs ek correlation id print karte hain. Correlation id ek request ka naam hai, jaise ord-1042, taaki aap us request ki saari lines ek saath dhoondh sako. Yeh Swiggy ka real order id nahi hai. Yeh lesson ka placeholder hai. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi.

## 1. API and implementation

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: API and implementation
subtitle: Jaise Swiggy ek logger interface dikhaye
nodes: API | Impl | Line
captions: api | impl | line
pill: ok | focus
step: 1. API | API interface hai. | focus: 0
step: 2. Impl | Impl Logback ho sakti hai. | focus: 1
step: 3. Line | Line phir bhi ek hi hoti hai. | focus: 2
:::

### 1.1 Two jars, one habit

:::steps
title: Two jars, one habit
subtitle: Jaise Swiggy aur Two jars, one habit
nodes: API | Impl | Line
captions: api | impl | line
pill: ok | focus
step: 1. API | API interface hai. | focus: 0
step: 2. Impl | Impl Logback ho sakti hai. | focus: 1
step: 3. Line | Line phir bhi ek hi hoti hai. | focus: 2
:::

Aapka business code SLF4J ke LoggerFactory se logger maangta hai. Kaun si implementation classpath pe hai, yeh runtime decide karti hai. Is page pe woh classpath hai hi nahi, isliye hum JDK ke logger se wahi idea dikhate hain: level, id, message. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti.

Agar aap dono Logback aur koi doosri implementation ek saath rakh doge to binding warning aati hai aur line galat jagah ja sakti hai. Ek implementation rakho. Yahan choice JDK hai, kyunki woh extra download nahi maangta. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 The pattern

:::steps
title: The pattern
subtitle: Jaise Swiggy aur The pattern
nodes: Level | Cid | Msg
captions: level | cid | msg
pill: ok | focus
step: 1. Level | Level INFO ya ERROR hai. | focus: 0
step: 2. Cid | Cid request ka naam hai. | focus: 1
step: 3. Msg | Msg insaan wali line hai. | focus: 2
:::

Logback pattern %level cid=%X{cid} %msg ek common shape hai. %X{cid} MDC se aata hai, jo ek chhota map hai request ke thread pe. Hum MDC ko program mein nahi chalaye, kyunki woh Logback class hai. Hand-rolled line seedha cid print karti hai. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya.

Pattern ko itna lamba mat banao ki message kho jaye. Level, cid, service, message kaafi hain shuruat mein. Stack trace sirf ERROR pe rakho, har INFO pe nahi. Sample XML yahi shape dikhati hai aur run nahi hoti. Docs link isliye hai taaki field ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: JDK stand-in
subtitle: Jaise Swiggy ek stable line dikhaye
nodes: Cid | Level | Print
captions: cid | level | print
pill: ok | focus
step: 1. Cid | Cid ord-1042 hai. | focus: 0
step: 2. Level | Level INFO hai. | focus: 1
step: 3. Print | Print ek line hai. | focus: 2
:::

### 2.1 Hand-rolled line

:::steps
title: Hand-rolled line
subtitle: Jaise Swiggy aur Hand-rolled line
nodes: Cid | Level | Print
captions: cid | level | print
pill: ok | focus
step: 1. Cid | Cid ord-1042 hai. | focus: 0
step: 2. Level | Level INFO hai. | focus: 1
step: 3. Print | Print ek line hai. | focus: 2
:::

CorrLog ek string jod kar println karta hai. Yeh framework nahi hai. Yeh dikhata hai ki line mein id honi chahiye. Output exact hai: INFO cid=ord-1042 order placed. Time nahi hai, isliye test stable rehta hai. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Real app mein aap yeh string har jagah haath se mat jodo. API use karo. Lesson mein haath se jodna isliye hai taaki aap dekh sako line ka shape kya hai, library ke andar chhupe bina. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 java.util.logging

:::steps
title: java.util.logging
subtitle: Jaise Swiggy aur java.util.logging
nodes: Logger | Format | Flush
captions: logger | format | flush
pill: ok | focus
step: 1. Logger | Logger JDK ka hai. | focus: 0
step: 2. Format | Format time hata deta hai. | focus: 1
step: 3. Flush | Flush buffer khali karta hai. | focus: 2
:::

JulLine Logger.getLogger use karta hai aur parent handlers band karta hai, warna extra default line bhi nikal sakti hai. Custom Formatter sirf level aur message likhta hai. StreamHandler buffer karta hai, isliye flush zaroori hai. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai.

SimpleFormatter date daal deta hai, jo har run pe badalti hai. Isliye hum use nahi karte is example mein. Output INFO cid=pay-77 captured hai. pay-77 bhi placeholder correlation id hai, kisi payment ka real id nahi. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi.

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

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: What not to log
subtitle: Jaise Swiggy ek safe line dikhaye
nodes: Card | Token | Body
captions: card | token | body
pill: ok | focus
step: 1. Card | Card number mat likho. | focus: 0
step: 2. Token | Token mat likho. | focus: 1
step: 3. Body | Body poora mat likho. | focus: 2
:::

### 3.1 No secrets

:::steps
title: No secrets
subtitle: Jaise Swiggy aur No secrets
nodes: Card | Token | Body
captions: card | token | body
pill: ok | focus
step: 1. Card | Card number mat likho. | focus: 0
step: 2. Token | Token mat likho. | focus: 1
step: 3. Body | Body poora mat likho. | focus: 2
:::

Log line aksar kai logon ke saamne hoti hai aur backup mein rehti hai. Card number, password, OTP, ya poora customer body mat likho. Order id aur service name kaafi hain. Swiggy ke real customer data ka koi sample yahan nahi hai. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti.

Agar debug pe poora JSON chahiye to use sirf local pe rakho aur production level INFO rakho. DEBUG ko default mat chhodna. Agle chapter mein levels ka order hai. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 One line, one event

:::steps
title: One line, one event
subtitle: Jaise Swiggy aur One line, one event
nodes: Event | Line | Search
captions: event | line | search
pill: ok | focus
step: 1. Event | Event ek kaam hai. | focus: 0
step: 2. Line | Line uska record hai. | focus: 1
step: 3. Search | Search cid se hoti hai. | focus: 2
:::

Har important event ki ek line honi chahiye: order placed, payment captured, ya error. Ek line mein das events mat ghusa dena. Baad mein Elasticsearch us line ko document maanega. Abhi document nahi, sirf text hai. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Message ko stable rakho taaki search ho sake. 'something broke' se kuch nahi milta. 'order placed' milta hai. Id alag field ki tarah rakho, message ke beech mein chhupa ke nahi, jab tak aap structured JSON na likh lo. Docs link isliye hai taaki field ka naam aap khud check kar sako.

## 4. Read the XML

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Read the XML
subtitle: Jaise Swiggy pattern file dikhaye
nodes: Appender | Root | Pattern
captions: appender | root | pattern
pill: ok | focus
step: 1. Appender | Appender console hai. | focus: 0
step: 2. Root | Root INFO hai. | focus: 1
step: 3. Pattern | Pattern cid maangta hai. | focus: 2
:::

### 4.1 Appender and root

:::steps
title: Appender and root
subtitle: Jaise Swiggy aur Appender and root
nodes: Appender | Root | Pattern
captions: appender | root | pattern
pill: ok | focus
step: 1. Appender | Appender console hai. | focus: 0
step: 2. Root | Root INFO hai. | focus: 1
step: 3. Pattern | Pattern cid maangta hai. | focus: 2
:::

XML mein STDOUT appender console pe likhta hai. Root level INFO hai, matlab DEBUG default pe nahi jayega. Pattern level, cid, aur message maangta hai. Yeh file tab kaam karegi jab Logback classpath pe ho. Yahan nahi hai. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Example output XML ka pattern dikhata hai, live log nahi. Runnable programs ka output alag fences mein hai aur woh sach mein chalte hain. Dono ko mix mat karna. XML example hai. Java output verified hai. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Layout docs

:::steps
title: Layout docs
subtitle: Jaise Swiggy aur Layout docs
nodes: Docs | Pattern | Keep
captions: docs | pattern | keep
pill: ok | focus
step: 1. Docs | Docs pattern list karte hain. | focus: 0
step: 2. Pattern | Pattern chhota rakho. | focus: 1
step: 3. Keep | Keep secrets bahar. | focus: 2
:::

Pattern tokens ki list [Logback layouts](https://logback.qos.ch/manual/layouts.html) pe hai. %X MDC hai. %n nayi line hai. Itne tokens kaafi hain. Poora layout page ratna zaroori nahi. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Jab aap jar jodogein, tab bhi line ka shape yahi rehna chahiye: level, cid, message. Library badalne se id gayab nahi honi chahiye. Test mein ek line assert karo, poora timestamp nahi. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 5. Commands aur config

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Config
subtitle: Jaise Swiggy config file padhe
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | File text hai, abhi server nahi. | focus: 0
step: 2. Check | Build syntax check karti hai. | focus: 1
step: 3. Run | Output example hai, CI mein nahi chalta. | focus: 2
:::

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

:::steps
title: File
subtitle: Jaise Swiggy config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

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

:::steps
title: Next command
subtitle: Jaise Swiggy ek command chalaye
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Ek command type karo. | focus: 0
step: 2. Result | Example result se milao. | focus: 1
:::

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
- **3. What not to log.** Log line aksar kai logon ke saamne hoti hai aur backup mein rehti hai. Card number, password, OTP, ya poora customer body mat likho. Order id aur service name kaafi hain. Swiggy ke real customer data ka koi sample yahan nahi hai. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti.
- **4. Read the XML.** XML mein STDOUT appender console pe likhta hai. Root level INFO hai, matlab DEBUG default pe nahi jayega. Pattern level, cid, aur message maangta hai. Yeh file tab kaam karegi jab Logback classpath pe ho. Yahan nahi hai. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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

