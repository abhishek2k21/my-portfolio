---
title: Cache patterns
slug: cache-patterns
section: system-design
description: Cache-aside read pe bharta hai. Write-through saath likhta hai. Ek miss pe 50 origin calls stampede hain.
tags: [cache, stampede, ttl]
template: concept
code: none
---

## Why it matters

Cache lagane ke baad bhi origin gir sakta hai, agar sab ek saath miss karen. Pattern ka naam chahiye, aur us bheed ka naam bhi. Asli job mein menu ki list cache mein rehti hai, aur time limit khatam hote hi kai tabs origin ko saath poochte hain. Is lesson mein 50 callers hain, ek miss hai, aur 50 origin calls hain. Lock ho to origin 1 baar chalta hai aur 49 wait karte hain. Yeh counts lesson inputs hain. Inhe badla ja sakta hai.

## Definition

Cache pattern yeh batata hai ki read aur write cache ko kab chhute hain. Cache-aside ka matlab yeh hai ki app miss pe cache bharta hai. Write-through ka matlab yeh hai ki har write cache aur origin dono ko update karti hai. Write-back ka matlab yeh hai ki write pehle cache pe girti hai aur origin baad mein.

Chhota example ek miss aur 50 callers ka hai. Bina coordination origin 50 baar chalta hai. Lock ke saath ek caller cache bharta hai aur baaki 49 wait karte hain. 50 minus 1 se 49 calls hain jo lock hata deta hai.

## How it works

### Aside, through, back

Cache-aside mein app pehle cache dekhta hai. Miss pe origin padhta hai aur value cache mein daalta hai. Likhai origin pe hoti hai. Uske baad cache ko delete ya update alag step mein karna hota hai. Woh step bhool gaye to purani value tab tak rehti hai jab tak time limit khatam na ho. Us time limit ko TTL kehte hain. TTL ka matlab yeh hai ki key ghadi se expire hoti hai, chahe kisi ne nayi value likhi ho ya nahi. Cache-aside common pattern hai kyunki cache down ho to origin phir bhi sach ka source rehta hai. Miss pe read dheemi hoti hai, aur jawab origin ka hi hota hai.

Write-through har save pe cache aur origin dono likhta hai. Baad ki read cache pe ruk sakti hai, kyunki write ne use pehle hi bhar diya. Nuksan yeh hai ki har write 2 jagah hai. Origin slow ho to write bhi slow hoti hai. Fee jaisi value yahan fit hai jab reads bahut hon, writes kam hon, aur purani fee galat ho. Yeh 2 jagah ki ginti hai, callers ki ginti nahi.

Write-back pehle cache likhta hai aur origin ko batch baad mein bhejta hai. Write jaldi laut ti hai. Crash us likhai ko gira sakta hai jab cache sirf memory mein ho. Seat count ya fee write-back pe nahi honi chahiye. Poster ka count jo thoda purana chal sake, wahi value is pattern pe reh sakti hai. Speed fayda hai. Likhai ka kho jaana keemat hai.

### Stampede

Stampede tab shuru hota hai jab ek key miss ho aur kai callers saath origin pe jaayein. TTL sab ke liye ek hi pal khatam ho sakta hai, ya key bas gayab ho sakti hai. Is lesson mein 50 callers 50 origin calls karte hain. Key bharne ke liye 1 call kaafi thi. Ek caller origin padhta hai, aur baaki 49 us result ka wait karte hain. Tab origin count 1 pe rehta hai. 50 minus 1 se 49 banta hai. Woh 49 extra origin calls hain, aur yeh lesson number hai. Callers badlo to farq badlega. 10 callers hon aur lock na ho, to origin 10 baar chalta hai, aur ek filler ke against farq 9 hai.

Eviction, invalidation, aur TTL teen alag faisle hain. Eviction tab hoti hai jab memory khatam ho aur koi purani key nikle. Invalidation tab hoti hai jab write ke baad jaan kar key mitao. TTL waqt se mitata hai. Write ko invalidate karna chahiye, aur TTL bhi chahiye taaki bhuli hui key hamesha na rahe. Sirf TTL ho to write ke turant baad bhi purani value dikhti hai. Sirf eviction ho to garam key kabhi na nikle, aur purani value na mite.

:::diagram
title: One miss should not fan out
caption: Fifty callers miss the same key. Without a lock each one walks to the shelf. With one filler, the shelf is asked once.
lane: callers | cache | shelf
:::

| | cache-aside | write-through | write-back |
| --- | --- | --- | --- |
| Kya hai | Miss pe app bharta hai | Write dono jagah | Write pehle cache |
| Syntax | get, warna origin, phir set | set cache aur origin | set cache, origin baad mein |
| Kab use karo | Cache gir bhi jaye to origin sach hai | Read bahut, write kam, taaza chahiye | Tez write, thodi purani value theek hai |
| Speed ya memory | Miss mehnga | Write do jagah | Write tez, crash pe data ja sakta hai |
| Common pitfall | Write ke baad key na mitana | Origin slow to write slow | Paise is pattern pe rakhna |

Kaun sa pattern chunein? Menu pe cache-aside, TTL ke saath, aur stampede pe ek origin call. Fee pe write-through, taaki write ke baad read taazi ho. Write-back sirf wahan jahan khoi ya thodi purani value theek ho. 50 callers aur 1 miss bolo, phir product. Bina lock origin calls 50 hain. Lock ya single-flight pe origin calls 1 hain aur 49 callers wait karte hain. Single-flight ka matlab yeh hai ki ek filler origin padhta hai aur baaki usi result ko share karte hain. Eviction memory hai. Invalidation write hai. TTL waqt hai.

## Example

Ek menu key. TTL khatam ho chuka hai. 50 tabs saath aate hain.

Bina coordination har tab miss karti hai aur har tab origin ko call karti hai. Origin 50 baar chalta hai. Ek filler ke saath origin 1 baar chalta hai. Farq 49 calls ka hai. Woh 49 origin calls ki ginti hai. Woh milliseconds nahi hain. Wahi miss pe 10 callers hon to bina lock origin 10 baar chalta hai, aur ek filler ke against farq 9 hai. 50 is lesson ke caller count ka result hai. 50 ki jagah 10 rakho to bheed aur farq dono badalte hain.

Isi menu pe write-through har edit ko cache aur origin dono pe likhta hai. Write 2 jagah hai. Us edit ke baad read miss nahi hoti. Cache-aside origin likhta hai aur phir key delete karta hai. Delete bhool gaye to menu TTL khatam hone tak purana rehta hai. Fee write-back pe gayab ho sakti hai agar cache crash ho, origin ko batch milne se pehle. Menu aside use kar sakta hai. Fee through use kar sakti hai. Poster ka count back use kar sakta hai.

Khud try karo. 20 callers ek miss pe bina lock kitni origin calls karte hain?

:::answer
20. Har caller origin jaata hai. Lock ho to origin 1 baar chalta hai. Farq 19 hai. Is naye input pe 50 galat hai. 20 minus 1 se 19 banta hai. Is lesson ka main case phir bhi 50 callers use karta hai.
:::

## Common mistakes

- Sirf TTL ka naam lena aur write ke baad key chhod dena.
- 50 origin calls ko naapi hui outage kehna. Yeh 50 callers hain, ek miss pe, bina lock.
- Seat ya fee ko write-back pe rakhna.
- Stampede ko slow cache kehna. Origin 50 baar chala.
- Write-through ko aside samajhna. Through write pe bharta hai. Aside miss pe bharta hai.
- Eviction aur invalidation ko ek hi kaam samajhna.

## Summary

- **Aside.** Miss pe app origin padh kar cache bharta hai, aur write ko us key ko delete ya update karna hota hai.
- **Through.** Har write cache aur origin dono pe jaati hai, isliye write 2 jagah hai aur baad ki read taazi reh sakti hai.
- **Back.** Cache pehle likha jaata hai. Crash us likhai ko gira sakta hai, isliye fee ya seat is pattern se bahar rehti hai.
- **Stampede.** 50 callers aur koi lock nahi, matlab 50 origin calls. Lock ka matlab 1 origin call aur 49 waiters. 10 callers ka farq 9 hai.
- **Teen faisle.** TTL waqt hai, invalidation write hai, aur eviction memory hai.

Agla chapter poochta hai ki yeh values joined tables mein kab rehni chahiye, aur ek key poori slip kab pakde.

## Practice

1. 20 callers ek miss pe bina lock kitni origin calls hain?

:::answer
20. Har caller origin jaata hai. Single-flight ya lock pe origin 1 baar chalta hai. Farq 19 hai, kyunki 20 minus 1 se 19 banta hai. 50 is lesson ka doosra input hai. Yahan input 20 hai.
:::

2. Write-back pe fee kyun nahi?

:::answer
Cache crash ho to likhai origin tak nahi pahunchti. Fee galat reh sakti hai. Write-through dono jagah likhta hai, isliye write 2 jagah hai aur origin ke paas fee hai. Aside origin ko sach ka source maanta hai. Back sirf wahan hai jahan thodi purani value chale, jaise poster ka count.
:::

## Interview Q&A

:::qa
Cache-aside aur write-through mein farq kya hai?
---
Aside cache ko miss pe bharta hai. Write origin pe jaati hai, aur cache ko alag step mein delete ya update karna hota hai. Through har save pe cache aur origin dono likhta hai, isliye us write ke baad read miss nahi hoti. Through ki write slow hoti hai jab origin slow ho, kyunki write 2 jagah hai. Aside ka miss mehnga hai, aur 50 callers ke saath woh 50 origin calls ban jaata hai. Menu aside use kar sakta hai. Fee through pe fit hai jab purani fee galat ho.
:::

:::qa
Stampede kya hai?
---
Ek key miss hoti hai aur kai callers saath origin pe jaate hain. Is lesson mein 50 callers 50 origin calls karte hain jab koi coordination na ho. Ek filler lock pakde to origin 1 baar chalta hai aur 49 wait karte hain. 50 minus 1 se 49 banta hai. Yeh miss ke baad ki bheed hai. TTL jo sab ke liye ek saath khatam ho, woh common trigger hai. 10 callers aur koi lock nahi ho to origin 10 baar chalta hai, aur ek filler ke against farq 9 hai.
:::

:::qa
Eviction aur invalidation alag kyun hain?
---
Eviction memory khatam hone pe purani key nikalta hai. Invalidation write ke baad jaan kar key mitata hai. TTL waqt se mitata hai, write se nahi. Sirf TTL ho to write ke turant baad bhi purani value dikhti hai. Sirf eviction ho to garam key kabhi na nikle aur purani value na mite. Teenon ka kaam alag hai. Stampede chautha kaam hai: ek miss pe 50 callers origin ke saath kya karte hain.
:::

:::qa
Write-back kab theek hai?
---
Write-back tab theek hai jab write jaldi lautni chahiye aur thodi purani value nuksan na kare, jaise poster ka count. Cache crash us likhai ko gira sakta hai, origin use dekhe usse pehle. Seat, fee, aur lock write-back pe nahi hain. Unke liye through ya aside use karo, taaki origin sach ka source rahe. Stampede ka 50 is faisle ko prove nahi karta. Woh alag lesson input hai, ek miss pe callers ka.
:::
