---
title: Service discovery
slug: service-discovery
section: system-design
description: Ek naam un addresses mein badalta hai jo abhi call le sakte hain. Health fail pe woh address hat jaata hai.
tags: [discovery, health, registry]
template: concept
code: none
---

## Why it matters

Aap ek program ko us address se nahi bulaate jo aapne kal copy kiya tha. Machines aati hain aur chali jaati hain, isliye aap naam se bulaate ho. Jo address jawab dena band kar de aur list mein pada rahe, call us box pe jaati hai jo kaam nahi karta. Interviewer yeh poochta hai ki live list caller ke paas hai ya beech ke front ke paas. Asli job mein `payments` naam rehta hai aur uske peeche processes badalte hain. Yeh lesson assumption hai: 4 instances register hain, ek health fail karta hai, 3 rehte hain. Yeh 3 milliseconds nahi hai. Yeh bachi hui instances ki ginti hai, kisi company ki naapi hui fleet nahi.

## Definition

Service discovery woh kaam hai jo ek naam ko un addresses mein badalta hai jo abhi call le sakte hain. Naam stable hota hai. Address tab badalta hai jab instance start ho, band ho, ya health check fail kar de. Health check yeh test hai ki process jawab de raha hai. Discovery load balancing nahi hai. Balancing un addresses mein se ek chunta hai jo list mein hain. Discovery yeh list banati hai.

Chhota example yahi lesson number hai. Char instances register hain. Ek fail hota hai. Teen addresses bachti hain. Char minus ek teen hota hai. Do fail hon to char minus do, yani 2, bachte hain. Purana 3 us naye input pe galat hai.

## How it works

### Register, heartbeat, drop

Instance start hote hi registry ko apna address deta hai. Registry woh list hai jo naam ke neeche addresses rakhti hai. Instance heartbeat bhejta rehta hai. Heartbeat ek chhota sandesh hai: main abhi yahan hoon. Saaf band hone pe woh khud address hata deta hai. Crash pe saaf sandesh nahi jaata. Health fail hota hai, aur address drop hota hai. Port khula ho aur process hung ho, tab bhi fail pe address hatao. Is lesson mein 4 mein se 1 hatta hai aur 3 bachte hain. Koi extra grace count yahan nahi hai, aur 3 time ki unit nahi hai.

Agla lookup un 3 ko dekhta hai. Purani list, jismein 4 the, ab galat hai. Caller ne 4 cache kar liye aur refresh nahi kiya to woh fail hue address pe phir call karega. Drop tab kaam karta hai jab agli padhai nayi list dekhe. Cache bina refresh ke discovery ko jhoot bana deti hai.

Registry khud ek seed address se milti hai, jo aap pehle se jaante ho. Use phir se usi naam se dhoondhna loop hai, kyunki naam usi list mein hai. Baaki programs us seed ke baad naam se milte hain. Pehle yeh seed bolo, phir live list.

### Client-side

Client-side mein caller khud registry se naam poochta hai, live addresses leta hai, aur unmein se ek chunta hai. Is lesson mein pick 3 mein se hai, 4 mein se nahi. Round robin ho ya random, set ka size 3 rehta hai. Beech mein extra hop nahi hota. Hop ek network step hai. Yahi fayda hai. Nuksan yeh hai ki har caller ko list taza rakhni chahiye. Ek caller purani list pakde aur doosra nayi, to ek naam do sach bolta hai. Yeh tab chuno jab callers refresh kar sakein.

### Server-side

Server-side mein caller ek stable front ko call karta hai. Front registry se live list leta hai aur aage bhejta hai. Caller ko 4 addresses dikhte hi nahi. Drop front ke andar hota hai, aur agli forward un 3 pe jaati hai. Drop ek jagah rehta hai, isliye naye caller ko alag library nahi chahiye. Nuksan yeh hai ki front khud ek hop hai aur khud fail ho sakta hai. Front ki list purani ho to woh bhi murde box pe bhejega. Dono styles mein live set ek hai. Farq yeh hai ki list kiske haath mein hai.

:::diagram
title: One failed address leaves the registry
caption: Four lesson instances are registered under one name. One fails its health check, that address is removed, and the next lookup returns the three that remain.
lane: name registry | failed address | three live addresses
:::

| | client-side | server-side |
| --- | --- | --- |
| Kya hai | Caller registry se list le kar address chunta hai | Caller ek front ko bulata hai, front address chunta hai |
| Syntax | Naam lookup, phir teen live mein se ek | Naam ya front pe call, aage forward |
| Kab use karo | Clients list taza rakh sakte hon aur extra hop na chahiye | Drop ek jagah chahiye aur caller seedha rahe |
| Speed ya memory | Caller list rakhta hai. Ek fail ke baad list mein 3 | Caller ko 4 addresses dikhte nahi |
| Common pitfall | Purani cache mein fail hua address pada rahe | Front ko optional samajh kar IP likh dena |

Kaun sa chunein? Client-side jab callers list taza rakh sakein aur extra hop na chahiye. Server-side jab drop ek jagah chahiye aur caller seedha rahe. Dono mein health fail pe address hatna chahiye. 4 minus 1 equals 3, jab tak agli lookup nayi list padhe.

## Example

Is lesson ki shuruaat mein `pay-1`, `pay-2`, `pay-3`, aur `pay-4` register hain. Health `pay-4` pe fail hoti hai. Registry use hata deti hai. Agla lookup `pay-1`, `pay-2`, aur `pay-3` deta hai. Ginti 3 hai. Yeh teen instances hain, teen milliseconds nahi. Char minus ek teen hai. Aap yeh hisaab chalk pe likh sakte ho.

Client-side pe caller in teen mein se ek chunta hai. Server-side pe caller sirf `payments` ko call karta hai, aur front unhi teen mein se ek ko forward karta hai. Live set ek hai. Farq yeh hai ki list caller ke paas hai ya front ke paas. Purani cache mein `pay-4` bacha rahe to call fail hoti hai, chahe registry sahi ho. Refresh ke bina drop aadha hai.

Khud try karo. Char mein se do health fail kar dein to agli tazi lookup mein kitne addresses hain?

:::answer
2. Char minus do. Teen wala number tab tha jab ek fail hua tha. Do failures pe bachi hui ginti do hai. Style client-side ho ya server-side, live set ka size yahi hai, jab tak list refresh ho. Yeh ginti time nahi hai.
:::

## Common mistakes

- Health fail ke baad bhi address list mein chhod dena, kyunki process ka port abhi khula hai.
- 4 aur 3 ko milliseconds ya kisi company ki naapi hui fleet keh dena.
- Client-side aur server-side ko ek hi kaam samajhna. List ka maalik alag hota hai.
- Lamba DNS TTL ko health check samajh lena. TTL waqt se purana address chhodta hai, health wala drop fail pe hatata hai.
- Registry ko usi naam se dhoondhna jise woh khud rakhti hai. Seed address alag se chahiye.
- Discovery ko balancing se replace kar dena. Balancing sirf us list mein se chunta hai jo discovery ne di.

## Summary

- **Naam se address.** Service discovery stable naam ko un addresses mein badalta hai jo abhi call le sakte hain.
- **Drop.** Health fail pe woh address hatta hai. Is lesson mein 4 mein se 1 hatta, 3 bache.
- **Client-side.** Caller list khud leta hai aur teen mein se ek chunta hai.
- **Server-side.** Caller ek front ko bulata hai. Front live list se aage bhejta hai.
- **Taza list.** Purani cache murda address pe call karti hai. Refresh ke bina drop aadha hai.

## Practice

1. 4 instances mein se 2 health fail kar dein. Agli tazi lookup kitne addresses deti hai?

:::answer
2. Lesson ka hisaab registered minus failed hai. 4 minus 2 equals 2. Jo 3 aapne ek failure ke liye nikala tha, woh is input pe galat hai. Client-side ho ya server-side, live set ka size tabhi 2 hai jab list refresh ho chuki ho. Yeh instances hain, milliseconds nahi.
:::

2. Caller ke paas purani list hai jismein fail hua address ab bhi hai. Registry sahi hone ke baad bhi call kyun fail hoti hai?

:::answer
Kyunki caller ne nayi list padhi nahi. Drop registry mein ho chuka hai, lekin cache ab bhi us ek fail hue address ko jaanti hai. Discovery ka faida agli padhai pe aata hai. Bina refresh ke aap murde address pe call karte ho, chahe board sahi ho.
:::

## Interview Q&A

:::qa
Client-side aur server-side discovery mein farq kya hai?
---
Client-side mein caller registry se live addresses leta hai aur khud ek chunta hai. Is lesson mein woh chunav 3 addresses mein se hai, ek failure ke baad. Server-side mein caller ek stable front ko bulata hai, aur front registry se dekh kar aage bhejta hai. Caller ko instances dikhte nahi. Dono mein health fail pe address hatna chahiye. Farq yeh hai ki list caller ke paas hai ya front ke paas. Front ek hop bhi hai, isliye woh khud fail ho sakta hai.
:::

:::qa
Health fail pe address kyun hatate ho, process ke exit ka wait kyun nahi?
---
Port khula ho sakta hai jab process hung ho. Health check yeh test hai ki process jawab de raha hai. Aisi call caller ka time khati hai aur kaam nahi karti. Lesson rule yeh hai ki health fail hote hi address list se nikal jaaye. Crash pe saaf deregister nahi aata, isliye wahi check drop karta hai. Is example mein 4 register the, 1 fail hua, agli lookup 3 deti hai. Yeh 3 instances hain. Grace ka koi alag number is lesson mein nahi hai.
:::

:::qa
4 aur 3 ko aap interview mein kaise bolo ge?
---
Pehle bolo ki yeh lesson assumption hai, kisi company ki fleet ki ginti nahi, aur milliseconds bhi nahi. Phir inputs padho: 4 registered, 1 health fail. Bachi hui ginti 4 minus 1 hai, yani 3. Agar sunne wala do failures maang le, 3 ko yaad se mat do. 4 minus 2 equals 2. Discovery ka sawal yahi hai ki agli lookup live set de, purani poori list nahi.
:::

:::qa
Registry khud kaise milti hai, aur DNS kaafi kyun nahi?
---
Registry ka seed address aap pehle se jaante ho. Use usi naam se dhoondhna loop hai, kyunki naam usi registry mein hai. Baaki programs us seed ke baad naam se milte hain. DNS naam ko address se jod sakta hai, lekin lamba TTL murda address ko zinda dikhata rehta hai. Health wala drop fail pe address hatata hai. Is lesson mein hatne ke baad 3 addresses rehte hain. Naam hona kaafi nahi. Live set chahiye, aur refresh chahiye.
:::
