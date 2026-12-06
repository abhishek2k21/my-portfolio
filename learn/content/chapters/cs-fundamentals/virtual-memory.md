---
title: "Virtual memory"
slug: virtual-memory
section: cs-fundamentals
description: "Virtual address 22, page size 8, page 2 offset 6. Teen frames par FIFO faults 4 hain."
tags: [virtual-memory, page-fault, fifo, os]
---

## Introduction

Virtual address woh number hai jo process use karta hai. Physical address RAM ki asli jagah hai. Page virtual space ka fixed tukda hai. Frame RAM ka utna hi tukda hai. Page table page number ko frame number se jodti hai. Offset page ke andar ki doori hai, shuru se kitne bytes. Page fault tab hota hai jab page kisi frame mein nahi aur OS use laati hai. Netflix ka player yeh file nahi hai. Numbers padhai ke hain.

Pehla program teen frames aur references 1, 2, 3, 1, 4 chalata hai. FIFO, first in first out, sabse purana frame hataata hai. Faults 4 hain. Page 1 doosri baar hit hai. Page 4 frame 0 ko replace karta hai. Doosra program address 22 ko page size 8 se todta hai. Page 2, offset 6. Frame 5 maan lo to physical 5*8+6=46. Yeh chhota hisaab hai, poori MMU nahi. MMU hardware hai jo yeh translation chalti hai.

## 1. Address todna

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Address todna
subtitle: Jaise Netflix 22 ko page aur offset mein kaat kar dikhaye
nodes: Addr | Page | Off
captions: 22 | 2 | 6
pill: ok | focus
step: 1. Addr | Addr 22 virtual number hai. | focus: 0
step: 2. Page | Page 22 ko 8 se bhaag kar 2 hai. | focus: 1
step: 3. Off | Off bacha hua 6 hai, page ke andar. | focus: 2
:::

### 1.1 Page aur offset

:::steps
title: Page aur offset
subtitle: Jaise Netflix aur Page aur offset
nodes: Addr | Page | Off
captions: 22 | 2 | 6
pill: ok | focus
step: 1. Addr | Addr 22 virtual number hai. | focus: 0
step: 2. Page | Page 22 ko 8 se bhaag kar 2 hai. | focus: 1
step: 3. Off | Off bacha hua 6 hai, page ke andar. | focus: 2
:::

AddressSplitDemo virtual=22, page=2, offset=6 print karta hai. Page size 8 hai. Integer divide 22/8 = 2. Remainder 22%8 = 6. Offset yahi remainder hai. Kafka wala offset alag cheez thi, message ki position. Yahan offset bytes hain page ke andar. Naam same, matlab alag. Interview mein bolo kaun sa offset. Dono ko ek definition mat do.

Page size power of two hoti hai taaki divide shift ban sake. 8, 4096, aam sizes. Hamara 8 padhai hai, RAM ki sachchi page nahi. 4096 bol kar company ka hardware mat banana. Translation ka idea size se independent hai: page number aur offset. Size badlo to numbers badlenge, idea nahi.

Virtual 22, page size 8, page 2, offset 6. Frame 5 par physical 46.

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

### 1.2 Frame aur physical

:::steps
title: Frame aur physical
subtitle: Jaise Netflix aur Frame aur physical
nodes: Frame | Times | Phys
captions: 5 | 8 | 46
pill: ok | focus
step: 1. Frame | Frame 5 maan liya gaya page 2 ke liye. | focus: 0
step: 2. Times | Times 5*8 base hai. | focus: 1
step: 3. Phys | Phys base plus offset 46 hai. | focus: 2
:::

Physical address frame * page size + offset hai. 5*8+6=46. Process 22 dekhta hai. RAM 46 use karti hai. Page table yeh 2 se 5 ka map hai. Hamne table print nahi ki, seedha frame 5 likha. Asli table mein har page ki entry hoti hai, present bit ke saath. Present 0 ho to fault. Yahan second program fault nahi karta. Woh sirf todta hai. Pehla program fault karta hai.

Do processes same virtual 22 rakh sakte hain aur alag physical. Unki page tables alag hain. Yahi isolation hai, process chapter ki deewar ka mechanism. Bina page table ke dono ek hi RAM jagah par ladte. Table unhe alag karti hai. Shared page bhi ho sakta hai, jaise read-only code, ek frame do tables. Hamne share nahi dikhaya. Ek process, ek map, kaafi hai.

## 2. Page fault

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Page fault
subtitle: Jaise Netflix teen frames par FIFO chala kar dikhaye
nodes: Fill | Hit | Replace
captions: 1 2 3 | page 1 | 4
pill: ok | focus
step: 1. Fill | Fill pehle teen references fault hain. | focus: 0
step: 2. Hit | Hit page 1 doosri baar frame mein hai. | focus: 1
step: 3. Replace | Replace page 4 sabse purane frame 0 ko hataata hai. | focus: 2
:::

### 2.1 Char faults

:::steps
title: Char faults
subtitle: Jaise Netflix aur Char faults
nodes: Fill | Hit | Replace
captions: 1 2 3 | page 1 | 4
pill: ok | focus
step: 1. Fill | Fill pehle teen references fault hain. | focus: 0
step: 2. Hit | Hit page 1 doosri baar frame mein hai. | focus: 1
step: 3. Replace | Replace page 4 sabse purane frame 0 ko hataata hai. | focus: 2
:::

PageFaultDemo frames teen hain, shuru -1 khali. Reference 1 fault, frames 1,-1,-1. Phir 2, phir 3. Ab frames 1,2,3. Reference 1 hit, kyunki 1 maujood hai. Reference 4 FIFO se frame 0 hataata hai, jo sabse pehle aaya tha, page 1. Frames 4,2,3. Faults 4. Hit ek. Yeh trace yaad rakhne layak hai. FIFO first in first out hai, scheduling wala FCFS jaisa naam, alag cheez. Yahan page ki umar hai, job ka burst nahi.

Fault mehnga hai kyunki disk ya file se page lana padta hai. Hit sasta hai, frame mein hai. Hamne time nahi joda, sirf count. 4 faults ka matlab 4 baar laana pada. Production latency yahan nahi. Count kaafi hai. Thrashing tab hoti hai jab faults itne hon ki CPU kaam se zyada pages laaye. Teen frames par char references mein yeh nahi. Naam yaad rakho.

References 1 2 3 1 4. Teen frames. FIFO. Faults 4. Page 1 hit, page 4 frame 0 replace.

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

### 2.2 Doosri policy

:::steps
title: Doosri policy
subtitle: Jaise Netflix aur Doosri policy
nodes: Fifo | Lru | Not
captions: oldest | cold | same
pill: ok | focus
step: 1. Fifo | Fifo sabse purana frame hataata hai. | focus: 0
step: 2. Lru | Lru sabse kam recently use hua page hataata hai. | focus: 1
step: 3. Not | Not yahan LRU code nahi, sirf naam. | focus: 2
:::

LRU cache chapter page replacement jaisa idea tha, keys par. Yahan pages hain. LRU frames mein use woh page hataaye jo sabse pehle chhua gaya. Is trace mein page 1 hit usko recent bana deta. FIFO use nahi dekhta, sirf aane ka time. Isliye FIFO ne page 1 hata diya chahe abhi hit hua tha. LRU use na hataata. Humne FIFO isliye code kiya kyunki queue seedha hai. LRU ka naam bolo, code tab likho jab poochha jaaye.

Optimal policy future dekhti hai, jo page sabse der baad chahiye. Woh exam mein lower bound hai, OS use nahi chala sakti kyunki future nahi pata. Bolo: optimal comparison ke liye hai, implementation ke liye nahi. FIFO aur LRU chalte hain bina future ke. Hamara FIFO chalta hai, aur optimal sirf comparison ke liye reh jaata hai.

## 3. Process ko RAM poori nahi chahiye

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Process ko RAM poori nahi chahiye
subtitle: Jaise Netflix sirf chhue hue pages frame mein rakh kar dikhaye
nodes: Touch | Fault | Rest
captions: now | bring | disk
pill: ok | focus
step: 1. Touch | Touch jis page par ab code hai. | focus: 0
step: 2. Fault | Fault use frame mein laata hai. | focus: 1
step: 3. Rest | Rest disk par pada reh sakta hai. | focus: 2
:::

### 3.1 Demand paging

:::steps
title: Demand paging
subtitle: Jaise Netflix aur Demand paging
nodes: Touch | Fault | Rest
captions: now | bring | disk
pill: ok | focus
step: 1. Touch | Touch jis page par ab code hai. | focus: 0
step: 2. Fault | Fault use frame mein laata hai. | focus: 1
step: 3. Rest | Rest disk par pada reh sakta hai. | focus: 2
:::

Demand paging ka matlab hai page tab lao jab use chuo, pehle se saari RAM mat bharo. Isse process apni virtual space se badi RAM par bhi chal sakta hai, jab tak ek waqt par kaam ke pages frames mein aa jayein. Working set woh pages hain jo abhi actively use ho rahe hain. Working set frames se bada ho to thrashing. Hamne working set count nahi kiya. Idea: sirf chahiye hue pages.

Swap file disk par woh pages hain jo frame se hat gaye. Wapas fault par wahin se aate hain. Hamne disk file nahi banayi. Fault sirf frame array badalta hai. Bolo: yeh replacement ka trace hai, I/O ka time nahi. Asli fault milliseconds le sakta hai. Yahan ek line hai.

### 3.2 Internal fragmentation

:::steps
title: Internal fragmentation
subtitle: Jaise Netflix aur Internal fragmentation
nodes: Size | Waste | Page
captions: fixed | inside | simple
pill: ok | focus
step: 1. Size | Size fixed hai, 8. | focus: 0
step: 2. Waste | Waste tab hai jab aakhri hisse mein thodi jagah khali rahe. | focus: 1
step: 3. Page | Page variable holes se simple hai. | focus: 2
:::

Internal fragmentation page ke andar ki khali jagah hai. 10 bytes ka data page 8 mein nahi aata, do pages, aur doosre mein 6 bytes khali. Woh waste hai. External fragmentation variable size holes ke beech ki khali jagah hai, paging se kam hoti hai. Paging simple replacement deti hai. Waste page size se judi hai. Chhoti page kam waste, zyada table entries. Bada page ulta. 8 hamara compromise nahi, demo hai.

TLB, translation lookaside buffer, page table ka chhota cache hai hardware mein. Bar bar same page ka translation sasta karta hai. TLB miss table padhta hai. Hamne TLB nahi banaya. Naam itna: page table har access par RAM se padhna mehnga hai, isliye cache. LRU wala idea hardware par. Detail chip ka hai.

## 4. Do programs ka hisaab

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Do programs ka hisaab
subtitle: Jaise Netflix 22 aur FIFO trace ko alag rakh kar dikhaye
nodes: Split | Fault | Both
captions: 22 | four | needed
pill: ok | focus
step: 1. Split | Split address ko page aur offset mein kaatna hai. | focus: 0
step: 2. Fault | Fault page ko frame mein lana hai. | focus: 1
step: 3. Both | Both interview mein alag sawal hain. | focus: 2
:::

### 4.1 Todna aur fault

:::steps
title: Todna aur fault
subtitle: Jaise Netflix aur Todna aur fault
nodes: Split | Fault | Both
captions: 22 | four | needed
pill: ok | focus
step: 1. Split | Split address ko page aur offset mein kaatna hai. | focus: 0
step: 2. Fault | Fault page ko frame mein lana hai. | focus: 1
step: 3. Both | Both interview mein alag sawal hain. | focus: 2
:::

Pehla sawal: 22 kahan hai? Page 2 offset 6, frame 5 par physical 46. Doosra sawal: teen frames par kaun fault hai? 1, 2, 3, 4 fault, 1 hit, FIFO ne 1 hata kar 4 rakha. Dono ko ek number mat banao. 46 faults nahi hai. 4 address nahi hai. Interviewer mix kare to aap alag karo.

MMU, TLB, aur disk time is code mein nahi. Frame array aur integer divide hain. Yeh kaafi hai idea ke liye. Asli OS inhe hardware se karti hai. Aap unka datasheet yahan se mat likho. Netflix jaisa system badi files ko pages mein rakh sakta hai. Hum unki RAM size nahi likh rahe.

### 4.2 Agla deadlock hai

:::steps
title: Agla deadlock hai
subtitle: Jaise Netflix aur Agla deadlock hai
nodes: Mem | Lock | Go
captions: pages | two | trace
pill: ok | focus
step: 1. Mem | Mem yahan address aur frames hain. | focus: 0
step: 2. Lock | Lock agle chapter mein do resources hain. | focus: 1
step: 3. Go | Go trace hang nahi karega. | focus: 2
:::

Virtual memory ka hisaab: page size 8, address 22, page 2, offset 6, physical 46. FIFO faults 4, hit page 1, replace se frames 4,2,3. Offset yahan bytes hain. Demand paging aur thrashing naam hain, time nahi. Agla chapter deadlock hai. Do threads do locks ulta pakdenge, print mein, bina atke.

Interview mein pehle page aur frame define karo, phir 22 ka hisaab, phir FIFO ki ek line. Teen kadam. Company ki RAM mat guess karo. 8 aur 3 frames demo hain, aur 46 physical address hai, fault count nahi. Dono numbers alag sawal hain, isliye unhe ek jawab mein mat jod dena.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A page is virtual. A frame is RAM. The offset is the distance inside the page. | Page virtual hai. Frame RAM hai. Offset page ke andar ki doori hai.
line: Frame 5 and offset 6 make physical address 46. | Frame 5 aur offset 6 physical address 46 banate hain.
line: FIFO on three frames faults four times. Page 1 hits once. | Teen frames par FIFO chaar faults karta hai. Page 1 ek baar hit hai.
line: This offset is bytes, not a Kafka message position. | Yeh offset bytes hain, Kafka message ki position nahi.
line: Demand paging brings a page when you touch it. | Demand paging page tab laati hai jab aap use chhuo.
line: Eight is a study page size, not a company's RAM. | Aath padhai ki page size hai, company ki RAM nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Address todna.** AddressSplitDemo virtual=22, page=2, offset=6 print karta hai. Page size 8 hai. Integer divide 22/8 = 2. Remainder 22%8 = 6. Offset yahi remainder hai. Kafka wala offset alag cheez thi, message ki position. Yahan offset bytes hain page ke andar. Naam same, matlab alag. Interview mein bolo kaun sa offset. Dono ko ek definition mat do.
- **2. Page fault.** PageFaultDemo frames teen hain, shuru -1 khali. Reference 1 fault, frames 1,-1,-1. Phir 2, phir 3. Ab frames 1,2,3. Reference 1 hit, kyunki 1 maujood hai. Reference 4 FIFO se frame 0 hataata hai, jo sabse pehle aaya tha, page 1. Frames 4,2,3. Faults 4. Hit ek. Yeh trace yaad rakhne layak hai. FIFO first in first out hai, scheduling wala FCFS jaisa naam, alag cheez. Yahan page ki umar hai, job ka burst nahi.
- **3. Process ko RAM poori nahi chahiye.** Demand paging ka matlab hai page tab lao jab use chuo, pehle se saari RAM mat bharo. Isse process apni virtual space se badi RAM par bhi chal sakta hai, jab tak ek waqt par kaam ke pages frames mein aa jayein. Working set woh pages hain jo abhi actively use ho rahe hain. Working set frames se bada ho to thrashing. Hamne working set count nahi kiya. Idea: sirf chahiye hue pages.
- **4. Do programs ka hisaab.** Pehla sawal: 22 kahan hai? Page 2 offset 6, frame 5 par physical 46. Doosra sawal: teen frames par kaun fault hai? 1, 2, 3, 4 fault, 1 hit, FIFO ne 1 hata kar 4 rakha. Dono ko ek number mat banao. 46 faults nahi hai. 4 address nahi hai. Interviewer mix kare to aap alag karo.

## Practice Questions

1. Address 22 page size 8 par page aur offset?

:::answer
**Jawab:** Page 2, offset 6. 22/8 = 2, remainder 6.

1. Offset page ke andar ki doori hai.
2. Yeh Kafka offset nahi hai.
3. Frame 5 par physical 46.

**Edges:** 8 padhai ki page size hai.
:::

2. FIFO trace mein faults kitne hain?

:::answer
**Jawab:** 4. Page 1 doosri baar hit hai.

1. References 1, 2, 3, 1, 4.
2. Page 4 frame 0 replace karta hai.
3. Frames end 4,2,3.

**Edges:** FIFO use nahi dekhta, aane ka time dekhta hai.
:::

3. Page fault hit se mehnga kyun hai?

:::answer
**Jawab:** Fault page ko disk se laata hai. Hit frame mein pehle se hai.

1. Hamne sirf count kiya, time nahi.
2. Thrashing bahut faults ka naam hai.
3. Yeh trace thrashing nahi hai.

**Edges:** Swap file yahan banayi nahi gayi.
:::

4. Do processes same virtual 22 kaise rakhte hain?

:::answer
**Jawab:** Alag page tables, alag physical. Yahi deewar hai.

1. Bina table ke woh ek RAM jagah par ladte.
2. Shared code ek frame do tables mein ho sakta hai.
3. Hamne share nahi dikhaya.

**Edges:** Ek process ka map is demo mein hai.
:::

5. Internal fragmentation kya hai?

:::answer
**Jawab:** Page ke andar ki khali jagah. Fixed size ki wajah se.

1. 10 bytes page 8 mein do pages maangte hain.
2. External holes paging se kam hote hain.
3. 8 demo hai, compromise nahi.

**Edges:** Chhoti page kam waste, zyada entries.
:::

6. Optimal policy OS kyun nahi chalaati?

:::answer
**Jawab:** Future nahi pata. Woh exam ka lower bound hai.

1. FIFO aur LRU bina future ke chalte hain.
2. Is code mein FIFO hai.
3. LRU yahan naam hai, loop nahi.

**Edges:** Hit page 1 ko FIFO ne phir bhi hata diya.
:::

## Assignment

Address 22 ko page size 8 se todo aur page, offset, aur frame 5 par physical print karo. Phir teen frames par references 1, 2, 3, 1, 4 FIFO se chalao aur faults 4 dikhao. Comment mein likho offset yahan bytes hain, Kafka wala nahi, aur 8 RAM ki sachchi page nahi. Disk file mat banao.

## Q&A

:::qa
Page, frame, aur offset kya hain?
---
Page virtual space ka fixed tukda hai. Frame RAM ka utna hi tukda hai. Offset page ke andar ki doori hai, bytes. Address 22 size 8 par page 2 offset 6 hai.

Physical frame times size plus offset hai. Frame 5 par 46. Page table page ko frame se jodti hai. Do processes same virtual alag physical rakh sakte hain.
:::

:::qa
Is FIFO trace mein 4 faults kaise bante hain?
---
1, 2, aur 3 khali frames bharte hain, teen faults. 1 dobara hit hai. 4 aata hai aur sabse purana frame, page 1, hata kar 4 rakhta hai. Chaarvi fault. Frames 4, 2, 3.

FIFO use nahi dekhta. LRU hit ke baad page 1 ko recent maanta. Humne FIFO code kiya kyunki queue seedhi hai. LRU ka naam bolo, loop tab likho jab poochha jaaye.
:::

:::qa
Yeh offset Kafka wale offset se alag kyun hai?
---
Yahan offset page ke andar ke bytes hain, remainder. Kafka mein offset message ki position thi partition mein. Naam same hai, sawal alag. Interview mein bolo kaun sa.

22/8 ka remainder 6 hai. Message position 0 se shuru hoti thi log mein. Dono ko ek definition se mat jodo.
:::

:::qa
Demand paging RAM se badi space kaise chalaati hai?
---
Sirf chhua hua page frame mein aata hai. Baaki disk par reh sakta hai. Working set frames mein fit hona chahiye. Bada ho to thrashing.

Hamne working set count nahi kiya aur disk file nahi banayi. Fault frame array badalta hai. Time nahi joda. Idea yeh hai.
:::

:::qa
Internal fragmentation external se alag kaise hai?
---
Internal page ke andar ki khali jagah hai, fixed size ki wajah se. External variable holes ke beech ki khali jagah hai. Paging external kam karti hai.

Chhoti page kam waste aur zyada table entries. 8 demo hai. TLB page table ka hardware cache hai, code mein nahi.
:::

:::qa
46 aur 4 ko ek sawal kyun nahi banana?
---
46 physical address hai frame 5 par. 4 fault count hai FIFO trace ka. Dono programs alag hain. Mix karoge to number galat sawal ka jawab ban jaayega.

MMU aur disk time code mein nahi. Company ki RAM size nahi. 8 aur 3 frames padhai hain.
:::

