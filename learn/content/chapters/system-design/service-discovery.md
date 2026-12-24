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

Aap kisi backend service ko kal copy kiye hue IP address se call nahi kar sakte, kyunki machines lagataar start, stop, aur move hoti rehti hain. Isliye aap ek stable service naam se call karte ho. Agar koi fail hua address list mein pada rahe, to requests ek dead machine par jaati rahengi jo koi kaam nahi kar rahi. Interviewer poochta hai ki live addresses ki list caller ke paas rehti hai ya beech ke kisi front/proxy ke paas. Asli system mein `payments` naam wahi rehta hai, jabki uske peeche chalne wale processes badalte rehte hain. Is lesson mein hum maan kar chalte hain ki 4 instances registered hain, 1 health check fail karta hai, aur 3 bachte hain—yeh `3` bachi hui instances ki ginti hai, milliseconds ya kisi company ki fleet ka naap nahi.

## Definition

**Service discovery** woh mechanism hai jo ek stable service naam ko un healthy addresses mein badalta hai jo abhi traffic le sakte hain. Naam wahi rehta hai, par jab bhi koi instance start ho, gracefully band ho, ya health check fail kare (woh probe jo check karta hai ki process jawab de raha hai), to address list update ho jaati hai. Discovery aur load balancing alag kaam hain: discovery healthy instances ki list banati hai, aur load balancing us list mein se ek address chunti hai.

Is lesson ke numbers se dekhein to 4 instances registered hain aur 1 fail hota hai, to 3 addresses bachte hain (`4 - 1 = 3`). Agar 2 fail ho jaayein to sirf 2 bachenge (`4 - 2 = 2`), isliye naye input pe purana 3 galat ho jaayega.

## How it works

### Register, heartbeat, drop

Jab koi naya instance start hota hai, to woh **registry** ko apna address deta hai—yeh ek central directory hai jo service naam ke neeche live addresses rakhti hai. Chalte waqt instance lagataar **heartbeats** ("main abhi zinda hoon") bhejta rehta hai. Clean shutdown par woh khud apna address hata deta hai; crash hone par koi clean message nahi jaata, isliye health check fail hota hai aur registry us address ko drop kar deti hai. Agar TCP port khula ho par process hang ho gaya ho, tab bhi health check fail hone par address hatana zaroori hai. Is lesson mein 4 mein se 1 hatta hai aur 3 bachte hain, bina kisi extra grace count ke (aur `3` time nahi, instance count hai).

Agla lookup unhi 3 healthy addresses ko dekhta hai, aur purani 4-address wali list bekaar ho jaati hai. Agar caller ne 4 addresses cache kar liye aur refresh nahi kiya, to woh fail hue address pe phir call bhejega. Drop ka faayda tabhi milta hai jab agli read nayi list dekhe—bina refresh ki cache service discovery ko bekaar kar deti hai.

Registry ko dhoondhne ke liye callers ek pehle se pata seed address use karte hain. Registry ko usi naam se dhoondhna jo uske andar hi stored ho, ek circular loop bana dega—isliye pehle seed address aata hai, aur baaki saari services uske baad naam se milti hain.

### Client-side

**Client-side discovery** mein caller seedha registry se service naam ke liye live addresses maangta hai aur unmein se ek khud chunta hai (jaise bache hue 3 addresses mein se round-robin ya random). Beech mein koi extra network hop nahi hota, jisse latency kam rehti hai. Iska nuksan yeh hai ki har caller ko apni local list taza rakhni padti hai; agar ek caller purani list rakhe aur doosra nayi, to ek hi naam do alag sach dikhata hai. Client-side tab chuno jab callers list ko refresh kar sakein aur aap extra proxy hop bachana chahte ho.

### Server-side

**Server-side discovery** mein caller ek stable front (jaise load balancer ya API gateway) ko call karta hai, aur woh front registry se live list padh kar un 3 healthy instances mein se ek ko forward karta hai. Caller ko peeche ke 4 addresses kabhi dikhte hi nahi, aur health-check removal ek hi jagah hota hai isliye naye clients ko alag discovery library nahi chahiye. Iska nuksan yeh hai ki front khud ek extra network hop hai aur khud fail ho sakta hai—aur agar front ki list purani ho jaaye, to woh bhi dead machine pe traffic bhej dega. Dono styles mein live set ek hi hai; farq bas itna hai ki list kiske haath mein hai.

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
