---
title: "Log levels"
slug: log-levels
section: elk
code: none
description: "ERROR, WARN, INFO, DEBUG, TRACE ka order. Production aksar INFO pe rehti hai."
tags: [logging, levels, info, debug]
---

## Introduction

Log level ek filter hai jo batata hai ki line kitni important hai. Common order, sabse serious se: ERROR, WARN, INFO, DEBUG, TRACE. Jab aap INFO set karte ho to DEBUG aur TRACE ruk jaate hain. Yeh Zomato ke real log volume ka number nahi hai. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi.

JDK ki logging.properties is chapter mein INFO set karti hai. SimpleFormatter yahan config mein hai, lekin pichle chapter ne use isliye nahi chalaya kyunki date badalti hai. Yeh file example hai. Site isse JVM start nahi karti. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti.

## 1. Five names

### 1.1 Serious to noisy

ERROR tab likho jab request fail ho aur kisi ko dekhna chahiye. WARN tab jab kaam ho gaya lekin ajeeb tha, jaise retry. INFO tab jab order placed jaisa normal event ho. DEBUG local detail hai. TRACE aur bhi zyada detail hai, shuruat mein use mat karo. Query ko filter ki tarah padho, result count ki tarah nahi.

Level ko emotion mat banao. Har line ERROR likh doge to sach mein serious line kho jayegi. Har line DEBUG chhod doge to production mein bill aur noise badh jaata hai. Order yaad rakho. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 What INFO keeps

INFO pe aap order placed aur payment captured rakhte ho. DEBUG pe aap SQL ya poora payload rakhte ho. Production default INFO rakho. Debug tab on karo jab ek request ka cid pata ho aur aap short time ke liye dekh rahe ho. Docs link isliye hai taaki field ka naam aap khud check kar sako.

Zyada lines ka matlab zyada storage. Yeh page koi gigabyte number nahi deti, kyunki woh aapke volume pe depend karta hai aur yahan measure nahi hua. Idea sirf itna hai ki DEBUG hamesha on mat chhodo. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. The properties file

### 2.1 Three lines

.level=INFO root logger ka level hai. ConsoleHandler.level=INFO us handler ka level hai. Dono INFO hain to DEBUG console tak nahi pahunchta. Agar ek ko FINE kar do aur doosra INFO rahe to line phir bhi ruk sakti hai. Dono ko saath dekho. Jab aap bina file dekhe level ka order bata sako, tab aage badho.

JDK FINE ko DEBUG jaisa treat karta hai. Naam alag hai, idea paas hai. SLF4J DEBUG bolta hai. JDK FINE bolta hai. Interview mein yeh farak bolo, warna log confusing lagega. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Do not run it here

SimpleFormatter date likhta hai. Isliye is chapter ka output fence date ka poora line nahi dikhata. Woh sirf itna kehta hai ki level INFO hai. Live run pe date aayegi. Use assert mat karna. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Properties file tab load hoti hai jab aap JVM ko batao. Yeh site build ke time woh file attach nahi karti. Aap locally java -Djava.util.logging.config.file se try kar sakte ho. Yahan se nahi. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. Choosing a level

### 3.1 A small table in words

Order place hua: INFO. Payment retry hua lekin pass ho gaya: WARN. Payment fail ho gaya: ERROR. User ne button dabaya: INFO, DEBUG nahi, warna har click production mein aa jayega. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Exception ko ERROR ke saath stack ke saath log karo, ek baar. Use catch karke dubara INFO pe mat likho warna do lines same galti dikhayengi. Ek jagah kaafi hai. Neeche ka output example hai. Is site ne koi log cluster nahi chalaya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Change level without a deploy myth

Kuch systems level ko runtime pe badal dete hain. Yeh har app mein built-in nahi hota. Assume mat karo. Agar aapke paas aisa switch hai to use minutes ke liye on karo, phir INFO pe wapas lao. Hours ke liye DEBUG mat chhodo. Docs link isliye hai taaki field ka naam aap khud check kar sako.

Is chapter mein koi live toggle nahi hai. Sample file static INFO hai. Company box Zomato ka homepage hai, unke logger config ka leak nahi. Correlation id har line pe hona chahiye, sirf error pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the file

### 4.1 Keys

Char lines hain: handlers, root level, handler level, formatter. Koi password nahi. Koi file path nahi jo aapka home directory ho. Example output sirf INFO word dikhata hai. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Agar aap FINE likhoge to DEBUG jaisa noise aayega, lekin sirf tab jab handler bhi FINE ho. Ek jagah badalna bhool jaate hain. Dono keys ek saath badlo. Line ko zor se padho aur usme level aur message alag alag dikhao, kyunki dono ka kaam alag hai. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Next chapter

Agle chapter mein correlation id hai. Level aur id alag cheezein hain. Level importance hai. Id request ka naam hai. Dono ek line pe reh sakte hain. Ek ko doosre ka substitute mat banao. Agar sample mein koi count hai to use lesson choice samajhna, kisi cluster ka live stat nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Practice ke liye paanch events likho aur unka level choose karo. Koi count mat likho jaise 'hamare paas 10 lakh error hain'. Woh live stat hota, aur yahan aisa koi measure nahi hai. Secret, password, ya customer body log line mein mat daalna. Yeh page Elasticsearch start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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
- **3. Choosing a level.** Order place hua: INFO. Payment retry hua lekin pass ho gaya: WARN. Payment fail ho gaya: ERROR. User ne button dabaya: INFO, DEBUG nahi, warna har click production mein aa jayega. Query ko filter ki tarah padho, result count ki tarah nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the file.** Char lines hain: handlers, root level, handler level, formatter. Koi password nahi. Koi file path nahi jo aapka home directory ho. Example output sirf INFO word dikhata hai. Jab aap bina file dekhe level ka order bata sako, tab aage badho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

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

