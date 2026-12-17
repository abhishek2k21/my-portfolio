---
title: "Profiling"
slug: profiling
section: java-core
description: "Profiler chalte process ka sample leta hai. Flame graph ki chaudi samples hai, aur heap dump retained objects dikhata hai."
tags: ["profiler", "jfr", "jcmd"]
code: none
template: concept
---

## Why it matters

Slow page pe koi bhi method badal sakta hai, aur aksar woh method stack pe thi hi nahi. Profiler chalte process ko beech beech mein dekhta hai aur likhta hai kaun si method stack pe thi. Aap usi method ko padhte ho jo samples mein wide hai. Bina sample ke aap andaza lagate ho. Asli job mein pehle `jps` se process ka id milta hai, phir `jcmd` aur `asprof` us `<pid>` pe lagte hain. Yeh page koi id nahi banata.

## Definition

Profiler chalte program ko beech beech mein rok kar dekhta hai kaun si method stack pe thi. English mein is tool ko profiler kehte hain. Jo frame zyada samples mein ho, woh flame graph mein wide hota hai. Heap dump un objects ka snapshot hai jo ab bhi reachable hain, yaani retained hain. Chhota example: `jps` process list karta hai, aur baaki commands us `<pid>` ko use karti hain jo aapne list se copy kiya. Number is page pe likha nahi hai.

## How it works

### jps id deta hai, jcmd us id pe bolta hai

`jps` is machine ke Java processes aur unke ids likhta hai. Aap woh number copy karte ho. Baaki commands mein `<pid>` us number ki jagah hai. Yeh page `4242` jaisa number nahi likhta, kyunki woh measurement hogi jo yahan hui hi nahi. `jcmd <pid> Thread.print` us process ke stacks likhta hai, `jstack` ki tarah. Har thread ka naam aata hai, phir frames upar se neeche. Upar wala frame woh method hai jo chal rahi thi. Neeche wala frame use call karne wali method hai.

`jcmd <pid> GC.heap_info` heap regions ki chhoti summary deta hai. Yeh har object ka naam nahi likhta. Yeh batata hai ki heap ka hisaab kis region mein pada hai. Retained objects dekhne ke liye dump chahiye. `jcmd <pid> GC.heap_dump filename=lesson.hprof` woh file likhta hai. Dump mein object tab rehta hai jab koi reference use GC root se pahuncha sake. Root thread, static field, ya aisa hi pakad hai. Jo object kisi root se na pahunche, woh retained nahi hai aur dump ka sawal nahi. Chain yeh dikhati hai kaun sa object kise pakde hai, isliye collector use free nahi kar pata.

### JFR aur asprof sample lete hain

`jcmd <pid> JFR.start duration=30s filename=lesson.jfr` tees second ki recording `lesson.jfr` mein likhta hai. Java Flight Recorder events aur stacks dono rakh sakta hai. File baad mein JDK Mission Control mein khulti hai. `asprof -d 30 -f flame.html <pid>` async-profiler hai. `-d 30` tees second ka sample hai. `-f flame.html` HTML flame graph likhta hai. Dono commands usi `<pid>` pe lagti hain jo `jps` ne diya. Duration file ke naam ka hissa nahi hai. Woh kitni der record karna hai woh kehti hai.

Sampling profiler do samples ke beech soya rehta hai. Jo method un dono ke beech shuru ho kar khatam ho jaaye, woh report mein nahi aati. Isliye bahut chhoti method miss ho sakti hai. Miss ka matlab yeh nahi ki method chali hi nahi. Matlab yeh hai ki sample us pal stack pe nahi thi. Jo method hazaar baar chalti hai, uske dikhne ka mauka zyada hai. Jo ek baar chalti hai, woh chhup sakti hai.

### Wide frame zyada samples hai

Flame graph mein har row stack ka ek level hai. Neeche aksar thread ka root hota hai. Upar caller ke upar callee hota hai. Left se right waqt ki ghadi nahi hai. Chaudi us frame ke samples ki ginti hai. Wide frame un samples mein zyada baar stack pe tha. Patla frame kam samples mein tha. Ek method isliye wide ho sakta hai kyunki woh kai baar chala, ek lambi call ki wajah se nahi. Color ko verdict mat padho. async-profiler color se frame ki tarah dikhata hai, jaise Java, native, ya kernel. Laal ka matlab galti nahi hai. Padho chaudi.

Sample ke do frames `Fee.add` aur `Card.load` hain. `Fee.add` upar hai, isliye sample ke pal woh chal rahi thi. `Card.load` uske neeche hai, isliye usne `Fee.add` ko call kiya. Yeh ek sample ka shape hai. Yeh is page ka naapa hua percentage nahi hai. Aap in do naam ko `80` aur `20` mat banao. Asli ginti us run se aati hai jise aapne attach kiya.

Heap dump flame graph ka ulta sawal hai. Flame graph time ka sample hai, method ke naam pe. Dump memory ka snapshot hai, object ke reference pe. Dono ek saath chahiye tab, jab page slow bhi ho aur memory bhi bhare. Sirf wide method ko tab mat badlo jab dump kahe ki retained objects kahin aur hain. Sirf dump ko tab mat padho jab CPU sample kisi method pe atka ho.

| | Flame graph | Heap dump |
| --- | --- | --- |
| Kya hai | Stack samples ki tasveer. Chaudi zyada samples hai | Retained objects ka snapshot, jo roots se reachable hain |
| Syntax | `asprof -d 30 -f flame.html <pid>`, ya JFR ki `.jfr` file | `jcmd <pid> GC.heap_dump filename=lesson.hprof` |
| Kab use karo | Kaun si method stack pe thi | Kaun sa object memory pakde hai |
| Speed ya memory | Chhote signals. Beech ki chhoti method miss ho sakti hai | Process ko rok kar badi file likhta hai. `GC.heap_info` sirf summary hai |
| Common pitfall | Chaudi ko ek lambi call padhna, ya color ko galti padhna | Summary ko poori object list samajhna |

Kaun sa chunoon? Method ka naam chahiye to flame graph chuno, kyunki wide frame zyada samples hai. Object ka reference chahiye to heap dump chuno, kyunki `GC.heap_info` regions batata hai aur objects nahi.

## Example

Pehle id lo. Phir stacks, heap summary, JFR, aur flame graph usi `<pid>` pe lagte hain.

```sh
jps
```

```sh
jcmd <pid> Thread.print
```

```sh
jcmd <pid> GC.heap_info
```

```sh
jcmd <pid> JFR.start duration=30s filename=lesson.jfr
```

```sh
asprof -d 30 -f flame.html <pid>
```

Dump ki file alag command se banti hai. `GC.heap_info` us file ki jagah nahi hai.

```sh
jcmd <pid> GC.heap_dump filename=lesson.hprof
```

Neeche ke do frames ek sample hain.

```output
"main" #1
        at Fee.add(Fee.java:12)
        at Card.load(Card.java:4)
```

`Fee.add` upar hai aur `Card.load` neeche hai. Upar wala frame sample ke pal chal raha tha. Neeche wale ne use call kiya. Yeh `<pid>` ka measurement nahi hai. Yeh shape dikhane ki do lines hain. Asli `Thread.print` mein aur threads bhi hote hain. Flame graph inhi stacks ko chaudi mein jodta hai. Wide `Fee.add` ka matlab hai woh frame zyada samples mein tha, yeh nahi ki ek call apne aap lambi thi.

Khud try karo. `GC.heap_info` retained object ka naam kyun nahi deta, aur flame graph ki chaudi clock ka left-to-right kyun nahi hai?

:::answer
`GC.heap_info` regions ki summary hai. Object ka naam aur use pakadne wali chain `GC.heap_dump` ki file mein hoti hai. Flame graph ki chaudi samples ki ginti hai. Left se right waqt nahi hai. Wide frame zyada samples mein stack pe tha. Patla frame kam samples mein tha. Color galti ka verdict nahi hai.
:::

## Common mistakes

- `<pid>` ki jagah koi bana hua number likhna, jaise koi measurement jo is page ne li hi nahi.
- Flame graph ki chaudi ko ek lambi call padhna. Chaudi samples hain.
- Color ko tezi ki galti padhna. Chaudi padho.
- `GC.heap_info` ko poori object list samajhna. Retained objects dump file mein hain.
- Beech mein khatam hui chhoti method ko "chali hi nahi" padhna. Sample use miss kar sakta hai.

## Summary

- **pid.** `jps` Java processes likhta hai. Baaki commands `<pid>` use karti hain, koi bana hua number nahi.
- **Stacks.** `jcmd <pid> Thread.print` frames likhta hai. Sample mein `Fee.add` `Card.load` ke upar hai.
- **Flame.** `asprof -d 30 -f flame.html <pid>` HTML likhta hai. Wide frame zyada samples hai.
- **JFR.** `JFR.start duration=30s filename=lesson.jfr` tees second ki recording likhta hai.
- **Heap.** `GC.heap_info` summary hai. `GC.heap_dump` retained objects likhta hai, jo roots se reachable hain.

Agla chapter Spring Boot course mein hai, aur woh Spring kya hai ke naam se shuru hota hai.

## Practice

1. `jps` ke baad `<pid>` kahan jaata hai, aur is page pe number kyun nahi likha?

:::answer
`jps` jo id dikhata hai use aap `jcmd` aur `asprof` mein copy karte ho. `<pid>` us copy ki jagah hai. Is page pe koi number nahi hai, kyunki yahan koi process attach nahi hua. Bana hua id galat process pe command laga sakta hai. Pehle list padho, phir wahi id use karo.
:::

2. Sample ke do frames kya kehte hain, aur wide `Fee.add` ka matlab ek lambi call kyun nahi hai?

:::answer
`Fee.add` upar hai, isliye sample ke pal woh chal rahi thi. `Card.load` neeche hai, isliye usne use call kiya. Yeh ek sample ka shape hai, percentage nahi. Wide frame ka matlab hai woh method zyada samples mein stack pe tha. Woh ek hi call ki lambai nahi hai. Kai chhoti calls bhi frame ko wide bana deti hain.
:::

## Interview Q&A

:::qa
jps, Thread.print, aur GC.heap_info alag kya dete hain?
---
jps Java processes aur unke ids likhta hai. Aap woh number copy karke pid ki jagah rakhte ho. jcmd pid Thread.print stacks likhta hai, jstack ki tarah. jcmd pid GC.heap_info heap regions ki chhoti summary deta hai. Woh har retained object ka naam nahi likhta. Object ki chain heap dump mein hoti hai. Is page pe koi bana hua pid nahi hai.
:::

:::qa
Flame graph ki chaudi kya napti hai?
---
Chaudi us frame ke samples ki ginti hai. Wide frame zyada samples mein stack pe tha. Patla frame kam samples mein tha. Left se right waqt ki ghadi nahi hai. Ek method kai chhoti calls se bhi wide ho sakta hai. Color ko galti mat padho. async-profiler color se Java, native, ya kernel jaisi tarah dikhata hai. Padho chaudi.
:::

:::qa
Heap dump retained object kya hai?
---
Retained object woh hai jo GC root se ab bhi reachable hai. Root thread ya static field jaisi pakad hai. Dump woh chain dikhata hai jis ki wajah se collector object ko free nahi kar pata. jcmd pid GC.heap_dump filename=lesson.hprof woh file likhta hai. GC.heap_info sirf regions ki summary hai. Dono ko ek doosre ki jagah mat padho.
:::

:::qa
JFR aur asprof sample ko miss kaise karte hain?
---
jcmd pid JFR.start duration=30s filename=lesson.jfr tees second record karta hai. asprof -d 30 -f flame.html pid utne hi second sample karke HTML likhta hai. Dono beech beech mein stack dekhte hain. Jo method do samples ke beech shuru ho kar khatam ho jaaye, woh report mein nahi aati. Miss ka matlab yeh nahi ki method chali hi nahi. Matlab sample us pal stack pe nahi thi.
:::
