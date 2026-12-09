---
title: Schema design
slug: schema-design
section: system-design
description: Pehli row mein code aur long URL hain, aur click count us row pe nahi, alag stream mein hai.
tags: [schema, key, row]
template: concept
code: none
---

## Why it matters

Galat row pe extra column har read ko dheema kar deta hai. Interviewer poochta hai primary key kya hai. Aur kaun sa likhai us key ke saath nahi hona chahiye. Asli job mein short code ki row sirf redirect ke liye hoti hai. Click count usi row pe ho to har GET ek write ban jaata hai. Yeh lesson assumption hai. Redirect ko 1 read chahiye. Click count ko 1 alag write chahiye. Dono ko ek row pe jodna 2 kaam ek request pe laga deta hai.

## Definition

Schema design yeh faisla hai ki kaun sa fact kis row pe rehta hai, aur kaun si key us row ko dhoondhti hai. Primary key woh column hai jis se ek row seedha milti hai.

Is lesson ki pehli row mein code aur long URL hain. Primary key code hai. Click count us row pe nahi hai. Woh alag stream mein hai. Stream ka matlab ek ke baad ek event hai, isi row ka update nahi.

Chhota hisaab yeh hai. Redirect 1 read hai. Count usi request pe ho to 1 read aur 1 write hain. Ginti 2 hai. Yeh milliseconds nahi hain. Yeh kaam ki ginti hai. User ne sirf redirect maanga. Doosra design use likhne ka wait de deta hai.

## How it works

### Garam row chhoti rakho

Redirect ka kaam code se long URL nikalna hai. Primary key code hai. Row mein long URL hai. User id, campaign, aur click count is row pe nahi hain. Woh columns har read ko mota karte hain. Click count har GET pe update maangta hai. Lock us row pe lagta hai. Agle reader wait karta hai.

Is lesson mein bina count ke request 1 read hai. Count usi request pe ho to 1 read aur 1 write. Yaani 2 kaam. `2` ko time mat samjho. Yeh kaam ki ginti hai. 1000 clicks, 1000 extra writes, yeh tab hai jab count row pe ho. Alag stream pe wahi 1000 events hain. Redirect unka wait nahi karta.

Alag stream mein click event bhejo. Code aur ek increment. Woh stream der se count bana sakti hai. Dashboard 1 minute purana chal sakta hai. Redirect nahi chal sakta purane lock ke saath. User ko URL chahiye. Count nahi. GET 302 tab tak de jab row mein URL ho. Count ka update ho ya na ho.

### Key aur doosri table

Agar user ki apni links chahiye, doosri table rakho. User id aur code. Redirect wali row ko user se mat jodo. Warna har public GET us join ko chhuyega. Click karne wale ko user ka naam nahi chahiye. Index us doosri table pe user id ka hai. Pehli table ka index code hai. Woh primary key hi hai.

Badi column, jaise poora header dump, is row pe mat rakho. Use blob store ka pointer do, agar kabhi chahiye. Lesson yahan pointer nahi ginata. Woh sirf yeh kehta hai ki garam path chhota rahe.

Dobara padho. Code key hai. URL value hai. Count event hai. User doosri table hai. Char cheezein, char jagah. Ek jagah pe do kaam rakhoge to GET aur write ek lock pe milenge. Dashboard der se theek hai. Redirect der se galat hai.

| | redirect row | click stream |
| --- | --- | --- |
| Kya hai | code aur long URL | code aur increment |
| Syntax | primary key code | append ek event |
| Kab use karo | GET jo 302 deta hai | dashboard jo baad mein gine |
| Speed ya memory | 1 read, chhoti row | 1 alag write, redirect ke bahar |
| Common pitfall | count isi row pe | event ko redirect ka wait bana dena |

Jo column har request pe nahi chahiye, woh garam row pe nahi rehta. Count, naam, aur campaign teeno dashboard ke hain. Redirect ko sirf URL chahiye. Is rule ko pehle lagao. Index baad mein. Index moti row ko tez nahi karta. Woh sirf dhoondna sasta karta hai. Pehle column hatao. Phir faisla karo ki machine badhani hai ya nahi. Garam path chhota rahe to index baad mein sasta padta hai.

Kaun sa chunoon? Public redirect pe chhoti row. Count alag. User ki list alag table. Teenon ko ek row pe rakhna har click ko bhaari banata hai.

Agar row 200 bytes hai aur aap 80 byte ka count aur naam jod do, garam read 280 bytes ho jaati hai. Yeh size assumption hai. 1000 redirects pe extra 80000 bytes usi path pe hain jo pehle sirf URL ke liye tha. 1000 guna 80 hai 80000. Ilaj column hatana hai. Machine badhana nahi. Inputs badlo to extra bytes badlenge.

## Example

Ek redirect, do designs. Pehla sirf code aur URL. Doosra wahi row pe click count.

Pehle design: 1 read. Doosra: 1 read aur 1 write, ginti 2. User ne sirf redirect dekha. Doosra design use likhne ka wait de deta hai. 1000 aise clicks pe 1000 extra writes hain. Yeh lesson assumption hai. Yeh database ka benchmark nahi hai. GET 302 pehli row se aata hai. Count ki stream baad mein ginti hai. Dashboard 1 minute purana chal sakta hai.

500 clicks isi galat row pe hon to har click ek extra write hai. Alag stream pe redirect phir bhi 1 read rehta hai. 500 us stream ka kaam hai. Garam path ka nahi. 200 byte ki row 80 byte badhne pe 280 ho jaati hai. 1000 redirects pe 80000 extra bytes usi path pe hain.

Khud try karo. 500 clicks isi galat row pe hon to extra writes kitni hain?

:::answer
500. Har click ek write hai jab count usi row pe ho. Alag stream pe redirect phir bhi 1 read rehta hai. 500 us stream ka kaam hai, garam path ka nahi.
:::

## Common mistakes

- Click count ko redirect ki row pe rakhna. Har GET ek write ban jaata hai. Ginti 2 ho jaati hai.
- Har public GET pe user ki table join karna. Click karne wale ko naam nahi chahiye.
- 2 ko milliseconds kehna. Woh kaam ki ginti hai. 1 read aur 1 write.
- Dashboard ko redirect jaisa tazaa maangna. 1 minute purana dashboard chal sakta hai. Redirect nahi.
- Badi dump column garam row pe chipka dena. 80 extra bytes 200 ko 280 bana dete hain.
- Primary key ke alawa code ko dubara index karna, bina sawal ke. Code pehle se key hai.

## Summary

- Code primary key hai. Usse long URL seedha milta hai. Pehli row mein code aur URL hain.
- Click count us row pe nahi hai. Count usi row pe ho to har click 1 read aur 1 write hai. Ginti 2 hai.
- Count alag event hai. 1000 clicks pe 1000 extra writes tab hoti hain jab count row pe ho. Redirect unka wait nahi karta.
- User ki links doosri table mein hain. Public GET unhe nahi chhuta. Join har click ko mota karta hai.
- Chhoti row 200 bytes hai. 80 aur jodne pe 280 hoti hai. 1000 redirects pe 80000 extra bytes usi path pe hain.

Agla chapter chhote code ki lambai aur redirect ke hops nikalega. Row ka shape wahi rahega. Code aur long URL.

## Practice

1. Galat row pe 500 clicks kitni extra writes hain?

:::answer
500. Har click count update karta hai. Alag stream pe yeh 500 redirect ke read path pe nahi hote. Redirect 1 read rehta hai. 500 stream ka kaam hai.
:::

2. User id redirect row pe kyun nahi?

:::answer
Public click ko user ka naam nahi chahiye. Join har GET ko mota karta hai. User ki list alag table hai, user id pe. Redirect sirf code se URL nikalta hai. GET 302 usi chhoti row se aata hai.
:::

## Interview Q&A

:::qa
Garam row chhoti kyun honi chahiye?
---
Redirect har click pe padhi jaati hai. Extra column aur extra write usi path pe lagte hain. Is lesson mein bina count ke 1 read hai. Count usi row pe ho to 1 read aur 1 write, ginti 2. Yeh milliseconds nahi hain. Yeh kaam ki ginti hai. 1000 clicks pe 1000 extra writes hain, assumption ke taur pe. Lock agle reader ko rukwa deta hai.
:::

:::qa
Click count kahan rehna chahiye?
---
Alag stream mein, code aur increment. Dashboard baad mein gine. Woh 1 minute purana chal sakta hai. Redirect nahi chal sakta ek lock ke peeche. Event ko redirect ka wait mat banao. GET 302 tab tak de jab row mein URL ho, count ka update ho ya na ho. User ko URL chahiye, count nahi.
:::

:::qa
Doosri table kab chahiye?
---
Jab user apni links dekhe. Key user id hai. Value code hai. Public GET is table ko nahi chhuta. Use redirect row mein user id rakhoge to har click join karega. Woh kaam screen ke liye hai, redirect ke liye nahi. Pehli table ka index code hai, jo primary key hi hai.
:::

:::qa
200 aur 280 bytes kya kehte hain?
---
Lesson assumption hai. Chhoti row 200 bytes hai. Extra naam aur count 80 hain. Jod 280 hai. 1000 redirects pe 80000 extra bytes usi path pe hain. 1000 guna 80 hai 80000. Yeh disk benchmark nahi. Inputs badlo to extra bytes badlenge. Point yeh hai ki column hatana machine badhane se pehle aata hai.
:::
