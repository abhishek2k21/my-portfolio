---
title: Processes
slug: processes
section: git-devops
code: none
description: "PID, ps, background jobs, aur SIGTERM versus SIGKILL. Zombie aur orphan ka farq."
tags: [linux, process, ps, kill]
---

## Introduction

Process ek chal raha hua program hai. Uske paas apna address space, ek PID, aur ek PPID hota hai. PID process id hai. PPID parent ki id hai. Jab aap shell mein command chalate ho, shell parent hoti hai aur command child. ps process list dikhata hai. ps -ef unix style hai: sab processes, full format. ps aux bhi list dikhata hai, BSD style arguments ke saath. Dono interview mein acceptable hain. PID 1 aksar systemd hota hai, jo baaki processes ko adopt kar sakta hai jab unka parent mar jaaye. Yeh Docker container nahi hai. Yeh ek Linux machine ka process table hai.

Foreground command tab tak shell ko rok ke rakhti hai jab tak woh khatam na ho. Ant sign, &, use background mein chalu karta hai aur shell aapko prompt wapas de deti hai. jobs un background tasks ko dikhata hai. fg ek ko saamne lata hai. Ctrl-Z process ko kill nahi karta. Woh SIGTSTP bhejta hai, yaani pause. bg use background mein continue karta hai. kill signal bhejta hai. Default SIGTERM hai, number 15, jo process se nikaalne ko kehta hai. SIGKILL, number 9, pakda nahi ja sakta. Pehle 15 try karo. 9 tab jab process 15 ko ignore kar raha ho. Demo PID 4242 tutorial number hai, kisi company ka live process nahi.

## 1. PID aur list

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe ek atke hue process ko signal bhej kar rok sakti hai. Yeh PhonePe ka private process list nahi hai, sirf Linux signals ka idea hai.
en: A team like PhonePe can stop a stuck process by sending a signal. This is not a private process list from PhonePe. It is the ordinary Linux signal idea.
:::

:::steps
title: PID aur list
subtitle: Jaise PhonePe PID aur list dikhaye
nodes: PID | PPID | CMD
captions: id | parent | name
pill: ok | focus
step: 1. PID | PID is process ki number hai. | focus: 0
step: 2. PPID | PPID parent ki number hai. | focus: 1
step: 3. CMD | CMD woh command hai jo chalu hai. | focus: 2
:::

### 1.1 ps kya dikhata hai

:::steps
title: ps kya dikhata hai
subtitle: Jaise PhonePe aur ps kya dikhata hai
nodes: PID | PPID | CMD
captions: id | parent | name
pill: ok | focus
step: 1. PID | PID is process ki number hai. | focus: 0
step: 2. PPID | PPID parent ki number hai. | focus: 1
step: 3. CMD | CMD woh command hai jo chalu hai. | focus: 2
:::

ps -ef ke columns mein UID, PID, PPID, time, aur CMD hote hain. UID kaun sa user hai. TTY ? ka matlab hai process kisi terminal se juda nahi. TIME CPU time hai, wall clock nahi. CMD arguments ke saath ho sakta hai, isliye aap dekh sakte ho ki yeh demo-worker hai ya koi aur binary. ps aux percentage CPU aur memory bhi dikhata hai. Woh percentage us moment ki hai, koi company SLA nahi. top ya htop live view hai. ps ek snapshot hai. Interview mein snapshot aur live view ka farq bolo.

PID kabhi reuse hota hai jab purana process khatam ho chuka ho. Isliye aap number dekh kar kill mat karo jab tak CMD na padh lo. Galat PID doosre user ka process ho sakta hai, aur aap use signal nahi de paoge agar woh aapka nahi. Root kisi ko bhi signal de sakta hai. Apne user tak raho. pgrep naam se PID dhundhta hai. pkill naam se signal bhejta hai. Dono convenient hain aur dono khatarnak hain agar pattern bahut chauda ho. Pehle pgrep se list dekho, phir ek PID ko kill karo. Pattern se pkill tab hi jab aap sure ho.

### 1.2 Parent aur PID 1

:::steps
title: Parent aur PID 1
subtitle: Jaise PhonePe aur Parent aur PID 1
nodes: Parent | One | Tree
captions: shell | init | pstree
pill: ok | focus
step: 1. Parent | Shell aksar aapki command ka parent hoti hai. | focus: 0
step: 2. One | PID 1 machine ka pehla userspace process hai. | focus: 1
step: 3. Tree | pstree parent child ko tree mein dikhata hai. | focus: 2
:::

Har process ka parent hota hai, PID 1 ko chhod kar. Jab child khatam hota hai, parent ko wait karna chahiye, taaki kernel uski exit status de sake. Shell yeh karti hai, isliye aapko prompt ke baad status milti hai. Agar parent wait na kare, child zombie ban sakta hai. Us par agla section hai. pstree -p numbers ke saath tree dikhata hai. Lambi tree mein aap dekh sakte ho ki kaun kisne start kiya. Yeh debug ka pehla step hai jab aap samajhna chahte ho ki process kyun zinda hai. Kisi ne start kiya, woh parent hai.

PID 1 ko kill -9 se nahi hatana. Woh boot ke baad userspace ka root hai. Use maarne se machine unstable ho sakti hai ya reboot jaisa asar ho sakta hai. Is course mein PID 1 ko signal karna mana hai. Aap apne demo-worker ko signal karte ho. Container ke andar PID 1 alag kahani hai, kyunki wahan aapka app khud PID 1 ban sakta hai aur signals ko ignore kar sakta hai agar woh init ki tarah behave na kare. Woh Docker chapter ka point hai. Yahan ek normal Linux process table yaad rakho.

## 2. Foreground aur background

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe ek atke hue process ko signal bhej kar rok sakti hai. Yeh PhonePe ka private process list nahi hai, sirf Linux signals ka idea hai.
en: A team like PhonePe can stop a stuck process by sending a signal. This is not a private process list from PhonePe. It is the ordinary Linux signal idea.
:::

:::steps
title: Foreground aur background
subtitle: Jaise PhonePe Foreground aur background dikhaye
nodes: Fore | Back | Jobs
captions: wait | amp | list
pill: ok | focus
step: 1. Fore | Foreground shell ko rok ke rakhta hai. | focus: 0
step: 2. Back | & process ko background mein chhodta hai. | focus: 1
step: 3. Jobs | jobs shell ke tasks dikhata hai. | focus: 2
:::

### 2.1 Ampersand aur jobs

:::steps
title: Ampersand aur jobs
subtitle: Jaise PhonePe aur Ampersand aur jobs
nodes: Fore | Back | Jobs
captions: wait | amp | list
pill: ok | focus
step: 1. Fore | Foreground shell ko rok ke rakhta hai. | focus: 0
step: 2. Back | & process ko background mein chhodta hai. | focus: 1
step: 3. Jobs | jobs shell ke tasks dikhata hai. | focus: 2
:::

sleep 30 shell ko tees second rokta hai. sleep 30 & turant prompt de deta hai. Shell job control rakhti hai. jobs list mein ek number dikhta hai, jaise [1], aur state Running ya Stopped. fg %1 us job ko foreground mein lata hai. bg %1 stopped job ko background mein continue karta hai. Yeh numbers PIDs nahi hain. Yeh is shell ke job numbers hain. Doosri terminal mein jobs khali ho sakta hai, kyunki job table us shell ki hai. Process phir bhi ps mein dikhega. Job control aur process table ko alag rakho.

Ctrl-C foreground process ko SIGINT bhejta hai. Zyada tar programs usse exit kar jaate hain. Ctrl-Z SIGTSTP bhejta hai, jo pause hai. Process memory mein rehta hai, CPU nahi leta, jab tak aap fg ya bg na karo. Ctrl-D signal nahi hai. Woh terminal pe EOF hai, jaise cat ko khatam karna. In teeno ko mix mat karo. Background process terminal se jud kar bhi reh sakta hai. Jab aap shell band karte ho, shell children ko SIGHUP bhej sakti hai. nohup command us hangup ko ignore karwati hai, isliye logout ke baad bhi process chal sakta hai. nohup ko service manager ka replacement mat samjho.

### 2.2 Kaun sa process aapka hai

:::steps
title: Kaun sa process aapka hai
subtitle: Jaise PhonePe aur Kaun sa process aapka hai
nodes: User | Read | One
captions: uid | cmd | pid
pill: ok | focus
step: 1. User | Aap apne UID ke processes ko signal de sakte ho. | focus: 0
step: 2. Read | Signal se pehle CMD padho. | focus: 1
step: 3. One | Ek PID choose karo, chauda pattern nahi. | focus: 2
:::

Shared machine pe doosre user ka worker aapka nahi hai. ps mein UID dekho. Apna id command se confirm karo. Phir sirf wahi PID lo jiska CMD aap pehchante ho. Demo mein naam demo-worker hai. Agar CMD java ya node ho aur arguments mein aapka jar dikhe, tab bhi soch kar signal bhejo. Ek process kai threads rakh sakta hai. ps default mein ek line dikha sakta hai. Threads alag processes nahi hote. Unka address space same hota hai. kill process ko signal deta hai, ek thread ko randomly nahi, jab tak aap specifically tid na choose karo. Roz ke kaam mein PID kaafi hai.

Background ka matlab yeh nahi ki process crash hone pe khud uth khada hoga. & sirf shell ko free karta hai. Crash pe process khatam ho jaata hai. Use dobara start karne ke liye supervisor chahiye, jaise systemd service. Yeh chapter supervisor nahi likhta. Woh baad ke production tools hain. Yahan aap process ko dekhna, rokna, aur background mein chhodna seekh rahe ho. Agar aap SSH session band karte ho aur process ko rakhna hai, nohup ya ek proper service use karo. Sirf & kaafi nahi, kyunki hangup use maar sakta hai.

## 3. Signals

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe ek atke hue process ko signal bhej kar rok sakti hai. Yeh PhonePe ka private process list nahi hai, sirf Linux signals ka idea hai.
en: A team like PhonePe can stop a stuck process by sending a signal. This is not a private process list from PhonePe. It is the ordinary Linux signal idea.
:::

:::steps
title: Signals
subtitle: Jaise PhonePe Signals dikhaye
nodes: Term | Kill | Int
captions: 15 | 9 | 2
pill: ok | focus
step: 1. Term | SIGTERM 15 process se nikaalne ko kehta hai. | focus: 0
step: 2. Kill | SIGKILL 9 pakda nahi ja sakta. | focus: 1
step: 3. Int | SIGINT 2 wahi hai jo Ctrl-C bhejta hai. | focus: 2
:::

### 3.1 15 pehle, 9 baad mein

:::steps
title: 15 pehle, 9 baad mein
subtitle: Jaise PhonePe aur 15 pehle, 9 baad mein
nodes: Term | Kill | Int
captions: 15 | 9 | 2
pill: ok | focus
step: 1. Term | SIGTERM 15 process se nikaalne ko kehta hai. | focus: 0
step: 2. Kill | SIGKILL 9 pakda nahi ja sakta. | focus: 1
step: 3. Int | SIGINT 2 wahi hai jo Ctrl-C bhejta hai. | focus: 2
:::

kill 4242 aur kill -15 4242 same hain. Default TERM hai. Acha program ise pakad kar files band karta hai, buffer flush karta hai, aur phir exit karta hai. kill -9 4242 kernel se kehta hai ki process ko turant hata do. Program ko chance nahi milta. Open files adhoori reh sakti hain. Lock atak sakta hai. Isliye pehle 15, kuch second ruko, ps se dekho ki PID gayab hai ya nahi, phir hi 9. kill ka success silent hota hai. Koi output nahi ka matlab signal deliver ho gaya, yeh nahi ki process ne use accept karke saaf exit kiya. Dobara ps chalao.

Aap sirf un signals ko bhej sakte ho jinpe aapka right hai. Doosre user ko kill karne se Operation not permitted aata hai. Galat PID pe No such process aata hai. Dono errors useful hain. Unhe ignore mat karo. kill -l signal names ki list dikhata hai. Yaad rakhne layak: 1 SIGHUP, 2 SIGINT, 9 SIGKILL, 15 SIGTERM, aur stop ke liye SIGTSTP. HUP ka matlab hai terminal gaya, aksar process exit kar leta hai. Kuch daemons HUP pe config reload karte hain. Assume mat karo. Process ka documentation dekho. Demo-worker ko reload nahi samajhna.

### 3.2 Zombie kill se nahi marta

:::steps
title: Zombie kill se nahi marta
subtitle: Jaise PhonePe aur Zombie kill se nahi marta
nodes: Z | Wait | Reap
captions: defunct | parent | init
pill: ok | focus
step: 1. Z | State Z matlab process khatam ho chuka hai. | focus: 0
step: 2. Wait | Parent ne wait nahi kiya, isliye entry bachi hai. | focus: 1
step: 3. Reap | Parent ke marne pe PID 1 entry hata sakta hai. | focus: 2
:::

Zombie, ps mein defunct ya state Z, ek finished process hai. Kernel exit status tab tak rakhta hai jab tak parent wait na kare. Zombie CPU ya memory almost nahi leta. Woh PID slot leta hai. kill -9 use nahi hata sakta, kyunki woh pehle se dead hai. Signal dead process ko nahi milta. Fix parent ko karna hai: parent ko theek karo taaki woh wait kare, ya parent ko band karo. Parent ke exit pe children PID 1 ko milte hain, aur PID 1 wait karke zombie ko reap kar leta hai. Parent ko 9 se maarna last option hai, aur sirf tab jab woh aapka ho aur aap side effect samajhte ho.

Orphan alag hai. Orphan zinda process hai jiska parent mar chuka hai. Use PID 1 adopt kar leta hai. Orphan chal raha hota hai. Zombie nahi chal raha hota. Interview mein yeh do shabd mix mat karo. Zombie dead hai, entry bachi hai. Orphan alive hai, naya parent mil gaya hai. Dono ko kill -9 se ek hi tarah treat karna galat hai. Zombie pe 9 bekaar hai. Orphan pe 15 uski normal exit ho sakti hai, kyunki woh ab bhi code chala raha hai. ps ka STAT column yeh farq dikhata hai.

## 4. Sochi samajh kar rokna

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe ek atke hue process ko signal bhej kar rok sakti hai. Yeh PhonePe ka private process list nahi hai, sirf Linux signals ka idea hai.
en: A team like PhonePe can stop a stuck process by sending a signal. This is not a private process list from PhonePe. It is the ordinary Linux signal idea.
:::

:::steps
title: Sochi samajh kar rokna
subtitle: Jaise PhonePe Sochi samajh kar rokna dikhaye
nodes: Cmd | User | Signal
captions: read | own | 15
pill: ok | focus
step: 1. Cmd | CMD aur arguments padho. | focus: 0
step: 2. User | UID apna hai ya nahi dekho. | focus: 1
step: 3. Signal | Pehla signal 15 rakho. | focus: 2
:::

### 4.1 Pehle identify

:::steps
title: Pehle identify
subtitle: Jaise PhonePe aur Pehle identify
nodes: Cmd | User | Signal
captions: read | own | 15
pill: ok | focus
step: 1. Cmd | CMD aur arguments padho. | focus: 0
step: 2. User | UID apna hai ya nahi dekho. | focus: 1
step: 3. Signal | Pehla signal 15 rakho. | focus: 2
:::

Ek chhota sequence yaad rakho. ps se PID aur CMD likho. id se apna user dekho. kill -15 bhejo. do ya teen second ruko. ps -p us PID ko dubara dekho. Gayab hai to kaam khatam. Zinda hai to logs dekho, ho sake to process graceful band ho. Phir hi -9. Agar STAT Z hai to -9 mat bhejo. Parent dhoondo. Yeh sequence production mein bhi wahi hai, farq itna hai ki wahan aap pehle team ko batate ho aur sirf us process ko chhete ho jo aapka incident hai. Yahan aap demo PID pe practice karte ho.

nice aur renice priority badalte hain, signal nahi. High CPU process ko pehle kill karna zaroori nahi. Kabhi uski priority kam karna kaafi hota hai. Yeh extra detail hai. Core answer signals hi hai. Memory ke liye process RSS aur VSZ ps aux mein dikhte hain. Unhe exact leak mat kaho jab tak aap profile na karo. Ek snapshot ek number hai. Trend dekhne ke liye kai snapshots chahiye. Is chapter ka goal number collect karna nahi, process ko identify karke sahi signal bhejna hai.

### 4.2 Job control ki seema

:::steps
title: Job control ki seema
subtitle: Jaise PhonePe aur Job control ki seema
nodes: Shell | Ps | Hup
captions: local | all | logout
pill: ok | focus
step: 1. Shell | jobs sirf is shell ke tasks hain. | focus: 0
step: 2. Ps | ps saare visible processes dikhata hai. | focus: 1
step: 3. Hup | Logout background job ko maar sakta hai. | focus: 2
:::

Agar aapne do terminals kholi hain, to pehli ka jobs doosri mein nahi dikhega. ps dono mein dikhega, permissions ke hisaab se. Isliye server pe SSH karke jobs mat dhundo jab process kisi aur session ne start kiya ho. ps aur pstree use karo. tmux ya screen session ko logout ke baad bhi rakh sakte hain. Woh bhi job control se ek level upar hain. Unka naam jaan lo. Detail baad mein. Abhi itna kaafi hai ki & aapki current shell ka feature hai, machine ka service manager nahi.

Practice ke liye sleep 300 & chalao, jobs dekho, ps mein PID dhoondo, kill -15 karo, aur ps se confirm karo. Phir ek zombie banana mushkil ho sakta hai bina chhote C program ke. Interview mein zombie ko words mein samjha dena kaafi hai. Use jan bujh kar production pe mat banao. Orphan ke liye parent ko band karke child ko zinda chhodna hota hai. Demo mein yeh carefully karo, PID 1 ko haath mat lagao. Company process list copy mat karo. 4242 tutorial hai.

## 5. Commands aur config

:::company
name: PhonePe
url: https://www.phonepe.com
hi: Ek team jaise PhonePe ek atke hue process ko signal bhej kar rok sakti hai. Yeh PhonePe ka private process list nahi hai, sirf Linux signals ka idea hai.
en: A team like PhonePe can stop a stuck process by sending a signal. This is not a private process list from PhonePe. It is the ordinary Linux signal idea.
:::

:::steps
title: Config
subtitle: Jaise PhonePe config file padhe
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
subtitle: Jaise PhonePe config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

4242 tutorial PID hai. Pehle ps se CMD confirm karo. Aapki machine pe sleep ka PID alag hoga. Yeh company ki process list nahi hai.

```bash see-process.sh
ps -ef
```

Example output, CI mein nahi chalta:

```output
UID          PID    PPID  C STIME TTY          TIME CMD
dev         4242    4100  0 10:00 ?        00:00:00 demo-worker
```

Pehle -15. Kill successful ho to aksar kuch print nahi hota. Doosra ps header-only dikha sakta hai jab process ja chuka ho.

```bash stop-demo.sh
ps -p 4242 -o pid,stat,cmd
kill -15 4242
ps -p 4242 -o pid,stat,cmd
```

Example output, CI mein nahi chalta:

```output
  PID STAT CMD
 4242 S    demo-worker
  PID STAT CMD
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise PhonePe ek command chalaye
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
line: A process is a running program with a PID and a parent. | Process chal raha program hai, PID aur parent ke saath.
line: I read the command name before I send a signal. | Signal se pehle main command ka naam padhta hoon.
line: SIGTERM asks the process to exit. SIGKILL does not let it clean up. | SIGTERM process se exit maangta hai. SIGKILL use cleanup nahi karne deta.
line: A zombie is already dead. kill -9 does not reap it. | Zombie pehle se dead hai. kill -9 use reap nahi karta.
line: An orphan is still running. PID 1 adopted it. | Orphan ab bhi chal raha hai. PID 1 ne use adopt kar liya.
line: Ampersand frees the shell. It is not a service manager. | Ampersand shell ko free karta hai. Woh service manager nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. PID aur list.** ps -ef ke columns mein UID, PID, PPID, time, aur CMD hote hain. UID kaun sa user hai. TTY ? ka matlab hai process kisi terminal se juda nahi. TIME CPU time hai, wall clock nahi. CMD arguments ke saath ho sakta hai, isliye aap dekh sakte ho ki yeh demo-worker hai ya koi aur binary. ps aux percentage CPU aur memory bhi dikhata hai. Woh percentage us moment ki hai, koi company SLA nahi. top ya htop live view hai. ps ek snapshot hai. Interview mein snapshot aur live view ka farq bolo.
- **2. Foreground aur background.** sleep 30 shell ko tees second rokta hai. sleep 30 & turant prompt de deta hai. Shell job control rakhti hai. jobs list mein ek number dikhta hai, jaise [1], aur state Running ya Stopped. fg %1 us job ko foreground mein lata hai. bg %1 stopped job ko background mein continue karta hai. Yeh numbers PIDs nahi hain. Yeh is shell ke job numbers hain. Doosri terminal mein jobs khali ho sakta hai, kyunki job table us shell ki hai. Process phir bhi ps mein dikhega. Job control aur process table ko alag rakho.
- **3. Signals.** kill 4242 aur kill -15 4242 same hain. Default TERM hai. Acha program ise pakad kar files band karta hai, buffer flush karta hai, aur phir exit karta hai. kill -9 4242 kernel se kehta hai ki process ko turant hata do. Program ko chance nahi milta. Open files adhoori reh sakti hain. Lock atak sakta hai. Isliye pehle 15, kuch second ruko, ps se dekho ki PID gayab hai ya nahi, phir hi 9. kill ka success silent hota hai. Koi output nahi ka matlab signal deliver ho gaya, yeh nahi ki process ne use accept karke saaf exit kiya. Dobara ps chalao.
- **4. Sochi samajh kar rokna.** Ek chhota sequence yaad rakho. ps se PID aur CMD likho. id se apna user dekho. kill -15 bhejo. do ya teen second ruko. ps -p us PID ko dubara dekho. Gayab hai to kaam khatam. Zinda hai to logs dekho, ho sake to process graceful band ho. Phir hi -9. Agar STAT Z hai to -9 mat bhejo. Parent dhoondo. Yeh sequence production mein bhi wahi hai, farq itna hai ki wahan aap pehle team ko batate ho aur sirf us process ko chhete ho jo aapka incident hai. Yahan aap demo PID pe practice karte ho.

## Practice Questions

1. PID aur PPID kya hain?

:::answer
**Jawab:** PID is process ki id hai. PPID uske parent ki id hai.

1. Shell aksar aapki command ka parent hoti hai.
2. ps -ef yeh columns dikhata hai.
3. PID reuse ho sakta hai, isliye CMD padho.
4. PID 1 aksar systemd hota hai.

**Edges:** ps snapshot hai. top live view hai. Percentage us moment ki hai, SLA nahi.
:::

2. & aur Ctrl-Z mein kya farq hai?

:::answer
**Jawab:** & process ko background mein start karta hai. Ctrl-Z foreground process ko pause karta hai.

1. jobs shell ke job numbers dikhata hai, PID nahi.
2. fg job ko saamne lata hai.
3. bg stopped job ko background mein chalaata hai.
4. Doosri terminal ka jobs table alag hota hai.

**Edges:** Ctrl-C SIGINT hai, Ctrl-Z SIGTSTP hai, Ctrl-D EOF hai. Teeno alag hain.
:::

3. SIGTERM aur SIGKILL ka farq kya hai?

:::answer
**Jawab:** 15 process se saaf exit maangta hai. 9 kernel turant hata deta hai aur program use pakad nahi sakta.

1. kill bina number ke 15 hai.
2. Pehle 15, phir ps, phir zaroorat pe 9.
3. Silent kill ka matlab deliver hua, clean exit nahi.
4. Doosre user pe Operation not permitted aa sakta hai.

**Edges:** SIGHUP aksar logout se aata hai. Kuch daemons ise reload samajhte hain. Assume mat karo.
:::

4. Zombie ko kill -9 kyun nahi hataata?

:::answer
**Jawab:** Zombie pehle se exit kar chuka hai. Bachi hui entry parent ke wait ka wait kar rahi hai.

1. STAT Z ya defunct zombie dikhata hai.
2. Woh CPU almost use nahi karta.
3. Parent ko theek karo ya parent ko band karo.
4. PID 1 zombie ko reap kar leta hai jab parent mar jaaye.

**Edges:** Orphan zinda hota hai aur PID 1 uska naya parent ban jaata hai. Zombie dead hota hai.
:::

5. Background process logout pe kyun mar sakta hai?

:::answer
**Jawab:** Shell children ko SIGHUP bhej sakti hai. & unhe service nahi bana deta.

1. nohup HUP ko ignore karwata hai.
2. systemd jaisa supervisor crash ke baad restart kar sakta hai.
3. jobs doosri session mein nahi dikhta.
4. ps se process dhoondo.

**Edges:** tmux ya screen session ko logout ke baad rakh sakte hain. Woh job table se alag hain.
:::

6. Signal se pehle aap kya confirm karte ho?

:::answer
**Jawab:** CMD, arguments, aur UID. Phir 15. Phir ps se dekho ki PID gaya ya nahi.

1. PID reuse ho sakta hai.
2. pgrep se pehle list dekho.
3. Chauda pkill pattern khatarnak hai.
4. PID 1 ko is course mein signal mat karo.

**Edges:** Agar STAT Z hai to -9 bekaar hai. Parent dhoondo.
:::

## Assignment

Apni machine pe sleep 300 & chalao. jobs se job number likho. ps -ef se uska PID aur PPID dhoondo aur CMD confirm karo ki woh sleep hai. kill -15 us PID pe bhejo. Phir ps -p se dikhao ki process gayab hai. Ek alag note mein apne words mein likho: SIGTERM kya maangta hai, SIGKILL kyun last hai, zombie kyun 9 se nahi marta, aur orphan zombie se kaise alag hai. PID 1 ko signal mat dena. Kisi company server ka ps output copy mat karna.

## Q&A

:::qa
Process aur program mein kya farq hai?
---
Program disk pe file hai, jaise binary ya script. Process us program ka chal raha instance hai, apne address space, PID, aur PPID ke saath. Ek program kai processes bana sakta hai. ps process dikhata hai, file nahi.

Shell parent hoti hai jab aap command chalate ho. PID 1 aksar systemd hai. Use kill nahi karte. ps -ef snapshot hai. top live hai. Percentage ko SLA mat kaho. CMD padho, sirf number mat dekho, kyunki PID reuse hota hai.
:::

:::qa
Foreground, background, aur stop ko kaise alag karoge?
---
Foreground shell ko block karta hai. & background mein start karta hai aur prompt wapas deta hai. jobs, fg, aur bg us shell ki job table hain. Ctrl-Z pause hai, SIGTSTP, kill nahi. bg us paused job ko background mein chalaata hai. Ctrl-C SIGINT hai. Ctrl-D EOF hai.

Job number PID nahi hai. Doosri terminal mein jobs nahi dikhta. ps dikhata hai. Logout SIGHUP bhej sakta hai. nohup use ignore karwata hai. & service manager nahi hai. Crash pe process khud nahi uthhta.
:::

:::qa
kill -15 aur kill -9 ko kis order mein use karte ho?
---
Pehle 15. Woh SIGTERM hai. Program files band kar sakta hai aur exit kar sakta hai. Do second ruko aur ps -p se dekho. Agar process ab bhi zinda hai aur aap jaante ho ki woh atak gaya hai, tab 9. SIGKILL pakda nahi ja sakta, isliye cleanup nahi hota.

Kill silent ho sakta hai. Iska matlab signal gaya, yeh nahi ki exit saaf hua. Galat user pe permission error aata hai. Galat PID pe No such process. PID 1 ko mat chhuo. Pehle CMD confirm karo.
:::

:::qa
Zombie aur orphan ko define karo.
---
Zombie finished process hai jiska parent ne wait nahi kiya. ps mein state Z ya defunct hota hai. CPU nahi leta. PID slot leta hai. kill -9 use nahi hataata. Parent ko wait karna chahiye, ya parent ke marne ke baad PID 1 use reap karta hai.

Orphan zinda process hai jiska parent mar chuka hai. PID 1 use adopt karta hai. Orphan code chala raha hai. Use 15 se band kiya ja sakta hai. Dono shabd alag hain. Zombie dead entry hai. Orphan living process hai.
:::

:::qa
pgrep aur pkill ko safe kaise use karte ho?
---
pgrep pattern se PIDs dikhata hai. Pehle wahi chalao aur CMD confirm karo. Phir ek PID pe kill -15. pkill seedha signal bhejta hai. Chauda pattern, jaise sirf java, kai processes ko maar sakta hai. Use tab hi jab aap list dekh chuke ho.

Apne UID tak raho. Doosre user ka process aapka incident nahi hai. Production pe team ko batao. Yahan sleep ya demo-worker pe practice karo. Company ki ps listing copy mat karo.
:::

:::qa
Thread aur process ko ps mein kaise na uljhaayein?
---
Process ka apna PID aur address space hota hai. Threads usi process ke andar kaam baantte hain aur memory share karte hain. ps aksar ek process ki ek line dikhata hai. Thread id alag ho sakti hai, lekin roz ka kill PID pe jaata hai.

Parent child alag processes hote hain. pstree unka relation dikhata hai. Job number is relation ka replacement nahi. Pehle ps, phir signal. Agar aapko sirf ek thread rokna ho, woh advanced hai. Is chapter mein process level kaafi hai.
:::

