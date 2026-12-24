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

Galat PID par signal bhejne se kisi aur ka kaam band ho sakta hai, aur sabse pehle `kill -9` chalane se process apni files cleanly band nahi kar paata. Kyunki PIDs reuse hote hain, isliye sirf number dekhna kaafi nahi hota. Interviews mein `SIGTERM` aur `SIGKILL` ka farq, aur zombie wa orphan ka farq poocha jaata hai. Asli kaam mein aap pehle command ka naam check karte hain, phir `15` bhejte hain, aur kuch seconds baad hi `9` ke baare mein sochte hain—yeh chapter Linux ki process table ko samjhata hai.

## Definition

*Process* ek chalta hua program hai jiska apna address space, ek *PID* (process ID), aur ek *PPID* (parent process ID) hota hai. Shell mein command chalane par shell parent hoti hai aur command child, aur `ps` unki snapshot dikhata hai. Signals process se baat karte hain: default `SIGTERM` (`15`) saaf exit ke liye kehta hai, jabki `SIGKILL` (`9`) turant process ko khatam karta hai aur pakda nahi jaa sakta.

Chhote example se samjhein: `sleep 30 &` shell ko free kar ke ek background job chalata hai—`jobs` us shell ka job number dikhata hai, jabki `ps` system ka PID dikhata hai, aur dono alag numbers hain.

## How it works

### List, parent, aur PID 1

`ps -ef` Unix style mein `UID`, `PID`, `PPID`, `TIME`, aur `CMD` dikhata hai: `TTY` par `?` ka matlab hai koi terminal nahi juda, aur `TIME` CPU time hai, wall clock nahi. `ps aux` CPU aur memory ka ek snapshot deta hai (jabki `top` live view hai). Kyunki process khatam hone par PID reuse hota hai, signal bhejne se pehle hamesha `CMD` padhein—aur normal user sirf apne processes ko signal bhej sakta hai jabki `root` kisi ko bhi.

`pgrep` naam se PID dhoondhta hai aur `pkill` seedha signal bhejta hai, jo broad pattern par khatarnak ho sakta hai—isliye pehle `pgrep` ki list dekhein, phir ek PID ko signal karein. PID `1` ko chhod kar har process ka ek parent hota hai jo uske exit status ka wait karta hai (`pstree -p` tree dikhata hai); PID `1` ko kabhi `kill -9` na bhejein kyunki woh userspace ki root hai.

### Foreground, background, aur signal

`sleep 30` shell ko roke rakhta hai, jabki `sleep 30 &` turant prompt wapas de deta hai. `jobs` is shell ke jobs (`[1] Running`) dikhata hai, `fg %1` use foreground mein laata hai, aur `bg %1` ruke hue job ko background mein chalata hai—yeh job numbers sirf usi shell ke hote hain jabki `ps` har terminal par PID dikhata hai.

Ctrl-C foreground process ko `SIGINT` bhejta hai (aksar exit), Ctrl-Z `SIGTSTP` bhej kar use memory mein pause karta hai jab tak `fg` ya `bg` na ho, aur Ctrl-D signal nahi balki `EOF` hai. Shell band hone par children ko `SIGHUP` milta hai jab tak aap `nohup` na lagayein, par `&` ya `nohup` crash hone par process ko dubara restart nahi karte.

`kill 4242` aur `kill -15 4242` dono `SIGTERM` bhejte hain taaki program files band kar ke aur buffers flush kar ke exit kare. `kill -9` kernel se turant process hatwata hai jisse files adhoori reh sakti hain. Hamesha pehle `15` bhejein, kuch seconds wait karein, `ps -p` check karein, aur tabhi `9` chalayein (`kill -l` signals dikhata hai: `1` HUP, `2` INT, `9` KILL, `15` TERM). Dhyan rahe ki safal `kill` aksar kuch print nahi karta, isliye hamesha `ps` dubara chalayein.

### Zombie, orphan, aur kaun sa process aapka hai

*Zombie* (`Z` ya `defunct`) ek khatam ho chuka process hai jiska exit status kernel tab tak rakhta hai jab tak parent `wait` na kare. Yeh CPU ya memory almost nahi leta—sirf ek PID slot rakhta hai—aur `kill -9` is par kaam nahi karta kyunki yeh pehle se dead hai; iske liye parent ko wait karna hota hai ya exit karna hota hai taaki PID `1` ise reap kar le.

*Orphan* ek zinda, chalta hua process hai jiska parent mar chuka hai aur jise PID `1` adopt kar leta hai; zombie ke ulta, orphan par `kill -15` normal exit kara sakta hai (`ps` ka `STAT` column yeh farq dikhata hai). Threads ek hi address space share karte hain, isliye aam control ke liye PID kaafi hai.

Sahi sequence yaad rakhein: `ps` se `PID` aur `CMD` dekhein, `id` se apna user check karein, `kill -15` bhejein, 2–3 seconds rukein, aur `ps -p` dubara check karne ke baad hi `9` sochein (aur `Z` par kabhi `9` na bhejein). Yahan `4242` sirf ek tutorial PID hai.

| | SIGTERM `15` | SIGKILL `9` |
| --- | --- | --- |
| Kya hai | Nikalne ki request, program pakad sakta hai | Kernel turant hata deta hai, pakda nahi ja sakta |
| Syntax | `kill -15 4242` ya sirf `kill 4242` | `kill -9 4242` |
| Kab use karo | Pehle, taaki files aur buffer band hon | Jab 15 ke baad process ab bhi zinda ho |
| Speed ya memory | Thodi der, saaf exit | Turant, adhoori file reh sakti hai |
| Common pitfall | Success ko exit maan lena, `ps` dubara na dekhna | Zombie pe 9 bhejna, jo pehle se dead hai |

Pehle SIGTERM choose karo, aur SIGKILL tab jab process 15 ke baad bhi dikhe, kyunki 9 cleanup ka mauka nahi deta aur zombie pe woh signal milta hi nahi.

## Example

`~/demo` se yeh dekhna practice hai. `4242` tutorial PID hai. Pehle CMD confirm karo. Aapki machine pe `sleep` ka PID alag hoga.

```bash see-process.sh
ps -ef
```

```output
UID          PID    PPID  C STIME TTY          TIME CMD
dev         4242    4100  0 10:00 ?        00:00:00 demo-worker
```

Pehle `-15`. Signal deliver ho to aksar kuch print nahi hota. 

```bash stop-demo.sh
ps -p 4242 -o pid,stat,cmd
kill -15 4242
ps -p 4242 -o pid,stat,cmd
```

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
