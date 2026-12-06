---
title: "Golden signals"
slug: golden-signals
section: monitoring
code: none
description: "Latency, traffic, errors, saturation. Sample lines lesson hain, live SRE numbers nahi."
tags: [golden-signals, latency, sre, metrics]
---

## Introduction

Golden signals char sawal hain: latency kitni der lagi, traffic kitni demand hai, errors kitni requests fail hui, saturation resource kitna full hai. Yeh Google SRE book ka idea hai. Docs: [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/). Swiggy ka live latency number nahi hai. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi.

Sample text checkout_errors_total 1 aur http_requests_total 3 dikhata hai. Dono lesson lines hain. Histogram TYPE comment hai, buckets nahi. Iska matlab latency ka type alag hai, p99 nahi diya gaya. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Four questions

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Four questions
subtitle: Jaise Swiggy char sawal dikhaye
nodes: Latency | Traffic | Unit
captions: latency | traffic | unit
pill: ok | focus
step: 1. Latency | Latency time hai. | focus: 0
step: 2. Traffic | Traffic demand hai. | focus: 1
step: 3. Unit | Unit mix mat karo. | focus: 2
:::

### 1.1 Latency and traffic

:::steps
title: Latency and traffic
subtitle: Jaise Swiggy aur Latency and traffic
nodes: Latency | Traffic | Unit
captions: latency | traffic | unit
pill: ok | focus
step: 1. Latency | Latency time hai. | focus: 0
step: 2. Traffic | Traffic demand hai. | focus: 1
step: 3. Unit | Unit mix mat karo. | focus: 2
:::

Latency seconds mein hoti hai. Traffic requests per second ho sakta hai, lekin woh rate hai jo counter se nikalta hai. Sample mein sirf totals hain, rate nahi. 3 ko per second mat padhna. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Success latency aur error latency alag rakhna useful hai. Ek slow error average ko kheench leta hai. Histogram baad mein. Abhi sawal yaad rakho. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Errors and saturation

:::steps
title: Errors and saturation
subtitle: Jaise Swiggy aur Errors and saturation
nodes: Errors | Full | Queue
captions: errors | full | queue
pill: ok | focus
step: 1. Errors | Errors fail hui requests. | focus: 0
step: 2. Full | Full resource hai. | focus: 1
step: 3. Queue | Queue saturation dikha sakti hai. | focus: 2
:::

Errors ko total requests se ratio mein dekho, sirf count se nahi. 1 error aur 3 requests lesson lines hain, ratio 1/3 claim mat karna jaise woh live ho. Woh text hai. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Saturation ka matlab CPU, memory, ya queue kitni bhari hai. Queue gauge hai. 100 percent CPU hamesha user pain nahi hota. Pehle errors aur latency dekho. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. What to page on

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: What to page on
subtitle: Jaise Swiggy user pain dikhaye
nodes: User | Error | Ticket
captions: user | error | ticket
pill: ok | focus
step: 1. User | User error pe page. | focus: 0
step: 2. Error | Error ratio SLI ke kareeb. | focus: 1
step: 3. Ticket | Ticket saturation pe. | focus: 2
:::

### 2.1 Page errors

:::steps
title: Page errors
subtitle: Jaise Swiggy aur Page errors
nodes: User | Error | Ticket
captions: user | error | ticket
pill: ok | focus
step: 1. User | User error pe page. | focus: 0
step: 2. Error | Error ratio SLI ke kareeb. | focus: 1
step: 3. Ticket | Ticket saturation pe. | focus: 2
:::

Page tab jab error ratio ya latency user ko dukh de. Saturation pe aksar ticket kaafi hai, jab tak queue user ko wait na kara de. Alert chapter yahi kehta tha. Yahan koi fire nahi. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Char signals ka matlab char pages nahi. Ek page error ya latency pe, baaki dashboard pe. Bahut pages ignore ho jaate hain. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Missing signal

:::steps
title: Missing signal
subtitle: Jaise Swiggy aur Missing signal
nodes: Gap | Ask | Add
captions: gap | ask | add
pill: ok | focus
step: 1. Gap | Gap matlab sawal nahi. | focus: 0
step: 2. Ask | Ask kaun sa signal. | focus: 1
step: 3. Add | Add metric baad mein. | focus: 2
:::

Agar sirf CPU hai aur error metric nahi, to aap user pain nahi dekh rahe. Pehle error counter add karo. Sample mein woh counter lesson line hai, app nahi. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Traffic bina error ke bhi adhura hai. 100 requests mein 50 fail hon to traffic high aur error high dono dikhne chahiye. Yahan aisa scenario measure nahi hua. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. Units

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Units
subtitle: Jaise Swiggy seconds and counts dikhaye
nodes: Seconds | Total | Queue
captions: seconds | total | queue
pill: ok | focus
step: 1. Seconds | Seconds latency hai. | focus: 0
step: 2. Total | Total counter hai. | focus: 1
step: 3. Queue | Queue gauge hai. | focus: 2
:::

### 3.1 Names

:::steps
title: Names
subtitle: Jaise Swiggy aur Names
nodes: Seconds | Total | Queue
captions: seconds | total | queue
pill: ok | focus
step: 1. Seconds | Seconds latency hai. | focus: 0
step: 2. Total | Total counter hai. | focus: 1
step: 3. Queue | Queue gauge hai. | focus: 2
:::

http_request_duration_seconds histogram hona chahiye, sample mein TYPE comment hai. checkout_errors_total counter hai. Queue ko seconds mat naam do. Unit galat hone se alert galat hota hai. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

HELP comment optional hai. Sample mein ek HELP line hai jo kehti hai sample line. Use live help text mat samajhna jo kisi company ne likha ho. Agar sample mein percent hai to use assumption samajhna, kisi company ka SLO nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 No p99

:::steps
title: No p99
subtitle: Jaise Swiggy aur No p99
nodes: Bucket | Later | Now
captions: bucket | later | now
pill: ok | focus
step: 1. Bucket | Bucket abhi nahi. | focus: 0
step: 2. Later | Later data se. | focus: 1
step: 3. Now | Now sawal kaafi hai. | focus: 2
:::

p99 tab nikalta hai jab histogram buckets hon. Sample buckets nahi deta. Koi 200 ms p99 nahi hai. Swiggy ka number nahi hai. Secret ya account id metric label mein mat daalna. Yeh page Prometheus start nahi karti. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Average latency ko golden signal mat banao. Ek lambi request use kheenchti hai. Percentile better hai jab data ho. Pehle type bolo: counter, gauge, ya histogram. Phir number dekho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 4. Read the text

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Read the text
subtitle: Jaise Swiggy sample lines dikhaye
nodes: Type | Error | Total
captions: type | error | total
pill: ok | focus
step: 1. Type | Type histogram comment hai. | focus: 0
step: 2. Error | Error total 1 hai. | focus: 1
step: 3. Total | Total requests 3 hai. | focus: 2
:::

### 4.1 Lines

:::steps
title: Lines
subtitle: Jaise Swiggy aur Lines
nodes: Type | Error | Total
captions: type | error | total
pill: ok | focus
step: 1. Type | Type histogram comment hai. | focus: 0
step: 2. Error | Error total 1 hai. | focus: 1
step: 3. Total | Total requests 3 hai. | focus: 2
:::

Text mein TYPE histogram, HELP sample line, phir do counters. Example output lesson lines kehta hai aur no scrape. 1 aur 3 ko ratio mat bana ke live bolo. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Dashboard chapter in signals ko panels mein rakhega, numbers ke bina. Pehle char naam yaad karo. Docs link isliye hai taaki metric type ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 4.2 Order of learning

:::steps
title: Order of learning
subtitle: Jaise Swiggy aur Order of learning
nodes: Type | Scrape | Signal
captions: type | scrape | signal
pill: ok | focus
step: 1. Type | Type pehle seekha. | focus: 0
step: 2. Scrape | Scrape config thi. | focus: 1
step: 3. Signal | Signal ab char sawal hain. | focus: 2
:::

Order yeh raha: type, scrape, dashboard, app counter, SLI, alert, ab signals. Signals un sab ko ek checklist dete hain. Checklist number nahi hai. Alert tab bajna chahiye jab insaan kuch kar sake, har wiggle pe nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Swiggy box unke order latency ka claim nahi. Homepage hai. Aap apne demo service pe char sawal poochho. SLI measurement hai. SLO target hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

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

Yeh golden signal sample lines asli config ya exposition ka shape hai. Jo number dikhe use lesson line samajhna, live dashboard nahi. Yeh site Prometheus ya Grafana start nahi karti.

```text signals.txt
# TYPE http_request_duration_seconds histogram
# HELP checkout_errors_total failed checkouts, sample line
checkout_errors_total 1
http_requests_total 3
```

Example output, CI mein nahi chalta:

```output
checkout_errors_total 1 lesson line
http_requests_total 3 lesson line
no p99 and no scrape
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
line: The four signals are latency, traffic, errors, and saturation. | Char signals latency, traffic, errors, aur saturation hain.
line: Three requests in the sample are a total, not a rate. | Sample ke teen requests total hain, rate nahi.
line: Do not page on every full CPU. | Har full CPU pe page mat karo.
line: There is no p99 on this page. | Is page pe p99 nahi hai.
line: One and three are lesson lines. | Ek aur teen lesson lines hain.
line: Four signals are not four pages. | Char signals char pages nahi hain.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Four questions.** Latency seconds mein hoti hai. Traffic requests per second ho sakta hai, lekin woh rate hai jo counter se nikalta hai. Sample mein sirf totals hain, rate nahi. 3 ko per second mat padhna. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. What to page on.** Page tab jab error ratio ya latency user ko dukh de. Saturation pe aksar ticket kaafi hai, jab tak queue user ko wait na kara de. Alert chapter yahi kehta tha. Yahan koi fire nahi. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. Units.** http_request_duration_seconds histogram hona chahiye, sample mein TYPE comment hai. checkout_errors_total counter hai. Queue ko seconds mat naam do. Unit galat hone se alert galat hota hai. Number ko lesson line samajhna, live scrape nahi, kyunki yahan koi server scrape nahi hua. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the text.** Text mein TYPE histogram, HELP sample line, phir do counters. Example output lesson lines kehta hai aur no scrape. 1 aur 3 ko ratio mat bana ke live bolo. Neeche ka output example hai. Is site ne Grafana ya Prometheus process start nahi ki. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. Char signals ke naam?

:::answer
**Jawab:** Latency, traffic, errors, saturation.

1. Latency time hai.
2. Traffic demand hai.
3. Saturation full resource hai.

**Edges:** Char pages nahi.
:::

2. 3 per second kyun nahi?

:::answer
**Jawab:** Woh total lesson line hai.

1. Rate nahi nikala.
2. 1 error bhi lesson hai.
3. Ratio live nahi.

**Edges:** Histogram buckets nahi hain.
:::

3. CPU page kyun nahi?

:::answer
**Jawab:** User pain errors aur latency mein dikhta hai.

1. Saturation ticket ho sakti hai.
2. Queue wait alag hai.
3. Fire yahan nahi.

**Edges:** Sirf CPU adhura hai.
:::

4. Average latency kyun nahi?

:::answer
**Jawab:** Ek lambi request use kheenchti hai.

1. Percentile data maangta hai.
2. p99 yahan nahi.
3. Swiggy number nahi.

**Edges:** TYPE comment buckets nahi.
:::

5. Health check signal hai?

:::answer
**Jawab:** Nahi. User facing errors signal hain.

1. Health check SLI mein bhi nahi.
2. Traffic user demand hai.
3. Sample app nahi hai.

**Edges:** Checklist number nahi hai.
:::

6. HELP line kya hai?

:::answer
**Jawab:** Optional comment jo sample kehti hai.

1. Company ne nahi likha.
2. TYPE histogram hai.
3. Scrape nahi hua.

**Edges:** Do counters lesson hain.
:::

## Assignment

Paper pe char signals likho aur har ek ka ek metric naam: latency seconds, traffic requests_total, errors errors_total, saturation queue gauge. Likho ki koi rate ya p99 nahi likhna. 1 aur 3 ko lesson lines kaho. Page sirf user pain pe rakho.

## Q&A

:::qa
Golden signals kya hain?
---
Latency, traffic, errors, saturation. Yeh char sawal user ki sehat ke hain. SRE book ka idea hai. Swiggy ka number nahi.

Sample lines 1 aur 3 lesson hain. Rate nahi nikala gaya.
:::

:::qa
Traffic aur counter?
---
Traffic demand hai. Counter total rakhta hai. Per second rate alag function hai jo yahan nahi chala. 3 total hai.

Latency seconds hai. Unit mix mat karo.
:::

:::qa
Errors ko ratio kyun?
---
Sirf count traffic ke bina adhura hai. 1 aur 3 lesson text hain. Unka ratio live claim nahi karna.

Health checks ko error signal mat banao.
:::

:::qa
Saturation pe page kyun nahi?
---
CPU full hamesha user pain nahi. Ticket kaafi ho sakta hai jab tak queue wait na kare. Page error ya latency pe rakho.

Char signals char pages nahi hain.
:::

:::qa
p99 gayab kyun?
---
Buckets nahi hain. Average dhoka hai. Koi 200 ms nahi likha. Data nahi hai.

TYPE comment sirf type batata hai.
:::

:::qa
Checklist number kyun nahi?
---
Char naam hain, measurement nahi. Order of chapters yaad dilata hai. Aapka demo service pe sawal poochho.

Homepage company example hai.
:::

