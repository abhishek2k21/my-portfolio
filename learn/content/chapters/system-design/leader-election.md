---
title: Leader election
slug: leader-election
section: system-design
description: Ek machine leader banti hai aur likhti hai, baaki padhte hain, aur lease ek baar khatam ho to ek election hota hai.
tags: [lease, election, split-brain]
template: concept
code: none
---

## Why it matters

Teen copies ek register rakhti hain. Do copies ek saath likh len to agla read koi bhi value la sakta hai. Aap yeh nahi bata sakte kaun si likhai rakhni hai. Asli job mein ek hi writer hona chahiye, warna ek record pe do kahani ho jaati hain. Interviewer poochta hai ki likhne ka haq kiske paas hai. Yeh lesson mein ek leader likhta hai, baaki padhte hain, aur 10 second ki lease ek baar khatam ho to ek election hota hai.

## Definition

Leader election mein ek machine chuni jaati hai jo faisla kare. Baaki uske peeche chalte hain. Isi ko leader election kehte hain. Jo machine chuni hai wahi likhti hai. Baaki padh sakti hain. Likh nahi sakti.

Lease us likhne ke haq pe ek timer hai. Timer khatam hote hi haq khatam hota hai. Phir aap dubara elect karte ho. Do writer ek saath likhen to split brain hai.

Chhota example yeh hai. Lease 10 second ki hai. Renewal pe election ki ginti 0 rehti hai. Ek expiry pe election 1 hota hai. Do writer hon to ginti 2 hai.

## How it works

### Lease aur renewal

Aap leader ko ek lease dete ho jiska expiry hai. Is lesson mein expiry 10 second hai. Jab tak lease valid hai, wahi node akela writer hai. Baaki nodes lease padhte hain. Apna naam nahi dekhte. Likhne se ruk jaate hain. Woh apni copy se read de sakte hain. Read thodi purani ho sakti hai. Yeh alag faisla hai. Is lesson ka niyam yeh hai ki kaun likhe.

Leader 10 second khatam hone se pehle lease renew karta hai. Renewal wahi writer rakhti hai. Yeh election nahi hai. Agar aap har renewal pe election gino, ginti badhegi jabki writer kabhi nahi badla. Is lesson mein renewal us window ki election ginti ko 0 pe chodti hai. Aap renew isliye karte ho kyunki kaam ab bhi chal raha hai.

### Ek expiry, ek election

Leader renew karna band kare to lease apne expiry pe pahunchti hai. Tab aap ek election chalate ho. Ek node jeetta hai aur nayi lease likhta hai. Us expiry ki election ginti 1 hai. Ek expiry, ek election. Baad ki expiry naya event hai aur phir se ek election. Jo heartbeat ab bhi zinda lease ke andar aaye, uspe election mat jodo.

Heartbeat ek ping hai. Matlab node ne jawab diya. Lease woh haq hai jo aapne ek waqt tak diya. Dono ek tool nahi hain. Ek chhuta hua ping dheeme network ki wajah se ho sakta hai. Har chhute ping pe elect karoge to purani lease ab bhi valid ho sakti hai. Tab do nodes dono yeh maan sakte hain ki haq unke paas hai.

### Split brain

Split brain matlab do leader dono likhte hain. Maan lo node A ki lease second 10 tak hai, aur node B bhi likh deta hai kyunki usne intezar nahi kiya. Dono update maan lete hain. Baad ka read koi bhi update dikha sakta hai. Aapke paas ek kahani nahi rehti. Writers ki ginti 2 ho jaati hai. Is lesson ki marammat seedhi hai. Purani lease bite tak koi na likhe. Us ek election ka winner hi agli lease likhe. Do lease time pe overlap karen to aap fail ho chuke ho, chahe dono nodes theek mehsoos karen.

:::diagram
title: One lease and one writer
caption: Writer lease pakde hue hai aur sirf wahi likhta hai. Lease khatam hote hi readers ek election chalate hain, usse pehle koi naya writer nahi banta.
lane: writer | lease | readers
:::

Aap lease tab chunte ho jab ek writer aur kai readers chahiye. Heartbeat se khamoshi dikhti hai, aur election phir bhi expiry ka intezar karti hai. Do writer aapko nahi chahiye. 10, 1, aur 1 lesson assumption hain. Lease badlo to window badlegi. 10 second ko kisi product ka timer mat kaho.

Dobara yaad rakho. Ek leader likhta hai. Baaki padhte hain. Renewal election nahi hai. Ek expiry pe ek election hota hai. Do lease overlap karen to split brain hai, aur dono likhai pe bharosa karna khatra hai. Hum teen chhute heartbeat ko election nahi maante.

| | lease | heartbeat | split brain |
| --- | --- | --- | --- |
| Kya hai | Likhne ka haq, ek waqt tak | Ping, node ne jawab diya | Do nodes dono likh rahe hain |
| Lesson ginti | Ek expiry, phir ek election | Chhuta ping abhi election nahi | Do writer, do kahani |
| Kab use karo | Jab ek writer chahiye | Jab khamoshi dekhni ho | Kabhi jaan kar nahi |
| Kya intezar | Expiry ka waqt | Election se pehle lease khatam ho | Do lease ka overlap |
| Common pitfall | Renew karna bhoolna | Lease zinda ho tab elect karna | Dono likhai maan lena |

Kaun sa chunoon? Likhai ke liye lease. Khamoshi ke liye heartbeat, phir bhi ek hi election jab expiry ho. Overlap ko success mat samajhna. Numbers badlo to ginti badlegi.

## Example

Ghadi dekho. Second 0 pe node A ke paas lease hai. Expiry second 10 hai. Second 6 pe A renew karta hai. Aap elect nahi karte. Is window ki election ginti 0 hai.

Phir A ruk jata hai. Lease ek baar expire hoti hai, second 10 pe. Aap ek election chalate ho. Node B jeetta hai aur akela writer banta hai. Baaki nodes padhte hain. Us expiry ki election ginti 1 hai.

Agar A second 10 ke baad bhi likhe aur B bhi likhe, writer 2 hain. Yahi split brain hai. Bug dekhna ho to writers gino. Expiry dekhni ho to elections gino. Dono ginti alag hain.

Galat design teen chhute heartbeat pe elect karta hai, second 10 se pehle. Woh design 3 election bata sakta hai jab lease ab bhi valid hai. Lesson ki ginti use mana karti hai. Ek expiry, ek election.

Khud try karo. Lease do baar expire hoti hai aur koi renew nahi karta. Kitni elections hain?

:::answer
2. Har expiry ek election hai. Do expiry, do election. Beech mein renewal hoti to teesri election nahi judti, kyunki wahi writer lease pakde rehta. Renewal us window ko 0 pe chodti hai.
:::

## Common mistakes

- Heartbeat chhootne pe elect karna jab lease ab bhi valid ho. Teen chhute ping second 10 se pehle election nahi hain.
- Purane leader ko likhne dena jab lease khatam ho chuki ho.
- Renewal ko nayi election ginna. Second 6 wali renewal ginti 0 hai.
- Lesson ke 10 second ko kisi product ka naapa hua timeout kehna.
- Do overlap karti lease ki dono likhai maan lena. Writer 2 split brain hai.

## Summary

- **Ek writer.** Lease jis node ke paas hai wahi likhta hai, baaki nodes sirf padhte hain.
- **Renewal.** Second 6 ki renewal wahi leader rakhti hai aur election ki ginti 0 rehti hai.
- **Ek expiry.** Second 10 pe lease ek baar khatam ho to aap ek election chalate ho, ginti 1.
- **Split brain.** Do leader jo dono likhen, writer 2, aapke paas do kahani chhod dete hain.
- **Heartbeat.** Ping lease nahi hai. Teen chhute ping pe elect mat karo jab 10 second ab bhi bache hon.

## Practice

1. Lease ek baar expire hoti hai aur koi renew nahi karta. Kitni elections chalti hain, aur renewal kya badalti?

:::answer
1 election. Is lesson mein ek expiry ka matlab ek election hai. Expiry se pehle, jaise second 6 pe, renewal hoti to nayi election ki ginti 0 rehti, kyunki wahi writer lease pakde rehta. Renewal ko election ki ginti mein mat jodo. Do expiry hon to elections 2 hoti hain.
:::

2. Do nodes ke paas ab bhi lease hai aur dono likhai maan lete hain. Failure kya hai, writers kitne hain?

:::answer
Failure split brain hai, aur writer 2 hain. Baad ka read koi bhi likhai de sakta hai, isliye ek kahani nahi banti. Aapko ek lease khatam hone ka intezar karna chahiye tha, second 10 tak, phir ek election. Jo lease time pe overlap karein, wahi bug hai.
:::

## Interview Q&A

:::qa
Lease aur heartbeat mein farq kya hai?
---
Heartbeat ek ping hai. Node ne jawab diya, itna pata chalta hai. Lease likhne ka haq hai jo ek waqt tak chalta hai. Is lesson mein woh waqt 10 second hai, second 0 se second 10 tak. Chhuta ping election shuru nahi karta jab tak lease valid hai. Teen chhute ping second 10 se pehle teen election nahi hain. Aap pehle expiry ka intezar karte ho, phir ek election chalate ho. Dono ko ek hi cheez kehna galat design hai.
:::

:::qa
Is lesson mein split brain kya hai?
---
Do leader ek saath likhte hain. Node A ki lease second 10 tak chal rahi ho aur node B bhi update maan le, to baad ka read koi bhi value dikha sakta hai. Aap ek kahani nahi chun sakte. Writers ki ginti 2 ho jati hai. Marammat yeh hai ki purani lease bite, aur us ek election ka winner hi agla writer bane. Overlap ko theek mat samajhna.
:::

:::qa
Renewal election kyun nahi hai?
---
Renewal wahi leader ko aur waqt deti hai. Writer nahi badla, isliye election ki ginti nahi badalti. Is lesson mein second 6 ki renewal us window ko 0 nayi election pe chodti hai. Har renew pe elect karoge to ginti badhegi jabki haq wahi machine ke paas hai. Election tab hoti hai jab lease expire ho, ek expiry pe ek baar, second 10 pe ginti 1.
:::

:::qa
Do lease overlap karen to aap kya karte ho?
---
Aap dono likhai band karte ho. Overlap ka matlab split brain hai, writer 2, chahe dono nodes theek lagen. Koi naya write tab tak nahi chalta jab tak ek hi lease bache. Phir ek election hoti hai aur jeetne wala akela likhta hai. 10 second wala number is overlap ko prove nahi karta. Woh sirf is lesson ka timer hai. Do expiry, bina renewal, do election hoti hain.
:::
