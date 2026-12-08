---
title: Aaj private field
date: 2026-12-06
tags: [java, encapsulation]
description: PIN ko field mein chhupaya, aur bahar se sirf haan ya na diya.
---

Aaj maine [Java Core](../../course/java-core/) ki list dubara dekhi. Encapsulation wala chapter abhi Coming soon hai. Pehle main sochta tha private ka matlab sirf "likhna mana hai". Asal mein gate ek method hai.

Locker ka PIN field private hai. `main` us field ko dot se nahi padh sakta. Woh `open(1234)` bulata hai aur `true` ya `false` leta hai. Secret bahar nahi aata. Faisla bahar aata hai.

`static` alag baat hai. Woh ek object ka nahi, class ka hota hai. Sau lockers hon to unki ginti ek number ho sakti hai. PIN ko static mat banana. Do users ek dusre ka number dekhne lagenge.

Kal main ek chhota program likhunga jismein galat try `false` de aur sahi try `true`. Output pehle kagaz pe likhunga.
