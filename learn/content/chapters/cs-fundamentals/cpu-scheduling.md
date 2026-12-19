---
title: "CPU scheduling"
slug: cpu-scheduling
section: cs-fundamentals
description: "OS scheduler ready queue se threads uthakar CPU cores par chalaata hai. FCFS, SJF, Round Robin, aur MLFQ wait time aur responsiveness balance karte hain."
tags: [scheduler, fcfs, round-robin, os]
template: concept
code: none
---

## Why it matters

Production mein jab ek machine par 500 threads ready hote hain aur CPU cores sirf 8 hote hain, tab OS scheduler decide karta hai ki kis thread ko agla millisecond milega aur kis ko wait karna padega. Galat scheduling policy ya CPU-bound jobs ka bina preemption chalna interactive API requests ki tail latency (p99) ko seconds tak pahuncha sakta hai. Interviewer aksar FCFS, SJF, Round Robin, aur Linux CFS ke tradeoffs poochte hain taaki dekh sakein ki aap throughput aur responsiveness ka balance samajhte ho ya nahi.

## Definition

CPU scheduling operating system ka woh mechanism hai jo ready queue mein baithe runnable threads mein se ek thread choose karke CPU core assign karta hai. Iska goal char metrics balance karna hota hai: throughput (kitne jobs per second poore hue), turnaround time (arrival se completion tak total waqt), waiting time (ready queue mein bitaaya waqt), aur response time (request aane se pehli baar CPU milne tak ka waqt).

Socho ek bank counter (CPU core) jahan ek customer ko 30-minute loan paperwork (CPU-bound job) karna hai aur doosre ko sirf 10-second passbook stamp (interactive job). Agar counter pehle aane wale ko poora 30 minute de de, to chhota kaam bhi 30 minute atka rahega; lekin agar har 2 minute mein switch ho, to dono ka kaam aage badhta rehta hai.

## How it works

### Preemptive vs Non-preemptive scheduling

Non-preemptive scheduling mein jab ek thread ko CPU mil jaata hai, to woh tab tak core nahi chhodta jab tak woh khud terminate na ho jaaye ya I/O wait par na chala jaaye. First-Come First-Served (FCFS) aur non-preemptive Shortest Job First (SJF) iske examples hain. Isme context switch overhead kam hota hai, lekin ek lamba CPU-bound job chhote interactive jobs ko block kar deta hai — ise convoy effect kehte hain.

Preemptive scheduling mein OS ek hardware timer interrupt (tick) lagata hai. Jab thread ka time slice (quantum) khatam hota hai ya koi higher-priority thread ready hota hai, to scheduler running thread ko rok kar wapas ready queue mein bhej deta hai aur agle thread ko dispatch karta hai. Round Robin (RR) aur Multi-Level Feedback Queue (MLFQ) preemptive hote hain, jisse interactive systems responsive rehte hain.

### Classic algorithms aur Linux CFS

FCFS simple FIFO queue chalata hai: jo pehle aaya woh pehle chalega. Agar P1 ka burst 24 ms ho aur P2, P3 ka burst 3 ms ho, to P2 aur P3 ko 24 ms aur 27 ms wait karna padega. SJF sabse chhote burst wale job ko pehle chalata hai, jo average waiting time mathematically minimize karta hai, lekin real OS ko pehle se nahi pata hota ki thread aage kitni der CPU chalayega, aur lambe jobs starve ho sakte hain.

Round Robin har thread ko ek fixed quantum `q` (jaise 10 ms) deta hai. Quantum khatam hone par thread queue ke peeche lag jaata hai. Agar `q` bahut bada ho to Round Robin FCFS jaisa behave karta hai; agar `q` bahut chhota ho (jaise 0.1 ms) to context switching CPU ka zyada waqt kha jaati hai. Real-world systems jaise Linux CFS (Completely Fair Scheduler) virtual runtime (`vruntime`) track karte hain taaki har runnable task ko fair CPU share mile, aur MLFQ I/O-bound interactive threads ko priority boost deta hai.

:::diagram
title: Preemptive Round Robin scheduler loop
caption: Ready queue se thread CPU core par jaata hai; time quantum khatam hone par woh wapas queue ke end mein lag jaata hai.
node: rq | Ready Queue (FIFO)
node: cpu | CPU Core (Quantum q) | rq
node: io | I/O Wait Queue | cpu
node: done | Terminated | cpu
link: cpu | rq | Quantum expired
link: io | rq | I/O complete
:::

### Scheduling algorithms comparison

| Algorithm | Preemptive? | Main strength | Main drawback | Best suited for |
| --- | --- | --- | --- | --- |
| FCFS | No | Zero starvation, simple FIFO queue | Convoy effect, high average wait | Batch jobs with similar runtimes |
| SJF / SRTF | Optional | Minimum average waiting time | Starvation for long jobs; burst unknown | Known short tasks / theoretical baseline |
| Round Robin | Yes | Fair CPU share, bounded response time | High context switches if quantum is tiny | Time-sharing, interactive APIs |
| MLFQ / CFS | Yes | Balances interactive latency and fairness | Complex tuning across priority queues | General-purpose OS (Linux, macOS) |

## Example

Linux par `vmstat 1 4` aur `ps -eo` chalakar aap dekh sakte ho ki ready queue (`r`) mein kitne runnable threads wait kar rahe hain, kitne context switches (`cs`) per second ho rahe hain, aur CPU user vs kernel vs idle time mein kaise bata hai.

```sh
vmstat 1 4
```

```output
procs -----------memory---------- ---swap-- -----io---- -system-- ------cpu-----
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st
 6  1      0 842120 112400 945320    0    0    12    48 4120 9840 62 18 16  4  0
 8  0      0 841800 112400 945400    0    0     0    24 4890 12450 74 16 10  0  0
 5  1      0 841950 112400 945410    0    0     8    16 3910 8720 58 14 25  3  0
 7  0      0 842010 112400 945410    0    0     0     0 4510 11100 68 15 17  0  0
```

Is output mein `r` column runnable threads ki ginti dikhata hai — doosri row mein `r = 8` hai, matlab 8 threads CPU ke liye ready hain. Agar aapke machine par 4 cores hain aur `r` lagatar 8 ya 16 par rahe, to threads ready queue mein wait kar rahe hain (CPU saturation). `cs` column har second ke context switches dikhata hai (yahan 8,720 se 12,450 switches/sec). Agar `cs` achanak 10x badh jaaye aur `sy` (kernel system time) upar chala jaaye, to samjho scheduler bahut zyada switching mein busy hai.

## Common mistakes

- Yeh maan lena ki chhota time quantum hamesha better response time deta hai. Bahut chhota quantum context switch overhead itna badha deta hai ki total throughput aur latency dono kharab ho jaate hain.
- SJF ko bina caveat ke production solution bol dena. Real OS ko future CPU burst nahi pata hota, isliye woh past behavior ya MLFQ heuristics use karta hai.
- Waiting time aur turnaround time ko ek hi samajh lena. Turnaround time arrival se completion tak ka poora waqt hai (waiting + execution), jabki waiting time sirf ready queue mein guzra waqt hai.
- Starvation ko ignore karna. Strict priority scheduling mein agar high-priority jobs lagatar aate rahein, to low-priority jobs kabhi CPU nahi paate — aging se isko roka jaata hai.

## Summary

- **Scheduler ka kaam.** Ready queue se runnable thread chun kar CPU core dena aur throughput, wait time, aur response time balance karna.
- **Convoy effect.** Non-preemptive FCFS mein ek lamba CPU-bound job peeche aane wale saare chhote jobs ko block kar deta hai.
- **Round Robin tradeoff.** Fixed time quantum har thread ko fair turn deta hai, lekin quantum bahut chhota ho to context switch overhead badh jaata hai.
- **MLFQ aur aging.** Multi-level queues I/O-bound interactive threads ko priority deti hain aur aging se low-priority threads ki starvation rukti hai.
- **Linux inspection.** `vmstat 1` mein `r` (runnable queue length), `cs` (context switches/sec), aur `us`/`sy` columns se CPU scheduling pressure seedha dikhta hai.

## Practice

1. Teen jobs P1 (burst 12 ms), P2 (burst 2 ms), aur P3 (burst 2 ms) time 0 par isi order mein aate hain. FCFS par average waiting time kya hoga, aur Round Robin (quantum = 4 ms) par P2 ka waiting time kitna kam ho jaayega?

:::answer
FCFS mein P1 ko 0 ms, P2 ko 12 ms, aur P3 ko 14 ms wait karna padega, to average waiting time `(0 + 12 + 14) / 3 = 8.67 ms` hoga. Round Robin (`q = 4 ms`) mein P1 pehle 4 ms chalega, phir P2 `t = 4` par chal kar `t = 6` par finish ho jaayega. P2 ka waiting time 12 ms se ghat kar sirf 4 ms reh jaata hai.
:::

2. Aapki 4-core server par `vmstat 1` mein `r = 24`, `us = 55`, aur `sy = 38` dikh raha hai, aur `cs` 90,000/sec par hai. Yeh scheduling ke baare mein kya signal deta hai?

:::answer
`r = 24` on a 4-core machine dikhata hai ki har core par lagbhag 6 runnable threads wait kar rahe hain (CPU contention). High `sy = 38` aur `cs = 90,000/sec` bataate hain ki OS scheduler bahut zyada context switches aur lock/syscall handling mein CPU waste kar raha hai, isliye thread pool size kam karna chahiye.
:::

## Interview Q&A

:::qa
Convoy effect kya hota hai aur kaunsa algorithm isse suffer karta hai?
---
Convoy effect tab hota hai jab ek lamba CPU-bound process core ko hold kar leta hai aur uske peeche saare chhote I/O-bound ya interactive processes ready queue mein wait karte rehte hain. Non-preemptive FCFS isse sabse zyada suffer karta hai, jabki Round Robin ya preemptive MLFQ quantum ke baad switch karke isse rokte hain.
:::

:::qa
Round Robin mein time quantum choose karte waqt kya tradeoff hota hai?
---
Agar time quantum bahut bada rakho to Round Robin FCFS ban jaata hai aur interactive response time kharab hota hai. Agar quantum bahut chhota rakho to har second hazaaron context switches hote hain, jisse CPU registers/cache reload karne mein time waste hota hai aur effective throughput gir jaata hai.
:::

:::qa
Priority scheduling mein starvation kya hai aur aging ise kaise solve karti hai?
---
Starvation tab hota hai jab high-priority threads lagatar ready queue mein aate rehte hain aur ek low-priority thread ko kabhi CPU nahi milta. Aging iska solution hai: jitni der koi thread ready queue mein wait karta hai, OS dheere-dheere uski priority badhata rehta hai taaki aakhirkar use CPU zaroor mile.
:::

:::qa
Turnaround time, waiting time, aur response time mein kya farq hai?
---
Turnaround time process ke arrival se uske complete hone tak ka total duration hai. Waiting time sirf woh time hai jo process ne ready queue mein apni baari ka wait karte hue bitaya. Response time arrival se lekar pehli baar CPU milne (ya pehla output aane) tak ka waqt hai.
:::
