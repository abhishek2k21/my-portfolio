---
title: Chat
slug: chat
section: system-design
description: Chhote group mein 8 members ke liye 8 copies store hoti hain. Bada room message ek baar likh kar pull karwata hai.
tags: [chat, fanout, pull]
template: concept
code: java
---

## Why it matters

Chhote group mein har member ke paas message ki apni stored copy ho sakti hai. Bada room yeh nahi kar sakta, kyunki likhai members ke saath badhti hai. Interviewer yeh poochta hai ki copy likhte waqt banti hai ya padhte waqt. Asli job mein chhoti list pe inbox jaldi khulta hai, aur bade room pe ek hi body store hoti hai. Yeh lesson assumption hai: 8 members ka group 8 print karta hai, aur bada room 1 print karta hai. Yeh kisi chat company ka andar ka group size nahi hai. Aap 8 ko input ki tarah padho.

## Definition

Fanout on write har member ke inbox mein message ki ek stored copy rakhta hai. Pull message ko ek baar rakhta hai, aur har member room khol kar padhta hai. Read receipt alag likhai hai. Woh body ki extra copy nahi hai, aur woh 8 ya 1 ke andar nahi ginti.

Chhota example: 8 members, 8 stored copies. Bada room, 1 stored body. Group 5 ho to copies 5 hoti hain. Room phir bhi 1 rehta hai.

## How it works

### Chhota group

`FanoutWrites` members ko 8 rakhta hai aur 8 print karta hai. Har member ke paas stored copy hai. Inbox kholna apni copy ki read hai. Likhai ne kharcha pehle de diya. Is lesson ka group 8 hai. Group 5 hota to print 5 hoti, agar aap input badalte. 8 ko product ki limit mat maan na.

Read sasti hai kyunki copy pehle se aapki jagah pe hai. Mehnat likhai pe hai. Members badhen to copies badhti hain. Isliye yeh shape tab theek hai jab list chhoti ho. Badi list pe yahi shape likhai ko phula deti hai. 8 copies ka matlab 8 bodies hai, 8 log nahi jinhe kisi company ne naapa ho.

### Bada room

`PullReads` 1 print karta hai. Body ek baar store hoti hai. Members pull karte hain. Pull ka matlab hai room khol kar wahi ek copy padhna. Likhai room ke size ke saath nahi badhti. Har open ek read karti hai. Aap yeh tab chuno jab har member ki copy likhai ko badi list se guna kar de. Lesson us list ka size 8 se aage naam nahi deta. Woh sirf contrast hai.

Pull ka nuksan yeh hai ki padhne wala kaam khud karta hai. Fanout ka nuksan yeh hai ki bhejne wala kaam sabke liye karta hai. Dono message ko store karte hain. Farq copies ki ginti ka hai: 8 ya 1.

### Receipt alag hai

Receipt yeh likhti hai ki member M ne message X dekh liya. Yeh doosri likhai hai. Aap use message ki likhai ke andar chhupao to writes ka estimate galat ho jaata hai. Aath members receipt bhej sakte hain, aur woh aath extra bodies nahi hain. Body ki ginti 8 ya 1 rehti hai. Receipt uske bagal mein hai, andar nahi.

Online push bhi storage ki ginti nahi hai. Aap inbox likhne ke baad ek signal bhej sakte ho. Stored copies phir bhi 8 rehti hain, chhote group mein. Signal ko 8 mein mat jodo. Bade room mein signal 1 ko 2 nahi banata.

### Bytes

Body ka storage copies guna body hai. Program copy ki ginti print karte hain, 8 aur 1, byte total nahi. Aap baad mein body ka size assume karo to group ke liye 8 se guna karo aur room ke liye 1 se. Woh size aapki assumption hogi. Program ne use nahi naapa. Kisi company ke message size se mat jodo.

:::diagram
title: Eight inboxes or one room copy
caption: A small group writes one stored copy into each member inbox. A large room writes the message once, and each member pulls that same copy.
lane: sender | eight inboxes | one room copy
:::

| | chhota group | bada room |
| --- | --- | --- |
| Kya hai | Har member ki ek stored copy | Ek stored message, members pull karte hain |
| Syntax | writes member count ke barabar, yahan 8 | body ke liye ek write |
| Kab use karo | List chhoti ho aur inbox read sasti chahiye | Room bada ho aur copy per member likhai ko phula de |
| Speed ya memory | Is lesson mein body ki 8 copies | Body ki 1 copy, har open ek read |
| Common pitfall | Isi shape ko bahut bade room pe lagana | Read receipt ko us 1 write ke andar chhupa dena |

Kaun sa chunein? Chhoti list pe fanout, kyunki read sasti hai aur likhai 8 hai. Bade room pe pull, kyunki likhai 1 rehti hai aur har open ek read hai. Receipt teesri ginti hai. 5 members pe copies 5 hoti hain.

## Example

Pehle chhota group. Members 8 hain, print 8 hai. Ek message, aath stored copies.

```java FanoutWrites.java run
public class FanoutWrites {
    public static void main(String[] args) {
        // a group of 8 gets one stored copy each
        int members = 8;
        System.out.println(members);
    }
}
```

**Expected output**

```output
8
```

Ab bada room. Message ek baar store hota hai. Print 1 hai.

```java PullReads.java run
public class PullReads {
    public static void main(String[] args) {
        // a large room stores the message once
        int writes = 1;
        System.out.println(writes);
    }
}
```

**Expected output**

```output
1
```

8 ka matlab aath bodies hain. 1 ka matlab room ki body ek hai. Receipt aati hai to woh nayi row hai. Use 1 mein jod kar 2 mat banao, aur use 8 mein jod kar 9 mat banao. Dono programs message ki storage gin rahe hain, receipt nahi. Push signal bhi is ginti mein nahi aata.

Khud try karo. Fanout group 5 ho to kitni stored copies hain?

:::answer
5. Program 8 print karta hai kyunki is lesson ke members 8 hain. Naya group naya input hai. Room phir bhi 1 hi body rakhta hai. Receipt us 5 ke andar nahi aati.
:::

## Common mistakes

- 8 ko kisi chat company ka group limit keh dena.
- Bade room pe bhi har member ki copy likh dena, phir likhai ke size pe hairaan hona.
- Read receipt ko message ki body ki likhai mein chhupa dena.
- Pull ke 1 ko is baat ka proof maan lena ki read muft hai. Open pe read hoti hai.
- Push signal ko stored copies mein jod dena.
- Kisi product ka andar ka storage claim kar dena. Yeh lesson ka model hai.

## Summary

- **Fanout.** 8 members ke group mein ek message ki 8 stored copies hoti hain.
- **Pull.** Bada room body ek baar rakhta hai, aur members use khol kar padhte hain.
- **Receipt.** Dekha gaya, yeh alag likhai hai. Yeh 8 ya 1 ke andar nahi ginti.
- **Bytes.** Program copy ki ginti deta hai. Body ka size aap baad mein guna karte ho.
- **Input.** Group 5 ho to copies 5 hain. Page ka 8 us input pe galat hai.

## Practice

1. Fanout group mein 5 members hon to kitni stored copies hain?

:::answer
5. Ek member, ek copy. Is page ka program 8 print karta hai kyunki members 8 set hain. 5 naya input hai. Room ka pull is hisaab se nahi badalta. Woh 1 rehta hai.
:::

2. Kya read receipt `PullReads` ko 1 se 2 kar deti hai?

:::answer
Nahi. Receipt alag likhai hai. Message ki body phir bhi ek baar store hai. Receipt ki row us 1 ke andar nahi hai. Aap use alag se gino. 8 wale fanout mein bhi receipt bodies ki ginti nahi badalti.
:::

## Interview Q&A

:::qa
Chhote group aur bade room ki storage mein kya farq hai?
---
Chhote group mein fanout har member ke liye ek copy likhta hai. Fanout on write ka matlab har inbox mein ek stored copy hai. Is lesson mein members 8 hain, isliye print 8 hai. Bada room message ek baar rakhta hai aur members pull karte hain, isliye print 1 hai. Pull ka matlab wahi ek copy khol kar padhna hai. Likhai pehle shape mein members ke saath badhti hai. Doosri shape mein likhai 1 rehti hai aur padhai har open pe hoti hai. Yeh kisi company ka group size nahi hai.
:::

:::qa
Read receipt message ki likhai ka hissa kyun nahi hai?
---
Receipt yeh fact hai ki member ne message dekha. Body ka text nahi hai. Use 8 copies mein jodoge to aap bodies aur receipts ko ek kar doge. Use 1 mein jodoge to room ki body do ho jayegi, jo galat hai. Alag likhai alag estimate maangti hai. Is lesson ke programs sirf body ki copies print karte hain. Push signal bhi is ginti mein nahi aata.
:::

:::qa
8 aur 1 ko aap kaise bolo ge?
---
Pehle bolo ki yeh lesson assumption hai. Group ke members 8 hain, har ek ki ek stored copy, print 8. Room ek baar likhta hai, print 1. Agar sunne wala group 5 kare, 8 mat dohrao. Copies 5 hain. Room 1 rehta hai. In numbers ko kisi chat product ke measured internals mat kehna. Receipt ko in dono mein se kisi mein mat jodo.
:::

:::qa
Fanout hamesha tez kyun nahi hota?
---
Fanout read ko sasta karta hai kyunki copy inbox mein pehle se hai. Likhai mehngi hoti hai jab members badhte hain. Is lesson mein woh kharcha 8 copies hai. Badi list pe wahi kharcha phool jaata hai, isliye room pull karta hai aur likhai 1 rakhta hai. Tez ka matlab poochho: likhai tez chahiye ya padhai. Dono ek saath is contrast mein nahi milte.
:::
