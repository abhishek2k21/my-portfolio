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

Jab koi application slow hoti hai, to bina data ke kisi bhi method ko badalna aksar bekaar jaata hai kyunki woh method shayad stack par thi hi nahi. Profiler chalte hue process ko thode-thode waqt par check karta hai aur record karta hai ki stack par kaun si method chal rahi thi. Isse aap andaza lagane ke bajay us method par focus kar paate ho jo samples mein sabse zyada dikhti hai. Asli job mein pehle `jps` se process ka id milta hai, aur phir `jcmd` aur `asprof` us `<pid>` par lagaye jaate hain.

## Definition

Profiler ek aisa tool hai jo chalte hue program ko thode-thode interval par sample karta hai aur dekhta hai ki call stack par kaun si method chal rahi hai. English mein ise profiler kehte hain. Jo frame zyada samples mein aata hai, woh flame graph mein zyada wide dikhta hai. Heap dump un objects ka snapshot hota hai jo ab bhi GC roots se reachable hain—yani memory mein retained hain aur collect nahi ho sakte. Chhota example: `jps` Java processes ki list deta hai, aur aage ki commands us `<pid>` ka use karti hain jo aapne list se copy kiya hai.

## How it works

### jps id deta hai, jcmd us id par baat karta hai

`jps` is machine par chal rahe Java processes aur unke IDs dikhata hai, aur aap wahi number `<pid>` ki jagah copy karte ho. (Is page par `4242` jaisa koi banaaya hua number nahi likha hai kyunki yahan koi live process attach nahi hai.) `jcmd <pid> Thread.print` us process ke thread stacks `jstack` ki tarah print karta hai: har thread ka naam aata hai, aur phir upar se neeche stack frames aate hain—sabse upar wali frame woh method hoti hai jo us waqt chal rahi thi, aur uske neeche wali frame uski caller hoti hai.

`jcmd <pid> GC.heap_info` heap regions ki ek chhoti summary deta hai, lekin har individual object ka naam nahi dikhata. Retained objects dekhne ke liye `jcmd <pid> GC.heap_dump filename=lesson.hprof` se heap dump lena padta hai. Dump mein woh objects rehte hain jin tak kisi GC root (jaise koi active thread ya `static` field) se reference chain pahunchti hai, jisse pata chalta hai ki garbage collector unhe free kyun nahi kar pa raha.

### JFR aur asprof sample lete hain

`jcmd <pid> JFR.start duration=30s filename=lesson.jfr` 30 second ki Java Flight Recorder recording `lesson.jfr` file mein save karta hai, jisme events aur stack traces dono hote hain aur jise baad mein JDK Mission Control mein khola ja sakta hai. Isi tarah `asprof -d 30 -f flame.html <pid>` async-profiler ko 30 second (`-d 30`) tak chalata hai aur ek HTML flame graph (`-f flame.html`) banata hai. Dono commands `jps` se mile usi `<pid>` par attach hoti hain.

Sampling profiler do samples ke beech kuch nahi dekhta, isliye agar koi bahut chhoti method do samples ke beech shuru ho kar khatam ho jaye, to woh report mein nahi aayegi. Miss hone ka matlab yeh nahi ki method chali hi nahi—bas us exact moment par woh stack par nahi thi. Jo method hazaar baar chalti hai uske sample mein aane ke chances zyada hote hain, jabki ek baar chalne wali method miss ho sakti hai.

### Wide frame zyada samples dikhata hai

Flame graph mein har row stack ka ek level hoti hai, jahan neeche thread ka root aur upar caller ke upar callee hota hai. Left se right waqt ki ghadi nahi hoti—frame ki width yeh batati hai ki woh frame kitne samples mein stack par tha. Wide frame zyada samples mein tha (chahe ek lambi call se ya kai chhoti calls se), aur patla frame kam samples mein tha. Color dekh kar galti mat samjho: async-profiler color se frame ka type dikhata hai (jaise Java, native, ya kernel), isliye laal rang ka matlab bug nahi hota—hamesha width dekho.

Sample output mein `Fee.add` upar hai aur `Card.load` neeche hai, yani `Card.load` ne `Fee.add` ko call kiya aur sample ke waqt `Fee.add` chal rahi thi. Yeh sirf ek sample ka shape dikhane ke liye hai, koi naapa hua percentage nahi—inhe apne aap `80` aur `20` mat maan lo, kyunki asli counts aapke live process se aate hain.

Heap dump aur flame graph do alag sawalon ke jawab dete hain: flame graph CPU time ke samples dikhata hai, jabki heap dump memory aur object references ka snapshot deta hai. Jab app slow bhi ho aur memory bhi bhar rahi ho, to dono dekhne padte hain—agar heap dump mein retained objects kahin aur leak ho rahe hon, to sirf wide CPU method badalne se memory issue solve nahi hoga.

| | Flame graph | Heap dump |
| --- | --- | --- |
| Kya hai | Stack samples ki tasveer. Chaudi zyada samples hai | Retained objects ka snapshot, jo roots se reachable hain |
| Syntax | `asprof -d 30 -f flame.html <pid>`, ya JFR ki `.jfr` file | `jcmd <pid> GC.heap_dump filename=lesson.hprof` |
| Kab use karo | Kaun si method stack pe thi | Kaun sa object memory pakde hai |
| Speed ya memory | Chhote signals. Beech ki chhoti method miss ho sakti hai | Process ko rok kar badi file likhta hai. `GC.heap_info` sirf summary hai |
| Common pitfall | Chaudi ko ek lambi call padhna, ya color ko galti padhna | Summary ko poori object list samajhna |

Kaun sa use karein? Method ka naam jaanna ho to flame graph chuno, kyunki wide frame zyada samples dikhata hai. Object reference jaanna ho to heap dump chuno, kyunki `GC.heap_info` sirf regions batata hai, objects nahi.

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
