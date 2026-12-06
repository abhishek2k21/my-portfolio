---
title: Micrometer
slug: micrometer
section: monitoring
description: "Micrometer app ke andar metrics record karta hai. Yahan plain Java concept-model hai, jar nahi."
tags: [micrometer, java, counter, metrics]
---

## Introduction

Micrometer ek library hai jisse Java app counter, gauge, aur timer record karti hai, aur Prometheus jaise system unhe scrape karte hain. Is site pe micrometer jar nahi hai. Isliye do programs plain Java se wahi idea dikhate hain. Docs: [Micrometer](https://docs.micrometer.io/micrometer/reference/). Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

PlainCounter do baar increment karke orders_placed_total 2 print karta hai. 2 code ki choice hai, kisi payment ka live total nahi. PlainTimer checkout_ms 40 print karta hai. 40 bhi code mein likha sample hai. Paytm ka homepage company box hai, unka metric nahi. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki.

## 1. Library versus model

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Library versus model
subtitle: Jaise Paytm ek counter dikhaye
nodes: Record | Name | Scrape
captions: record | name | scrape
pill: ok | focus
step: 1. Record | Record increment hai. | focus: 0
step: 2. Name | Name metric ka hai. | focus: 1
step: 3. Scrape | Scrape bahar se hota hai. | focus: 2
:::

### 1.1 What the jar does

:::steps
title: What the jar does
subtitle: Jaise Paytm aur What the jar does
nodes: Record | Name | Scrape
captions: record | name | scrape
pill: ok | focus
step: 1. Record | Record increment hai. | focus: 0
step: 2. Name | Name metric ka hai. | focus: 1
step: 3. Scrape | Scrape bahar se hota hai. | focus: 2
:::

Asli Micrometer mein aap Counter.builder se naam dete ho aur increment call karte ho. Registry us number ko rakhti hai. /metrics pe text nikalta hai. Yahan builder class nahi hai, isliye int variable hai. Comment kehta hai concept-model. Docs link isliye hai taaki metric type ka naam aap khud check kar sako.

Concept-model ka matlab yeh code library nahi hai. Woh idea compile karke dikhata hai. Output orders_placed_total 2 exact hai kyunki humne do increment likhe. Koi request aayi nahi. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Yeh Micrometer counter ka concept-model hai. Asli library ka jar nahi hai. Do increments ke baad total 2 hai, jo humne code mein chuna.

```java PlainCounter.java run
public class PlainCounter {
    public static void main(String[] args) {
        // concept-model of a Micrometer counter, plain Java, no micrometer jar
        int ordersPlaced = 0;
        ordersPlaced = ordersPlaced + 1;
        ordersPlaced = ordersPlaced + 1;
        System.out.println("orders_placed_total " + ordersPlaced);
    }
}
```

**Expected output**

```output
orders_placed_total 2
```

### 1.2 Name the same way

:::steps
title: Name the same way
subtitle: Jaise Paytm aur Name the same way
nodes: Total | Unit | Prefix
captions: total | unit | prefix
pill: ok | focus
step: 1. Total | Total counter suffix hai. | focus: 0
step: 2. Unit | Unit baad mein seconds. | focus: 1
step: 3. Prefix | Prefix demo laga sakte ho. | focus: 2
:::

Naam orders_placed_total counter ki aadat follow karta hai. Gauge ko total mat bolo. Jab jar aayega tab bhi yahi naam rakhna taaki dashboard na toote. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Label mein order id mat dena. Har order nayi series hai. Id log mein rakho, metric mein nahi. Sample mein label hai hi nahi. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Timer stand-in

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Timer stand-in
subtitle: Jaise Paytm 40 ms sample dikhaye
nodes: Count | Ms | Sample
captions: count | ms | sample
pill: ok | focus
step: 1. Count | Count 1 hai. | focus: 0
step: 2. Ms | Ms 40 hai. | focus: 1
step: 3. Sample | Sample code mein hai. | focus: 2
:::

### 2.1 Count and time

:::steps
title: Count and time
subtitle: Jaise Paytm aur Count and time
nodes: Count | Ms | Sample
captions: count | ms | sample
pill: ok | focus
step: 1. Count | Count 1 hai. | focus: 0
step: 2. Ms | Ms 40 hai. | focus: 1
step: 3. Sample | Sample code mein hai. | focus: 2
:::

Asli timer count aur total time dono rakhta hai, histogram buckets ke saath. PlainTimer sirf do lines print karta hai: count 1 aur 40 ms. 40 humne choose kiya. Koi checkout time nahi napaa gaya. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

System.nanoTime se farq yahi hai ki nanoTime har run badalta hai. Isliye hum fixed 40 print karte hain. Lesson stable rehti hai. Live latency alag hogi. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

40 millisecond code mein likha gaya sample hai, kisi live checkout ki measurement nahi.

```java PlainTimer.java run
public class PlainTimer {
    public static void main(String[] args) {
        // plain stand-in for a timer that records one checkout
        long millis = 40L;
        System.out.println("checkout_seconds_count 1");
        System.out.println("checkout_ms " + millis);
    }
}
```

**Expected output**

```output
checkout_seconds_count 1
checkout_ms 40
```

### 2.2 Do not graph 40

:::steps
title: Do not graph 40
subtitle: Jaise Paytm aur Do not graph 40
nodes: Fixed | Live | Keep
captions: fixed | live | keep
pill: ok | focus
step: 1. Fixed | Fixed code ki choice hai. | focus: 0
step: 2. Live | Live aapki app degi. | focus: 1
step: 3. Keep | Keep 40 ko p99 mat bolo. | focus: 2
:::

40 ms ko p99 ya average mat likhna. Woh ek observation bhi nahi hai jo kisi user ne ki ho. Woh literal hai. Graph pe lagate hi woh jhoot ho jaata hai. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Jab jar ho, timer.record ek real duration lega. Tab dashboard banao. Abhi concept kaafi hai. Paytm ke payment time ka number yahan nahi hai. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. Where it meets Prometheus

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Where it meets Prometheus
subtitle: Jaise Paytm ek registry dikhaye
nodes: App | Text | Scrape
captions: app | text | scrape
pill: ok | focus
step: 1. App | App record karti hai. | focus: 0
step: 2. Text | Text /metrics pe aata hai. | focus: 1
step: 3. Scrape | Scrape Prometheus karta hai. | focus: 2
:::

### 3.1 Registry

:::steps
title: Registry
subtitle: Jaise Paytm aur Registry
nodes: App | Text | Scrape
captions: app | text | scrape
pill: ok | focus
step: 1. App | App record karti hai. | focus: 0
step: 2. Text | Text /metrics pe aata hai. | focus: 1
step: 3. Scrape | Scrape Prometheus karta hai. | focus: 2
:::

Micrometer registry Prometheus meter registry ho sakti hai jo text banati hai. Port aksar 9464 hota hai, jo pichle chapter ka lesson port tha. Yahan HTTP server nahi chala. Programs sirf stdout pe line dete hain. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Binder, jaise JVM memory, extra metrics laata hai. Sample mein nahi hai. Unhe tab on karo jab dashboard unhe poochhe. Extra series bhi cardinality hai. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Test the increment

:::steps
title: Test the increment
subtitle: Jaise Paytm aur Test the increment
nodes: Zero | Two | Assert
captions: zero | two | assert
pill: ok | focus
step: 1. Zero | Zero se shuru. | focus: 0
step: 2. Two | Two do calls. | focus: 1
step: 3. Assert | Assert exact line. | focus: 2
:::

Test mein counter ko do baar increment karke 2 assert karo. Time assert mat karo jab tak fixed sample na ho. Yahi PlainCounter karta hai. Random sleep mat daalna. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Agar output 2 na ho to increment ki ginti dekho, library ko nahi. Yahan library hai hi nahi. Bug aapke loop mein hoga. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the programs

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Read the programs
subtitle: Jaise Paytm do Java files dikhaye
nodes: Int | Plus | Print
captions: int | plus | print
pill: ok | focus
step: 1. Int | Int zero se start. | focus: 0
step: 2. Plus | Plus do baar. | focus: 1
step: 3. Print | Print total 2. | focus: 2
:::

### 4.1 Counter file

:::steps
title: Counter file
subtitle: Jaise Paytm aur Counter file
nodes: Int | Plus | Print
captions: int | plus | print
pill: ok | focus
step: 1. Int | Int zero se start. | focus: 0
step: 2. Plus | Plus do baar. | focus: 1
step: 3. Print | Print total 2. | focus: 2
:::

PlainCounter mein comment concept-model hai. Class ka naam file se match karta hai. Output ek line hai. Expected fence wahi line hai. Yeh scrape nahi hai. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Do increments isliye hain taaki 1 aur 2 ka farak dikhe. Ek increment bhi counter hai, lekin do se total clearly badhta dikhta hai. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Timer file

:::steps
title: Timer file
subtitle: Jaise Paytm aur Timer file
nodes: Count | Forty | NotP99
captions: count | forty | notp99
pill: ok | focus
step: 1. Count | Count 1 hai. | focus: 0
step: 2. Forty | Forty code hai. | focus: 1
step: 3. NotP99 | NotP99 matlab percentile nahi. | focus: 2
:::

PlainTimer do println karta hai. 40L Java long literal hai. Use measurement mat padhna. Example output dono lines hain, timestamps ke bina. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

Jab aap asli timer likho, record ke andar ka code wahi hoga jo aap napna chahte ho, println nahi. Abhi println kaafi hai concept ke liye. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 5. Commands aur config

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Config
subtitle: Jaise Paytm config file padhe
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
subtitle: Jaise Paytm config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh concept note, programs are the runnable part asli config ya exposition ka shape hai. Jo number dikhe use lesson line samajhna, live dashboard nahi. Yeh site Prometheus ya Grafana start nahi karti.

```text concept.txt
orders_placed_total is a counter name
checkout_ms 40 is a code literal
```

Example output, CI mein nahi chalta:

```output
no micrometer jar
no scrape
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Paytm ek command chalaye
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
line: Micrometer records metrics. This program only models a counter. | Micrometer metrics record karta hai. Yeh program sirf counter ka model hai.
line: orders_placed_total 2 is two increments, not a live total. | orders_placed_total 2 do increments hain, live total nahi.
line: Forty milliseconds here is a code literal. | Chaalees millisecond yahan code literal hai.
line: Do not put an order id on a metric label. | Order id metric label pe mat daalo.
line: No Micrometer jar ran on this page. | Is page pe Micrometer jar nahi chala.
line: Assert the counter. Do not assert a random time. | Counter assert karo. Random time assert mat karo.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Library versus model.** Asli Micrometer mein aap Counter.builder se naam dete ho aur increment call karte ho. Registry us number ko rakhti hai. /metrics pe text nikalta hai. Yahan builder class nahi hai, isliye int variable hai. Comment kehta hai concept-model. Docs link isliye hai taaki metric type ka naam aap khud check kar sako.
- **2. Timer stand-in.** Asli timer count aur total time dono rakhta hai, histogram buckets ke saath. PlainTimer sirf do lines print karta hai: count 1 aur 40 ms. 40 humne choose kiya. Koi checkout time nahi napaa gaya. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. Where it meets Prometheus.** Micrometer registry Prometheus meter registry ho sakti hai jo text banati hai. Port aksar 9464 hota hai, jo pichle chapter ka lesson port tha. Yahan HTTP server nahi chala. Programs sirf stdout pe line dete hain. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the programs.** PlainCounter mein comment concept-model hai. Class ka naam file se match karta hai. Output ek line hai. Expected fence wahi line hai. Yeh scrape nahi hai. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. Concept-model kya hai?

:::answer
**Jawab:** Plain Java jo library ka idea dikhata hai, jar nahi.

1. Comment concept-model hai.
2. Output 2 exact hai.
3. Koi request nahi aayi.

**Edges:** Builder class yahan nahi.
:::

2. 2 live total kyun nahi?

:::answer
**Jawab:** Do increment code mein likhe hain.

1. Payment count nahi.
2. Paytm ka number nahi.
3. Assert 2 karo.

**Edges:** Random sleep mat daalo.
:::

3. 40 ms kya hai?

:::answer
**Jawab:** Code ka literal, observation nahi.

1. p99 mat bolo.
2. nanoTime har run badalta hai.
3. Live latency alag hogi.

**Edges:** Graph pe mat lagao.
:::

4. Order id label kyun nahi?

:::answer
**Jawab:** Har order nayi series banata hai.

1. Id log mein rakho.
2. Metric mein nahi.
3. Sample mein label nahi.

**Edges:** Naam total suffix rakho.
:::

5. 9464 yahan kyun nahi chala?

:::answer
**Jawab:** HTTP server start nahi hua. Sirf stdout hai.

1. Port pichle chapter ka lesson tha.
2. Binder extra series hai.
3. Programs line print karte hain.

**Edges:** Scrape nahi hua.
:::

6. Timer record baad mein kya karega?

:::answer
**Jawab:** Real duration lega jab jar ho.

1. Andar wahi code jo napna hai.
2. Abhi println hai.
3. Dashboard tab banao.

**Edges:** Paytm payment time nahi hai.
:::

## Assignment

Plain Java mein ek counter likho jo teen baar badhe aur items_total 3 print kare. Comment mein concept-model likho. Alag se ek line likho ki 3 live metric nahi hai. Timer ka 40 ms p99 mat likhna. Order id label mat dena.

## Q&A

:::qa
Micrometer kya karta hai?
---
Java app ko counter, gauge, aur timer record karne deta hai taaki Prometheus scrape kar sake. Yahan jar nahi hai, isliye plain Java concept-model hai.

Output 2 aur 40 code ki choices hain. Live payment nahi.
:::

:::qa
concept-model comment kyun hai?
---
Taaki padhne wala jaane yeh Micrometer class nahi hai. Idea int se dikhaya gaya hai. Do increment ka total 2 hai.

Koi HTTP request is program ne receive nahi ki.
:::

:::qa
40 ko latency kyun nahi maante?
---
Woh long literal hai, kisi user ka time nahi. nanoTime har run badalta, isliye fixed rakha. p99 tab nikalta hai jab data ho.

Graph pe lagaoge to jhoot ho jaayega.
:::

:::qa
Label mein order id kyun nahi?
---
Har id nayi series hai. Id log ya trace mein rakho. Metric ka naam stable rakho, total suffix ke saath.

Sample mein label hai hi nahi.
:::

:::qa
Registry yahan kyun nahi dikhi?
---
Woh library class hai. Humne int use kiya. Asli registry /metrics text banati hai. Port 9464 lesson port hai, server nahi chala.

Binder extra metrics laata hai. Unhe tab on karo jab dashboard poochhe.
:::

:::qa
Test mein kya assert karoge?
---
Do increment ke baad 2. Time tab tak nahi jab tak value fixed na ho. Random sleep metric test ko flaky banata hai.

Agar 2 na aaye to loop gino, library ko mat dosh do. Library hai hi nahi.
:::

