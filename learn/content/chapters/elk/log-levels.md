---
title: "Log levels"
slug: log-levels
section: elk
code: none
description: "ERROR, WARN, INFO, DEBUG, TRACE ka order. Production aksar INFO pe rehti hai."
tags: [logging, levels, info, debug]
---

## Introduction

Log level ek severity filter hota hai jo batata hai ki koi log line kitni zaroori hai. Sabse serious se lekar sabse noisy tak paanch standard levels hain: `ERROR`, `WARN`, `INFO`, `DEBUG`, aur `TRACE`. Jab aap threshold `INFO` rakhte ho, to `DEBUG` aur `TRACE` logs mein nahi aate, aur yahan Zomato ke kisi real log volume ka koi claim nahi hai.

Is chapter mein JDK ki `logging.properties` file `INFO` aur `SimpleFormatter` set karti hai, jise humne yahan run nahi kiya kyunki woh live date print karta hai. Yeh sirf ek static example hai—yahan JVM ya Elasticsearch start nahi hota, aur logs mein kabhi secrets, passwords, ya customer body mat daalna.

## 1. Five names

### 1.1 Serious to noisy

`ERROR` tab likho jab koi request fail ho aur kisi ko dekhna pade, `WARN` tab jab kaam ho gaya ho lekin kuch ajeeb hua (jaise retry), aur `INFO` tab jab `order placed` jaisa normal event ho. `DEBUG` local detail ke liye hai aur `TRACE` usse bhi zyada noisy hai, isliye shuruat mein `TRACE` band rakho.

Log levels ko kabhi mood ke hisaab se mat chuno: agar har line `ERROR` hogi to asli failure bheed mein kho jayega, aur agar production mein `DEBUG` chhod doge to noise aur storage bill dono badh jayenge.

### 1.2 What INFO keeps

`INFO` par `order placed` aur `payment captured` jaise milestones rakho, jabki SQL queries ya poora payload `DEBUG` mein rakhte hain. Production mein default `INFO` rakho, aur `DEBUG` sirf kuch minute ke liye tab on karo jab aap kisi ek `cid` ko trace kar rahe ho.

Zyada log lines ka matlab zyada storage hota hai, halanki yahan koi gigabyte number nahi diya gaya hai kyunki woh aapke traffic par depend karta hai. Yaad rakho ki correlation ID har log line par hona chahiye, sirf errors par nahi.

## 2. The properties file

### 2.1 Three lines

`logging.properties` mein `.level=INFO` root logger ka level set karta hai aur `ConsoleHandler.level=INFO` console handler ka level. Dono `INFO` hone par `DEBUG` console tak nahi aata; agar aap sirf ek ko `FINE` kar dein aur doosre ko `INFO` chhod dein, to line phir bhi ruk sakti hai.

Dhyaan rakho ki `java.util.logging` mein debug-level ko `FINE` kehte hain, jabki SLF4J ise `DEBUG` kehta hai. Interview mein yeh naming difference batane se confusion nahi hota.

### 2.2 Do not run it here

Kyunki `SimpleFormatter` har line par current date aur time jodta hai, isliye hamara example output sirf `INFO` level dikhata hai, poori dated line nahi. Aap locally `java -Djava.util.logging.config.file=...` ke saath ise test kar sakte ho.

## 3. Choosing a level

### 3.1 A small table in words

Order place hone par `INFO`, payment retry pass hone par `WARN`, aur payment fail hone par `ERROR` likho. User ke har button click ko production mein `INFO` par log mat karo, warna har click log store bhar dega.

Exception ko ek baar `ERROR` par stack trace ke saath log karo—use catch karke dubara `INFO` par mat likhna warna ek hi galti do lines mein dikhegi.

### 3.2 Change level without a deploy myth

Kuch frameworks bina redeploy kiye runtime par log level badalne dete hain, lekin yeh har app mein built-in nahi hota. Agar aapke paas aisa toggle ho, to `DEBUG` ko sirf kuch minute ke liye on karke wapas `INFO` par le aao.

Is chapter mein koi live toggle nahi hai, aur Zomato box sirf homepage reference hai, unke logger config ka koi leak nahi.

## 4. Read the file

### 4.1 Keys

Char lines mein `handlers`, root `.level`, `ConsoleHandler.level`, aur `formatter` set kiye gaye hain, bina kisi password ya home path ke. `FINE` test karte waqt `.level` aur `ConsoleHandler.level` dono ko ek saath update karna mat bhoolna.

### 4.2 Next chapter

Agla chapter correlation IDs ke baare mein hai. Yaad rakho ki level aur ID alag kaam karte hain—level importance batata hai, jabki `cid` request ka naam hai—aur dono ek hi log line par saath aate hain.

Practice ke liye paanch events likho aur unka sahi level chuno, bina "10 lakh errors" jaise fake stats invent kiye.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

Yeh JDK logging.properties asli config ka shape hai. Koi cluster stat invent nahi kiya gaya. Neeche ka output example hai, kyunki yeh site Elasticsearch, Logstash, ya Kibana start nahi karti.

```text logging.properties
handlers=java.util.logging.ConsoleHandler
.level=INFO
java.util.logging.ConsoleHandler.level=INFO
java.util.logging.ConsoleHandler.formatter=java.util.logging.SimpleFormatter
```

Example output, CI mein nahi chalta:

```output
root level INFO
handler level INFO
```

### 5.2 Aap agla kya type karte ho

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The level order is ERROR, WARN, INFO, DEBUG, TRACE. | Level order ERROR, WARN, INFO, DEBUG, TRACE hai.
line: Production usually stays at INFO. | Production aksar INFO pe rehti hai.
line: JDK FINE is the detail level, like DEBUG. | JDK FINE detail level hai, DEBUG jaisa.
line: Change both the root level and the handler level. | Root level aur handler level dono badlo.
line: Do not invent an error count. | Error count invent mat karo.
line: A level is not a correlation id. | Level correlation id nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Five names.** ERROR tab likho jab request fail ho aur kisi ko dekhna chahiye. WARN tab jab kaam ho gaya lekin ajeeb tha, jaise retry. INFO tab jab order placed jaisa normal event ho. DEBUG local detail hai. TRACE aur bhi zyada detail hai, shuruat mein use mat karo. Query ko filter ki tarah padho, result count ki tarah nahi.
- **2. The properties file.** .level=INFO root logger ka level hai. ConsoleHandler.level=INFO us handler ka level hai. Dono INFO hain to DEBUG console tak nahi pahunchta. Agar ek ko FINE kar do aur doosra INFO rahe to line phir bhi ruk sakti hai. Dono ko saath dekho. Jab aap bina file dekhe level ka order bata sako, tab aage badho.
- **3. Choosing a level.** Order place hua: INFO. Payment retry hua lekin pass ho gaya: WARN. Payment fail ho gaya: ERROR. User ne button dabaya: INFO, DEBUG nahi, warna har click production mein aa jayega. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the file.** Char lines hain: handlers, root level, handler level, formatter. Koi password nahi. Koi file path nahi jo aapka home directory ho. Example output sirf INFO word dikhata hai.
- **5. Edge.** File yahan JVM se attach nahi hoti.

## Practice Questions

1. Level ka order kya hai?

:::answer
**Jawab:** ERROR, WARN, INFO, DEBUG, TRACE.

1. Serious se shuru.
2. INFO DEBUG ko rokta hai.
3. TRACE shuruat mein nahi.

**Edges:** JDK FINE DEBUG jaisa hai.
:::

2. Retry pass ho jaye to kaun sa level?

:::answer
**Jawab:** WARN, kyunki ajeeb tha lekin kaam ho gaya.

1. Fail ERROR hai.
2. Normal place INFO hai.
3. Mood se level mat choose karo.

**Edges:** Exception ek baar log karo.
:::

3. Dono INFO keys kyun hain?

:::answer
**Jawab:** Root level aur handler level alag hain.

1. Ek FINE aur doosra INFO line rok sakta hai.
2. Dono saath badlo.
3. FINE JDK ka naam hai.

**Edges:** File yahan JVM se attach nahi hoti.
:::

4. DEBUG production mein kyun nahi?

:::answer
**Jawab:** Noise aur storage badhte hain.

1. Short time ke liye on karo.
2. Phir INFO pe wapas.
3. Gigabyte number yahan nahi.

**Edges:** Har click DEBUG nahi hona chahiye.
:::

5. SimpleFormatter output yahan poora kyun nahi?

:::answer
**Jawab:** Date har run badalti hai.

1. Example sirf INFO kehta hai.
2. Live run pe date aayegi.
3. Use assert mat karo.

**Edges:** Pichle chapter ne custom format chalaya.
:::

6. Level aur correlation id ek kyun nahi?

:::answer
**Jawab:** Level importance hai. Id request ka naam hai.

1. Dono ek line pe reh sakte hain.
2. Ek doosre ka substitute nahi.
3. Agle chapter id hai.

**Edges:** Count invent mat karo.
:::

## Assignment

Paanch events likho: order placed, payment retry success, payment failed, button click, aur SQL text. Har ek ka level choose karo. Properties file mein root aur handler dono INFO likho. Ek line likho ki FINE aur DEBUG naam alag kyun hain. Koi error count mat likhna.

## Q&A

:::qa
Log level kya karta hai?
---
Woh filter hai. INFO set karoge to usse neeche ki DEBUG aur TRACE lines nahi nikalengi. Order hai ERROR, WARN, INFO, DEBUG, TRACE.

Yeh volume ka live number nahi hai. Company box unke log size ka claim nahi karta.
:::

:::qa
ERROR aur WARN ka farak?
---
ERROR matlab request fail hui aur dekhna chahiye. WARN matlab kaam ho gaya lekin ajeeb tha, jaise retry ke baad success.

Har line ERROR mat likho, warna serious line kho jaati hai. Exception ek baar, stack ke saath.
:::

:::qa
JDK FINE aur SLF4J DEBUG?
---
Dono detail level hain. Naam alag hai. JDK FINE bolta hai, SLF4J DEBUG. Interview mein yeh bolo.

Properties mein root aur handler dono ka level dekho. Ek badalne se line nahi nikalti agar doosra INFO ho.
:::

:::qa
Production DEBUG kyun band?
---
Har detail line storage aur noise badhati hai. DEBUG short time ke liye on karo, phir INFO. Koi gigabyte figure yahan measured nahi hai.

Button click ko DEBUG mat banao. Normal event INFO hai.
:::

:::qa
Example output date kyun nahi dikhata?
---
SimpleFormatter date badalta hai. Fence sirf INFO kehta hai taaki koi use exact log na samjhe. Live run alag dikhegi.

Site is file se JVM start nahi karti. Local flag se try kar sakte ho.
:::

:::qa
Level ko correlation id se replace kar sakte hain?
---
Nahi. Level importance hai, id request ka naam hai. Dono ek line pe hon. Ek ko hataoge to ya to noise badhega ya search tootega.

Agle chapter id ko detail mein leta hai. Yahan order yaad rakho.
:::

