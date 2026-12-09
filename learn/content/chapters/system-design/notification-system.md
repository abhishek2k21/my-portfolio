---
title: "Notification system"
slug: notification-system
section: system-design
description: "Push aur email on hain, SMS off hai, isliye jobs 2 hain, aur ids 7, 8, 7, 9 se unique sends 3 hain."
tags: ["notification", "dedupe", "preference"]
template: concept
code: java
---

## Why it matters

Ek app socho, jaise fee ka reminder. Yeh kisi company ka andar ka system nahi hai. Ek event, fee due, kai sends ban sakta hai, aur ek retry doosri copy bhej sakta hai. Interviewer poochta hai ki doosri copy kaise ruke aur user ke channels kaise manein. Asli job mein push, SMS, aur email ki choice ek shared row mein rehti hai, aur password reset weekly digest se aage hona chahiye. Is lesson mein push on hai, SMS off hai, email on hai, isliye jobs 2 hain. Ids 7, 8, 7, aur 9 mein 7 do baar hai, isliye unique sends 3 hain. Yeh kisi product ka traffic nahi hai.

## Definition

Ek event kai channel jobs ban sakta hai. Preference row batati hai kaun se channels user ne allowed kiye. Har allowed channel ek job hai. Job priority queue mein jaati hai, jahan urgent kaam aage baithta hai. Retry aur provider ka dohra call event id se dedupe hote hain, taaki doosri copy na jaye.

Fee ki parchi socho. Ek hi "fee due" teen raaston se ja sakti hai: phone ka banner, SMS, aur email. User ne SMS band kiya ho to woh raasta band hai. Wahi parchi doosri baar aaye to aap use dobara nahi bhejte.

Chhota example: prefs `{1, 0, 1}` pe `ChannelJobs` 2 print karta hai. Ids `{7, 8, 7, 9}` pe `DedupeSend` 3 print karta hai.

## How it works

### Preference aur jobs

Event "fee due" hai. Woh apne aap teen sends nahi hai. Pehle preference row padho. Is lesson mein push 1 hai, SMS 0 hai, email 1 hai. `ChannelJobs` array `{1, 0, 1}` rakhta hai. `jobs` 0 se shuru hota hai. Loop har value jodta hai. 1, phir 0, phir 1. Yog 2 hai. Print 2 hai. Beech wala 0 SMS ka hai, isliye SMS ki job banti hi nahi.

Yeh choice sirf app process ki memory mein mat rakho. Machine A pe user ne SMS band kiya, aur choice us process ke andar hai. Machine B ko woh choice nahi milti, aur B SMS bhej deti hai. Preference row shared store mein hai, isliye dono machines wahi 1 aur 0 padhti hain. Doosri machine ka wujud yahi reason hai. Row na ho to jobs ka yog har machine pe alag ho sakta hai.

### Priority, limit, aur dedupe

Har job priority queue mein jaati hai. Priority queue ek aisi line hai jiska front urgent kaam ka hai. Password reset abhi chahiye. Weekly digest intezar kar sakta hai. Reset aage baithta hai, digest peeche. Bina is aage-peeche ke dono ek hi line mein hain, aur reset digest ke peeche atak sakta hai. Is file mein queue ka code nahi hai. Rule yahi hai: urgent job pehle nikle.

Rate limit per user hai, taaki ek bug 100 SMS na bhej de. 100 is lesson ki chetavni hai, kisi app ka naapa hua volume nahi. Ek loop preference ko bhool kar SMS pe atak sakta hai. Limit us loop ko kaat ti hai. User ka phone aur provider ka bill dono bachte hain. SMS is lesson mein woh channel hai jisme har message pe paisa hai. Push app ke through jaata hai. Email beech ka hai: SMS se sasta, phir bhi muft nahi. Yeh daam lesson ki tasveer hai, kisi bill ka number nahi.

Provider fail hota hai. Retry backoff ke saath hota hai: agla try turant nahi, thodi wait ke baad, warna girte provider pe aur load jata hai. Retry wahi event dobara bhej sakta hai. Provider ka webhook bhi dohra sakta hai. Webhook woh wapas call hai jis mein provider kehta hai ki send ho gaya, aur woh call do baar aa sakti hai. Dono repeats ka ilaj ek hai: event id. Same id doosri baar unique send nahi badhati.

`DedupeSend` ids `{7, 8, 7, 9}` padhta hai. `seen` ki length 10 hai, kyunki sabse bada id 9 hai aur slot 0 se 9 tak hai. Yeh production wala set nahi hai. `unique` 0 se shuru hota hai. 7 pe `seen[7]` 0 hai, woh 1 hota hai, unique 1. 8 pe unique 2. 7 dubara aata hai, `seen[7]` pehle se 1 hai, body chhoot jaati hai. 9 pe unique 3. Print 3 hai. Chaar arrivals, teen sends. Doosri 7 na retry ho na webhook, count ek hi rehta hai.

:::diagram
title: Ek event allowed channels tak jaata hai
caption: Fee due ek event hai. Preference row channels kaat ti hai, priority queue urgent job aage rakhti hai, aur provider sirf nayi event id bhejta hai.
lane: event | preference | priority queue | provider
:::

| | push | SMS | email |
| --- | --- | --- | --- |
| Kya hai | App ka banner | Phone pe text | Inbox ka letter |
| Speed | App ho to jaldi | Phone pe jaldi | Der se khul sakta hai |
| Cost | Is lesson mein sasta, app ke through | Har message pe paisa | SMS se sasta, phir bhi muft nahi |
| Kab use karo | User ke paas app ho | Push band ho aur phone pe chahiye | Baad mein kholne wala record |
| Common pitfall | App na ho to pohchta nahi | Loop 100 messages bhej sakta hai | Fee due late dikh sakti hai |

Kaun sa chunoon? Teenon mein se woh jo preference row 1 kahe. Is file mein push aur email, SMS nahi, isliye jobs 2. Urgent ho to queue ke aage. Dubara aaye to event id se ek hi send. 2 aur 3 lesson ke prints hain. Prefs ya ids badlo to prints badlenge.

Dobara. `{1, 0, 1}` ka yog 2 hai. `{7, 8, 7, 9}` mein 7 do baar hai, unique 3 hai. Choice process ke andar nahi, row mein hai. Reset digest se aage hai.

## Example

Pehle jobs. Phir dedupe. Guess: 2, phir 3.

```java ChannelJobs.java run
public class ChannelJobs {
    public static void main(String[] args) {
        // push, sms, email: 1 means the user allowed it
        int[] prefs = {1, 0, 1};
        int jobs = 0;
        for (int pref : prefs) jobs += pref;
        System.out.println(jobs);
    }
}
```

**Expected output**

```output
2
```

```java DedupeSend.java run
public class DedupeSend {
    public static void main(String[] args) {
        // event 7 arrives twice and must send once
        int[] ids = {7, 8, 7, 9};
        int[] seen = new int[10];
        int unique = 0;
        for (int id : ids) {
            if (seen[id] == 0) {
                seen[id] = 1;
                unique += 1;
            }
        }
        System.out.println(unique);
    }
}
```

**Expected output**

```output
3
```

`ChannelJobs` ki comment kehti hai ki push, sms, aur email hain, aur 1 ka matlab allowed hai. `prefs` `{1, 0, 1}` hai. `jobs` 0 se shuru hota hai. Loop pehla 1 jodta hai, jobs 1. Phir 0 jodta hai, jobs 1 rehta hai. Phir 1 jodta hai, jobs 2. `println` 2 likhta hai. Beech wala 0 SMS hai. SMS ki job is yog mein nahi hai.

`DedupeSend` ki comment kehti hai ki event 7 do baar aata hai aur ek baar send hona chahiye. `ids` `{7, 8, 7, 9}` hai. `seen` das zeros hai. `unique` 0 hai. 7 pe slot khali hai, unique 1. 8 pe unique 2. Doosra 7 slot bhara paata hai, isliye unique nahi badhta. 9 pe unique 3. `println` 3 likhta hai. Chaar ids, teen sends. `seen` ki length 10 is lesson ke chhote ids ke liye hai.

Khud try karo. SMS bhi on ho to jobs kitne bante? File kya print karti hai?

:::answer
3. Prefs `{1, 1, 1}` ka yog 3 hota. File `{1, 0, 1}` rakhti hai, isliye 2 print hota hai. Beech wala 0 hatao to SMS ki job jud jaati hai. `DedupeSend` phir bhi 3 print karta hai.
:::

## Common mistakes

- User ki choice sirf app process mein rakhna. Doosri machine use nahi dekhegi.
- Event 7 ki doosri arrival ko doosra send kehna. Unique 3 hai, chaar arrivals nahi.
- SMS off hone pe bhi SMS job banana. Beech wala pref 0 hai, jobs 2 hain.
- Password reset ko weekly digest ke peeche chhod dena.
- 100 SMS ko kisi app ka naapa hua volume kehna. Woh loop ki chetavni hai.

## Summary

- **Jobs.** Push on, SMS off, email on, isliye `{1, 0, 1}` ka yog 2 hai.
- **Row.** Preference shared row mein rehti hai, ek process ki memory mein nahi.
- **Queue.** Password reset weekly digest se aage baithta hai, urgent pehle niklata hai.
- **Dedupe.** Ids 7, 8, 7, aur 9 mein 7 do baar hai, unique sends 3 rehte hain.
- **Limit.** Per user limit ek bug ko 100 SMS bhejne se rokne ke liye hai.

Agle chapter mein file storage hai. Notification chhota message hai. Agle chapter mein badi file chunks mein banti hai, metadata database mein rehta hai, aur bytes blob storage mein.

## Practice

1. `ChannelJobs` kya print karta hai, aur 2 kaise banta hai?

:::answer
2. Prefs push 1, SMS 0, email 1 hain. Loop 1, phir 0, phir 1 jodta hai. SMS ka 0 job nahi banata. Yeh shared row ka yog hai, process ki private memory nahi. SMS bhi 1 hota to yog 3 hota. File wahi `{1, 0, 1}` print karti hai.
:::

2. Event 7 do baar aaye to unique 3 kyun rehta hai?

:::answer
Ids 7, 8, 7, aur 9 hain. Pehli 7 `seen` pe 1 likhti hai aur unique 1 karti hai. 8 unique 2 karta hai. Doosri 7 slot ko bhara paati hai, isliye unique nahi badhta. 9 unique 3 karta hai. Retry ho ya webhook, same id doosri copy nahi bhejti. `seen` ki length 10 is lesson ke chhote ids ke liye hai.
:::

## Interview Q&A

:::qa
Jobs 2 kyun hain jab event ek hai?
---
Event "fee due" hai, send nahi. Preference row batati hai kaun se channels allowed hain. `ChannelJobs` `{1, 0, 1}` jodta hai: push on, SMS off, email on. Yog 2 hai, aur program 2 print karta hai. Beech wala 0 SMS ki job nahi banne deta. Yeh row shared store mein honi chahiye. Sirf ek process ki memory ho to doosri machine SMS phir bhej sakti hai. SMS 1 ho jaye to yog 3 ho jaata hai.
:::

:::qa
Unique sends 3 kyun hain?
---
`DedupeSend` ids `{7, 8, 7, 9}` padhta hai. 7 pehli baar unique 1 karta hai, 8 unique 2, doosra 7 `seen` mein pehle se hai isliye count nahi badhta, aur 9 unique 3 karta hai. Print 3 hai. Chaar arrivals mein se ek dohra hai. Retry wahi id dubara la sakta hai, aur provider ka webhook bhi dohra sakta hai. Dono ka ilaj same id hai. `seen` ki length 10 is lesson ke chhote ids ke liye hai, production set nahi.
:::

:::qa
Password reset digest se aage kyun baithta hai?
---
Password reset abhi chahiye. Weekly digest intezar kar sakta hai. Priority queue ka front urgent job ka hai, isliye reset aage baithta hai aur digest peeche rehta hai. Bina is order ke dono ek hi line mein hain, aur reset lambi digest line ke peeche atak sakta hai. Is file mein queue ka loop nahi hai. Rule yahi hai. Rate limit alag hai: woh ek bug ko 100 SMS bhejne se rokne ke liye hai, aur 100 kisi app ka naapa hua volume nahi hai.
:::

:::qa
Preference sirf process mein kyun nahi rakhte?
---
Machine A pe user SMS band kare aur choice us process ki memory mein ho, to machine B use nahi dekhti. B phir SMS bhej deti hai, chahe row 0 kehti ho. Preference shared row hai, isliye har machine wahi `{1, 0, 1}` padhti hai aur `ChannelJobs` 2 print karta hai. Doosri machine ka hona yahi test hai. Event id ka dedupe bhi shared hona chahiye, warna doosri machine doosri 7 ko naya send maan leti hai. Yeh lesson ka rule hai, kisi company ka andar ka system nahi.
:::
