---
title: Queues
slug: queues
section: system-design
description: "Queue kaam ko rok ke rakhti hai taaki producer slow consumer ka wait na kare. Depth tab badhti hai jab aana, khatam hone se tez ho, isliye drain time depth ko rate se divide karta hai."
tags: [queue, backlog, depth, drain]
---

## Introduction

Queue producer aur consumer ke beech baithti hai. Depth batati hai kitne jobs wait kar rahe hain. Depth tab badhti hai jab aana, consume rate se zyada ho. Drain time depth ko har second khatam hone wale jobs se divide karke upar round hai. At least once delivery job ko do baar chala sakti hai, isliye worker ko dobara chalna safe hona chahiye. Order aksar ek partition ke andar hota hai, poore system pe nahi. Latency, ek job ka wait, depth ke saath badhti hai chahe consumer ki speed wahi rahe. Ek system jaise Ola ride request ko queue mein daal sakta hai aur matcher use tab nikaale jab driver lookup khali ho. Is chapter ke do programs 3 aur 12 print karte hain. Dono lesson assumption hain.

Events 1, 1, 1, -1, 1, -1 enqueue ya dequeue karte hain. Size 3 tak jaata hai aur usse upar nahi, isliye max depth 3 hai. Lesson assumption 300 jobs wait kar rahe hain aur 25 har second khatam hote hain. 300 ko 25 se divide karne pe 12 seconds hain. Inhe ek dusre mein mat jodna jab units alag hon. yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai.

## 1. Queue kyun hai

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Queue kyun hai
subtitle: Jaise Ola producer consumer se tez hai dikhaye
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Queue jobs rok ke rakhti hai taaki producer consumer ke khatam hone se pehle return kar sake. | focus: 0
step: 2. Example | Example Ola jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Queue producer aur consumer ke beech baithti hai. Depth batati hai kitne jobs wait kar rahe hain. Depth tab badhti hai jab aana, consume rate se zyada ho. Drain time depth ko har second khatam hone wale jobs se divide karke upar round hai. At least once delivery job ko do baar chala sakti hai, isliye worker ko dobara chalna safe hona chahiye. Order aksar ek partition ke andar hota hai, poore system pe nahi. Latency, ek job ka wait, depth ke saath badhti hai chahe consumer ki speed wahi rahe. Ek system jaise Ola ride request ko queue mein daal sakta hai aur matcher use tab nikaale jab driver lookup khali ho. Galat line yeh hai: yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai.

### 1.1 Shabd ka matlab

:::steps
title: Shabd ka matlab
subtitle: Jaise Ola aur Shabd ka matlab
nodes: Word | Example | Limit
captions: define | picture | boundary
pill: ok | focus
step: 1. Word | Definition: Queue jobs rok ke rakhti hai taaki producer consumer ke khatam hone se pehle return kar sake. | focus: 0
step: 2. Example | Example Ola jaisa system hai, unka private design nahi. | focus: 1
step: 3. Limit | Lesson numbers ko usi unit mein rakho jis unit mein woh diye gaye hain. | focus: 2
:::

Queue producer aur consumer ke beech baithti hai. Depth batati hai kitne jobs wait kar rahe hain. Depth tab badhti hai jab aana, consume rate se zyada ho. Drain time depth ko har second khatam hone wale jobs se divide karke upar round hai. At least once delivery job ko do baar chala sakti hai, isliye worker ko dobara chalna safe hona chahiye. Order aksar ek partition ke andar hota hai, poore system pe nahi. Latency, ek job ka wait, depth ke saath badhti hai chahe consumer ki speed wahi rahe. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Ola ka dashboard dekh liya. Ek system jaise Ola ride request ko queue mein daal sakta hai aur matcher use tab nikaale jab driver lookup khali ho.

Boundary yeh hai: yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai. Agar aap yeh line bol doge, aap agla number galat system pe laga doge. Isliye definition aur galat line dono ek saath yaad rakho. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 1.2 Ek request ka rasta

:::steps
title: Ek request ka rasta
subtitle: Jaise Ola aur Ek request ka rasta
nodes: Producer | Queue | Consumer
captions: enqueue | depth | dequeue
pill: ok | focus
step: 1. Producer | Producer job daalta hai, wait nahi karta consumer ka. | focus: 0
step: 2. Queue | Depth waiting jobs hai, yahan max 3. | focus: 1
step: 3. Consumer | Consumer ek job nikalta hai, rate alag sawal hai. | focus: 2
:::

Producer enqueue karta hai, depth badhti hai, aur consumer ek-ek job dequeue karta hai. Is raste ko teen se zyada boxes mein mat todna jab tak pehla rasta saaf na ho. Ek system jaise Ola ride request ko queue mein daal sakta hai aur matcher use tab nikaale jab driver lookup khali ho. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar beech ka hissa fail ho, aage ka number tab bhi print ho sakta hai, lekin user ka result galat hoga. yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## 2. Sabse gehra size

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Sabse gehra size
subtitle: Jaise Ola teen jobs ek saath line mein dikhaye
nodes: Input | Step | Result
captions: given | rule | 3
pill: ok | focus
step: 1. Input | Input: events 1 1 1 -1 1 -1, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: 1 enqueue karta hai, -1 queue khali na ho to dequeue karta hai, aur sabse bada size yaad rakho. | focus: 1
step: 3. Result | Result 3 hai. | focus: 2
:::

Pehla program QueueDepth.java output 3 deta hai. Events 1, 1, 1, -1, 1, -1 enqueue ya dequeue karte hain. Size 3 tak jaata hai aur usse upar nahi, isliye max depth 3 hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.1 Paper pe trace

:::steps
title: Paper pe trace
subtitle: Jaise Ola aur Paper pe trace
nodes: Input | Step | Result
captions: given | rule | 3
pill: ok | focus
step: 1. Input | Input: events 1 1 1 -1 1 -1, isliye yahi focus hai. | focus: 0
step: 2. Step | Rule: 1 enqueue karta hai, -1 queue khali na ho to dequeue karta hai, aur sabse bada size yaad rakho. | focus: 1
step: 3. Result | Result 3 hai. | focus: 2
:::

Events 1, 1, 1, -1, 1, -1 enqueue ya dequeue karte hain. Size 3 tak jaata hai aur usse upar nahi, isliye max depth 3 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh trace jobs ki ek queue ka checkpoint hai. 3 ko ratta mat banao. Input badlega to result badlega, method nahi. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 2.2 Program

:::steps
title: Program
subtitle: Jaise Ola aur Program
nodes: File | Run | Stdout
captions: QueueDepth.java | java | 3
pill: ok | focus
step: 1. File | File QueueDepth.java hai, public class ka naam file se milta hai. | focus: 0
step: 2. Run | Program khud khatam hota hai, kyunki koi scanner wait nahi karta. | focus: 1
step: 3. Stdout | Stdout 3 hona chahiye. | focus: 2
:::

Events 1, 1, 1, -1, 1, -1 enqueue ya dequeue karte hain. Size 3 tak jaata hai aur usse upar nahi, isliye max depth 3 hai. Comment padho. Wahan lesson numbers ka matlab likha hai. Ola ka naam wahan claim ki tarah nahi hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Agar aap program ko pehle chala kar 3 yaad karte ho, agla input aate hi atak jaoge. Isliye paper jeetta hai, program check hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program jobs ki ek queue samjhane ke liye hai. Events 1, 1, 1, -1, 1, -1 enqueue ya dequeue karte hain. Size 3 tak jaata hai aur usse upar nahi, isliye max depth 3 hai. Output 3 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 3 se milao.

```java QueueDepth.java run
public class QueueDepth {
    public static void main(String[] args) {
        // 1 enqueues a job, -1 dequeues one, and we keep the deepest size
        java.util.ArrayDeque<Integer> queue = new java.util.ArrayDeque<Integer>();
        int[] events = {1, 1, 1, -1, 1, -1};
        int max = 0;
        for (int event : events) {
            if (event == 1) queue.add(event);
            else if (!queue.isEmpty()) queue.removeFirst();
            if (queue.size() > max) max = queue.size();
        }
        System.out.println(max);
    }
}
```

**Expected output**

```output
3
```

## 3. Drain time

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Drain time
subtitle: Jaise Ola 300 jobs, 25 per second dikhaye
nodes: Input | Rule | Out
captions: given | step | 12
pill: ok | focus
step: 1. Input | Input: depth 300 aur 25 jobs per second, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: seconds = (depth + perSecond - 1) / perSecond, yahan exact hai: 300/25 = 12. | focus: 1
step: 3. Out | Output 12 hai. | focus: 2
:::

Doosra program DrainTime.java output 12 deta hai. Lesson assumption 300 jobs wait kar rahe hain aur 25 har second khatam hote hain. 300 ko 25 se divide karne pe 12 seconds hain. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.1 Doosra trace

:::steps
title: Doosra trace
subtitle: Jaise Ola aur Doosra trace
nodes: Input | Rule | Out
captions: given | step | 12
pill: ok | focus
step: 1. Input | Input: depth 300 aur 25 jobs per second, isliye yahi focus hai. | focus: 0
step: 2. Rule | Rule: seconds = (depth + perSecond - 1) / perSecond, yahan exact hai: 300/25 = 12. | focus: 1
step: 3. Out | Output 12 hai. | focus: 2
:::

Lesson assumption 300 jobs wait kar rahe hain aur 25 har second khatam hote hain. 300 ko 25 se divide karne pe 12 seconds hain. Is trace ko pehle program ke output 3 se mat jodo jab tak units same na hon. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Edge: Depth 301 aur 25 per second pe upar round 13 seconds hai, 12 nahi. Edge ko chhupaoge to interviewer wahi poochhega, isliye use trace ke saath likh kar rakho. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 3.2 Doosra program

:::steps
title: Doosra program
subtitle: Jaise Ola aur Doosra program
nodes: Code | Check | 12
captions: file | paper | stdout
pill: ok | focus
step: 1. Code | DrainTime.java alag sawal hai, pehle file ka substitute nahi. | focus: 0
step: 2. Check | Pehle paper, phir run, isliye yahi focus hai. | focus: 1
step: 3. 12 | Match 12, isliye yahi focus hai. | focus: 2
:::

Lesson assumption 300 jobs wait kar rahe hain aur 25 har second khatam hote hain. 300 ko 25 se divide karne pe 12 seconds hain. seconds = (depth + perSecond - 1) / perSecond, yahan exact hai: 300/25 = 12. Yahi rule code mein hai. Agar aapka paper alag number de, rule dobara padho, code ko answer key mat banao.

Dono outputs, 3 aur 12, alag sentences hain. Ek sentence mein unhe plus karke naya metric mat banao. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Yeh program jobs ki ek queue samjhane ke liye hai. Lesson assumption 300 jobs wait kar rahe hain aur 25 har second khatam hote hain. 300 ko 25 se divide karne pe 12 seconds hain. Output 12 hai. Numbers source mein fixed hain, isliye har run same rehta hai, scanner nahi hai. Yeh asli JDK arithmetic hai, distributed system ka natak nahi. Paper pe steps chalao, phir 12 se milao.

```java DrainTime.java run
public class DrainTime {
    public static void main(String[] args) {
        // lesson assumption: 300 jobs wait and 25 finish each second
        int depth = 300;
        int perSecond = 25;
        int seconds = (depth + perSecond - 1) / perSecond;
        System.out.println(seconds);
    }
}
```

**Expected output**

```output
12
```

## 4. Interview mein kaise bolo

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Interview mein kaise bolo
subtitle: Jaise Ola depth aur seconds alag bolte hue dikhaye
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Queue jobs rok ke rakhti hai taaki producer consumer ke khatam hone se pehle return kar sake. | focus: 0
step: 2. Number | Numbers 3 aur 12 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Bolo: Queue wait ko shift karti hai. Is trace mein max depth 3 hai. Teen sau jobs, 25 per second, 12 seconds mein drain hote hain. Phir 3 aur 12 ko unke units ke saath bolo. Phir ruko. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.1 Order

:::steps
title: Order
subtitle: Jaise Ola aur Order
nodes: Define | Number | Stop
captions: word | lesson | pause
pill: ok | focus
step: 1. Define | Queue jobs rok ke rakhti hai taaki producer consumer ke khatam hone se pehle return kar sake. | focus: 0
step: 2. Number | Numbers 3 aur 12 hain. | focus: 1
step: 3. Stop | Agla sawal unka hai, naya topic mat kholo. | focus: 2
:::

Queue wait ko shift karti hai. Is trace mein max depth 3 hai. Teen sau jobs, 25 per second, 12 seconds mein drain hote hain. Is line mein definition aur number dono hain. Queue producer aur consumer ke beech baithti hai. Depth batati hai kitne jobs wait kar rahe hain. Depth tab badhti hai jab aana, consume rate se zyada ho. Drain time depth ko har second khatam hone wale jobs se divide karke upar round hai. At least once delivery job ko do baar chala sakti hai, isliye worker ko dobara chalna safe hona chahiye. Order aksar ek partition ke andar hota hai, poore system pe nahi. Latency, ek job ka wait, depth ke saath badhti hai chahe consumer ki speed wahi rahe.

Rukna hissa hai. Cache, shard, queue, aur microservice ek saans mein mat kholo agar sawal jobs ki ek queue ka hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

### 4.2 Assumption

:::steps
title: Assumption
subtitle: Jaise Ola aur Assumption
nodes: Lesson | Ola | Method
captions: source | example | recompute
pill: ok | focus
step: 1. Lesson | Yeh lesson assumption hai, private QPS nahi. | focus: 0
step: 2. Ola | Ola sirf misaal hai. | focus: 1
step: 3. Method | Input badlo to method se naya number nikalo, isliye yahi focus hai. | focus: 2
:::

yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai. Us galat line ko assumption se replace karo. consume rate 50 pe 300 jobs 6 seconds mein khatam honge. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Assignment mein aap ek input badloge aur QueueDepth.java ya DrainTime.java ka naya output paper se milao ge. Purana 3 tab galat ho jayega. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A queue moves the wait. Max depth in this trace is 3. Three hundred jobs at 25 a second take 12 seconds to drain. | Yeh pehli line hai, kyunki definition number se pehle aati hai.
line: The first checkpoint prints 3. | Pehla checkpoint 3 print karta hai.
line: The second checkpoint prints 12. | Doosra checkpoint 12 print karta hai.
line: A queue holds jobs so the producer can return before the consumer finishes. | Queue jobs rok ke rakhti hai taaki producer consumer ke khatam hone se pehle return kar sake.
line: These figures are a lesson assumption, not a private measurement. | Yeh figures lesson assumption hain, private measurement nahi.
line: I will not invent an internal number for Ola. | Main Ola ka andar ka number invent nahi karunga.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Queue kyun hai.** Queue producer aur consumer ke beech baithti hai. Depth batati hai kitne jobs wait kar rahe hain. Depth tab badhti hai jab aana, consume rate se zyada ho. Drain time depth ko har second khatam hone wale jobs se divide karke upar round hai. At least once delivery job ko do baar chala sakti hai, isliye worker ko dobara chalna safe hona chahiye. Order aksar ek partition ke andar hota hai, poore system pe nahi. Latency, ek job ka wait, depth ke saath badhti hai chahe consumer ki speed wahi rahe. Is definition ko number se pehle bolo, warna sunne wala sochta hai ki aapne Ola ka dashboard dekh liya. Ek system jaise Ola ride request ko queue mein daal sakta hai aur matcher use tab nikaale jab driver lookup khali ho.
- **2. Sabse gehra size.** Events 1, 1, 1, -1, 1, -1 enqueue ya dequeue karte hain. Size 3 tak jaata hai aur usse upar nahi, isliye max depth 3 hai. Paper pe yahi order likho, program se pehle. Agar result ek zero se alag hai, operator check karo. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **3. Drain time.** Lesson assumption 300 jobs wait kar rahe hain aur 25 har second khatam hote hain. 300 ko 25 se divide karne pe 12 seconds hain. Is trace ko pehle program ke output 3 se mat jodo jab tak units same na hon. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
- **4. Interview mein kaise bolo.** Queue wait ko shift karti hai. Is trace mein max depth 3 hai. Teen sau jobs, 25 per second, 12 seconds mein drain hote hain. Is line mein definition aur number dono hain. Queue producer aur consumer ke beech baithti hai. Depth batati hai kitne jobs wait kar rahe hain. Depth tab badhti hai jab aana, consume rate se zyada ho. Drain time depth ko har second khatam hone wale jobs se divide karke upar round hai. At least once delivery job ko do baar chala sakti hai, isliye worker ko dobara chalna safe hona chahiye. Order aksar ek partition ke andar hota hai, poore system pe nahi. Latency, ek job ka wait, depth ke saath badhti hai chahe consumer ki speed wahi rahe.

## Practice Questions

1. Pehla program kya print karta hai aur rule kya hai?

:::answer
**Jawab:** Output 3 hai. Rule paper pe likho.

1. Input: events 1 1 1 -1 1 -1
2. Rule: 1 enqueue karta hai, -1 queue khali na ho to dequeue karta hai, aur sabse bada size yaad rakho.
3. Result 3 hona chahiye.
4. Program se milao, program ko pehli answer key mat banao.

**Edges:** Depth 301 aur 25 per second pe upar round 13 seconds hai, 12 nahi.
:::

2. Doosra program DrainTime.java kya print karta hai?

:::answer
**Jawab:** Output 12 hai.

1. Input: depth 300 aur 25 jobs per second
2. Rule: seconds = (depth + perSecond - 1) / perSecond, yahan exact hai: 300/25 = 12.
3. Paper 12 de.
4. Stdout ki line se milao.

**Edges:** Agar input badle to consume rate 50 pe 300 jobs 6 seconds mein khatam honge.
:::

3. Kya dono outputs ko jodna theek hai?

:::answer
**Jawab:** Tabhi jodo jab units same hon. Warna nahi.

1. Pehla output 3 hai.
2. Doosra output 12 hai.
3. Units: 3 jobs ki ginati hai. 12 seconds hain. Inhe mat jodo.
4. Alag units ka sum bekaar metric hai.

**Edges:** Agar dono outputs same unit ke counts hon, tab sum ka matlab bolo, tab bhi naya naam do.
:::

4. Kya yeh numbers Ola ke dashboard se hain?

:::answer
**Jawab:** Nahi. Yeh lesson assumption hai.

1. Pehla number 3 source mein fixed hai.
2. Doosra number 12 bhi fixed hai.
3. Ola sirf example hai.
4. Aap method bolo, secret QPS nahi.

**Edges:** Agar interviewer asal traffic pooche, bolo ki woh aapke paas nahi hai aur aap assumption likh kar aage badhte ho.
:::

5. Galat line kya hai jo aap nahi bolenge?

:::answer
**Jawab:** yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai.

1. Galat: yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai.
2. Sahi definition: Queue jobs rok ke rakhti hai taaki producer consumer ke khatam hone se pehle return kar sake.
3. Number 3 us definition ke andar aata hai.
4. Dono ko alag sentences mein rakho.

**Edges:** consume rate 50 pe 300 jobs 6 seconds mein khatam honge.
:::

6. Input badalne pe aap kya karte ho?

:::answer
**Jawab:** Purana output chhodo aur rule dubara chalao.

1. Purana pehla output 3 tha.
2. Naya case: consume rate 50 pe 300 jobs 6 seconds mein khatam honge.
3. Rule wahi hai, numbers naye hain.
4. Naya paper, phir program ke numbers badal kar milao.

**Edges:** Agar naya input exact divide ho jaaye to extra round up mat jodna, jab rule round up na kehta ho.
:::

## Assignment

QueueDepth ke events mein shuru mein ek aur 1 jod kar naya max likho, phir program se milao. DrainTime ka perSecond 20 karo aur naya seconds upar round karke likho. Neeche likho ki 300 aur 25 lesson assumption hain, Ola ki queue nahi.

## Q&A

:::qa
Queues ka matlab kya hai?
---
Queue producer aur consumer ke beech baithti hai. Depth batati hai kitne jobs wait kar rahe hain. Depth tab badhti hai jab aana, consume rate se zyada ho. Drain time depth ko har second khatam hone wale jobs se divide karke upar round hai. At least once delivery job ko do baar chala sakti hai, isliye worker ko dobara chalna safe hona chahiye. Order aksar ek partition ke andar hota hai, poore system pe nahi. Latency, ek job ka wait, depth ke saath badhti hai chahe consumer ki speed wahi rahe.

Ek system jaise Ola ride request ko queue mein daal sakta hai aur matcher use tab nikaale jab driver lookup khali ho. Galat line yeh hai: yeh sochna ki queue consumer ko tez kar deti hai. Woh sirf wait ko shift karti hai.
:::

:::qa
Pehla program 3 kyun print karta hai?
---
Events 1, 1, 1, -1, 1, -1 enqueue ya dequeue karte hain. Size 3 tak jaata hai aur usse upar nahi, isliye max depth 3 hai. 1 enqueue karta hai, -1 queue khali na ho to dequeue karta hai, aur sabse bada size yaad rakho.

Yeh Ola ka dashboard nahi hai. Paper pe input events 1 1 1 -1 1 -1 se yahi number aata hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Doosra program 12 kyun print karta hai?
---
Lesson assumption 300 jobs wait kar rahe hain aur 25 har second khatam hote hain. 300 ko 25 se divide karne pe 12 seconds hain. seconds = (depth + perSecond - 1) / perSecond, yahan exact hai: 300/25 = 12.

Edge yeh hai: Depth 301 aur 25 per second pe upar round 13 seconds hai, 12 nahi. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Dono numbers ko ek metric kyun nahi banate?
---
Units yeh hain: 3 jobs ki ginati hai. 12 seconds hain. Inhe mat jodo. Alag unit ka sum kisi cheez ka naam nahi hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

3 aur 12 alag sentences hain. Interview mein dono bolo, plus karke naya number mat banao. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Interview mein pehli line kya hai?
---
Queue wait ko shift karti hai. Is trace mein max depth 3 hai. Teen sau jobs, 25 per second, 12 seconds mein drain hote hain. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Uske baad 3 aur 12 unke units ke saath. Phir ruko. Ola ka private number invent mat karo. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

:::qa
Input badle to kya karte ho?
---
consume rate 50 pe 300 jobs 6 seconds mein khatam honge. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.

Purana 3 ya 12 tab automatic sahi nahi rehta. Rule dubara chalao. Yeh lesson assumption ka method hai. Yeh Ola ka private number nahi hai, kyunki yeh lesson assumption hai. Aap rule ko paper pe dobara chalao, unit sentence mein likho, aur program ko tabhi maano jab paper match kare.
:::

