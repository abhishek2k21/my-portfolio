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

Cache lagane ke baad bhi origin gir sakta hai, agar sab ek saath miss karen. Interviewer pattern ka naam aur stampede maangta hai. Asli job mein menu ki list cache mein rehti hai, aur TTL khatam hote hi kai tabs ek saath shelf pe jaate hain. Yeh lesson assumption hai: 50 callers, ek miss, 50 origin calls. Ek lock ho to origin pe 1 call rehti hai aur 49 wait karte hain.

## Definition

Cache pattern yeh batata hai ki read aur write cache ko kab chhute hain. Cache-aside app khud cache bharta hai jab miss ho. Write-through har write cache aur origin dono pe karta hai. Write-back pehle cache pe likhta hai aur origin ko baad mein.

Counter ki list socho. Aside matlab clerk khali dekh kar shelf se laata hai. Through matlab har nayi kitaab list aur shelf dono pe likhta hai. Back matlab list pe likh kar shelf ko baad mein milata hai.

Chhota example: 50 log ek miss pe 50 baar origin ko poochte hain. Lock ke saath origin 1 baar chalta hai.

## How it works

### Aside, through, back

Cache-aside mein app pehle cache dekhta hai. Miss pe origin padhta hai aur cache mein daalta hai. Likhai origin pe hoti hai, cache ko delete ya update alag se karna padta hai. Bhool gaye to purani value TTL tak rehti hai. Yeh sabse common pattern hai kyunki cache down ho to origin ab bhi sach bolta hai, dheema hokar.

Write-through har save pe cache aur origin dono likhta hai. Read hamesha cache pe lag sakti hai, kyunki write ne use bhar diya. Nuksan: har write do jagah hai. Origin slow ho to write bhi slow hai. Fee jaisi value yahan theek hai jab read bahut hon aur write kam.

Write-back pehle cache likhta hai aur origin ko batch mein. Bahut tez, aur crash pe cache ki likhai kho sakti hai agar woh disk pe na ho. Seat ya paise yahan mat rakho. Poster ya count jo thodi der purana chale, woh is pattern ka data hai.

### Stampede

TTL ek saath khatam ho, ya key miss ho, aur 50 callers ek saath origin pe jayein. Origin 50 calls dekhta hai jahan 1 kaafi thi. Yeh stampede hai. Ek caller origin padhe, baaki 49 usi result ka wait karen. Tab origin calls 1 rehti hain. 50 minus 1 is 49 bache hue calls jo nahi hone chahiye the. Yeh lesson number hai, production graph nahi.

Eviction tab hai jab memory khatam ho aur koi purani key nikle. Invalidation tab hai jab aap jaan kar key mitao, write ke baad. TTL invalidation ki kamzor form hai: aap waqt se mitaate ho, event se nahi. Dono chahiye. Sirf TTL ho to write ke turant baad bhi purani value dikhti hai.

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

Kaun sa chunoon? Menu pe aside, TTL ke saath, aur stampede pe ek hi origin call. Fee pe through, taaki read purani na ho. Back sirf wahan jahan loss accept ho. 50 aur 1 ko yaad mat rakho. Callers badlo to farq badlega.

Dobara. 50 callers, 1 miss, bina lock 50 origin calls. Lock ya single-flight pe 1 origin call. 49 calls bachi. Eviction memory ka faisla hai. Invalidation write ka faisla hai. TTL waqt ka faisla hai. Teenon alag hain. Sirf TTL bolna pattern ka aadha naam hai.


## Example

Ek menu key, TTL khatam. 50 tabs ek saath aate hain.

Bina coordination ke origin 50 baar chalta hai. Ek filler ke saath origin 1 baar chalta hai. Farq 49 calls ka hai. Yeh milliseconds nahi hain. Yeh origin calls ki ginti hai. Agar callers 10 hon, farq 9 hai. 50 is assumption ka result hai.

Write-through isi menu pe har edit ko cache aur origin dono pe likhega. Write 2 jagah hai, read miss nahi hoti us edit ke baad. Mehnga write, sasti aur taazi read.

Khud try karo. 20 callers ek miss pe bina lock kitni origin calls karte hain?

:::answer
20. Har caller khud origin jaata hai. Lock ho to 1. Farq 19 hai. 50 wala number is naye input pe galat hai.
:::


## Common mistakes

- Sirf TTL bolna aur write ke baad key na mitana.
- 50 origin calls ko measured outage kehna.
- Write-back pe seat ya fee rakhna.
- Stampede ko 'cache slow hai' kehna. Origin 50 baar chala.
- Write-through ko aside samajhna. Through write pe bharta hai.
- Eviction aur invalidation ko ek hi kaam kehna.

## Summary

- **Aside.** Miss pe app origin padh kar cache bharta hai.
- **Through.** Har write cache aur origin dono pe jaata hai.
- **Back.** Cache pehle likhta hai. Crash pe woh likhai ja sakti hai.
- **Stampede.** 50 callers, bina lock, 50 origin calls. Lock pe 1.
- **Teen faisle.** TTL waqt hai, invalidation write hai, eviction memory hai.

## Practice

1. 20 callers ek miss pe bina lock kitni origin calls hain?

:::answer
20. Har caller origin jaata hai. Single-flight ya lock pe origin 1 baar chalta hai. 50 is lesson ka doosra input hai, yahan 20 hai.
:::


2. Write-back pe fee kyun nahi?

:::answer
Cache crash ho to likhai origin tak nahi pahunchi. Fee galat reh sakti hai. Write-through dono jagah likhta hai. Aside origin ko sach ka source maanta hai. Back sirf wahan jahan thodi purani value chal jaye.
:::


## Interview Q&A

:::qa
Cache-aside aur write-through mein farq kya hai?
---
Aside miss pe bharta hai. Write origin pe hoti hai, aur cache ko alag se mitana padta hai. Through har write cache aur origin dono pe karta hai, isliye read miss us write ke baad nahi hoti. Through ka write dheema hai agar origin dheema ho. Aside ka read miss mehnga hai. Menu pe aside chalega. Fee pe through behtar hai jab purani fee galat ho.
:::


:::qa
Stampede kya hai?
---
Ek key miss hoti hai aur kai callers ek saath origin pe jaate hain. Is lesson mein 50 callers, 50 origin calls. Ek filler lock kare to origin 1 baar chalta hai aur 49 wait karte hain. Yeh cache ki memory ki problem nahi hai. Yeh miss ke baad ki bhag-daud hai. TTL ek saath khatam hona isko trigger karta hai.
:::


:::qa
Eviction aur invalidation alag kyun hain?
---
Eviction memory khatam hone pe purani key nikalta hai. Invalidation write ke baad jaan kar key mitata hai. TTL waqt se mitata hai, event se nahi. Sirf TTL ho to write ke turant baad bhi purani value dikhti hai. Sirf eviction ho to garam key kabhi na nikle aur purani value na mite. Teenon ka kaam alag hai.
:::


:::qa
Write-back kab theek hai?
---
Jab likhai tez chahiye aur thodi der ki purani value nuksan na kare, jaise ek poster ka count. Cache crash pe woh likhai ja sakti hai. Seat, fee, aur lock yahan nahi. Unke liye through ya aside, jahan origin sach ka source rahe. 50 wala stampede number is faisle ko prove nahi karta. Woh alag lesson input hai.
:::

