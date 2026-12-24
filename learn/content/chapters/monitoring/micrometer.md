---
title: Micrometer
slug: micrometer
section: monitoring
description: "Micrometer app ke andar metrics record karta hai. Yahan plain Java concept-model hai, jar nahi."
tags: [micrometer, java, counter, metrics]
---

## Introduction

Micrometer ek Java library hai jiske zariye aapka application counter, gauge, aur timer record karta hai, aur Prometheus jaise systems unhe scrape karte hain. Is site par Micrometer JAR maujood nahi hai, isliye do plain Java programs iska core idea model karte hain. Full API ke liye aap [Micrometer](https://docs.micrometer.io/micrometer/reference/) docs dekh sakte ho, aur kisi bhi number ko padhne se pehle metric type zaroor verify karo.

Hamare examples mein `PlainCounter` do baar increment hokar `orders_placed_total 2` print karta hai, jahan `2` sirf code ki ek choice hai, kisi live payment ka total nahi. Isi tarah `PlainTimer` `checkout_ms 40` print karta hai jo ek static sample value hai; Paytm ka card sirf homepage reference hai, aur yahan koi Grafana ya Prometheus process nahi chal raha.

## 1. Library versus model

### 1.1 What the jar does

Asli Micrometer mein aap `Counter.builder(...)` se metric ka naam dete ho aur `increment()` call karte ho, jabki registry us value ko store karke `/metrics` par expose karti hai. Yahan builder class nahi hai, isliye humne ek simple `int` variable use kiya hai aur code mein `concept-model` comment lagaya hai.

Concept-model ka matlab bas itna hai ki yeh code bina library JAR ke idea ko compile karke dikhata hai. `orders_placed_total 2` output fixed hai kyunki humne do increments likhe hain—yahan koi live request nahi aayi hai.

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

`orders_placed_total` naam counter ki standard naming habit follow karta hai, isliye kabhi kisi gauge ko `_total` naam mat do. Jab baad mein asli Micrometer JAR add ho, tab bhi yahi naam rakhna taaki aapka dashboard na toote, aur yaad rakho ki SLI ek measurement hai aur SLO ek target.

Metric label mein kabhi `order_id` mat daalna, kyunki har naye order se ek nayi time series ban jayegi; aisi high-cardinality IDs hamesha logs mein rakho. Hamare sample mein abhi koi label nahi rakha gaya hai.

## 2. Timer stand-in

### 2.1 Count and time

Asli Micrometer timer observation count aur total duration dono track karta hai, saath mein histogram buckets bhi rakhta hai. `PlainTimer` sirf do lines—count `1` aur `40 ms`—print karta hai, jo ek fixed sample hai, kisi live checkout ki measurement nahi.

Humne `System.nanoTime()` ke bajaye fixed `40` isliye print kiya hai kyunki `nanoTime()` har run par badal jata hai, jabki fixed literal se lesson output stable rehta hai. Metric labels mein secrets ya account IDs kabhi mat daalna.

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

`40 ms` ko kabhi `p99` ya average mat likhna, kyunki yeh kisi user ki real observation nahi balki code mein likha ek literal hai. Aise placeholder ko graph par daalne se dashboard galat data dikhane lagta hai.

Jab aapke paas asli Micrometer JAR hoga, tab `timer.record(...)` real durations capture karega aur tab aap dashboard bana sakte ho. Abhi ke liye concept samajhna kaafi hai, aur yahan Paytm ke payment time ka koi number nahi hai.

## 3. Where it meets Prometheus

### 3.1 Registry

Micrometer ka `PrometheusMeterRegistry` aapke metrics ko Prometheus text format mein convert karta hai, jo aksar pichle chapter ke `9464` jaise port par expose hota hai. Yahan koi HTTP server nahi chal raha; programs sirf `stdout` par print karte hain.

JVM memory jaise binders extra system metrics automatically add kar dete hain, jo is sample mein nahi hain. Unhe tabhi on karo jab aapka dashboard unhe maange, kyunki extra series se cardinality badhti hai.

### 3.2 Test the increment

Unit test mein counter ko do baar increment karke `2` assert karo, bilkul jaise `PlainCounter` karta hai. Tests mein jab tak fixed clock na ho tab tak time assert mat karo, aur random `sleep()` bilkul mat daalna.

Agar output `2` nahi aaye to kisi library ko blame karne ke bajaye apna increment loop check karo—yahan koi library nahi hai, isliye bug loop mein hi hoga.

## 4. Read the programs

### 4.1 Counter file

`PlainCounter` mein `concept-model` comment hai, class ka naam file se match karta hai, aur expected output wahi ek line dikhata hai. Do increments isliye rakhe gaye hain taaki total ka `1` se `2` tak badhna saaf dikhe.

### 4.2 Timer file

`PlainTimer` do `println` chalata hai jahan `40L` ek Java `long` literal hai, koi live measurement nahi, aur expected output bina timestamps ke dono lines dikhata hai. Asli timer likhte waqt `record(...)` ke andar wahi business logic aayega jise aap measure karna chahte ho, `println` nahi.

## 5. Commands aur config

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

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
- **3. Where it meets Prometheus.** Micrometer registry Prometheus meter registry ho sakti hai jo text banati hai. Port aksar 9464 hota hai, jo pichle chapter ka lesson port tha. Yahan HTTP server nahi chala. Programs sirf stdout pe line dete hain.
- **4. Read the programs.** PlainCounter mein comment concept-model hai. Class ka naam file se match karta hai. Output ek line hai. Expected fence wahi line hai. Yeh scrape nahi hai.
- **5. Edge.** Naam orders_placed_total counter ki aadat follow karta hai.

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

