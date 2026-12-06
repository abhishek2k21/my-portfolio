---
title: "CPU scheduling"
slug: cpu-scheduling
section: cs-fundamentals
description: "First come first served, then round robin with quantum 2. The times are fixed numbers."
tags: [scheduler, fcfs, round-robin, os]
---

## Introduction

The CPU is the processor that runs one piece of work at a time in this model. The scheduler is the part that chooses the next among ready jobs. A job's burst is the time it needs the CPU. FCFS means first come, first served: whoever arrived first runs to the end and is not removed in the middle. A quantum is round robin's time slice, a small piece. This file is not a fleet scheduler from Amazon. The numbers are for study.

The first program runs three jobs, bursts 3, 1, and 2. Start 0 end 3, then 3 to 4, then 4 to 6. The total is 6. There is no preemption. Preemption means taking the CPU before the job finishes. The second program uses quantum 2. Job 1 has burst 4 and job 2 has burst 3. They run 0 to 2, then 2 to 4, then 4 to 6, then 6 to 7. A long job stops in the middle so a short job also sees the CPU.

## 1. FCFS

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: FCFS
subtitle: Like Amazon showing three jobs run in arrival order
nodes: J1 | J2 | J3
captions: 3 | 1 | 2
pill: ok | focus
step: 1. J1 | J1 runs from time 0 to 3. | focus: 0
step: 2. J2 | J2 runs from time 3 to 4. | focus: 1
step: 3. J3 | J3 runs from time 4 to 6. | focus: 2
:::

### 1.1 The whole burst

:::steps
title: The whole burst
subtitle: Like Amazon and The whole burst
nodes: J1 | J2 | J3
captions: 3 | 1 | 2
pill: ok | focus
step: 1. J1 | J1 runs from time 0 to 3. | focus: 0
step: 2. J2 | J2 runs from time 3 to 4. | focus: 1
step: 3. J3 | J3 runs from time 4 to 6. | focus: 2
:::

FcfsScheduleDemo uses the burst array 3, 1, and 2. Time starts at 0. Each job takes its whole burst, then the next. The print is job 1 start=0 end=3, job 2 start=3 end=4, job 3 start=4 end=6, total=6. Short job 2 waited behind long job 1, even though it only needed 1 time. That cost of FCFS is a convoy. The benefit is that it is easy to understand and the switches are few. There is no preemption, so a new short job does not remove an old long one in the middle.

Arrival here is assumed at 0 for all, in order 1 then 2 then 3. If job 2 arrived at time 0 and job 1 at time 1, the order would change. We did not keep separate arrivals, so the burst math stays clear. In an interview, say: this is the same arrival. If arrivals differ, whoever came first runs first, even if the burst is short. FCFS does not look at the burst. It looks at arrival.

Bursts 3, 1, and 2. Ends at 3, 4, and 6. Total 6. Nobody is removed in the middle.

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
subtitle: Like Amazon and Wait time
nodes: Wait | Run | Sum
captions: before | burst | average
pill: ok | focus
step: 1. Wait | Wait is the start time, if the job was ready at 0. | focus: 0
step: 2. Run | Run is end minus start, the burst. | focus: 1
step: 3. Sum | You can average the three waits. | focus: 2
:::

If everyone is ready at time 0, wait equals the start. Job 1 waits 0, job 2 waits 3, and job 3 waits 4. The average is 7/3. Turnaround is the end time under this assumption, 3, 4, and 6. The average is 13/3. These numbers come out of the printed start and end. The program does not write the average. You can add it. In FCFS the first job is happy and the last one waits. A convoy makes this average large.

Response time is when the CPU is first given. In FCFS it matches wait, because the job finishes in one go. In round robin the response can be small and the turnaround large, because the job stops in the middle. The two metrics differ. In an interview, pick one metric and compute its number. Do not mix all three names without the arithmetic.

## 2. Round robin

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Round robin
subtitle: Like Amazon showing a long job stopped by quantum 2
nodes: Q | J1 | J2
captions: 2 | burst 4 | burst 3
pill: ok | focus
step: 1. Q | Q is quantum 2. | focus: 0
step: 2. J1 | J1 runs 2 first, and 2 remain. | focus: 1
step: 3. J2 | J2 then runs 2, and 1 remains. | focus: 2
:::

### 2.1 A slice of 2

:::steps
title: A slice of 2
subtitle: Like Amazon and A slice of 2
nodes: Q | J1 | J2
captions: 2 | burst 4 | burst 3
pill: ok | focus
step: 1. Q | Q is quantum 2. | focus: 0
step: 2. J1 | J1 runs 2 first, and 2 remain. | focus: 1
step: 3. J2 | J2 then runs 2, and 1 remains. | focus: 2
:::

RoundRobinDemo uses the left array 4 and 3, quantum 2. The first slice is job 1, time 0 to 2, left 2. Then job 2, 2 to 4, left 1. Then job 1, 4 to 6, left 0, finished. Then job 2, 6 to 7, left 0, because the remainder 1 was smaller than the quantum. The slice is the minimum of quantum and left. That is why the last piece is 1, not 2. The total time is 7, bursts 4 plus 3. No time disappeared. Only the order changed.

If the quantum is tiny, there are many context switches. If the quantum is huge, it looks like FCFS and a short job waits. 2 is a study number in the middle. A production quantum is chosen by the OS. We do not invent that number and call it a company's. Here 2 exists so job 1 shows in two slices. If it finished in one slice, preemption would not show.

Quantum 2. Job 1 burst 4 and job 2 burst 3 run in slices. The last piece is 1.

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
subtitle: Like Amazon and Preemption
nodes: Take | Save | Give
captions: cpu | left | other
pill: ok | focus
step: 1. Take | Take the CPU before the job finishes. | focus: 0
step: 2. Save | Save the remaining burst in left. | focus: 1
step: 3. Give | Give it to the other ready job. | focus: 2
:::

Preemption does not happen in FCFS. It happens in round robin when left is larger than the quantum. Job 1 keeps left 2 the first time, which means it needs 2 more. It is not terminated. It is runnable. The word from the state chapter works here. Leave running, become runnable, and the other becomes running. The switch cost is not added into the time in this program. We assume the switch takes 0 time. On a real machine a switch takes a little. Say this assumption.

Starvation is when some job never gets the CPU. Not in FCFS. Everyone's turn comes, late. Not in round robin either. The quantum keeps arriving. It can happen in priority scheduling if high priority keeps arriving. We did not write priority. The name is enough: priority is a number, and a high one goes first. Without aging, a low job can stay hungry. Aging raises priority slowly. That code is not here.

## 3. Which metric

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Which metric
subtitle: Like Amazon showing response and turnaround kept apart
nodes: Response | Turn | Pick
captions: first cpu | end | goal
pill: ok | focus
step: 1. Response | Response is the first time the CPU is given. | focus: 0
step: 2. Turn | Turn is the time when everything is finished. | focus: 1
step: 3. Pick | Pick the scheduler from the goal. | focus: 2
:::

### 3.1 First time and finish

:::steps
title: First time and finish
subtitle: Like Amazon and First time and finish
nodes: Response | Turn | Pick
captions: first cpu | end | goal
pill: ok | focus
step: 1. Response | Response is the first time the CPU is given. | focus: 0
step: 2. Turn | Turn is the time when everything is finished. | focus: 1
step: 3. Pick | Pick the scheduler from the goal. | focus: 2
:::

In round robin job 2 gets the CPU at time 2, so the response is 2, even though it finishes at time 7. In FCFS, if job 2 were third, the response would be larger. An interactive screen wants a small response. A batch report wants turnaround, finished soon in total. So one scheduler is not right everywhere. A small quantum for a screen. FCFS or a long quantum for a long calculation. We are not writing their queue.

Throughput is how many jobs finish per time. In 6 time FCFS finished 3 jobs. Round robin finished 2 jobs in 7 time. The numbers differ because the jobs differ. Do not call one better than the other without the same jobs. On the same jobs the total CPU time stays the same when the switch is 0. Throughput falls when there is a switch cost. Our assumption is 0, so CPU time is the sum of the bursts.

### 3.2 One line on many cores

:::steps
title: One line on many cores
subtitle: Like Amazon and One line on many cores
nodes: One | Many | Model
captions: this demo | real cpu | still one
pill: ok | focus
step: 1. One | This demo has one CPU. | focus: 0
step: 2. Many | Many cores on a real machine can run together. | focus: 1
step: 3. Model | The model is still one job per core. | focus: 2
:::

With two cores, two jobs can run together. The FCFS total of 6 is on one core. On two cores the time can be smaller if the jobs are independent. We kept one core so the timeline is one line. In an interview, say: this is a uniprocessor trace. On a multiprocessor the ready queue can be many and the cache also matters. That detail is not here. First one line should be correct.

I/O wait is different. If a job waits for disk, the CPU can be free and another job can run. Our bursts are only CPU. There is no disk. If there were disk, FCFS could also give the CPU to someone else during I/O. That is not preemption. It is a block. The state is waiting. It is not in the trace. The name is enough.

## 4. Remember the numbers

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Remember the numbers
subtitle: Like Amazon showing 6 and 7 not called the same jobs
nodes: Fcfs | Rr | Same
captions: total 6 | until 7 | not comparable
pill: ok | focus
step: 1. Fcfs | FCFS is three jobs, total 6. | focus: 0
step: 2. Rr | Round robin is two jobs, until time 7. | focus: 1
step: 3. Same | They are not the same jobs, so do not pick a winner from these prints. | focus: 2
:::

### 4.1 Two timelines

:::steps
title: Two timelines
subtitle: Like Amazon and Two timelines
nodes: Fcfs | Rr | Same
captions: total 6 | until 7 | not comparable
pill: ok | focus
step: 1. Fcfs | FCFS is three jobs, total 6. | focus: 0
step: 2. Rr | Round robin is two jobs, until time 7. | focus: 1
step: 3. Same | They are not the same jobs, so do not pick a winner from these prints. | focus: 2
:::

People see total 6 and 7 and call FCFS faster. The jobs differ. 3 plus 1 plus 2 is 6, and 4 plus 3 is 7. The scheduler did not create the time. The bursts did. A comparison is when the same bursts run on both policies. That can be an assignment. Here there are two different questions: what a convoy is, and what a quantum slice is. Do not make them one race.

The output is deterministic because arrival and burst are fixed. There is no random priority. The test will be the same every run. When you look at a real OS scheduler, the numbers will change. The idea will stay: a ready queue, one CPU in this model, preemption or not. This is a trace of one queue.

### 4.2 Next is memory

:::steps
title: Next is memory
subtitle: Like Amazon and Next is memory
nodes: Time | Page | Go
captions: done | address | vm
pill: ok | focus
step: 1. Time | Time here belongs to the CPU. | focus: 0
step: 2. Page | A page in the next chapter is a piece of an address. | focus: 1
step: 3. Go | Go to virtual memory after the scheduler. | focus: 2
:::

The account of the scheduling chapter: FCFS 0 to 3, 3 to 4, 4 to 6, total 6. Round robin quantum 2, left 4 and 3, last slice 1, time 7. Preemption only in round robin. Switch cost assumed 0. One core. The next chapter is virtual memory: page, frame, and page fault. There will be small numbers there too, 22 and a page size of 8.

In an interview, one sentence for the FCFS convoy, one sentence for the round robin quantum, and the point that 6 and 7 are not a comparison. The third sentence saves you from a false win. A company's queue time is not here, and the switch cost is assumed zero in this trace.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: FCFS runs the whole burst. A short job can wait behind a long one. | The convoy. Total 6.
line: Round robin quantum 2 stops a long job so the other can run. | Last slice is 1.
line: Response is the first CPU. Turnaround is the finish. | Do not mix the metrics.
line: I will not call 6 faster than 7. The jobs are different. | Same bursts, then compare.
line: This trace is one CPU. Switch time is assumed zero. | Say the assumption.
line: Preemption takes the CPU. An I/O block is the job waiting. | Not the same thing.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. FCFS.** FcfsScheduleDemo uses the burst array 3, 1, and 2. Time starts at 0. Each job takes its whole burst, then the next. The print is job 1 start=0 end=3, job 2 start=3 end=4, job 3 start=4 end=6, total=6. Short job 2 waited behind long job 1, even though it only needed 1 time. That cost of FCFS is a convoy. The benefit is that it is easy to understand and the switches are few. There is no preemption, so a new short job does not remove an old long one in the middle.
- **2. Round robin.** RoundRobinDemo uses the left array 4 and 3, quantum 2. The first slice is job 1, time 0 to 2, left 2. Then job 2, 2 to 4, left 1. Then job 1, 4 to 6, left 0, finished. Then job 2, 6 to 7, left 0, because the remainder 1 was smaller than the quantum. The slice is the minimum of quantum and left. That is why the last piece is 1, not 2. The total time is 7, bursts 4 plus 3. No time disappeared. Only the order changed.
- **3. Which metric.** In round robin job 2 gets the CPU at time 2, so the response is 2, even though it finishes at time 7. In FCFS, if job 2 were third, the response would be larger. An interactive screen wants a small response. A batch report wants turnaround, finished soon in total. So one scheduler is not right everywhere. A small quantum for a screen. FCFS or a long quantum for a long calculation. We are not writing their queue.
- **4. Remember the numbers.** People see total 6 and 7 and call FCFS faster. The jobs differ. 3 plus 1 plus 2 is 6, and 4 plus 3 is 7. The scheduler did not create the time. The bursts did. A comparison is when the same bursts run on both policies. That can be an assignment. Here there are two different questions: what a convoy is, and what a quantum slice is. Do not make them one race.

## Practice Questions

1. What is the FCFS total for bursts 3, 1, and 2?

:::answer
**Answer:** 6. The ends are 3, 4, and 6.

1. Job 2 starts at 3.
2. That is a convoy, a short job behind a long one.
3. There is no preemption.

**Edges:** Arrival is assumed at 0 for all.
:::

2. How long is the last slice at quantum 2?

:::answer
**Answer:** 1. Job 2's remainder 1 was smaller than the quantum.

1. The slice is the minimum of quantum and left.
2. The time is 6 to 7.
3. Total CPU time is 7, 4 plus 3.

**Edges:** The switch cost is assumed to be 0.
:::

3. How are response and turnaround different?

:::answer
**Answer:** Response is the first CPU. Turnaround is the finish time.

1. In round robin job 2 has response 2 and ends at 7.
2. In FCFS they are often the same.
3. A screen wants response.

**Edges:** Pick one metric and compute the number.
:::

4. Why not compare 6 and 7?

:::answer
**Answer:** The jobs differ. 3 plus 1 plus 2, and 4 plus 3. The scheduler did not create the time.

1. Compare on the same bursts.
2. If the switch is 0, CPU time is the sum of the bursts.
3. These are two different questions.

**Edges:** Do not make the convoy and the slice one race.
:::

5. Why are two cores not in this trace?

:::answer
**Answer:** So the timeline stays one line. This is a uniprocessor.

1. Two cores can run two jobs together.
2. The ready queue can be many.
3. First one line should be correct.

**Edges:** I/O wait is not in this trace.
:::

6. Why is there no starvation in round robin?

:::answer
**Answer:** The quantum keeps arriving. There is no priority here.

1. In FCFS a turn also comes, late.
2. In priority it can happen without aging.
3. Aging is not in the code.

**Edges:** The name is enough. The algorithm is not.
:::

## Assignment

Run FCFS on bursts 3, 1, and 2 and show total 6. Then run round robin with quantum 2 on bursts 4 and 3, last slice 1, time 7. In a comment, say these are not the same jobs, the switch cost is 0, and there is one CPU. Do not add priority or disk.

## Q&A

:::qa
What is the FCFS convoy?
---
A short job gets stuck behind a long job. The job with burst 1 starts at 3 because burst 3 ran first. There is no preemption, so nothing is removed in the middle.

The benefit is fewer switches and direct arithmetic. If arrivals differ, whoever came first runs first, without looking at the burst. Here every arrival is assumed at 0.
:::

:::qa
Why is the last slice 1 at quantum 2?
---
Job 2 has 1 left, which is smaller than quantum 2. The slice is the minimum of the quantum and left. The time is 6 to 7. The total is 7, bursts 4 plus 3.

A tiny quantum means many switches. A huge one looks like FCFS. 2 is a study number so job 1 shows in two slices. It is not a company's quantum.
:::

:::qa
How is response time different from turnaround?
---
Response is the first time the CPU is given. In round robin job 2 gets it at time 2. Turnaround is the finish time, 7. In FCFS a job often finishes in one go, so the two sit close.

A screen wants a small response. A batch wants a small turnaround. One scheduler is not right for every goal. Pick a metric and compute the number.
:::

:::qa
Why not call 6 faster than 7?
---
The jobs differ. 3 plus 1 plus 2, and 4 plus 3. The scheduler did not create the time. The bursts did. On the same jobs, CPU time stays the same when the switch is 0.

A comparison is when the same bursts run on both policies. Here there are two questions: the convoy and the slice. Do not make them one race.
:::

:::qa
How are preemption and an I/O block different?
---
Preemption takes the CPU while the job still wants it. Round robin does this. On an I/O block the job itself stops, waiting for disk, state waiting.

This trace has no disk. The switch cost is 0. There is one CPU. A two-core timeline is not here.
:::

:::qa
Where does starvation happen?
---
In FCFS and round robin a turn arrives. In priority scheduling, if high priority keeps arriving, a low job can stay hungry. Aging raises priority slowly.

The aging code is not here. The name is enough. There is no random priority either, so the output is fixed.
:::

