---
title: Schema design
slug: schema-design
section: system-design
description: Pehli row mein code aur long URL hain. Click count us row pe nahi, alag stream mein hai.
tags: [schema, key, row]
template: concept
code: none
---

## Why it matters

Galat row pe extra column har read ko dheema kar deta hai. Interviewer poochta hai primary key kya hai, aur kaun sa likhai us key ke saath nahi hona chahiye. Asli job mein short code ki row sirf redirect ke liye hoti hai. Click count usi row pe ho to har GET ek write ban jaata hai. Yeh lesson assumption hai: redirect ko 1 read chahiye, click count ko 1 alag write. Dono ko ek row pe jodna 2 kaam ek request pe laga deta hai.

## Definition

Schema design yeh faisla hai ki kaun sa fact kis row pe rehta hai, aur kaun si key us row ko dhoondhti hai. Primary key woh column hai jis se ek row seedha milti hai.

Library card socho. Card number se slip milti hai. Kitni baar padha gaya, yeh alag daftar hai. Use card ke peeche mat likho, warna har padhne wala card ko dobara likhta hai.

Chhota example: code aur long URL ek row. Click count doosri stream. Redirect 1 read hai, count ke saath 2 kaam.

## How it works

### Garam row chhoti rakho

Redirect ka kaam code se long URL nikalna hai. Primary key code hai. Row mein long URL hai. User id, campaign, aur click count is row pe nahi hain. Woh columns har read ko mota karte hain, aur click count har GET pe update mangta hai. Lock us row pe lagta hai. Agle reader wait karta hai. Is lesson mein bina count ke request 1 read hai. Count usi request pe ho to 1 read aur 1 write, yaani 2 kaam. `2` ko time mat samjho. Yeh kaam ki ginti hai.

Alag stream mein click event bhejo: code aur ek increment. Woh stream der se count bana sakti hai. Redirect uska wait nahi karta. Dashboard 1 minute purana chal sakta hai. Redirect nahi chal sakta purana lock ke saath.

### Key aur doosri table

Agar user ki apni links chahiye, doosri table rakho: user id aur code. Redirect wali row ko user se mat jodo. Warna har public GET us join ko chhuyega, jabki click karne wale ko user ka naam nahi chahiye. Index us doosri table pe user id ka hai. Pehli table ka index code hai, jo primary key hi hai.

Badi column, jaise poora header dump, is row pe mat rakho. Use blob store ka pointer do, agar kabhi chahiye. Lesson yahan pointer nahi ginata. Woh sirf yeh kehta hai ki garam path chhota rahe.

Dobara padho. Code key hai. URL value hai. Count event hai. User doosri table hai. Char cheezein, char jagah. Ek jagah pe do kaam rakhoge to GET aur write ek lock pe milenge. 1000 clicks, 1000 extra writes, yeh tab hai jab count row pe ho. Alag stream pe wahi 1000 events hain, lekin redirect unka wait nahi karta. Dashboard der se theek hai. Redirect der se galat hai, kyunki user ko URL chahiye, count nahi.

| | redirect row | click stream |
| --- | --- | --- |
| Kya hai | code aur long URL | code aur increment |
| Syntax | primary key code | append ek event |
| Kab use karo | GET jo 302 deta hai | dashboard jo baad mein gine |
| Speed ya memory | 1 read, chhoti row | 1 alag write, redirect ke bahar |
| Common pitfall | count isi row pe | event ko redirect ka wait bana dena |

Jo column har request pe nahi chahiye, woh garam row pe nahi rehta. Count, naam, aur campaign teeno dashboard ke hain. Redirect ko sirf URL chahiye. Is rule ko pehle lagao, index baad mein. Index moti row ko tez nahi karta. Woh sirf dhoondna sasta karta hai. Pehle column hatao, phir socho ki machine badhani hai ya nahi. Garam path chhota rahe to index baad mein sasta padta hai.

Kaun sa chunoon? Public redirect pe chhoti row. Count alag. User ki list alag table. Teenon ko ek row pe rakhna har click ko bhaari banata hai.

Agar row 200 bytes hai aur aap 80 byte ka count aur naam jod do, garam read 280 bytes ho jaati hai. Yeh size assumption hai. 1000 redirects pe extra 80000 bytes usi path pe hain jo pehle sirf URL ke liye tha. Ilaj column hatana hai, machine badhana nahi.


## Example

Ek redirect, do designs. Pehla sirf code aur URL. Doosra wahi row pe click count.

Pehle design: 1 read. Doosra: 1 read aur 1 write, ginti 2. User ne sirf redirect dekha. Doosra design use likhne ka wait de deta hai. 1000 aise clicks pe 1000 extra writes hain, lesson assumption. Yeh database ka benchmark nahi hai.

Khud try karo. 500 clicks isi galat row pe hon to extra writes kitni hain?

:::answer
500. Har click ek write hai jab count usi row pe ho. Alag stream pe redirect phir bhi 1 read rehta hai. 500 us stream ka kaam hai, garam path ka nahi.
:::


## Common mistakes

- Click count ko redirect ki row pe rakhna.
- Har public GET pe user ki table join karna.
- 2 ko milliseconds kehna. Woh kaam ki ginti hai.
- Dashboard ko redirect jaisa tazaa maangna.
- Badi dump column garam row pe chipka dena.
- Primary key ke alawa code ko dubara index karna, bina sawal ke.

## Summary

- **Key.** Code primary key hai. Usse long URL seedha milta hai.
- **Row.** Pehli row mein code aur URL hain, count nahi.
- **Do kaam.** Count usi row pe ho to har click 1 read aur 1 write hai.
- **Stream.** Count alag event hai. Redirect uska wait nahi karta.
- **Alag table.** User ki links doosri table mein hain, public GET unhe nahi chhuta.

## Practice

1. Galat row pe 500 clicks kitni extra writes hain?

:::answer
500. Har click count update karta hai. Alag stream pe yeh 500 redirect ke read path pe nahi hote. Redirect 1 read rehta hai.
:::


2. User id redirect row pe kyun nahi?

:::answer
Public click ko user ka naam nahi chahiye. Join har GET ko mota karta hai. User ki list alag table hai, user id pe. Redirect sirf code se URL nikalta hai.
:::


## Interview Q&A

:::qa
Garam row chhoti kyun honi chahiye?
---
Redirect har click pe padhi jaati hai. Extra column aur extra write usi path pe lagte hain. Is lesson mein bina count ke 1 read hai. Count usi row pe ho to 1 read aur 1 write, ginti 2. Yeh milliseconds nahi hain. Yeh kaam ki ginti hai. 1000 clicks pe 1000 extra writes hain, assumption ke taur pe.
:::


:::qa
Click count kahan rehna chahiye?
---
Alag stream mein, code aur increment. Dashboard baad mein gine. Woh 1 minute purana chal sakta hai. Redirect nahi chal sakta ek lock ke peeche. Event ko redirect ka wait mat banao. GET 302 tab tak de jab row mein URL ho, count ka update ho ya na ho.
:::


:::qa
Doosri table kab chahiye?
---
Jab user apni links dekhe. Key user id hai, value code hai. Public GET is table ko nahi chhuta. Use redirect row mein user id rakhoge to har click join karega. Woh kaam screen ke liye hai, redirect ke liye nahi.
:::


:::qa
200 aur 280 bytes kya kehte hain?
---
Lesson assumption hai: chhoti row 200 bytes, extra naam aur count 80, jod 280. 1000 redirects pe 80000 extra bytes usi path pe. Yeh disk benchmark nahi. Inputs badlo to extra bytes badlenge. Point yeh hai ki column hatana machine badhane se pehle aata hai.
:::

