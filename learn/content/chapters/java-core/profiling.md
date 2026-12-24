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

Pehle `jps` se Java process ka ID nikaalein, aur phir thread stacks, heap summary, JFR recording, aur flame graph ke liye wahi `<pid>` `jcmd` aur `asprof` mein pass karein.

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

Memory mein retained objects dekhne ke liye alag command se heap dump lena padta hai—`GC.heap_info` sirf heap regions ki summary deta hai, dump ka badal nahi hai.

```sh
jcmd <pid> GC.heap_dump filename=lesson.hprof
```

`Thread.print` se milne wala ek stack sample kuch aisa dikhta hai:

```output
"main" #1
        at Fee.add(Fee.java:12)
        at Card.load(Card.java:4)
```

Yahan `Fee.add` sabse upar hai kyunki sample ke waqt wahi chal rahi thi, aur neeche `Card.load` uski caller hai. Asli `Thread.print` mein baaki threads bhi hote hain, aur flame graph aise kai stack samples ko horizontal width mein jodta hai—isliye wide `Fee.add` ka matlab hai ki woh frame zyada samples mein tha, zaroori nahi ki ek hi call lambi thi.

Khud try karo: `GC.heap_info` retained objects ke naam kyun nahi dikhata, aur flame graph ki width left-to-right time ki ghadi kyun nahi hai?

:::answer
`GC.heap_info` sirf heap regions ki summary dikhata hai, jabki retained objects ke naam aur unhe pakde rakhne wali reference chain `GC.heap_dump` file mein likhi jaati hai. Flame graph par horizontal width waqt nahi balki sample count dikhati hai—wide frame zyada samples mein stack par tha, patla frame kam samples mein, aur color galti ke bajay frame ka type batata hai.
:::

## Common mistakes

- `jps` se asli ID dekhne ke bajay `<pid>` ki jagah koi banaaya hua number likh dena.
- Flame graph par wide bar dekh kar maan lena ki ek hi call bahut slow thi; width total sample count dikhati hai (jo ek lambi call ya kai chhoti calls se aa sakti hai).
- Flame graph ke colors ko error ya bottleneck samajhna; `async-profiler` colors se frame ka type (Java, native, kernel) dikhata hai, isliye hamesha width dekhein.
- `GC.heap_info` ko retained objects ki poori list samajh lena; retained objects aur unki reference chain `GC.heap_dump` se milti hai.
- Sampling report mein koi chhoti method na dikhne par maan lena ki woh kabhi chali hi nahi; ho sakta hai woh do samples ke beech shuru ho kar khatam ho gayi ho.

## Summary

- **Process ID.** `jps` chal rahe Java processes dikhata hai taaki aap `jcmd` aur `asprof` ko sahi `<pid>` de sakein.
- **Thread stacks.** `jcmd <pid> Thread.print` har thread ke call stacks likhta hai, jahan chal rahi method sabse upar hoti hai (jaise `Card.load` ke upar `Fee.add`).
- **Flame graphs.** `asprof -d 30 -f flame.html <pid>` ek HTML flame graph banata hai jahan frame ki width sample count dikhati hai.
- **JFR recordings.** `JFR.start duration=30s filename=lesson.jfr` 30 second ke events aur stack traces record karta hai.
- **Heap inspection.** `GC.heap_info` heap regions ki summary deta hai, jabki `GC.heap_dump` GC roots se reachable retained objects ka snapshot likhta hai.

Agla chapter Spring Boot course mein hai, aur woh Spring kya hai ke naam se shuru hota hai.

## Practice

1. `jps` chalane ke baad `<pid>` kahan se aata hai, aur yahan koi fixed number kyun nahi likha gaya?

:::answer
`jps` jo process ID dikhata hai, use copy karke `jcmd` aur `asprof` commands mein `<pid>` ki jagah rakhte hain. Yahan koi numeric ID hardcode nahi ki gayi kyunki yahan koi live process attach nahi hai, aur andaze se koi ID likhne par galat process target ho sakta hai.
:::

2. Sample ke do stack frames kya batate hain, aur wide `Fee.add` bar ka matlab hamesha ek lambi call kyun nahi hota?

:::answer
`Fee.add` sabse upar hai, yani sample ke waqt wahi chal rahi thi, aur neeche `Card.load` uski caller hai. Flame graph par wide `Fee.add` bar ka matlab hai ki woh method kai samples mein stack par thi—jo ek lambi call ke bajay kai chhoti calls se bhi ho sakta hai.
:::

## Interview Q&A

:::qa
jps, Thread.print, aur GC.heap_info alag-alag kya jaankari dete hain?
---
`jps` chal rahe Java processes aur unke IDs dikhata hai taaki aap diagnostic commands ko `<pid>` de sakein. `jcmd <pid> Thread.print` har thread ka call stack (`jstack` ki tarah) print karta hai, jabki `jcmd <pid> GC.heap_info` heap regions ki chhoti summary deta hai. Asli retained objects aur unki reference chain dekhne ke liye `GC.heap_dump` lena padta hai.
:::

:::qa
Flame graph ke frame ki width kya maapti hai?
---
Width yeh maapti hai ki kitne stack samples mein woh frame shaamil tha—wide frame zyada samples mein aaya aur patla frame kam samples mein. Horizontal axis timeline nahi hai, aur ek frame kai tez calls ya ek slow call dono ki wajah se wide ho sakta hai. `async-profiler` mein colors frame ka type (Java, native, kernel) dikhate hain, errors nahi.
:::

:::qa
Heap dump mein retained object kya hota hai?
---
Retained object woh hota hai jo ab bhi kisi GC root (jaise koi live thread ya `static` field) se reachable hai, jiski wajah se garbage collector use free nahi kar sakta. `jcmd <pid> GC.heap_dump filename=lesson.hprof` in objects aur unki reference chains ko file mein likhta hai, jabki `GC.heap_info` sirf heap regions ki summary deta hai.
:::

:::qa
JFR aur asprof kisi chali hui method ko miss kaise kar sakte hain?
---
`jcmd <pid> JFR.start duration=30s filename=lesson.jfr` aur `asprof -d 30 -f flame.html <pid>` dono 30 second ke dauran thode-thode interval par call stack ko sample karte hain. Agar koi bahut chhoti method do samples ke beech shuru ho kar khatam ho jaaye, to sample ke waqt woh stack par nahi hogi—isliye report mein na dikhne ka matlab yeh nahi ki woh kabhi chali hi nahi.
:::
