---
title: "Process aur thread"
slug: process-vs-thread
section: java-concurrency
description: "Process aur thread ko order 12 aur amount 100 se samjho, kyunki process ki memory alag hoti hai aur thread heap share karte hain."
tags: [process, thread, heap]
---

## Introduction

Process aur thread woh rule hai jo backend interview mein zor se bolna chahiye. Process ek chal raha program hai jiski apni memory hoti hai. Thread us process ke andar ka chhota worker hai jo heap share karta hai. Ek tasveer jo madad karti hai: ek dukaan ek process hai. Do cashiers usi cash box ko dekhte hain, lekin har cashier ki apni notebook hoti hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Process, Thread, Kya share hota hai, Main thread. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: worker ko join na karo to main amount 100 se pehle print kar sakta hai, ya process worker ke kaam se pehle band ho sakta hai. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Process

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could share one heap across workers inside a single process. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Process aur thread sirf padhai ka example hai.
en: In a public learning example, a system like Uber could share one heap across workers inside a single process. This is not a private number and not an internal design from Uber.
:::

:::steps
title: Process
subtitle: Jaise Uber order 12 ki apni memory ho dikhaye
nodes: Program | Memory | Fence
captions: one process | private | not shared
pill: ok | focus
step: 1. Program | Order 12 aur amount 100 is node Program pe rakho. Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta. | focus: 0
step: 2. Memory | Ab Memory pe jao aur sample chalao. Order 12 amount 100 is process ke andar hai. Doosri process ko message bhejna padta hai, seedha read nahi. | focus: 1
step: 3. Fence | Akhiri node Fence pe boundary check karo. Galat samajh yeh hai ki do Java processes ek static variable share karte hain. Woh nahi karte. | focus: 2
:::

Rule ko ek baar chala kar seekho. Process ka matlab hai operating system ne ek program ko alag memory di. Doosra process us memory ko seedha nahi padh sakta. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 is process ke heap pe rehta hai, padosi process ke heap pe nahi. Uske baad Process woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Ek process crash ho to doosra process apna amount 100 sambhal kar chalta rehta hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Process kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Apni memory

:::steps
title: Apni memory
subtitle: Jaise Uber aur Apni memory
nodes: Program | Memory | Fence
captions: one process | private | not shared
pill: ok | focus
step: 1. Program | Order 12 aur amount 100 is node Program pe rakho. Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta. | focus: 0
step: 2. Memory | Ab Memory pe jao aur sample chalao. Order 12 amount 100 is process ke andar hai. Doosri process ko message bhejna padta hai, seedha read nahi. | focus: 1
step: 3. Fence | Akhiri node Fence pe boundary check karo. Galat samajh yeh hai ki do Java processes ek static variable share karte hain. Woh nahi karte. | focus: 2
:::

Apni memory ka matlab yeh hai. Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 is process ke andar hai. Doosri process ko message bhejna padta hai, seedha read nahi. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Galat samajh yeh hai ki do Java processes ek static variable share karte hain. Woh nahi karte. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Apni memory poora nahi hota.

### 1.2 Crash andar rehta hai

:::steps
title: Crash andar rehta hai
subtitle: Jaise Uber aur Crash andar rehta hai
nodes: Bug | Process | Other
captions: dies | one jvm | still up
pill: ok | focus
step: 1. Bug | Order 12 aur amount 100 is node Bug pe rakho. Crash usi process ko giraata hai jisme bug chala. Doosra process alag address space mein hai. | focus: 0
step: 2. Process | Ab Process pe jao aur sample chalao. Order 12 amount 100 wala process gir jaye to payment wala doosra process apna kaam jaari rakh sakta hai. | focus: 1
step: 3. Other | Akhiri node Other pe boundary check karo. Isliye sab kuch ek hi process mein rakhna ek crash ko poori dukaan bana deta hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 amount 100 wala process gir jaye to payment wala doosra process apna kaam jaari rakh sakta hai. Is walk ka naam Crash andar rehta hai hai. Crash usi process ko giraata hai jisme bug chala. Doosra process alag address space mein hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Isliye sab kuch ek hi process mein rakhna ek crash ko poori dukaan bana deta hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Crash andar rehta hai ko edge ke bina chhodna nahi chahiye.

## 2. Thread

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could share one heap across workers inside a single process. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Process aur thread sirf padhai ka example hai.
en: In a public learning example, a system like Uber could share one heap across workers inside a single process. This is not a private number and not an internal design from Uber.
:::

:::steps
title: Thread
subtitle: Jaise Uber order 12 do workers share karein dikhaye
nodes: Heap | Thread | Read
captions: one array | worker | 100
pill: ok | focus
step: 1. Heap | Order 12 aur amount 100 is node Heap pe rakho. Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti. | focus: 0
step: 2. Thread | Ab Thread pe jao aur sample chalao. Order 12 ka box amount 100 rakhta hai, worker use padh kar join ke baad main wahi 100 print karta hai. | focus: 1
step: 3. Read | Akhiri node Read pe boundary check karo. Share ka matlab safe nahi. Dono likhein to race ho sakti hai. Yahan worker sirf padhta hai. | focus: 2
:::

Ek hi order ki kahani rakho. Thread process se sasta hota hai kyunki naya address space nahi banta, lekin thread muft nahi hota. Hisaab ya status check zor se bolo. Do threads order 12 ka amount 100 same heap slot mein dekhte hain. Amount 100 wala yeh concrete line hi Thread padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Bahut saare threads memory aur scheduling dono khate hain. Har request pe naya thread mehnga padta hai. Phir success sample dobara bolo: order 12, amount 100, naam Thread. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Heap share

:::steps
title: Heap share
subtitle: Jaise Uber aur Heap share
nodes: Heap | Thread | Read
captions: one array | worker | 100
pill: ok | focus
step: 1. Heap | Order 12 aur amount 100 is node Heap pe rakho. Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti. | focus: 0
step: 2. Thread | Ab Thread pe jao aur sample chalao. Order 12 ka box amount 100 rakhta hai, worker use padh kar join ke baad main wahi 100 print karta hai. | focus: 1
step: 3. Read | Akhiri node Read pe boundary check karo. Share ka matlab safe nahi. Dono likhein to race ho sakti hai. Yahan worker sirf padhta hai. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti. Safe walk mein order 12 aur amount 100 hai. Order 12 ka box amount 100 rakhta hai, worker use padh kar join ke baad main wahi 100 print karta hai. Yahi Heap share hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Share ka matlab safe nahi. Dono likhein to race ho sakti hai. Yahan worker sirf padhta hai. Amount 100 ko Heap share ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai.

Yeh program Heap share ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java SharedHeapRead.java run
public class SharedHeapRead {
    public static void main(String[] args) throws Exception {
        // Two threads in one process share this heap slot. The worker only reads.
        final int[] box = {100};
        Thread worker = new Thread(() -> {
            if (box[0] != 100) box[0] = 100;
        });
        worker.start();
        worker.join();
        System.out.println("shared " + box[0] + " order 12");
    }
}
```

**Expected output**

```output
shared 100 order 12
```

### 2.2 Sasta par muft nahi

:::steps
title: Sasta par muft nahi
subtitle: Jaise Uber aur Sasta par muft nahi
nodes: Process | Thread | Cost
captions: new memory | shared heap | still a stack
pill: ok | focus
step: 1. Process | Order 12 aur amount 100 is node Process pe rakho. Thread sasta isliye hai kyunki OS naya process nahi banata. Phir bhi har thread ka stack aur bookkeeping hota hai. | focus: 0
step: 2. Thread | Ab Thread pe jao aur sample chalao. Order 12 amount 100 padhne ke liye hazaar threads banana fayda nahi, ek worker kaafi hai. | focus: 1
step: 3. Cost | Akhiri node Cost pe boundary check karo. Thread ko process se sasta samajh kar unlimited banana server ko slow kar deta hai. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 padhne ke liye hazaar threads banana fayda nahi, ek worker kaafi hai. Right side pe naam Sasta par muft nahi likho. Thread sasta isliye hai kyunki OS naya process nahi banata. Phir bhi har thread ka stack aur bookkeeping hota hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Thread ko process se sasta samajh kar unlimited banana server ko slow kar deta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Sasta par muft nahi samjha rahe ho.

## 3. Kya share hota hai

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could share one heap across workers inside a single process. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Process aur thread sirf padhai ka example hai.
en: In a public learning example, a system like Uber could share one heap across workers inside a single process. This is not a private number and not an internal design from Uber.
:::

:::steps
title: Kya share hota hai
subtitle: Jaise Uber order 12 heap pe hai stack pe nahi dikhaye
nodes: Object | Heap | Both
captions: order | shared | see 100
pill: ok | focus
step: 1. Object | Order 12 aur amount 100 is node Object pe rakho. Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho. | focus: 0
step: 2. Heap | Ab Heap pe jao aur sample chalao. Order 12 amount 100 heap array mein hai, isliye worker aur main dono use dekhte hain. | focus: 1
step: 3. Both | Akhiri node Both pe boundary check karo. Reference ko thread ke beech bhejna share hai. Naya object banana share nahi hai. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order 12 ka object heap pe hai isliye dono threads amount 100 dekh sakte hain. Method ka local int stack pe rehta hai. Is walk ka naam Kya share hota hai hai. Threads heap share karte hain. Har thread ka stack alag hota hai, jahan local variables rehte hain. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Local variable ko doosra thread nahi dekhta, jab tak aap use heap pe object mein na daal do. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Kya share hota hai ko edge ke bina chhodna nahi chahiye.

### 3.1 Heap haan

:::steps
title: Heap haan
subtitle: Jaise Uber aur Heap haan
nodes: Object | Heap | Both
captions: order | shared | see 100
pill: ok | focus
step: 1. Object | Order 12 aur amount 100 is node Object pe rakho. Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho. | focus: 0
step: 2. Heap | Ab Heap pe jao aur sample chalao. Order 12 amount 100 heap array mein hai, isliye worker aur main dono use dekhte hain. | focus: 1
step: 3. Both | Akhiri node Both pe boundary check karo. Reference ko thread ke beech bhejna share hai. Naya object banana share nahi hai. | focus: 2
:::

Reviewer poochta hai ki Heap haan ek request pe kya badalta hai. Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 heap array mein hai, isliye worker aur main dono use dekhte hain. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Heap haan ka happy path hai. Phir yeh break lagao: Reference ko thread ke beech bhejna share hai. Naya object banana share nahi hai. Dono check boli hui answer mein hone chahiye. Naam Heap haan ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Stack nahi

:::steps
title: Stack nahi
subtitle: Jaise Uber aur Stack nahi
nodes: Local | Stack | Private
captions: int in method | one thread | hidden
pill: ok | focus
step: 1. Local | Order 12 aur amount 100 is node Local pe rakho. Stack private hota hai. Doosra thread aapke method ke local variable ko nahi padh sakta. | focus: 0
step: 2. Stack | Ab Stack pe jao aur sample chalao. Order 12 ki method ke andar amount 100 local ho to woh sirf usi thread ko dikhta hai jab tak return na ho. | focus: 1
step: 3. Private | Akhiri node Private pe boundary check karo. Local ko array mein daal kar heap pe bhejoge to woh share ho jayega aur race ka darwaza khulega. | focus: 2
:::

Rule ko ek baar chala kar seekho. Stack private hota hai. Doosra thread aapke method ke local variable ko nahi padh sakta. Execution chhoti hai: order 12, amount 100. Order 12 ki method ke andar amount 100 local ho to woh sirf usi thread ko dikhta hai jab tak return na ho. Uske baad Stack nahi woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Local ko array mein daal kar heap pe bhejoge to woh share ho jayega aur race ka darwaza khulega. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Stack nahi kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Main thread

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could share one heap across workers inside a single process. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Process aur thread sirf padhai ka example hai.
en: In a public learning example, a system like Uber could share one heap across workers inside a single process. This is not a private number and not an internal design from Uber.
:::

:::steps
title: Main thread
subtitle: Jaise Uber order 12 ka worker join ho dikhaye
nodes: Main | Worker | Both
captions: starter | extra | same process
pill: ok | focus
step: 1. Main | Order 12 aur amount 100 is node Main pe rakho. Main woh thread hai jo JVM aapke main method ke liye banati hai. Aap khud ek aur bana sakte ho. | focus: 0
step: 2. Worker | Ab Worker pe jao aur sample chalao. Order 12 amount 100 main ke print se pehle worker apna kaam kare, yeh tabhi pakka hai jab aap wait karo. | focus: 1
step: 3. Both | Akhiri node Both pe boundary check karo. Main ke khatam hote hi sab ruk gaya, yeh tab galat hai jab aur user threads zinda hon. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Worker label likhta hai, main join ke baad hi amount 100 ke saath print karta hai. Is case ke saath sample order 12 aur amount 100 bhi rakho. Right side pe naam Main thread likho. Main bhi ek thread hai. Woh return kare aur koi non-daemon worker zinda ho to process rukta nahi. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Daemon thread process ko zinda nahi rakhta. User thread rakhta hai. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Main thread samjha rahe ho. Naam Main thread ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.1 Main bhi thread hai

:::steps
title: Main bhi thread hai
subtitle: Jaise Uber aur Main bhi thread hai
nodes: Main | Worker | Both
captions: starter | extra | same process
pill: ok | focus
step: 1. Main | Order 12 aur amount 100 is node Main pe rakho. Main woh thread hai jo JVM aapke main method ke liye banati hai. Aap khud ek aur bana sakte ho. | focus: 0
step: 2. Worker | Ab Worker pe jao aur sample chalao. Order 12 amount 100 main ke print se pehle worker apna kaam kare, yeh tabhi pakka hai jab aap wait karo. | focus: 1
step: 3. Both | Akhiri node Both pe boundary check karo. Main ke khatam hote hi sab ruk gaya, yeh tab galat hai jab aur user threads zinda hon. | focus: 2
:::

Shabd aur asar alag karo. Shabd Main bhi thread hai hai. Main woh thread hai jo JVM aapke main method ke liye banati hai. Aap khud ek aur bana sakte ho. Order 12 amount 100 main ke print se pehle worker apna kaam kare, yeh tabhi pakka hai jab aap wait karo. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Main ke khatam hote hi sab ruk gaya, yeh tab galat hai jab aur user threads zinda hon. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Main bhi thread hai ko handle karna hai.

### 4.2 Join

:::steps
title: Join
subtitle: Jaise Uber aur Join
nodes: Start | Work | Join
captions: returns now | writes label | then print
pill: ok | focus
step: 1. Start | Order 12 aur amount 100 is node Start pe rakho. Join ka matlab hai is thread ke khatam hone ka wait karo. Start ka matlab hai kaam schedule karo, wait nahi. | focus: 0
step: 2. Work | Ab Work pe jao aur sample chalao. Worker label likhta hai, join ke baad main amount 100 order 12 ke saath worker label print karta hai. | focus: 1
step: 3. Join | Akhiri node Join pe boundary check karo. Join bhoolne se print none reh sakta hai, kyunki worker ne abhi label nahi likha hota. | focus: 2
:::

Ek hi order ki kahani rakho. Join ka matlab hai is thread ke khatam hone ka wait karo. Start ka matlab hai kaam schedule karo, wait nahi. Hisaab ya status check zor se bolo. Worker label likhta hai, join ke baad main amount 100 order 12 ke saath worker label print karta hai. Amount 100 wala yeh concrete line hi Join padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Join bhoolne se print none reh sakta hai, kyunki worker ne abhi label nahi likha hota. Phir success sample dobara bolo: order 12, amount 100, naam Join. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

Yeh program Join ko JDK se dikhata hai. Yeh asli JDK code hai, framework ki acting nahi. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java WorkerLabel.java run
public class WorkerLabel {
    public static void main(String[] args) throws Exception {
        // The worker writes a fixed label, and main joins before printing.
        String[] label = {"none"};
        Thread worker = new Thread(() -> label[0] = "worker");
        worker.start();
        worker.join();
        System.out.println(label[0] + " amount 100 order 12");
    }
}
```

**Expected output**

```output
worker amount 100 order 12
```

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Own memory means another process cannot grab your object through a pointer. | Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta.
line: A crash takes down the process where the bug ran The other. | Crash usi process ko giraata hai jisme bug chala. Doosra process alag address space mein hai.
line: Sharing the heap means the object is visible to both threads There. | Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti.
line: A thread is cheaper because the OS does not create a new. | Thread sasta isliye hai kyunki OS naya process nahi banata. Phir bhi har thread ka stack aur bookkeeping hota hai.
line: An object on the heap can be reached by any thread that. | Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho.
line: The stack is private Another thread cannot read the local variable of. | Stack private hota hai. Doosra thread aapke method ke local variable ko nahi padh sakta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Process.** Apni memory ka matlab yeh hai. Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 amount 100 is process ke andar hai. Doosri process ko message bhejna padta hai, seedha read nahi. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Thread.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti. Safe walk mein order 12 aur amount 100 hai. Order 12 ka box amount 100 rakhta hai, worker use padh kar join ke baad main wahi 100 print karta hai. Yahi Heap share hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Kya share hota hai.** Reviewer poochta hai ki Heap haan ek request pe kya badalta hai. Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 heap array mein hai, isliye worker aur main dono use dekhte hain. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Main thread.** Shabd aur asar alag karo. Shabd Main bhi thread hai hai. Main woh thread hai jo JVM aapke main method ke liye banati hai. Aap khud ek aur bana sakte ho. Order 12 amount 100 main ke print se pehle worker apna kaam kare, yeh tabhi pakka hai jab aap wait karo. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Apni memory ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta. Sample: Order 12 amount 100 is process ke andar hai. Doosri process ko message bhejna padta hai, seedha read nahi.

1. Inputs likho: order id 12 aur amount 100. Node Program yahi sample hai.
2. Rule lagao: Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta.
3. Sample ka result nikaalo: Order 12 amount 100 is process ke andar hai. Doosri process ko message bhejna padta hai, seedha read nahi.
4. Uske baad boundary likho: Galat samajh yeh hai ki do Java processes ek static variable share karte hain. Woh nahi karte.

**Edges:** Boundary: Galat samajh yeh hai ki do Java processes ek static variable share karte hain. Woh nahi karte. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Crash andar rehta hai ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Crash usi process ko giraata hai jisme bug chala. Doosra process alag address space mein hai. Sample: Order 12 amount 100 wala process gir jaye to payment wala doosra process apna kaam jaari rakh sakta hai.

1. Inputs likho: order id 12 aur amount 100. Node Bug yahi sample hai.
2. Rule lagao: Crash usi process ko giraata hai jisme bug chala. Doosra process alag address space mein hai.
3. Sample ka result nikaalo: Order 12 amount 100 wala process gir jaye to payment wala doosra process apna kaam jaari rakh sakta hai.
4. Uske baad boundary likho: Isliye sab kuch ek hi process mein rakhna ek crash ko poori dukaan bana deta hai.

**Edges:** Boundary: Isliye sab kuch ek hi process mein rakhna ek crash ko poori dukaan bana deta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Heap share amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti. Sample: Order 12 ka box amount 100 rakhta hai, worker use padh kar join ke baad main wahi 100 print karta hai.

1. Inputs likho: order id 12 aur amount 100. Node Heap yahi sample hai.
2. Rule lagao: Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti.
3. Sample ka result nikaalo: Order 12 ka box amount 100 rakhta hai, worker use padh kar join ke baad main wahi 100 print karta hai.
4. Uske baad boundary likho: Share ka matlab safe nahi. Dono likhein to race ho sakti hai. Yahan worker sirf padhta hai.

**Edges:** Boundary: Share ka matlab safe nahi. Dono likhein to race ho sakti hai. Yahan worker sirf padhta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Sasta par muft nahi ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Thread sasta isliye hai kyunki OS naya process nahi banata. Phir bhi har thread ka stack aur bookkeeping hota hai. Sample: Order 12 amount 100 padhne ke liye hazaar threads banana fayda nahi, ek worker kaafi hai.

1. Inputs likho: order id 12 aur amount 100. Node Process yahi sample hai.
2. Rule lagao: Thread sasta isliye hai kyunki OS naya process nahi banata. Phir bhi har thread ka stack aur bookkeeping hota hai.
3. Sample ka result nikaalo: Order 12 amount 100 padhne ke liye hazaar threads banana fayda nahi, ek worker kaafi hai.
4. Uske baad boundary likho: Thread ko process se sasta samajh kar unlimited banana server ko slow kar deta hai.

**Edges:** Boundary: Thread ko process se sasta samajh kar unlimited banana server ko slow kar deta hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Heap haan ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho. Sample: Order 12 amount 100 heap array mein hai, isliye worker aur main dono use dekhte hain.

1. Inputs likho: order id 12 aur amount 100. Node Object yahi sample hai.
2. Rule lagao: Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho.
3. Sample ka result nikaalo: Order 12 amount 100 heap array mein hai, isliye worker aur main dono use dekhte hain.
4. Uske baad boundary likho: Reference ko thread ke beech bhejna share hai. Naya object banana share nahi hai.

**Edges:** Boundary: Reference ko thread ke beech bhejna share hai. Naya object banana share nahi hai. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Stack nahi sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Stack private hota hai. Doosra thread aapke method ke local variable ko nahi padh sakta. Sample: Order 12 ki method ke andar amount 100 local ho to woh sirf usi thread ko dikhta hai jab tak return na ho.

1. Inputs likho: order id 12 aur amount 100. Node Local yahi sample hai.
2. Rule lagao: Stack private hota hai. Doosra thread aapke method ke local variable ko nahi padh sakta.
3. Sample ka result nikaalo: Order 12 ki method ke andar amount 100 local ho to woh sirf usi thread ko dikhta hai jab tak return na ho.
4. Uske baad boundary likho: Local ko array mein daal kar heap pe bhejoge to woh share ho jayega aur race ka darwaza khulega.

**Edges:** Boundary: Local ko array mein daal kar heap pe bhejoge to woh share ho jayega aur race ka darwaza khulega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Process aur thread pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Uber ka koi private number mat likhna.

## Q&A

:::qa
Heap share kya hai, ek aisi definition mein jo fresher dohra sake?
---
Heap share ka matlab hai object dono threads ko dikhta hai. Copy automatic nahi hoti. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ka box amount 100 rakhta hai, worker use padh kar join ke baad main wahi 100 print karta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Share ka matlab safe nahi. Dono likhein to race ho sakti hai. Yahan worker sirf padhta hai. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Sasta par muft nahi ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Thread sasta isliye hai kyunki OS naya process nahi banata. Phir bhi har thread ka stack aur bookkeeping hota hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 padhne ke liye hazaar threads banana fayda nahi, ek worker kaafi hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Thread ko process se sasta samajh kar unlimited banana server ko slow kar deta hai. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Heap haan ki boundary ignore kare to kaun sa bug ship hota hai?
---
Heap pe pada object kisi bhi thread se reachable ho sakta hai jis ke paas reference ho. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 heap array mein hai, isliye worker aur main dono use dekhte hain. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Reference ko thread ke beech bhejna share hai. Naya object banana share nahi hai. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Stack nahi ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Stack private hota hai. Doosra thread aapke method ke local variable ko nahi padh sakta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki method ke andar amount 100 local ho to woh sirf usi thread ko dikhta hai jab tak return na ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Local ko array mein daal kar heap pe bhejoge to woh share ho jayega aur race ka darwaza khulega. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Apni memory samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Apni memory ka matlab hai doosra process pointer se aapka object nahi pakad sakta. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 is process ke andar hai. Doosri process ko message bhejna padta hai, seedha read nahi. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Galat samajh yeh hai ki do Java processes ek static variable share karte hain. Woh nahi karte. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Crash andar rehta hai ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Crash usi process ko giraata hai jisme bug chala. Doosra process alag address space mein hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 wala process gir jaye to payment wala doosra process apna kaam jaari rakh sakta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Isliye sab kuch ek hi process mein rakhna ek crash ko poori dukaan bana deta hai. Uber ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Uber could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

