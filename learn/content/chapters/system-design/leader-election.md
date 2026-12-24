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

Jab teen replicas ek hi register maintain karti hain aur do nodes ek saath write kar dein, to agla read kisi bhi ek value ko wapas de sakta hai — aap nahi bata sakte ki kaunsa write jeeta. Real systems mein conflicting history rokne ke liye ek waqt pe ek hi writer hona zaroori hai, isliye interviewer poochta hai ki write authority kaise enforce hoti hai. Is lesson mein ek leader likhta hai, baaki padhte hain, aur 10 second ki lease ek baar expire hone par sirf ek election hota hai.

## Definition

**Leader election** woh process hai jisme cluster ek machine ko writes coordinate karne ke liye chunta hai aur baaki machines readers ki tarah follow karti hain.

**Lease** us write authority pe ek time-bound timer hai: agar timer bina renew hue khatam ho jaaye, to leader likhne ka haq kho deta hai aur naya election hota hai. Agar kabhi do nodes ek saath write kar dein, to usse **split brain** kehte hain.

Concrete numbers se dekho: 10-second ki lease mein normal renewal par election count `0` rehta hai, ek baar lease expire hone par `1` election hota hai, aur do concurrent writers hone par split-brain writer count `2` ho jaata hai.

## How it works

### Lease aur renewal

Cluster leader ko ek fixed expiry wali lease deta hai (is lesson mein 10 seconds). Jab tak lease valid hai, sirf wahi node likh sakti hai; baaki nodes lease check karti hain, apna naam na dekh kar writes rok deti hain, aur chahein to apni copy se thodi stale reads serve karti rehti hain.

10 seconds khatam hone se pehle active leader lease renew kar leta hai taaki write authority bani rahe. Renewal koi election nahi hai — har renewal ko election ginne se count badhta rahega jabki leader kabhi badla hi nahi. Hamare baseline mein kaam chalte rehne par renewals election count ko `0` pe rakhte hain.

### Ek expiry, ek election

Agar leader crash ho jaaye ya renew karna band kar de, to lease 10 seconds pe expire ho jaati hai aur cluster ek election chalata hai. Ek node jeetti hai, nayi lease leti hai, aur election count `1` ho jaata hai — yaani ek expiry pe ek election. Chalti lease ke beech koi heartbeat late aaye to uspe kabhi election mat chalao.

Yaad rakho ki **heartbeat** sirf ek liveness ping hai jo batata hai ki node ne jawab diya, jabki **lease** ek specific waqt tak likhne ka haq hai. Ek miss hua ping slow network ki wajah se bhi ho sakta hai; har missed ping pe elect karne se purani lease ke zinda rehte hi do nodes khud ko leader maan sakti hain.

### Split brain

**Split brain** tab hota hai jab do leaders ek saath write karne lagte hain — jaise node A ki lease second 10 tak valid hai, par node B bina intezar kiye pehle hi write shuru kar de. Dono updates accept ho jaati hain, baad ke reads alag values dikha sakte hain, aur system ek single history kho deta hai (writer count = `2`). Iska seedha ilaj hai: purani lease poori tarah expire hone tak koi nahi likhega, aur us ek election ka winner hi agli lease lega. Agar do leases time pe overlap kar gayin, to protocol pehle hi fail ho chuka hai, chahe dono nodes healthy dikh rahi hon.

:::diagram
title: One lease and one writer
caption: Writer lease pakde hue hai aur sirf wahi likhta hai. Lease khatam hote hi readers ek election chalate hain, usse pehle koi naya writer nahi banta.
lane: writer | lease | readers
:::

Jab ek writer aur kai readers chahiye hon to lease chuno: heartbeats khamoshi pakadte hain, aur election hamesha lease expiry ka intezar karti hai taaki do writers kabhi overlap na hon. Yahan `10` seconds, `1` expiry, aur `1` election lesson assumptions hain, kisi specific product ka timer nahi — lease duration badlo to failover window bhi badal jaayegi.

Dobara yaad rakho: ek leader likhta hai, followers padhte hain, renewal election nahi hai, ek expiry pe ek election hota hai, aur overlapping leases split brain banati hain jahan dono writes pe bharosa karna khatarnak hai.

| | lease | heartbeat | split brain |
| --- | --- | --- | --- |
| Kya hai | Likhne ka haq, ek waqt tak | Ping, node ne jawab diya | Do nodes dono likh rahe hain |
| Lesson ginti | Ek expiry, phir ek election | Chhuta ping abhi election nahi | Do writer, do kahani |
| Kab use karo | Jab ek writer chahiye | Jab khamoshi dekhni ho | Kabhi jaan kar nahi |
| Kya intezar | Expiry ka waqt | Election se pehle lease khatam ho | Do lease ka overlap |
| Common pitfall | Renew karna bhoolna | Lease zinda ho tab elect karna | Dono likhai maan lena |

Hamesha write authority ke liye lease aur liveness monitoring ke liye heartbeat saath rakho, aur single election se pehle lease expiry ka intezar karo — overlapping leases ko kabhi successful failover mat samajhna.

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
