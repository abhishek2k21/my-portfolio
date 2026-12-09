---
title: Edge aur API gateway
slug: edge-and-gateway
section: system-design
description: L4 connection dekhta hai, L7 path dekhta hai, aur gateway auth aur limit jodta hai. Is lesson mein path ke 4 hops hain.
tags: [gateway, l4, l7]
template: concept
code: none
---

## Why it matters

Log load balancer aur gateway ko ek cheez keh dete hain. Interviewer poochta hai request kahan rukti hai. L4 connection dekhta hai, L7 path dekhta hai, gateway auth aur limit jodta hai. Is lesson mein client se service tak 4 hops hain. Yeh 4 milliseconds nahi hai. Asli job mein auth har service pe dohraoge to har naya route ek naya bug hai. Gateway pe ek baar rakho.

## Definition

L4 connection ka balancer hai. L7 path ka balancer hai. API gateway wahi request pe auth aur limit lagata hai, phir service ko bhejta hai.

Campus gate socho. Gate pe card check hota hai. Andar ka board batata hai library kaun si building hai. Building ka darwaza alag hai.

Chhota example: chaar rukne ki jagah, chaar hops. Time is ginti mein nahi hai.

## How it works

Point 1. L4 connection dekhta hai: kaun sa machine, kaun sa port. Path usse nahi pata. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 2. L7 path dekhta hai, jaise /cards aur /health alag machines pe ja sakte hain. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 3. Gateway auth aur limit jodta hai. Woh load balancer ka doosra naam nahi hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 4. Is lesson ka path 4 hops hai: client se L4, L4 se L7, L7 se gateway, gateway se service. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 5. 4 hops ki ginti hai, 4 milliseconds nahi. Har hop ka time alag chapter mein hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 6. Health check fail ho to woh machine hops mein se hat jaati hai. Baaki path rehta hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 7. Auth gateway pe ek baar hai. Har service apna token dobara mat maange is lesson mein. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

Point 8. Load balancer chapter ka algorithm yahan mat dohrao. Naya kaam gateway ka extra kaam hai. Is line ko interview mein alag se bolo. Input bolo, unit bolo, aur operation bolo. Purana result tab chhod do jab sunne wala ek value badal de. Yeh lesson assumption hai, kisi company ka dashboard nahi. Number ko akela yaad mat karo, kyunki input badalte hi print badalta hai.

| | L4 | L7 | gateway |
| --- | --- | --- | --- |
| Kya hai | Connection | Path | Auth aur limit |
| Syntax | port | /cards ya /health | token check, phir limit |
| Kab use karo | Jab sirf machine chunni ho | Jab path se machine badle | Jab har request pe auth chahiye |
| Speed ya memory | 1 hop | 1 hop | Path milakar 4 hops |
| Common pitfall | Path yahan padh lena | Auth yahan chhupa lena | 4 ko milliseconds kehna |

:::diagram
title: Four hops to the service
caption: The request crosses L4, then L7, then the gateway, then the service. That is four hops in this lesson, not four milliseconds.
lane: client | L4 connection | L7 path | gateway | library service
:::

Kaun sa chunoon? Connection ke liye L4, path ke liye L7, auth aur limit ke liye gateway. Is lesson mein yeh 4 hops hain, 4 milliseconds nahi. Gateway hataoge to 3 hops bachte hain, aur auth us path se hat jaata hai. Purana 4 us naye path pe galat hai.

## Example

Client L4 pe aata hai, L7 path chunta hai, gateway token aur limit dekhta hai, phir service. Yeh 4 hops hain.

Khud try karo. Gateway hata do aur seedha L7 se service jao. Hops kitne bache?

:::answer
3. Client se L4, L4 se L7, L7 se service. Auth aur limit us path pe nahi hain. 4 is naye path pe galat hai. 4 milliseconds pehle bhi nahi the.
:::

## Common mistakes

- 4 hops ko 4 milliseconds kehna.
- Gateway ko load balancer ka doosra naam kehna.
- L4 se path padhne ki koshish karna.
- Auth har service pe dohra dena.
- Load balancer chapter ka poora algorithm yahan likh dena.
- Health check fail hone pe poora path band samajhna.

## Summary

- **L4.** Connection aur port. Path yahan nahi pata.
- **L7.** Path se machine, jaise /cards aur /health.
- **Gateway.** Auth aur limit, phir service.
- **Hops.** Is lesson mein 4 hain, milliseconds nahi.
- **Ek baar.** Auth gateway pe hai, har service pe nahi.

## Practice

1. Gateway hataoge to hops kitne bachte hain?

:::answer
3. Client, L4, L7, phir service. Auth aur limit us path pe nahi rehte. 4 purane path ka count tha.
:::

2. L4 path kyun nahi padhta?

:::answer
L4 connection dekhta hai, port tak. /cards aur /health ka faisla L7 karta hai. Auth gateway pe hai. In teeno ko ek box mat banao.
:::

## Interview Q&A

:::qa
L4, L7, aur gateway alag kyun hain?
---
L4 connection aur port dekhta hai. L7 path dekhta hai, isliye /cards aur /health alag ja sakte hain. Gateway auth aur limit jodta hai. Is lesson mein poora path 4 hops hai. Yeh 4 milliseconds nahi hai.
:::

:::qa
Auth har service pe kyun nahi?
---
Is lesson mein auth gateway pe ek baar hai. Har service token dobara maangegi to har naya route ek naya bug hai. Limit bhi gateway pe hai. Service apna kaam karti hai, gate ka kaam nahi.
:::

:::qa
4 ko time kyun nahi kehte?
---
Woh rukne ki jagah ki ginti hai: client, L4, L7, gateway, aur beech ke chaar hops. Clock is chapter mein nahi hai. Gateway hatao to 3 hops bachte hain. Purana 4 us path pe galat hai.
:::

:::qa
Health check fail ho to kya hota hai?
---
Woh machine hops mein se hat jaati hai. Baaki path rehta hai. Poori site band nahi hoti. Load balancer wala algorithm is chapter mein dohraaya nahi gaya. Yahan naya kaam gateway ka auth aur limit hai.
:::
