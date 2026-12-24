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

Cache lagane ke baad bhi origin crash ho sakta hai, agar saare callers ek saath cache miss kar dein. Isliye aapko caching pattern ka naam aur us sudden rush (stampede) ka naam dono pata hone chahiye. Real jobs mein menu ki list cache mein rehti hai, aur TTL khatam hote hi kai tabs ek saath origin ko query kar deti hain. Is lesson mein hum 50 callers ka example lete hain jo ek miss par 50 origin calls karte hain—jabki lock lagane par origin sirf 1 baar chalta hai aur baaki 49 callers wait karte hain. Yeh numbers lesson inputs hain jinhe aap badal kar dekh sakte ho.

## Definition

Cache pattern yeh decide karta hai ki read aur write operations cache aur origin ko kab aur kaise touch karte hain. Cache-aside mein app read miss hone par khud cache fill karta hai. Write-through mein har write cache aur origin dono ko saath update karta hai. Write-back mein write pehle cache par land hota hai aur origin ko baad mein flush kiya jaata hai.

Ek chhota example dekho: ek cache miss aur 50 callers. Bina coordination ke origin 50 baar chalega, jabki lock lagane par sirf ek caller cache bharega aur baaki 49 wait karenge—yani lock 49 extra calls (`50 - 1 = 49`) bacha leta hai.

## How it works

### Aside, through, back

Cache-aside mein app pehle cache check karta hai. Miss hone par woh origin se padhta hai aur value ko cache mein daal deta hai. Writes seedhe origin par jaate hain, aur uske baad aapko ek alag step mein cache ko delete ya update karna hota hai; agar yeh step bhool gaye to purani value tab tak cache mein rahegi jab tak uska TTL (time-to-live) expire na ho jaaye. TTL ka matlab hai ki key clock ke hisaab se expire hoti hai, chahe kisi ne naya write kiya ho ya nahi. Cache-aside sabse common pattern hai kyunki cache down hone par bhi origin source of truth bana rehta hai—miss par read thoda slow hota hai, lekin jawab hamesha origin ka accurate data hota hai.

Write-through har save par cache aur origin dono ko update karta hai, isliye aane wali reads seedhe cache par hit hoti hain kyunki write ne use pehle hi populate kar diya hai. Iska downside yeh hai ki har write 2 jagah jaata hai, isliye agar origin slow hai to write bhi slow hoga. Fee ya price jaisi values yahan fit hoti hain jahan reads bahut zyada hon, writes kam hon, aur purani value dikhana galat hoga. Yahan 2 jagah ka count hai, callers ka nahi.

Write-back pehle cache mein likhta hai aur origin ko baad mein batch mein bhejta hai, jisse write turant return ho jaati hai. Lekin agar cache sirf memory mein ho aur crash ho jaaye, to woh write lose ho sakta hai. Seat count ya fee ko write-back par nahi rakhna chahiye; poster count jaisi value jismein thodi staleness chal sakti hai, is pattern par safe hai. Yahan speed fayda hai, aur crash par data loss ka risk keemat hai.

### Stampede

Cache stampede tab shuru hota hai jab ek key miss ho aur kai callers ek saath origin par toot padein—aksar tab jab sabke liye TTL ek hi pal expire ho ya key absent ho. Is lesson mein 50 callers 50 origin calls karte hain, jabki key fill karne ke liye sirf 1 call kaafi thi. Lock ke saath ek caller origin padhta hai aur baaki 49 us result ka wait karte hain, jisse origin call count 1 par rehta hai aur 49 extra calls (`50 - 1 = 49`) bach jaati hain. Agar aap input badal kar 10 callers kar dein bina lock ke, to origin 10 baar chalega aur lock 9 calls bachayega.

Eviction, invalidation, aur TTL teen alag-alag decisions hain. Eviction tab hota hai jab memory bharne par koi purani key nikali jaaye, invalidation ka matlab hai write ke baad jaan-boojh kar key delete karna, aur TTL time ke hisaab se key expire karta hai. Best practice yeh hai ki writes par invalidate karo aur TTL bhi lagao taaki koi bhooli hui key hamesha memory mein na padi rahe. Sirf TTL rakhne par write ke turant baad bhi purani value dikhti rahegi, aur sirf eviction rakhne par koi hot key kabhi clear hi nahi hogi.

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
