---
title: "Processes"
slug: processes
section: git-devops
description: "Process chal raha program hai, PID se pehchanta hai, aur SIGTERM saaf exit maangta hai jabki SIGKILL mauka nahi deta."
tags: ["linux", "process", "ps", "kill"]
code: none
template: concept
---

## Why it matters

Galat number pe signal doosre kaam ko rok deta hai, aur `kill -9` pehle bhejne se process files band nahi kar pata. PID reuse hota hai, isliye sirf number yaad rakhna kaafi nahi. Interviewer SIGTERM aur SIGKILL, aur zombie aur orphan ka farq poochta hai. Asli job mein pehle command naam padhte hain, phir 15 bhejte hain, aur kuch second baad hi 9 sochte hain. Yeh chapter ek Linux process table hai.

## Definition

Process ek chal raha program hai. Uske paas apna address space, ek PID, aur ek PPID hota hai. PID process id hai. PPID parent ki id hai. Jab aap shell mein command chalate ho, shell parent hoti hai aur command child. `ps` process list ka snapshot dikhata hai. Signal process se baat karta hai. Default signal SIGTERM hai, number 15, jo nikalne ko kehta hai. SIGKILL, number 9, pakda nahi ja sakta.

Chhota example: `sleep 30 &` shell ko free karta hai aur ek background process chhodta hai. `jobs` us shell ka number dikhata hai. `ps` usi kaam ka PID dikhata hai. Dono numbers same nahi hote.

## How it works

### List, parent, aur PID 1

`ps -ef` unix style hai: UID, PID, PPID, time, aur CMD. UID kaun sa user hai. TTY `?` ka matlab process kisi terminal se juda nahi. TIME CPU time hai, wall clock nahi. `ps aux` CPU aur memory ka ek moment dikhata hai. Woh percentage SLA nahi. `top` live view hai. `ps` snapshot hai. PID tab reuse hota hai jab purana process khatam ho chuka ho. Number dekh kar signal mat bhejo jab tak CMD na padh lo. Doosre user ka process aapka signal nahi lega. Root kisi ko bhi signal de sakta hai. Apne user tak raho.

`pgrep` naam se PID dhundhta hai. `pkill` naam se signal bhejta hai. Dono tab khatarnak hain jab pattern bahut chauda ho. Pehle `pgrep` se list dekho, phir ek PID ko signal do. Har process ka parent hota hai, PID 1 ko chhod kar. Child khatam ho to parent ko wait karna chahiye, taaki kernel exit status de sake. Shell yeh karti hai. `pstree -p` tree dikhata hai. PID 1 ko `kill -9` mat bhejo. Woh userspace ka root hai. Use maarne se machine unstable ho sakti hai. Container ke andar PID 1 alag kahani hai. Woh baad ke course ka point hai. Yahan normal process table yaad rakho.

### Foreground, background, aur signal

`sleep 30` shell ko rokta hai. `sleep 30 &` turant prompt de deta hai. `jobs` is shell ke job numbers dikhata hai, jaise `[1]`, state Running ya Stopped. `fg %1` use saamne lata hai. `bg %1` stopped job ko background mein continue karta hai. Yeh numbers PIDs nahi hain. Doosri terminal mein `jobs` khali ho sakta hai, kyunki job table us shell ki hai. Process `ps` mein dikhega.

Ctrl-C foreground ko SIGINT bhejta hai. Zyada tar programs exit kar jaate hain. Ctrl-Z SIGTSTP bhejta hai, yaani pause. Process memory mein rehta hai, CPU nahi leta, jab tak `fg` ya `bg` na ho. Ctrl-D signal nahi hai. Woh terminal pe EOF hai. In teeno ko mix mat karo. Shell band hone pe children ko SIGHUP mil sakta hai. `nohup` hangup ignore karwata hai, isliye logout ke baad bhi process chal sakta hai. `nohup` service manager ki jagah nahi hai. `&` sirf shell ko free karta hai. Crash pe process khatam ho jaata hai. Dobara uthna supervisor ka kaam hai.

`kill 4242` aur `kill -15 4242` same hain. Acha program TERM pakad kar files band karta hai, buffer flush karta hai, aur exit karta hai. `kill -9` kernel se turant hatane ko kehta hai. Program ko chance nahi milta. Open file adhoori reh sakti hai. Pehle 15, kuch second ruko, `ps -p` se dekho, phir hi 9. `kill` ka success aksar kuch print nahi karta. Dobara `ps` chalao. Doosre user pe Operation not permitted aata hai. Galat PID pe No such process. `kill -l` names dikhata hai. 1 SIGHUP, 2 SIGINT, 9 SIGKILL, 15 SIGTERM, aur stop ke liye SIGTSTP. Kuch daemons HUP pe config reload karte hain. Assume mat karo.

### Zombie, orphan, aur kaun sa process aapka hai

Zombie, state Z ya defunct, finished process hai. Kernel exit status tab tak rakhta hai jab tak parent wait na kare. Zombie CPU ya memory almost nahi leta. Woh PID slot leta hai. `kill -9` use nahi hata sakta, kyunki woh pehle se dead hai. Fix parent mein hai: parent wait kare, ya parent band ho. Parent ke exit pe children PID 1 ko milte hain, aur PID 1 wait karke zombie reap kar leta hai. Parent ko 9 se maarna last option hai, aur sirf tab jab woh aapka ho.

Orphan alag hai. Orphan zinda process hai jiska parent mar chuka hai. PID 1 use adopt kar leta hai. Orphan chal raha hota hai. Zombie nahi chal raha. Zombie pe 9 bekaar hai. Orphan pe 15 normal exit ho sakti hai. `ps` ka STAT column yeh farq dikhata hai. Threads alag processes nahi hote. Unka address space same hota hai. Roz ke kaam mein PID kaafi hai.

Sequence yaad rakho. `ps` se PID aur CMD likho. `id` se apna user dekho. `kill -15` bhejo. Do ya teen second ruko. `ps -p` dubara dekho. Gayab hai to kaam khatam. Zinda hai to phir 9. STAT Z ho to 9 mat bhejo. Parent dhoondo. `4242` tutorial PID hai, kisi live company process ka number nahi. Do terminals hon to `jobs` sirf us shell mein dikhega jisne `&` chalaya. Server pe `ps` aur `pstree` use karo.

| | SIGTERM `15` | SIGKILL `9` |
| --- | --- | --- |
| Kya hai | Nikalne ki request, program pakad sakta hai | Kernel turant hata deta hai, pakda nahi ja sakta |
| Syntax | `kill -15 4242` ya sirf `kill 4242` | `kill -9 4242` |
| Kab use karo | Pehle, taaki files aur buffer band hon | Jab 15 ke baad process ab bhi zinda ho |
| Speed ya memory | Thodi der, saaf exit | Turant, adhoori file reh sakti hai |
| Common pitfall | Success ko exit maan lena, `ps` dubara na dekhna | Zombie pe 9 bhejna, jo pehle se dead hai |

Pehle SIGTERM choose karo, aur SIGKILL tab jab process 15 ke baad bhi dikhe, kyunki 9 cleanup ka mauka nahi deta aur zombie pe woh signal milta hi nahi.

## Example

`~/demo` se yeh dekhna practice hai. `4242` tutorial PID hai. Pehle CMD confirm karo. Aapki machine pe `sleep` ka PID alag hoga. Neeche ka text example output hai, live server nahi.

```bash see-process.sh
ps -ef
```

Neeche ka text example output hai, live server nahi.

```output
UID          PID    PPID  C STIME TTY          TIME CMD
dev         4242    4100  0 10:00 ?        00:00:00 demo-worker
```

Pehle `-15`. Signal deliver ho to aksar kuch print nahi hota. Neeche ka text example output hai, live server nahi.

```bash stop-demo.sh
ps -p 4242 -o pid,stat,cmd
kill -15 4242
ps -p 4242 -o pid,stat,cmd
```

Neeche ka text example output hai, live server nahi.

```output
  PID STAT CMD
 4242 S    demo-worker
  PID STAT CMD
```

Pehla `ps` state S dikhata hai, yaani sleeping. Doosra header-only isliye hai kyunki process ja chuka hai. Khali output ko exit mat samjho jab tak doosra `ps` na dekho.

Khud try karo. `jobs` ka `[1]` PID kyun nahi hai, aur zombie `kill -9` se kyun nahi jaata?

:::answer
`[1]` is shell ka job number hai. PID `ps` mein hota hai. Zombie pehle se finished hai. Kernel entry parent ke wait tak rakhta hai. Signal dead process ko nahi milta.
:::

## Common mistakes

- CMD padhe bina PID pe signal bhejna. PID reuse hota hai.
- Pehle `kill -9` chalana. Process files band nahi kar pata.
- `kill` ke khali output ko exit maan lena. Dobara `ps -p` chalao.
- Zombie ko orphan samajhna. Zombie dead entry hai. Orphan zinda process hai.
- `&` ko service samajhna. Logout pe SIGHUP use maar sakta hai.

## Summary

- **PID.** Process chal raha program hai. Parent PPID hai. Signal se pehle CMD padho.
- **Jobs.** `&` shell ko free karta hai. `jobs` ka number PID nahi hai. Doosri terminal use nahi dikhati.
- **Stop.** Ctrl-C SIGINT hai, Ctrl-Z pause hai, Ctrl-D EOF hai. Teeno alag hain.
- **15 phir 9.** SIGTERM saaf exit maangta hai. SIGKILL mauka nahi deta. Pehle 15, phir `ps`.
- **Zombie.** Finished entry hai jab tak parent wait na kare. `kill -9` use reap nahi karta.

Agle chapter Shell Scripting mein aap shebang, `set -euo pipefail`, aur quotes padhoge.

## Practice

1. `kill` kuch print kiye bina successful kyun lagta hai, aur aap kaise confirm karoge?

:::answer
Signal deliver ho to `kill` aksar chup rehta hai. Yeh saaf exit ka proof nahi. `ps -p 4242` dubara chalao. Header ke baad koi line na ho to process ja chuka hai. State Z ho to process pehle se dead hai, aur 9 use nahi hatata.
:::

2. Orphan zombie se kaise alag hai?

:::answer
Orphan zinda process hai jiska parent mar chuka hai. PID 1 use adopt kar leta hai, aur 15 usse normal exit maang sakta hai. Zombie finished process ki entry hai. Parent ne wait nahi kiya. CPU almost nahi lagta, PID slot lagta hai. `kill -9` zombie ko reap nahi karta.
:::

## Interview Q&A

:::qa
SIGTERM aur SIGKILL mein kya farq hai?
---
SIGTERM number 15 hai aur default hai. Acha program ise pakad kar files band karta hai aur phir exit karta hai. SIGKILL number 9 hai. Kernel process ko turant hata deta hai, aur program signal pakad nahi sakta. Pehle 15 bhejo, kuch second ruko, `ps` se dekho, phir hi 9. `kill` chup reh sakta hai jab signal deliver ho. Khali output ko exit mat samjho. Zombie pe 9 bekaar hai, kyunki woh pehle se dead hai.
:::

:::qa
Zombie aur orphan mein kya farq hai?
---
Zombie finished process hai. Kernel exit status tab tak rakhta hai jab tak parent wait na kare. Woh CPU almost nahi leta, PID slot leta hai, aur `kill -9` use nahi hata sakta. Orphan zinda process hai jiska parent mar chuka hai. PID 1 use adopt kar leta hai. Orphan pe SIGTERM normal exit ho sakti hai. Dono ko ek hi tarah treat mat karo. STAT column Z zombie dikhata hai.
:::

:::qa
`jobs` aur `ps` alag kya dikhate hain?
---
`jobs` is shell ke job numbers dikhata hai, jaise `[1]`, aur state Running ya Stopped. Woh PID nahi hai. Doosri terminal mein list khali ho sakti hai. `ps` process table dikhata hai, PID aur CMD ke saath, permissions ke hisaab se. `&` shell ko free karta hai. Woh process ko crash ke baad dobara start nahi karta. Shell band hone pe SIGHUP child ko maar sakta hai. `nohup` hangup ignore karwata hai, service manager ki jagah nahi leta.
:::

:::qa
Signal se pehle aap kya confirm karte ho?
---
`ps` se PID aur CMD likho, aur `id` se apna user dekho. Doosre user ka process aapka signal nahi lega. PID reuse hota hai, isliye sirf number kaafi nahi. Phir `kill -15`, thodi der, phir `ps -p`. State Z ho to parent dhoondo, 9 mat bhejo. PID 1 ko signal mat karo. Tutorial number `4242` kisi live company process ka number nahi hai.
:::
