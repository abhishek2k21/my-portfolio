---
title: "Virtual memory"
slug: virtual-memory
section: cs-fundamentals
description: "Virtual address 22, page size 8, page 2 offset 6. FIFO on three frames causes 4 faults."
tags: [virtual-memory, page-fault, fifo, os]
---

## Introduction

A virtual address is the number the process uses. A physical address is the real place in RAM. A page is a fixed piece of the virtual space. A frame is a piece of RAM of the same size. A page table joins a page number to a frame number. The offset is the distance inside the page, how many bytes from the start. A page fault happens when the page is not in a frame and the OS brings it in. This file is not a player from Netflix. The numbers are for study.

The first program runs three frames and references 1, 2, 3, 1, and 4. FIFO, first in first out, removes the oldest frame. There are 4 faults. Page 1 the second time is a hit. Page 4 replaces frame 0. The second program splits address 22 by page size 8. Page 2, offset 6. If the frame is 5, the physical address is 5 times 8 plus 6, which is 46. This is small arithmetic, not a full MMU. The MMU is the hardware that runs this translation.

## 1. Splitting an address

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Splitting an address
subtitle: Like Netflix showing 22 cut into a page and an offset
nodes: Addr | Page | Off
captions: 22 | 2 | 6
pill: ok | focus
step: 1. Addr | Addr 22 is the virtual number. | focus: 0
step: 2. Page | The page is 22 divided by 8, which is 2. | focus: 1
step: 3. Off | The offset is the remainder 6, inside the page. | focus: 2
:::

### 1.1 Page and offset

:::steps
title: Page and offset
subtitle: Like Netflix and Page and offset
nodes: Addr | Page | Off
captions: 22 | 2 | 6
pill: ok | focus
step: 1. Addr | Addr 22 is the virtual number. | focus: 0
step: 2. Page | The page is 22 divided by 8, which is 2. | focus: 1
step: 3. Off | The offset is the remainder 6, inside the page. | focus: 2
:::

AddressSplitDemo prints virtual=22, page=2, offset=6. The page size is 8. Integer divide 22/8 is 2. The remainder 22%8 is 6. The offset is that remainder. The Kafka offset was a different thing, the position of a message. Here the offset is bytes inside the page. The name is the same and the meaning differs. In an interview, say which offset. Do not give both one definition.

A page size is a power of two so the divide can be a shift. 8 and 4096 are common teaching and hardware sizes. Our 8 is for study, not a real RAM page. Do not say 4096 and turn it into a company's hardware. The idea of translation does not depend on the size: a page number and an offset. Change the size and the numbers change, not the idea.

Virtual 22, page size 8, page 2, offset 6. With frame 5 the physical address is 46.

```java AddressSplitDemo.java run
public class AddressSplitDemo {
    public static void main(String[] args) {
        // Virtual address 22, page size 8. Page is the quotient, offset the remainder.
        int address = 22;
        int pageSize = 8;
        int page = address / pageSize;
        int offset = address % pageSize;
        int frame = 5;
        System.out.println("virtual=" + address);
        System.out.println("page=" + page);
        System.out.println("offset=" + offset);
        System.out.println("physical=" + (frame * pageSize + offset));
    }
}
```

**Expected output**

```output
virtual=22
page=2
offset=6
physical=46
```

### 1.2 Frame and physical

:::steps
title: Frame and physical
subtitle: Like Netflix and Frame and physical
nodes: Frame | Times | Phys
captions: 5 | 8 | 46
pill: ok | focus
step: 1. Frame | Frame 5 is assumed for page 2. | focus: 0
step: 2. Times | Times 5 times 8 is the base. | focus: 1
step: 3. Phys | Phys is the base plus the offset, 46. | focus: 2
:::

The physical address is frame times page size plus the offset. 5 times 8 plus 6 is 46. The process sees 22. RAM uses 46. The page table is the map from 2 to 5. We did not print a table. We wrote frame 5 directly. A real table has an entry for each page, with a present bit. If present is 0, that is a fault. The second program does not fault. It only splits. The first program faults.

Two processes can keep the same virtual 22 and different physical addresses. Their page tables differ. This is isolation, the mechanism of the wall from the process chapter. Without a page table both would fight over one RAM place. The table separates them. A shared page is also possible, such as read-only code, one frame in two tables. We did not show sharing. One process, one map, is enough.

## 2. Page fault

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Page fault
subtitle: Like Netflix showing FIFO run on three frames
nodes: Fill | Hit | Replace
captions: 1 2 3 | page 1 | 4
pill: ok | focus
step: 1. Fill | Fill means the first three references are faults. | focus: 0
step: 2. Hit | Hit means page 1 is in a frame the second time. | focus: 1
step: 3. Replace | Replace means page 4 removes the oldest frame 0. | focus: 2
:::

### 2.1 Four faults

:::steps
title: Four faults
subtitle: Like Netflix and Four faults
nodes: Fill | Hit | Replace
captions: 1 2 3 | page 1 | 4
pill: ok | focus
step: 1. Fill | Fill means the first three references are faults. | focus: 0
step: 2. Hit | Hit means page 1 is in a frame the second time. | focus: 1
step: 3. Replace | Replace means page 4 removes the oldest frame 0. | focus: 2
:::

PageFaultDemo has three frames, starting empty at -1. Reference 1 faults, frames 1,-1,-1. Then 2, then 3. Now the frames are 1, 2, 3. Reference 1 is a hit, because 1 is present. Reference 4 uses FIFO to remove frame 0, the one that arrived first, page 1. Frames become 4, 2, 3. Faults are 4. There is one hit. This trace is worth remembering. FIFO is first in first out, a name like FCFS in scheduling, and a different thing. Here it is the age of a page, not a job's burst.

A fault is expensive because the page must be brought from disk or a file. A hit is cheap. It is already in a frame. We did not add time, only a count. 4 faults means it had to be brought 4 times. Production latency is not here. The count is enough. Thrashing is when faults are so many that the CPU brings pages more than it works. On three frames and these references, that is not the case. Remember the name.

References 1, 2, 3, 1, 4. Three frames. FIFO. 4 faults. Page 1 hits, and page 4 replaces frame 0.

```java PageFaultDemo.java run
public class PageFaultDemo {
    public static void main(String[] args) {
        // Three frames. A missing page is a fault and enters by FIFO.
        int[] frames = {-1, -1, -1};
        int[] refs = {1, 2, 3, 1, 4};
        int faults = 0;
        int next = 0;
        for (int page : refs) {
            boolean hit = false;
            for (int frame : frames) if (frame == page) hit = true;
            if (hit) {
                System.out.println("page " + page + " hit");
            } else {
                frames[next] = page;
                next = (next + 1) % frames.length;
                faults += 1;
                System.out.println("page " + page + " fault frames=" + frames[0] + "," + frames[1] + "," + frames[2]);
            }
        }
        System.out.println("faults=" + faults);
    }
}
```

**Expected output**

```output
page 1 fault frames=1,-1,-1
page 2 fault frames=1,2,-1
page 3 fault frames=1,2,3
page 1 hit
page 4 fault frames=4,2,3
faults=4
```

### 2.2 Another policy

:::steps
title: Another policy
subtitle: Like Netflix and Another policy
nodes: Fifo | Lru | Not
captions: oldest | cold | same
pill: ok | focus
step: 1. Fifo | FIFO removes the oldest frame. | focus: 0
step: 2. Lru | LRU removes the page used least recently. | focus: 1
step: 3. Not | Not: there is no LRU code here, only the name. | focus: 2
:::

The LRU cache chapter was a similar idea, on keys. Here the items are pages. LRU in frames would remove the page touched longest ago. In this trace the hit on page 1 makes it recent. FIFO does not look at use, only at arrival time. So FIFO removed page 1 even though it had just hit. LRU would not remove it. We coded FIFO because the queue is direct. Say the LRU name, and write the code when someone asks.

The optimal policy looks at the future, the page needed furthest ahead. It is a lower bound on an exam. An OS cannot run it because the future is unknown. Say: optimal is for comparison, not for implementation. FIFO and LRU run without the future. Our FIFO runs, and optimal stays only as a comparison.

## 3. The process does not need all of RAM

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: The process does not need all of RAM
subtitle: Like Netflix showing only touched pages kept in frames
nodes: Touch | Fault | Rest
captions: now | bring | disk
pill: ok | focus
step: 1. Touch | Touch is the page the code is on now. | focus: 0
step: 2. Fault | A fault brings it into a frame. | focus: 1
step: 3. Rest | The rest can stay on disk. | focus: 2
:::

### 3.1 Demand paging

:::steps
title: Demand paging
subtitle: Like Netflix and Demand paging
nodes: Touch | Fault | Rest
captions: now | bring | disk
pill: ok | focus
step: 1. Touch | Touch is the page the code is on now. | focus: 0
step: 2. Fault | A fault brings it into a frame. | focus: 1
step: 3. Rest | The rest can stay on disk. | focus: 2
:::

Demand paging means bring a page when you touch it. Do not fill all of RAM in advance. A process can then run with a virtual space larger than RAM, as long as the pages it needs at one time fit in frames. The working set is the pages in active use now. If the working set is larger than the frames, that is thrashing. We did not count a working set. The idea: only the pages that are needed.

A swap file on disk holds pages that left a frame. They come back from there on a fault. We did not create a disk file. A fault only changes the frame array. Say: this is a replacement trace, not I/O time. A real fault can take milliseconds. Here it is one line.

### 3.2 Internal fragmentation

:::steps
title: Internal fragmentation
subtitle: Like Netflix and Internal fragmentation
nodes: Size | Waste | Page
captions: fixed | inside | simple
pill: ok | focus
step: 1. Size | The size is fixed, 8. | focus: 0
step: 2. Waste | Waste is when a little space stays empty in the last piece. | focus: 1
step: 3. Page | A page is simpler than variable holes. | focus: 2
:::

Internal fragmentation is empty space inside a page. 10 bytes of data do not fit in a page of 8. Two pages, and 6 bytes empty in the second. That is waste. External fragmentation is empty space between variable-size holes, which paging reduces. Paging gives simple replacement. The waste is tied to the page size. A small page wastes less and needs more table entries. A large page is the opposite. 8 is not our compromise. It is a demo.

The TLB, translation lookaside buffer, is a small hardware cache of the page table. It makes a repeated translation of the same page cheap. A TLB miss reads the table. We did not build a TLB. The name is enough: reading the page table from RAM on every access is expensive, so there is a cache. The LRU idea, on hardware. The detail belongs to the chip.

## 4. The account of two programs

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: The account of two programs
subtitle: Like Netflix showing 22 and the FIFO trace kept apart
nodes: Split | Fault | Both
captions: 22 | four | needed
pill: ok | focus
step: 1. Split | Splitting cuts an address into a page and an offset. | focus: 0
step: 2. Fault | A fault brings a page into a frame. | focus: 1
step: 3. Both | Both are different questions in an interview. | focus: 2
:::

### 4.1 Splitting and a fault

:::steps
title: Splitting and a fault
subtitle: Like Netflix and Splitting and a fault
nodes: Split | Fault | Both
captions: 22 | four | needed
pill: ok | focus
step: 1. Split | Splitting cuts an address into a page and an offset. | focus: 0
step: 2. Fault | A fault brings a page into a frame. | focus: 1
step: 3. Both | Both are different questions in an interview. | focus: 2
:::

The first question: where is 22? Page 2 offset 6, and on frame 5 the physical address is 46. The second question: which references fault on three frames? 1, 2, 3, and 4 fault, 1 hits, and FIFO removed 1 to keep 4. Do not turn them into one number. 46 is not the fault count. 4 is not the address. If an interviewer mixes them, you separate them.

The MMU, the TLB, and disk time are not in this code. There is a frame array and an integer divide. That is enough for the idea. A real OS does this with hardware. Do not write their datasheet from here. We are not writing their RAM size.

### 4.2 Next is deadlock

:::steps
title: Next is deadlock
subtitle: Like Netflix and Next is deadlock
nodes: Mem | Lock | Go
captions: pages | two | trace
pill: ok | focus
step: 1. Mem | Memory here is addresses and frames. | focus: 0
step: 2. Lock | The next chapter has two resources and locks. | focus: 1
step: 3. Go | The trace will not hang. | focus: 2
:::

The account of virtual memory: page size 8, address 22, page 2, offset 6, physical 46. FIFO faults 4, a hit on page 1, and after replace the frames are 4, 2, 3. The offset here is bytes. Demand paging and thrashing are names, not times. The next chapter is deadlock. Two threads will take two locks in opposite order, in a print, without getting stuck.

In an interview, first define page and frame, then the arithmetic of 22, then one line of FIFO. Three steps. Do not guess a company's RAM. 8 and 3 frames are the demo, and 46 is a physical address, not the fault count. Those two numbers answer different questions, so do not add them into one reply.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A page is virtual. A frame is RAM. The offset is the distance inside the page. | Address 22 is page 2 offset 6.
line: Frame 5 and offset 6 make physical address 46. | Five times 8 plus 6.
line: FIFO on three frames faults four times. Page 1 hits once. | Then page 4 replaces the oldest.
line: This offset is bytes, not a Kafka message position. | Say which one.
line: Demand paging brings a page when you touch it. | The rest can stay on disk.
line: Eight is a study page size, not a company's RAM. | Do not invent hardware.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Splitting an address.** AddressSplitDemo prints virtual=22, page=2, offset=6. The page size is 8. Integer divide 22/8 is 2. The remainder 22%8 is 6. The offset is that remainder. The Kafka offset was a different thing, the position of a message. Here the offset is bytes inside the page. The name is the same and the meaning differs. In an interview, say which offset. Do not give both one definition.
- **2. Page fault.** PageFaultDemo has three frames, starting empty at -1. Reference 1 faults, frames 1,-1,-1. Then 2, then 3. Now the frames are 1, 2, 3. Reference 1 is a hit, because 1 is present. Reference 4 uses FIFO to remove frame 0, the one that arrived first, page 1. Frames become 4, 2, 3. Faults are 4. There is one hit. This trace is worth remembering. FIFO is first in first out, a name like FCFS in scheduling, and a different thing. Here it is the age of a page, not a job's burst.
- **3. The process does not need all of RAM.** Demand paging means bring a page when you touch it. Do not fill all of RAM in advance. A process can then run with a virtual space larger than RAM, as long as the pages it needs at one time fit in frames. The working set is the pages in active use now. If the working set is larger than the frames, that is thrashing. We did not count a working set. The idea: only the pages that are needed.
- **4. The account of two programs.** The first question: where is 22? Page 2 offset 6, and on frame 5 the physical address is 46. The second question: which references fault on three frames? 1, 2, 3, and 4 fault, 1 hits, and FIFO removed 1 to keep 4. Do not turn them into one number. 46 is not the fault count. 4 is not the address. If an interviewer mixes them, you separate them.

## Practice Questions

1. On address 22 and page size 8, what are the page and the offset?

:::answer
**Answer:** Page 2, offset 6. 22 divided by 8 is 2, remainder 6.

1. The offset is the distance inside the page.
2. This is not a Kafka offset.
3. On frame 5 the physical address is 46.

**Edges:** 8 is a study page size.
:::

2. How many faults are in the FIFO trace?

:::answer
**Answer:** 4. Page 1 the second time is a hit.

1. The references are 1, 2, 3, 1, 4.
2. Page 4 replaces frame 0.
3. The frames end as 4, 2, 3.

**Edges:** FIFO does not look at use. It looks at arrival time.
:::

3. Why is a page fault more expensive than a hit?

:::answer
**Answer:** A fault brings the page from disk. A hit is already in a frame.

1. We only counted. We did not add time.
2. Thrashing is the name for too many faults.
3. This trace is not thrashing.

**Edges:** A swap file was not created here.
:::

4. How do two processes keep the same virtual 22?

:::answer
**Answer:** Different page tables, different physical addresses. That is the wall.

1. Without a table they fight over one RAM place.
2. Shared code can be one frame in two tables.
3. We did not show sharing.

**Edges:** This demo has one process's map.
:::

5. What is internal fragmentation?

:::answer
**Answer:** Empty space inside a page. Because the size is fixed.

1. 10 bytes need two pages of 8.
2. External holes are reduced by paging.
3. 8 is a demo, not a compromise.

**Edges:** A small page wastes less and needs more entries.
:::

6. Why does the OS not run the optimal policy?

:::answer
**Answer:** The future is unknown. It is a lower bound on an exam.

1. FIFO and LRU run without the future.
2. This code has FIFO.
3. LRU here is a name, not the loop.

**Edges:** FIFO still removed page 1 after the hit.
:::

## Assignment

Split address 22 by page size 8 and print the page, the offset, and the physical address on frame 5. Then run references 1, 2, 3, 1, 4 with FIFO on three frames and show 4 faults. In a comment, say the offset here is bytes, not the Kafka one, and 8 is not a real RAM page. Do not create a disk file.

## Q&A

:::qa
What are a page, a frame, and an offset?
---
A page is a fixed piece of virtual space. A frame is a piece of RAM of the same size. The offset is the distance inside the page, in bytes. Address 22 with size 8 is page 2 offset 6.

The physical address is frame times size plus the offset. On frame 5 that is 46. A page table joins a page to a frame. Two processes can keep the same virtual address and different physical addresses.
:::

:::qa
How do 4 faults happen in this FIFO trace?
---
1, 2, and 3 fill empty frames, three faults. 1 again is a hit. 4 arrives and removes the oldest frame, page 1, and keeps 4. That is the fourth fault. The frames are 4, 2, 3.

FIFO does not look at use. LRU would treat page 1 as recent after the hit. We coded FIFO because the queue is direct. Say the LRU name, and write the loop when someone asks.
:::

:::qa
Why is this offset different from the Kafka offset?
---
Here the offset is the bytes inside the page, the remainder. In Kafka the offset was the position of a message in a partition. The name is the same and the question differs. In an interview, say which one.

The remainder of 22 divided by 8 is 6. A message position started at 0 in the log. Do not join them with one definition.
:::

:::qa
How does demand paging run a space larger than RAM?
---
Only a touched page comes into a frame. The rest can stay on disk. The working set should fit in the frames. If it is larger, that is thrashing.

We did not count a working set and did not create a disk file. A fault changes the frame array. Time was not added. That is the idea.
:::

:::qa
How is internal fragmentation different from external?
---
Internal is empty space inside a page, because the size is fixed. External is empty space between variable holes. Paging reduces the external kind.

A small page wastes less and needs more table entries. 8 is a demo. The TLB is a hardware cache of the page table, not in the code.
:::

:::qa
Why not make 46 and 4 one question?
---
46 is the physical address on frame 5. 4 is the fault count of the FIFO trace. The two programs differ. If you mix them, the number becomes the answer to the wrong question.

The MMU and disk time are not in the code. A company's RAM size is not here. 8 and 3 frames are for study.
:::

