---
title: "Process aur thread"
slug: process-and-thread
section: cs-fundamentals
description: "Process ki apni memory hoti hai. Thread usi memory mein apna stack rakhta hai. Do threads ek menu share karte hain."
tags: [process, thread, os, stack]
---

## Introduction

Process ek chal raha program hai jiske paas apni memory hoti hai. Operating system use ek number deta hai, pid, process id. Hamara pid 41 padhai ka number hai, kisi machine ka sach nahi. Thread us process ke andar ek kaam ki line hai. Thread ka apna stack hota hai, call frames. Heap wali memory, jaise menu, threads share karte hain. Google ka browser yeh file nahi hai. Program ek trace hai, live race nahi.

Pehla program ek process dikhata hai, memory menu, aur do threads: cooker ka stack chop, packer ka stack box. Shared memory abhi bhi ek menu hai. Doosra program thread ki states chalta hai: new, runnable, running, terminated. Yeh ek hi thread ka trace hai, do asli threads ek saath nahi. Isliye output har baar same hai. Race tab hoti hai jab do threads ek field ek saath likhen. Yahan woh code nahi hai.

## 1. Process ki memory

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Process ki memory
subtitle: Jaise Google menu ko ek process ke andar rakh kar dikhaye
nodes: Pid | Memory | Wall
captions: 41 | menu | other process
pill: ok | focus
step: 1. Pid | Pid 41 is process ka number hai. | focus: 0
step: 2. Memory | Memory menu usi process ki hai. | focus: 1
step: 3. Wall | Wall doosra process is menu ko seedha nahi likh sakta. | focus: 2
:::

### 1.1 Pid aur address space

:::steps
title: Pid aur address space
subtitle: Jaise Google aur Pid aur address space
nodes: Pid | Memory | Wall
captions: 41 | menu | other process
pill: ok | focus
step: 1. Pid | Pid 41 is process ka number hai. | focus: 0
step: 2. Memory | Memory menu usi process ki hai. | focus: 1
step: 3. Wall | Wall doosra process is menu ko seedha nahi likh sakta. | focus: 2
:::

Address space woh addresses hain jo process apna maanta hai. Menu usi space mein hai. Doosra process, pid 42, apni alag space rakhta hai. Woh 41 ka menu seedha pointer se nahi badal sakta. Operating system yeh deewar banati hai. Isliye ek galat process doosre ko aasaan se nahi todta. Baat karne ke liye pipe, socket, ya file chahiye. Woh alag chapter hai. Yahan deewar ka naam kaafi hai.

Process banana mehnga hai kyunki naya address space aur resources chahiye. Thread banana sasta hai kyunki space wahi rehta hai. Isliye ek server kai threads rakhta hai, kai processes nahi, jab kaam share karna ho. Alag process tab jab aap deewar chahte ho, jaise ek plugin jo crash ho to main process bache. Dono choices hain. Hamesha threads mat bolo, aur hamesha processes bhi nahi.

### 1.2 Ek menu, do kaam

:::steps
title: Ek menu, do kaam
subtitle: Jaise Google aur Ek menu, do kaam
nodes: Cooker | Packer | Menu
captions: chop | box | one copy
pill: ok | focus
step: 1. Cooker | Cooker ka stack chop hai. | focus: 0
step: 2. Packer | Packer ka stack box hai. | focus: 1
step: 3. Menu | Menu ek hi copy hai dono ke liye. | focus: 2
:::

ProcessThreadDemo chaar lines deta hai. process pid=41 memory=menu. thread cooker stack=chop. thread packer stack=box. shared memory still one menu. Stack private hai, isliye chop aur box ek doosre ko overwrite nahi karte. Menu shared hai, isliye cooker price badle to packer wahi naya price dekhega. Yahi fayda aur yahi bug ka ghar hai. Fayda: copy nahi karni. Bug: bina niyam ke likhai.

Stack par local variables rehte hain. Heap par objects, jaise menu list. Static field bhi share hoti hai, heap jaisa hi threads ke beech. Local int share nahi hota. Yeh Java mein bhi sach hai. Do threads ek ArrayList par add karen bina lock ke to list toot sakti hai. Hamne woh add nahi kiya. Trace mein sirf naam hain. Lock ka code concurrency chapter ka ho chuka hai. Yahan definition hai.

Ek process, ek menu, do stacks. Menu ki copy do nahi banti.

```java ProcessThreadDemo.java run
public class ProcessThreadDemo {
    public static void main(String[] args) {
        // One process owns the menu memory. Two threads keep separate stacks.
        System.out.println("process pid=41 memory=menu");
        System.out.println("thread cooker stack=chop");
        System.out.println("thread packer stack=box");
        System.out.println("shared memory still one menu");
    }
}
```

**Expected output**

```output
process pid=41 memory=menu
thread cooker stack=chop
thread packer stack=box
shared memory still one menu
```

## 2. Thread ki state

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Thread ki state
subtitle: Jaise Google new se terminated tak ek line chala kar dikhaye
nodes: New | Run | End
captions: created | cpu | done
pill: ok | focus
step: 1. New | New thread bana, abhi chala nahi. | focus: 0
step: 2. Run | Run runnable se running, jab CPU mile. | focus: 1
step: 3. End | End terminated, kaam khatam. | focus: 2
:::

### 2.1 Char naam

:::steps
title: Char naam
subtitle: Jaise Google aur Char naam
nodes: New | Run | End
captions: created | cpu | done
pill: ok | focus
step: 1. New | New thread bana, abhi chala nahi. | focus: 0
step: 2. Run | Run runnable se running, jab CPU mile. | focus: 1
step: 3. End | End terminated, kaam khatam. | focus: 2
:::

ThreadStatesDemo start new print karta hai, phir new se runnable, runnable se running, running se terminated. Runnable ka matlab hai taiyar hai, CPU ka intezaar. Running ka matlab hai CPU ab isi ko de raha hai. Farq yeh hai ki taiyar aur chal raha ek nahi. Kai threads runnable ho sakte hain, CPU ek waqt par ek chalaata hai is simple model mein. Scheduler agla chapter hai. Yahan sirf naam.

Blocked ya waiting ek aur state hai, jab thread lock ya sleep par ruka ho. Use runnable nahi kehte jab tak woh phir se taiyar na ho. Hamare trace mein yeh state nahi hai, taaki char naam saaf rahein. Java Thread.State mein NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED hain. Hamara runnable aur running OS ki bhasha hai. Java RUNNABLE ke andar OS dono ko chhupa sakta hai. Naam mix mat karo. Bolo kaun si bhasha.

State new se runnable, running, phir terminated. Ek thread ka trace.

```java ThreadStatesDemo.java run
public class ThreadStatesDemo {
    public static void main(String[] args) {
        // A thread walks new, runnable, running, then terminated in this trace.
        String[] states = {"new", "runnable", "running", "terminated"};
        System.out.println("start " + states[0]);
        for (int i = 1; i < states.length; i++) {
            System.out.println(states[i - 1] + " -> " + states[i]);
        }
    }
}
```

**Expected output**

```output
start new
new -> runnable
runnable -> running
running -> terminated
```

### 2.2 Context switch

:::steps
title: Context switch
subtitle: Jaise Google aur Context switch
nodes: Save | Load | Cost
captions: stack | other | time
pill: ok | focus
step: 1. Save | Save chalte thread ka stack pointer rakh lo. | focus: 0
step: 2. Load | Load doosre thread ka pointer lao. | focus: 1
step: 3. Cost | Cost yeh time hai jab koi kaam nahi ho raha. | focus: 2
:::

Context switch ka matlab hai CPU ek thread chhod kar doosra uthaye. Purana stack pointer save, naya load. Registers bhi. Yeh kaam OS karti hai. Switch ke dauran aapka menu code nahi chal raha. Bahut saare threads, bahut saare switches, kaam kam. Isliye hazaar threads banana hamesha tez nahi. Hamare trace mein switch print nahi hota. Ek thread khatam hota hai. Naam jaan lo taaki scheduler chapter mein use kar sako.

User thread aur kernel thread ka farq yahan gehra nahi. Itna: OS ko pata ho to woh switch kar sakti hai. Green thread, jo language khud chalaaye aur OS ek hi dekhe, alag model hai. Java aaj kal OS threads use karti hai. Purani kahani alag thi. Interview mein current model bolo: ek Java thread, ek OS thread, is common setup mein. Har JVM ka proof mat banana.

## 3. Share ka niyam

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Share ka niyam
subtitle: Jaise Google stack private aur menu shared rakh kar dikhaye
nodes: Stack | Heap | Code
captions: private | menu | same instructions
pill: ok | focus
step: 1. Stack | Stack har thread ka apna hai. | focus: 0
step: 2. Heap | Heap menu ek hai. | focus: 1
step: 3. Code | Code wahi instructions dono chala sakte hain. | focus: 2
:::

### 3.1 Kya share hota hai

:::steps
title: Kya share hota hai
subtitle: Jaise Google aur Kya share hota hai
nodes: Stack | Heap | Code
captions: private | menu | same instructions
pill: ok | focus
step: 1. Stack | Stack har thread ka apna hai. | focus: 0
step: 2. Heap | Heap menu ek hai. | focus: 1
step: 3. Code | Code wahi instructions dono chala sakte hain. | focus: 2
:::

Do threads ek hi method chala sakte hain. Instructions share hoti hain. Local variables nahi. Yeh isliye hai ki method ka frame stack par banta hai. Menu object heap par ek hai, dono references usi ko dekh sakte hain. Agar aap menu ko local copy bana lo, share khatam, consistency aasaan, memory do guna. Choice hai. Hamare trace mein copy nahi bani. Line clearly kehti hai one menu.

Share tab theek hai jab likhai ka niyam ho. Sirf padhna aksar safe hai. Likhna lock ya atomic maangta hai. Atomic ka matlab ek chhota update beech mein na toote. int ka increment bhi do threads par toot sakta hai bina atomic ke. Hamne increment nahi dikhaya. Bolo: read share karo, write ko niyam do. Niyam ke bina threads mat kholo.

### 3.2 Process alag kab

:::steps
title: Process alag kab
subtitle: Jaise Google aur Process alag kab
nodes: Wall | Crash | Talk
captions: plugin | dies alone | message
pill: ok | focus
step: 1. Wall | Wall tab chahiye jab code vishwas ke bahar ho. | focus: 0
step: 2. Crash | Crash us process tak ruke. | focus: 1
step: 3. Talk | Talk message se ho, pointer se nahi. | focus: 2
:::

Browser kai processes isliye rakhta hai taaki ek tab ka crash poora browser na le jaaye. Yeh public idea hai, kisi company ka private number nahi. Hamara pid 41 ek hi process dikhata hai. Doosra process tab jodo jab aap isolation bolo. Threads tab jodo jab aap share bolo. Dono ek saath bhi ho sakte hain: kai processes, har ek mein kai threads. Pehle ek sawal: deewar chahiye ya nahi.

Fork ka matlab naya process, purani memory ki copy se shuru. Threads fork nahi karte, woh share karte hain. Java mein fork shabd kam hai, ProcessBuilder naya process chala sakta hai. Hamne ProcessBuilder nahi bulaya, kyunki output OS par depend karta. Trace fixed hai. Jab aap asli process chalao, pid badlega. 41 yahan constant hai.

## 4. Race yahan nahi

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Race yahan nahi
subtitle: Jaise Google do threads ko ek field par na likh kar dikhaye
nodes: Fixed | Race | Later
captions: same output | not shown | scheduler
pill: ok | focus
step: 1. Fixed | Fixed output har run same hai. | focus: 0
step: 2. Race | Race is file mein nahi dikhti. | focus: 1
step: 3. Later | Later scheduler kaun chalega yeh choose karega. | focus: 2
:::

### 4.1 Trace kyun

:::steps
title: Trace kyun
subtitle: Jaise Google aur Trace kyun
nodes: Fixed | Race | Later
captions: same output | not shown | scheduler
pill: ok | focus
step: 1. Fixed | Fixed output har run same hai. | focus: 0
step: 2. Race | Race is file mein nahi dikhti. | focus: 1
step: 3. Later | Later scheduler kaun chalega yeh choose karega. | focus: 2
:::

Agar main do Java threads start karta aur dono menu par likhte, print ka order OS decide karti aur expected output tut jaata. Isliye humne threads start nahi kiye. Humne unke naam print kiye. Yeh jhoot nahi hai. Yeh diagram hai. Jab aap race dikhana chahein, lock ke saath ek test likho jiska result fixed ho, jaise atomic count. Bina lock ke flaky test mat banao.

Deadlock bhi yahan nahi. Do locks ka ulta order agle OS chapter mein trace hoga, hang nahi. Process aur thread ka base yeh hai: memory ki deewar, stack ka share nahi, state ke char naam. Scheduler iske upar baithta hai. Use agle chapter mein time ke saath dekhenge, numbers ke saath.

### 4.2 Agla time hai

:::steps
title: Agla time hai
subtitle: Jaise Google aur Agla time hai
nodes: Ready | Cpu | Pick
captions: runnable | one | scheduler
pill: ok | focus
step: 1. Ready | Ready kai threads ho sakte hain. | focus: 0
step: 2. Cpu | Cpu ek waqt par ek chalaata hai is model mein. | focus: 1
step: 3. Pick | Pick scheduler ka kaam hai. | focus: 2
:::

Process chapter ka hisaab: pid 41, ek menu, do stacks chop aur box. States new, runnable, running, terminated. Context switch ka naam aa gaya, print nahi. Java RUNNABLE aur OS running alag shabd hain. Agla chapter CPU scheduling hai: pehle aaya pehle chalega, aur round robin quantum ke saath. Wahan time ke numbers honge.

Interview mein ek line: process memory ki deewar hai, thread us deewar ke andar ka kaam hai. Doosri line: stack private, heap shared. Teesri: pid 41 padhai hai. Google jaisa system kai processes rakh sakta hai. Hum unka process count nahi likh rahe, sirf yeh deewar likh rahe hain, kyunki asli pid har run badalta hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A process has its own memory. A thread shares that memory and keeps its own stack. | Process ki apni memory hoti hai. Thread usi memory ko share karta hai aur apna stack rakhta hai.
line: Pid 41 is a study number, not a live process. | Pid 41 padhai ka number hai, live process nahi.
line: Runnable means ready. Running means the CPU is on this thread. | Runnable ka matlab taiyar. Running ka matlab CPU isi par hai.
line: A context switch saves one stack and loads another. | Context switch ek stack save karta hai aur doosra load.
line: I use a process when I want a wall, and a thread when I want to share. | Process tab jab deewar chahiye, thread tab jab share chahiye.
line: I did not start two threads, because a race would change the print. | Maine do threads start nahi kiye, kyunki race print badal deti.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Process ki memory.** Address space woh addresses hain jo process apna maanta hai. Menu usi space mein hai. Doosra process, pid 42, apni alag space rakhta hai. Woh 41 ka menu seedha pointer se nahi badal sakta. Operating system yeh deewar banati hai. Isliye ek galat process doosre ko aasaan se nahi todta. Baat karne ke liye pipe, socket, ya file chahiye. Woh alag chapter hai. Yahan deewar ka naam kaafi hai.
- **2. Thread ki state.** ThreadStatesDemo start new print karta hai, phir new se runnable, runnable se running, running se terminated. Runnable ka matlab hai taiyar hai, CPU ka intezaar. Running ka matlab hai CPU ab isi ko de raha hai. Farq yeh hai ki taiyar aur chal raha ek nahi. Kai threads runnable ho sakte hain, CPU ek waqt par ek chalaata hai is simple model mein. Scheduler agla chapter hai. Yahan sirf naam.
- **3. Share ka niyam.** Do threads ek hi method chala sakte hain. Instructions share hoti hain. Local variables nahi. Yeh isliye hai ki method ka frame stack par banta hai. Menu object heap par ek hai, dono references usi ko dekh sakte hain. Agar aap menu ko local copy bana lo, share khatam, consistency aasaan, memory do guna. Choice hai. Hamare trace mein copy nahi bani. Line clearly kehti hai one menu.
- **4. Race yahan nahi.** Agar main do Java threads start karta aur dono menu par likhte, print ka order OS decide karti aur expected output tut jaata. Isliye humne threads start nahi kiye. Humne unke naam print kiye. Yeh jhoot nahi hai. Yeh diagram hai. Jab aap race dikhana chahein, lock ke saath ek test likho jiska result fixed ho, jaise atomic count. Bina lock ke flaky test mat banao.

## Practice Questions

1. Pid 41 ka menu do threads kaise dekhte hain?

:::answer
**Jawab:** Ek hi copy. Cooker price badle to packer wahi dekhe.

1. Stack alag hai, chop aur box.
2. Heap shared hai.
3. Doosra process seedha pointer nahi likh sakta.

**Edges:** Local int share nahi hota.
:::

2. Runnable aur running mein farq?

:::answer
**Jawab:** Runnable taiyar hai. Running ko CPU ab mil raha hai.

1. Kai runnable ho sakte hain.
2. Is model mein CPU ek chalaata hai.
3. Java RUNNABLE dono ko chhupa sakta hai.

**Edges:** Blocked tab hai jab lock par ruka ho.
:::

3. Context switch mehnga kyun hai?

:::answer
**Jawab:** Stack aur registers save aur load hote hain. Beech mein aapka code nahi chalta.

1. Bahut threads, bahut switches.
2. Hazaar threads hamesha tez nahi.
3. Trace mein switch print nahi hua.

**Edges:** OS switch karti hai.
:::

4. Alag process kab lo?

:::answer
**Jawab:** Jab deewar chahiye, jaise crash alag rahe.

1. Share chahiye to thread.
2. Dono ek saath ho sakte hain.
3. Fork copy se shuru hota hai.

**Edges:** ProcessBuilder yahan nahi bulaya, pid fixed hai.
:::

5. Race is file mein kyun nahi?

:::answer
**Jawab:** Do threads ka print order OS badal sakti hai. Expected output tut jaata.

1. Humne threads start nahi kiye.
2. Naam print kiye.
3. Lock wala test fixed hona chahiye.

**Edges:** Flaky test mat banao.
:::

6. Stack aur heap ka farq ek line mein?

:::answer
**Jawab:** Stack thread ka private frames. Heap shared objects, jaise menu.

1. Static bhi share hoti hai.
2. Local int share nahi.
3. Write ko lock chahiye.

**Edges:** Read aksar safe hai.
:::

## Assignment

Ek trace print karo: process pid 41 memory menu, do threads cooker chop aur packer box, aur ek line ki shared memory ek hi menu hai. Phir states new, runnable, running, terminated print karo. Do Java threads start mat karna. Comment mein likho stack private hai aur heap shared hai. Pid ko random mat banana.

## Q&A

:::qa
Process aur thread mein farq kya hai?
---
Process ke paas apni memory hoti hai, address space, aur OS use pid deta hai. Thread usi process ke andar ek kaam ki line hai. Thread ka stack apna hota hai. Menu jaisi heap memory share hoti hai.

Process banana mehnga hai kyunki naya space chahiye. Thread sasta hai kyunki space wahi hai. Deewar chahiye to process. Share chahiye to thread. Dono ek saath bhi ho sakte hain.
:::

:::qa
Do threads ek menu ko kaise tod sakte hain?
---
Dono ek field likhen bina lock ke. Ek ki likhai beech mein tut sakti hai. Sirf padhna aksar safe hai. Local int stack par hai, share nahi hota.

Is file mein woh likhai nahi hai, kyunki print ka order OS badal deti. Trace naam dikhata hai. Race ka test lock ya atomic ke saath fixed hona chahiye.
:::

:::qa
Runnable aur Java RUNNABLE alag kyun hain?
---
OS mein runnable taiyar hai aur running ko CPU mil raha hai. Java RUNNABLE dono ko ek naam mein rakh sakta hai. BLOCKED aur WAITING alag hain, jab thread ruka ho.

Hamara trace char kadam dikhata hai: new, runnable, running, terminated. Blocked isme nahi, taaki naam saaf rahein. Bhasha bolo, mix mat karo.
:::

:::qa
Context switch kya bachata hai?
---
Purane thread ka stack pointer aur registers, phir naye ka load. Beech mein aapka code nahi chalta. Bahut switches kaam kam kar dete hain.

Isliye hazaar threads hamesha tez nahi. Trace mein switch print nahi hua. Naam scheduler chapter ke liye hai.
:::

:::qa
Pid 41 sach kyun nahi hai?
---
Yeh padhai ka constant hai taaki output same rahe. Asli process ka pid OS deti hai aur badalta hai. ProcessBuilder yahan nahi chala.

Doosra process seedha is menu ko nahi likh sakta. Baat file ya socket se hoti hai. Browser kai processes isolation ke liye rakhta hai. Woh public idea hai, count nahi.
:::

:::qa
Fork aur thread mein farq?
---
Fork naya process hai, memory ki copy se shuru. Thread share karta hai, copy nahi. Java mein naya process ProcessBuilder se ho sakta hai. Thread Thread class se.

Hamne dono ko start nahi kiya. Trace fixed hai. Jab aap asli chalao, pid aur order badlenge. Yahan 41 aur chop box constant hain.
:::

