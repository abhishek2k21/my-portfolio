---
title: "CPU scheduling"
slug: cpu-scheduling
section: cs-fundamentals
description: "Pehle aaya pehle chala, phir round robin quantum 2 ke saath. Time ke numbers fixed hain."
tags: [scheduler, fcfs, round-robin, os]
---

## Introduction

CPU processor hai jo is model mein ek waqt par ek kaam chalata hai. Scheduler woh hissa hai jo ready jobs mein se agla choose karta hai. Job ka burst woh time hai jitni der use CPU chahiye. FCFS ka matlab first come, first served: jo pehle aaya, woh poora chale, beech mein nahi hataya jaata. Quantum round robin ka time slice hai, ek chhota tukda. Amazon ka fleet scheduler yeh file nahi hai. Numbers padhai ke hain.

Pehla program teen jobs chalata hai, burst 3, 1, aur 2. Start 0 end 3, phir 3 se 4, phir 4 se 6. Total 6. Koi preemption nahi. Preemption ka matlab CPU job khatam hone se pehle chhin lena. Doosra program quantum 2 hai. Job 1 ka burst 4 hai, job 2 ka 3. Woh 0 se 2, phir 2 se 4, phir 4 se 6, phir 6 se 7 chalte hain. Lamba job beech mein rukta hai taaki chhota job bhi CPU dekhe.

## 1. FCFS

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: FCFS
subtitle: Jaise Amazon teen jobs ko arrival order mein chala kar dikhaye
nodes: J1 | J2 | J3
captions: 3 | 1 | 2
pill: ok | focus
step: 1. J1 | J1 time 0 se 3 tak chalta hai. | focus: 0
step: 2. J2 | J2 time 3 se 4 tak chalta hai. | focus: 1
step: 3. J3 | J3 time 4 se 6 tak chalta hai. | focus: 2
:::

### 1.1 Poora burst

:::steps
title: Poora burst
subtitle: Jaise Amazon aur Poora burst
nodes: J1 | J2 | J3
captions: 3 | 1 | 2
pill: ok | focus
step: 1. J1 | J1 time 0 se 3 tak chalta hai. | focus: 0
step: 2. J2 | J2 time 3 se 4 tak chalta hai. | focus: 1
step: 3. J3 | J3 time 4 se 6 tak chalta hai. | focus: 2
:::

FcfsScheduleDemo burst array 3, 1, 2 hai. Time 0 se shuru. Har job apna poora burst leta hai, phir agla. Print job 1 start=0 end=3, job 2 start=3 end=4, job 3 start=4 end=6, total=6. Chhota job 2 lamba job 1 ke peeche atka raha, chahe use sirf 1 time chahiye tha. Yeh FCFS ka nuksan hai, convoy. Fayda yeh hai ki samajhna aasaan hai aur switch kam hain. Preemption nahi, isliye beech mein koi naya chhota job purane lambe ko nahi hatata.

Arrival yahan sab 0 par maan li gayi hai, order 1 phir 2 phir 3. Agar job 2 time 0 par aaya hota aur job 1 time 1 par, order badal jaata. Hamne alag arrival nahi rakha, taaki burst ka hisaab saaf rahe. Interview mein bolo: yeh same arrival hai. Alag arrival ho to pehle aane wala pehle, chahe burst chhota ho. FCFS burst nahi dekhta. Woh arrival dekhta hai.

Burst 3, 1, 2. Ends 3, 4, aur 6. Total 6. Beech mein koi hataya nahi gaya.

```java FcfsScheduleDemo.java run
public class FcfsScheduleDemo {
    public static void main(String[] args) {
        // First come, first served. Jobs run in arrival order without a pause.
        int[] burst = {3, 1, 2};
        int time = 0;
        for (int i = 0; i < burst.length; i++) {
            int end = time + burst[i];
            System.out.println("job " + (i + 1) + " start=" + time + " end=" + end);
            time = end;
        }
        System.out.println("total=" + time);
    }
}
```

**Expected output**

```output
job 1 start=0 end=3
job 2 start=3 end=4
job 3 start=4 end=6
total=6
```

### 1.2 Wait time

:::steps
title: Wait time
subtitle: Jaise Amazon aur Wait time
nodes: Wait | Run | Sum
captions: before | burst | average
pill: ok | focus
step: 1. Wait | Wait start time hai, jab job ready tha. | focus: 0
step: 2. Run | Run end minus start burst hai. | focus: 1
step: 3. Sum | Sum teeno waits ka average nikal sakte ho. | focus: 2
:::

Agar sab time 0 par ready hon, to wait start ke barabar hai. Job 1 wait 0, job 2 wait 3, job 3 wait 4. Average 7/3. Turnaround end time hai is assumption par, 3, 4, aur 6. Average 13/3. Yeh numbers print mein start aur end se nikal aate hain. Program average nahi likhta. Aap jod sakte ho. FCFS mein pehla job khush, aakhri wait karta hai. Convoy yahi average ko bada karta hai.

Response time pehli baar CPU milne ka time hai. FCFS mein woh wait jaisa hi hai, kyunki job ek baar mein khatam hota hai. Round robin mein response chhota ho sakta hai aur turnaround bada, kyunki job beech mein rukta hai. Dono metrics alag hain. Interview mein ek metric choose karke uska number nikalo. Teeno ka naam ek saath mat uljhao bina hisaab ke.

## 2. Round robin

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Round robin
subtitle: Jaise Amazon quantum 2 se lamba job rok kar dikhaye
nodes: Q | J1 | J2
captions: 2 | burst 4 | burst 3
pill: ok | focus
step: 1. Q | Q quantum 2 hai. | focus: 0
step: 2. J1 | J1 pehle 2 chalta hai, 2 bachta hai. | focus: 1
step: 3. J2 | J2 phir 2 chalta hai, 1 bachta hai. | focus: 2
:::

### 2.1 Slice 2

:::steps
title: Slice 2
subtitle: Jaise Amazon aur Slice 2
nodes: Q | J1 | J2
captions: 2 | burst 4 | burst 3
pill: ok | focus
step: 1. Q | Q quantum 2 hai. | focus: 0
step: 2. J1 | J1 pehle 2 chalta hai, 2 bachta hai. | focus: 1
step: 3. J2 | J2 phir 2 chalta hai, 1 bachta hai. | focus: 2
:::

RoundRobinDemo left array 4 aur 3 hai, quantum 2. Pehla slice job 1, time 0 se 2, left 2. Phir job 2, 2 se 4, left 1. Phir job 1, 4 se 6, left 0, khatam. Phir job 2, 6 se 7, left 0, kyunki bacha 1 quantum se chhota tha. Slice min(quantum, left) hai. Isliye aakhri tukda 2 nahi, 1 hai. Total time 7 hai, bursts 4+3. Koi time gayab nahi, sirf order badla.

Quantum bahut chhota ho to context switch bahut. Quantum bahut bada ho to FCFS jaisa, chhota job intezaar kare. 2 beech ka padhai number hai. Production quantum OS choose karti hai. Hum us number ko invent karke company ka nahi kehte. Yahan 2 isliye hai taaki job 1 do slices mein dikhe. Ek slice mein khatam ho jata to preemption dikhti hi nahi.

Quantum 2. Job 1 burst 4 aur job 2 burst 3 slice mein chalte hain. Aakhri tukda 1 hai.

```java RoundRobinDemo.java run
public class RoundRobinDemo {
    public static void main(String[] args) {
        // Round robin with quantum 2. A long job yields so the other job runs.
        int[] left = {4, 3};
        int quantum = 2;
        int time = 0;
        int alive = 2;
        int index = 0;
        while (alive > 0) {
            if (left[index] > 0) {
                int slice = Math.min(quantum, left[index]);
                int start = time;
                time += slice;
                left[index] -= slice;
                System.out.println("job " + (index + 1) + " " + start + "->" + time + " left=" + left[index]);
                if (left[index] == 0) alive -= 1;
            }
            index = (index + 1) % left.length;
        }
    }
}
```

**Expected output**

```output
job 1 0->2 left=2
job 2 2->4 left=1
job 1 4->6 left=0
job 2 6->7 left=0
```

### 2.2 Preemption

:::steps
title: Preemption
subtitle: Jaise Amazon aur Preemption
nodes: Take | Save | Give
captions: cpu | left | other
pill: ok | focus
step: 1. Take | Take CPU job ke khatam hone se pehle chhin lo. | focus: 0
step: 2. Save | Save bacha hua burst left mein rakho. | focus: 1
step: 3. Give | Give doosre ready job ko do. | focus: 2
:::

Preemption FCFS mein nahi hoti. Round robin mein hoti hai jab left quantum se bada ho. Job 1 pehli baar left 2 rakhta hai, matlab 2 aur chahiye. Woh terminated nahi, runnable hai. State chapter ka shabd yahan kaam aata hai. Running se hat kar runnable, doosra running. Switch ki cost is program mein time mein nahi judi. Hum maan ke chalte hain switch 0 time. Asli machine par switch thoda leta hai. Bolo yeh assumption.

Starvation tab hoti hai jab koi job kabhi CPU na paaye. FCFS mein nahi, sabki baari aati hai, der se. Round robin mein bhi nahi, quantum milta rehta hai. Priority scheduling mein ho sakti hai agar oonchi priority aati rahe. Hamne priority nahi likhi. Naam itna: priority ek number hai, ooncha pehle. Bina aging ke neecha job bhooka reh sakta hai. Aging priority ko dheere badhata hai. Woh code nahi hai.

## 3. Kaun sa metric

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Kaun sa metric
subtitle: Jaise Amazon response aur turnaround ko alag rakh kar dikhaye
nodes: Response | Turn | Pick
captions: first cpu | end | goal
pill: ok | focus
step: 1. Response | Response pehli baar CPU milna hai. | focus: 0
step: 2. Turn | Turn poora khatam hone ka time hai. | focus: 1
step: 3. Pick | Pick goal ke hisaab se scheduler. | focus: 2
:::

### 3.1 Pehli baar aur khatam

:::steps
title: Pehli baar aur khatam
subtitle: Jaise Amazon aur Pehli baar aur khatam
nodes: Response | Turn | Pick
captions: first cpu | end | goal
pill: ok | focus
step: 1. Response | Response pehli baar CPU milna hai. | focus: 0
step: 2. Turn | Turn poora khatam hone ka time hai. | focus: 1
step: 3. Pick | Pick goal ke hisaab se scheduler. | focus: 2
:::

Round robin mein job 2 ko CPU time 2 par milta hai, response 2, chahe woh time 7 par khatam ho. FCFS mein agar job 2 teesra hota to response bada hota. Interactive screen response chhoti chahti hai. Batch report turnaround chahti hai, total jaldi khatam. Isliye ek scheduler har jagah sahi nahi. Screen ke liye chhota quantum. Lamba hisaab ke liye FCFS ya lamba quantum. Amazon jaisa system alag queues rakh sakta hai. Hum unki queue nahi likh rahe.

Throughput kitne jobs per time khatam hue. Total 6 time mein FCFS ne 3 jobs khatam kiye. Round robin ne 7 time mein 2 jobs. Numbers alag hain kyunki jobs alag hain. Unhe ek dusre se behtar mat kehna bina same jobs ke. Same jobs par total CPU time same rehta hai jab switch 0 ho. Throughput tab switch cost se girta hai. Hamari assumption 0 hai, isliye CPU time bursts ka jod hai.

### 3.2 Multi core ek line

:::steps
title: Multi core ek line
subtitle: Jaise Amazon aur Multi core ek line
nodes: One | Many | Model
captions: this demo | real cpu | still one
pill: ok | focus
step: 1. One | One CPU is demo mein hai. | focus: 0
step: 2. Many | Many cores asli machine par ek saath chala sakte hain. | focus: 1
step: 3. Model | Model phir bhi har core par ek job hai. | focus: 2
:::

Do cores hon to do jobs ek saath chal sakte hain. FCFS ka total 6 ek core par hai. Do cores par time kam ho sakta hai agar jobs alag hon. Hamne ek core rakha taaki timeline ek line mein dikhe. Interview mein bolo: yeh uniprocessor trace hai. Multiprocessor par ready queue kai ho sakti hai aur cache bhi matter karti hai. Woh detail yahan nahi. Pehle ek line sahi.

I/O wait alag hai. Job disk ka intezaar kare to CPU khali ho sakti hai aur doosra job chal sakta hai. Hamare bursts sirf CPU hain, koi disk nahi. Agar disk hota to FCFS bhi beech mein doosre ko de sakta hai, I/O ke dauran. Yeh preemption nahi, block hai. State waiting. Trace mein nahi. Naam kaafi hai.

## 4. Numbers yaad rakho

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Numbers yaad rakho
subtitle: Jaise Amazon 6 aur 7 ko same jobs mat keh kar dikhaye
nodes: Fcfs | Rr | Same
captions: total 6 | until 7 | not comparable
pill: ok | focus
step: 1. Fcfs | Fcfs teen jobs, total 6. | focus: 0
step: 2. Rr | Rr do jobs, time 7 tak. | focus: 1
step: 3. Same | Same jobs nahi hain, isliye behtar mat chuno in prints se. | focus: 2
:::

### 4.1 Do timelines

:::steps
title: Do timelines
subtitle: Jaise Amazon aur Do timelines
nodes: Fcfs | Rr | Same
captions: total 6 | until 7 | not comparable
pill: ok | focus
step: 1. Fcfs | Fcfs teen jobs, total 6. | focus: 0
step: 2. Rr | Rr do jobs, time 7 tak. | focus: 1
step: 3. Same | Same jobs nahi hain, isliye behtar mat chuno in prints se. | focus: 2
:::

Log total 6 aur 7 dekh kar FCFS ko tez keh dete hain. Jobs alag hain. 3+1+2=6 aur 4+3=7. Scheduler ne time banaya nahi, bursts ne. Comparison tab jab same bursts dono policies par chalain. Woh assignment ho sakta hai. Yahan do alag sawal hain: convoy kya hai, aur quantum slice kya hai. Unhe ek race mat banao.

Output deterministic hai kyunki arrival aur burst fixed hain. Random priority nahi hai. Test har run same rahega. Jab aap OS ka asli scheduler dekhoge, numbers badlenge. Idea same rahega: ready queue, ek CPU is model mein, preemption ya nahi. Amazon jaisa system kai machines par alag scheduler rakh sakta hai. Yeh ek queue ka trace hai.

### 4.2 Agla memory hai

:::steps
title: Agla memory hai
subtitle: Jaise Amazon aur Agla memory hai
nodes: Time | Page | Go
captions: done | address | vm
pill: ok | focus
step: 1. Time | Time yahan CPU ka hai. | focus: 0
step: 2. Page | Page agle chapter mein address ka tukda hai. | focus: 1
step: 3. Go | Go virtual memory par, scheduler ke baad. | focus: 2
:::

Scheduling chapter ka hisaab: FCFS 0-3, 3-4, 4-6, total 6. Round robin quantum 2, left 4 aur 3, last slice 1, time 7. Preemption sirf round robin mein. Switch cost 0 maani gayi. Ek core. Agla chapter virtual memory hai: page, frame, aur page fault. Wahan bhi chhote numbers honge, 22 aur page size 8.

Interview mein FCFS ka convoy ek sentence, round robin ka quantum ek sentence, aur yeh ki 6 aur 7 compare nahi karne. Teesra sentence aapko galat jeet se bachata hai. Company ka queue time yahan nahi hai, aur switch cost zero maani gayi hai is trace mein. Ek CPU ki timeline hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: FCFS runs the whole burst. A short job can wait behind a long one. | FCFS poora burst chalaata hai. Chhota job lamba ke peeche wait kar sakta hai.
line: Round robin quantum 2 stops a long job so the other can run. | Round robin quantum 2 lamba job rokta hai taaki doosra chale.
line: Response is the first CPU. Turnaround is the finish. | Response pehli CPU hai. Turnaround khatam hone ka time hai.
line: I will not call 6 faster than 7. The jobs are different. | Main 6 ko 7 se tez nahi kahunga. Jobs alag hain.
line: This trace is one CPU. Switch time is assumed zero. | Yeh trace ek CPU hai. Switch time zero maana hai.
line: Preemption takes the CPU. An I/O block is the job waiting. | Preemption CPU chhinna hai. I/O block job ka wait hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. FCFS.** FcfsScheduleDemo burst array 3, 1, 2 hai. Time 0 se shuru. Har job apna poora burst leta hai, phir agla. Print job 1 start=0 end=3, job 2 start=3 end=4, job 3 start=4 end=6, total=6. Chhota job 2 lamba job 1 ke peeche atka raha, chahe use sirf 1 time chahiye tha. Yeh FCFS ka nuksan hai, convoy. Fayda yeh hai ki samajhna aasaan hai aur switch kam hain. Preemption nahi, isliye beech mein koi naya chhota job purane lambe ko nahi hatata.
- **2. Round robin.** RoundRobinDemo left array 4 aur 3 hai, quantum 2. Pehla slice job 1, time 0 se 2, left 2. Phir job 2, 2 se 4, left 1. Phir job 1, 4 se 6, left 0, khatam. Phir job 2, 6 se 7, left 0, kyunki bacha 1 quantum se chhota tha. Slice min(quantum, left) hai. Isliye aakhri tukda 2 nahi, 1 hai. Total time 7 hai, bursts 4+3. Koi time gayab nahi, sirf order badla.
- **3. Kaun sa metric.** Round robin mein job 2 ko CPU time 2 par milta hai, response 2, chahe woh time 7 par khatam ho. FCFS mein agar job 2 teesra hota to response bada hota. Interactive screen response chhoti chahti hai. Batch report turnaround chahti hai, total jaldi khatam. Isliye ek scheduler har jagah sahi nahi. Screen ke liye chhota quantum. Lamba hisaab ke liye FCFS ya lamba quantum. Amazon jaisa system alag queues rakh sakta hai. Hum unki queue nahi likh rahe.
- **4. Numbers yaad rakho.** Log total 6 aur 7 dekh kar FCFS ko tez keh dete hain. Jobs alag hain. 3+1+2=6 aur 4+3=7. Scheduler ne time banaya nahi, bursts ne. Comparison tab jab same bursts dono policies par chalain. Woh assignment ho sakta hai. Yahan do alag sawal hain: convoy kya hai, aur quantum slice kya hai. Unhe ek race mat banao.

## Practice Questions

1. FCFS mein burst 3, 1, 2 ka total kya hai?

:::answer
**Jawab:** 6. Ends 3, 4, aur 6.

1. Job 2 start 3 par hai.
2. Woh convoy hai, chhota job lamba ke peeche.
3. Preemption nahi hai.

**Edges:** Arrival sab 0 maani gayi hai.
:::

2. Quantum 2 par aakhri slice kitna hai?

:::answer
**Jawab:** 1. Job 2 ka bacha 1 quantum se chhota tha.

1. Slice min(quantum, left) hai.
2. Time 6 se 7 hai.
3. Total CPU 7 hai, 4+3.

**Edges:** Switch cost 0 maani gayi hai.
:::

3. Response aur turnaround alag kaise hain?

:::answer
**Jawab:** Response pehli baar CPU. Turnaround khatam hone ka time.

1. Round robin mein job 2 response 2 hai, end 7.
2. FCFS mein dono aksar same hain.
3. Screen response chahti hai.

**Edges:** Ek metric choose karke number nikalo.
:::

4. 6 aur 7 ko compare kyun nahi karte?

:::answer
**Jawab:** Jobs alag hain. 3+1+2 aur 4+3. Scheduler ne time nahi banaya.

1. Same bursts par compare karo.
2. Switch 0 ho to CPU time bursts ka jod hai.
3. Yeh do alag sawal hain.

**Edges:** Convoy aur slice ko ek race mat banao.
:::

5. Do cores is trace mein kyun nahi?

:::answer
**Jawab:** Timeline ek line rahe. Yeh uniprocessor hai.

1. Do cores do jobs ek saath chala sakte hain.
2. Ready queue kai ho sakti hai.
3. Pehle ek line sahi.

**Edges:** I/O wait is trace mein nahi.
:::

6. Starvation round robin mein kyun nahi?

:::answer
**Jawab:** Quantum milta rehta hai. Priority yahan hai hi nahi.

1. FCFS mein bhi baari aati hai, der se.
2. Priority mein aging ke bina ho sakti hai.
3. Aging code nahi hai.

**Edges:** Naam itna hai, algorithm nahi.
:::

## Assignment

FCFS se burst 3, 1, 2 chalao aur total 6 dikhao. Phir round robin quantum 2 se burst 4 aur 3 chalao, aakhri slice 1, time 7. Comment mein likho yeh same jobs nahi hain, switch cost 0 hai, aur ek CPU hai. Priority aur disk mat jodna.

## Q&A

:::qa
FCFS ka convoy kya hai?
---
Chhota job lamba job ke peeche atak jaata hai. Burst 1 wala job start 3 par milta hai kyunki pehle burst 3 chala. Preemption nahi hai, isliye beech mein nahi hatate.

Fayda kam switches aur seedha hisaab hai. Arrival alag ho to pehle aane wala pehle, burst dekhe bina. Yahan sab arrival 0 maani gayi hai.
:::

:::qa
Quantum 2 par last slice 1 kyun hai?
---
Job 2 ka bacha hua 1 hai, quantum 2 se chhota. Slice min of quantum and left hai. Time 6 se 7 hai. Total 7, bursts 4 plus 3.

Quantum bahut chhota ho to switches bahut. Bahut bada ho to FCFS jaisa. 2 padhai ka number hai taaki job 1 do slices mein dikhe. Company ka quantum nahi.
:::

:::qa
Response time turnaround se alag kaise hai?
---
Response pehli baar CPU milna hai. Round robin mein job 2 ko time 2 par milta hai. Turnaround khatam hone ka time hai, 7. FCFS mein job aksar ek baar mein khatam, isliye dono paas hote hain.

Screen chhoti response chahti hai. Batch chhota turnaround chahta hai. Ek scheduler har goal ke liye sahi nahi. Metric choose karke number nikalo.
:::

:::qa
6 ko 7 se tez kyun nahi kehte?
---
Jobs alag hain. 3+1+2 aur 4+3. Scheduler ne time nahi banaya, bursts ne. Same jobs par CPU time same rehta hai jab switch 0 ho.

Comparison tab jab same bursts dono policies par hon. Yahan do sawal hain: convoy aur slice. Unhe ek race mat banao.
:::

:::qa
Preemption aur I/O block alag kaise hain?
---
Preemption CPU chhinna hai, job abhi CPU chahta hai. Round robin yahi karta hai. I/O block par job khud rukta hai, disk ka wait, state waiting.

Is trace mein disk nahi hai. Switch cost 0 hai. Ek CPU hai. Do cores ka timeline yahan nahi.
:::

:::qa
Starvation kahan hoti hai?
---
FCFS aur round robin mein baari aati hai. Priority scheduling mein oonchi priority aati rahe to neecha job bhooka reh sakta hai. Aging dheere priority badhati hai.

Aging ka code yahan nahi hai. Naam kaafi hai. Random priority bhi nahi, isliye output fixed hai.
:::

