---
title: "Process aur thread"
slug: process-and-thread
section: cs-fundamentals
description: "Process ki apni isolated memory hoti hai, jabki thread usi address space mein apna private stack rakhta hai aur heap share karta hai."
tags: [process, thread, os, stack]
template: concept
code: none
---

## Why it matters

Jab bhi aap production mein ek backend service chalate ho, browser mein naya tab kholte ho, ya JVM ke worker pool ko tune karte ho, aapka pehla faisla yahi hota hai: alag process chahiye ya ek hi process ke andar multiple threads? Agar ek worker crash ho aur poori service na gire, to process boundary bachati hai. Agar workers ko ek hi in-memory cache ya connection pool share karna ho, to threads fast aur saste hote hain. Interviewer yahin check karta hai ki kya aap sirf textbook definition bol rahe ho ya context switch, memory isolation, aur Linux ke `ps -eLf` output ko real debugging se jod paate ho.

## Definition

Process ek chal raha program hai jise operating system apna isolated virtual address space, file descriptors, aur ek unique process ID (PID) deta hai. Thread usi process ke andar execution ki sabse chhoti unit hai, jiska apna stack, program counter, aur CPU registers hote hain, lekin woh process ka heap, code segment, aur open files baaki threads ke saath share karta hai.

Socho ek restaurant kitchen (process) jiske paas apni deewar, fridge, aur menu list (heap) hai. Uske andar do chefs (threads) kaam kar rahe hain: ek sabzi kaat raha hai, doosra packing kar raha hai. Dono ke paas apna alag cutting board (stack) hai, par fridge aur menu dono share karte hain.

## How it works

### Address space aur isolation

Operating system har process ko virtual memory ki ek alag deewar deta hai. Agar PID 1842 apne address `0x7ffd1020` par likhta hai, to PID 1905 ke paas usi virtual address par bilkul alag physical RAM page hota hai. Ek process doosre process ke heap ko seedha pointer se read ya corrupt nahi kar sakta. Agar do processes ko data bhejna ho, to unhe OS ke through IPC (Inter-Process Communication) jaise pipes, Unix domain sockets, shared memory segments, ya TCP sockets use karne padte hain.

Browser isi wajah se multi-process architecture use karte hain: agar ek tab ka renderer crash ho jaaye, to doosre tabs aur main browser UI zinda rehte hain. Iske ulta, ek microservice ke request handlers ek hi process mein multiple threads par chalte hain taaki har request ke liye naya address space na banana pade aur shared cache bina serialization ke mil jaaye.

### Thread states aur context switch

Ek thread apne lifecycle mein kuch standard OS states se guzarta hai: `NEW` (ban gaya par queue mein nahi), `RUNNABLE` / `READY` (CPU milne ke liye taiyar), `RUNNING` (abhi CPU core par execute ho raha hai), `BLOCKED` / `WAITING` (I/O, sleep, ya mutex lock ka wait kar raha hai), aur `TERMINATED` (kaam khatam). Java ka `Thread.State.RUNNABLE` OS ki ready aur running dono states ko ek hi enum ke andar cover karta hai, isliye interview mein OS state aur JVM state ko alag bolna zaroori hai.

Jab CPU ek thread ko chhod kar doosre thread ko chalata hai, use context switch kehte hain. OS ko current thread ke CPU registers, program counter, aur stack pointer save karne padte hain aur naye thread ke restore karne padte hain. Agar switch do threads ke beech ho jo ek hi process ke hain, to virtual memory mapping (page table base register / CR3) aur TLB flush nahi karne padte. Lekin agar switch do alag processes ke beech ho, to address space badalta hai, TLB entries invalidate hoti hain, aur cache misses badh jaate hain — isliye cross-process context switch zyada mehnga hota hai.

:::diagram
title: Process memory layout aur thread states
caption: Ek process ke andar code, heap, aur open files shared rehte hain jabki har thread apna private stack rakhta hai.
lane: Process PID 1842 | Shared Heap + Code + Open FDs | Thread 1 Stack (SP1) | Thread 2 Stack (SP2)
:::

:::diagram
title: Thread lifecycle transitions
caption: OS scheduler ready threads ko CPU deta hai; I/O ya lock wait aane par thread blocked state mein chala jaata hai.
node: new | NEW
node: ready | READY / RUNNABLE | new
node: running | RUNNING | ready
node: blocked | BLOCKED / WAITING | running
node: done | TERMINATED | running
link: blocked | ready | I/O complete / Lock acquired
:::

### Process vs Thread comparison

| Aspect | Process | Thread |
| --- | --- | --- |
| Memory space | Apna isolated virtual address space | Parent process ka heap aur code share karta hai |
| Private data | Sab kuch (heap, stack, file descriptors) | Sirf stack, registers, aur thread-local storage |
| Creation cost | High (`fork` / `exec`, page tables, OS tables) | Low (sirf naya stack aur TCB allocate hota hai) |
| Context switch | Heavy (address space aur TLB flush ho sakta hai) | Light (same page table rehta hai) |
| Communication | IPC chahiye (pipe, socket, shared memory) | Shared heap variables (lekin lock/atomic zaroori) |
| Fault isolation | Ek process crash hone par doosra safe rehta hai | Ek thread ka unhandled crash poora process gira sakta hai |

## Example

Linux par aap kisi bhi running process aur uske threads ko `ps -eLf` se inspect kar sakte ho. Yahan `PID` process ki ID hai, `LWP` (Light Weight Process) har kernel thread ki ID hai, aur `NLWP` batata hai ki us process ke andar total kitne threads chal rahe hain.

```sh
ps -eLf | grep -E "PID|java" | head -n 6
```

```output
UID        PID  PPID   LWP  C NLWP STIME TTY          TIME CMD
appuser   1842     1  1842  0   14 10:12 ?        00:00:01 java -jar orders.jar
appuser   1842     1  1843  1   14 10:12 ?        00:00:04 java -jar orders.jar
appuser   1842     1  1844  0   14 10:12 ?        00:00:02 java -jar orders.jar
appuser   1842     1  1845  2   14 10:12 ?        00:00:05 java -jar orders.jar
appuser   1842     1  1846  0   14 10:12 ?        00:00:00 java -jar orders.jar
```

Is output ko dhyaan se dekho: har row mein `PID` `1842` same hai kyunki sabhi threads ek hi JVM process ke andar hain, aur `NLWP` `14` dikhata hai ki total 14 threads active hain. Lekin `LWP` column har row mein alag hai (`1842`, `1843`, `1844`, `1845`, `1846`) — Linux kernel har thread ko ek schedulable task ke roop mein alag LWP ID deta hai. Agar aapko in threads ka CPU aur memory split live dekhna ho to `top -H -p 1842` chalakar har thread ki individual CPU usage inspect ki ja sakti hai.

## Common mistakes

- Yeh maan lena ki threads ke beech kuch bhi private nahi hota. Har thread ka apna stack aur registers hote hain, isliye local variables safe rehte hain jab tak unka reference heap par na daala jaaye.
- Java ke `RUNNABLE` state ko OS ke `RUNNING` state ke barabar samajh lena. JVM mein `RUNNABLE` thread ya to CPU par chal raha hota hai ya OS ready queue mein apni baari ka wait kar raha hota hai.
- Har kaam ke liye hazaaron threads bana dena. Bahut zyada threads banane se stack memory waste hoti hai aur context switching CPU ka asli kaam kam kar deti hai.
- Yeh bhool jaana ki ek thread mein unhandled segfault ya out-of-memory error poori process ko crash kar deta hai, kyunki sabhi threads ek hi address space share karte hain.

## Summary

- **Process isolation.** Har process ka apna virtual address space aur PID hota hai, jisse ek process ka crash doosre ko seedha affect nahi karta.
- **Shared heap, private stack.** Ek process ke saare threads heap, code, aur open file descriptors share karte hain, par har thread ka call stack aur registers alag hote hain.
- **Context switch cost.** Same process ke threads ke beech switch sasta hota hai kyunki page table aur TLB intact rehte hain; alag processes ke beech switch mehnga hota hai.
- **Thread lifecycle.** Threads `NEW`, `READY/RUNNABLE`, `RUNNING`, `BLOCKED/WAITING`, aur `TERMINATED` states ke beech move karte hain.
- **Real inspection.** Linux par `ps -eLf` aur `top -H -p <PID>` se ek hi `PID` ke andar alag-alag `LWP` threads aur unki CPU usage turant dikh jaati hai.

## Practice

1. Agar ek process mein 4 threads chal rahe hain aur ek thread kisi shared `HashMap` mein bina lock ke write karta hai jabki doosre threads read kar rahe hain, to kya process isolation is bug ko rok payegi? Kyun ya kyun nahi?

:::answer
Nahi, process isolation is bug ko nahi rok payegi kyunki chaaron threads ek hi process ke andar hain aur same heap memory share karte hain. Isolation sirf do alag processes ke beech hoti hai. Shared mutable state ko safe rakhne ke liye `ConcurrentHashMap`, explicit lock, ya synchronization chahiye.
:::

2. `ps -eLf` ke output mein aapko `PID=2410`, `NLWP=8`, aur `LWP=2415` dikhta hai. In teeno numbers ka kya matlab hai?

:::answer
`PID=2410` us process ki main ID hai jiske paas apna virtual address space hai. `NLWP=8` batata hai ki is process ke andar total 8 kernel threads chal rahe hain. `LWP=2415` un 8 threads mein se ek specific thread ki kernel scheduling ID hai.
:::

## Interview Q&A

:::qa
Process aur thread mein sabse bada difference kya hai?
---
Process ek independent execution unit hai jiska apna isolated virtual address space, file descriptors, aur PID hota hai. Thread usi process ke andar ek execution path hai jo heap, code, aur open files share karta hai, lekin apna private stack, registers, aur program counter rakhta hai.
:::

:::qa
Thread context switch process context switch se faster kyun hota hai?
---
Same process ke do threads ek hi virtual address space aur page table share karte hain. Switch karte waqt sirf registers, stack pointer, aur program counter swap hote hain. Do alag processes ke beech switch karne par OS ko page table badalni padti hai, jisse TLB entries invalidate hoti hain aur CPU cache misses badh jaate hain.
:::

:::qa
Chrome jaise browsers har tab ke liye alag process kyun banate hain, threads kyun nahi?
---
Browsers fault isolation aur security chahte hain. Agar ek tab ka JavaScript engine crash ho jaaye ya kisi website mein memory bug aaye, to separate process hone ki wajah se baaki tabs aur main browser crash nahi hote, aur ek tab doosre tab ki memory seedha read nahi kar sakta.
:::

:::qa
Threads kya share karte hain aur kya private rakhte hain?
---
Threads process ka code segment, global/static data, heap memory, aur open file descriptors share karte hain. Har thread apna call stack (local variables aur function frames), CPU registers, program counter, aur thread-local storage (TLS) private rakhta hai.
:::
