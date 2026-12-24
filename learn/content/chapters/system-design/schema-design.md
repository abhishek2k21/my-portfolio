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

Galat row pe extra column rakhne se har read dheema ho jaata hai. Interviewer poochta hai ki primary key kya hogi, aur kaun sa write us key ke saath nahi hona chahiye. Asli system mein iski sabse aam misaal ek URL shortener ki short-code row hai, jo sirf redirect serve karne ke liye hoti hai. Agar aap click count bhi usi row pe rakh doge, to har `GET` redirect ek database write ban jaayega. Is lesson ke model mein redirect ko 1 read chahiye aur click count ko 1 alag write—dono ko ek hi row pe rakhne se har request pe 2 kaam aa jaate hain.

## Definition

Schema design yeh faisla hai ki kaun sa fact kis row pe rahega, aur kaun si key us row ko seedha dhoondhegi. **Primary key** woh column hai jo kisi ek row ko bina bhatke seedha locate karta hai.

Is lesson ki pehli row mein sirf short code aur long URL rehte hain, aur `code` primary key hai. Click count us row pe nahi rehta; woh ek alag event stream mein jaata hai, jahan har click ek naya event append karta hai na ki usi row ko update karta hai.

Hisaab bilkul seedha hai: akela redirect 1 read hai, jabki usi request pe count update karne se 1 read aur 1 write—yaani kul 2 kaam—ho jaate hain. Yeh `2` milliseconds nahi, balki kaam ki ginti hai. User ne sirf redirect maanga tha, par doosra design use write lock ke peeche wait karwata hai.

## How it works

### Hot row ko chhota rakho

Redirect ka kaam sirf itna hai ki code ko long URL mein badle. Jab `code` primary key hai, to row mein sirf long URL hona chahiye. User ID, campaign name, aur click count jaise columns is row pe nahi hone chahiye kyunki yeh har read ko bhaari banate hain. Isse bhi bura yeh hai ki har `GET` pe click count update karne se row pe lock lag jaata hai, aur agle readers ko wait karna padta hai.

Is lesson ke hisaab se bina counter wali request 1 read hai, jabki usi row pe count rakhne se 1 read aur 1 write—matlab 2 kaam—hote hain (yeh time nahi, kaam ki ginti hai). 1,000 clicks par inline counter 1,000 extra writes karwata hai. Alag stream pe wahi 1,000 events record hote hain, par redirect unka wait kiye bina nikal jaata hai.

Isliye click event (sirf code aur ek increment) ko alag stream mein bhejo taaki analytics pipeline baad mein count jod sake. Dashboard 1 minute purana chal sakta hai, par redirect row lock ke peeche nahi ruk sakta. User ko destination URL chahiye, count nahi—isliye row se URL milte hi turant `GET 302` bhej do, chahe counter update hua ho ya na hua ho.

### Key aur doosri table

Jab kisi user ko apne banaye hue links dekhne hon, to `user_id` aur `code` ko ek doosri table mein rakho—user ko redirect wali row pe join mat karo. Warna har public `GET` redirect ko woh join jhelna padega, jabki link click karne wale ko creator ke naam se koi matlab nahi hota. Doosri table pe index `user_id` hoga, aur pehli table pe `code` pehle se primary key ke roop mein indexed hai.

Isi tarah, full header dump jaise bade columns ko bhi is hot row pe mat rakho; zaroorat ho to blob store ka pointer rakh lo. Is lesson mein hum us pointer lookup ko nahi gin rahe—asli point bas itna hai ki hot path chhota rahe.

Seedhi baat yeh hai: code key hai, URL value hai, click count ek event hai, aur user ke links ki list ek doosri table hai. Chaar alag kaamon ko chaar alag jagah rakhne se `GET` reads aur counter writes ek hi lock pe nahi takraate. Dashboard thoda late update ho to chalega, par redirect late nahi hona chahiye.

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
