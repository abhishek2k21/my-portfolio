---
title: "TCP aur UDP"
slug: tcp-vs-udp
section: cs-fundamentals
description: "TCP teen steps: SYN, SYN-ACK, ACK. UDP bhejta hai aur ack ka wait nahi karta. Ek datagram is kahani mein lost rehta hai."
tags: [tcp, udp, handshake, datagram]
---

## Introduction

TCP ka matlab Transmission Control Protocol hai. Yeh connection banata hai, phir bytes order mein pahunchane ki koshish karta hai. Handshake teen messages hain: client SYN, server SYN-ACK, client ACK. SYN ka matlab synchronize, naye sequence number ki shuruaat. ACK ka matlab acknowledgement, mujhe yeh number tak mil gaya. Is program ke sequence numbers 100 aur 500 lesson ke hain. Yeh kisi capture ka packet nahi hai. Socket nahi khulta. Comment concept-model hai.

UDP ka matlab User Datagram Protocol hai. Datagram ek chhota packet hai jo akela jaata hai. UDP connection nahi banata aur ack ka wait nahi karta. Agar datagram lost ho, sender is kahani mein retry nahi karta. Doosra program yahi print karta hai. WhatsApp jaisa system ek lambi file ko handshake ke baad rakh sakta hai aur ek chhoti live line ko bina wait ke. Yeh unka protocol nahi hai. Hum unka server nahi chhu rahe.

## 1. Teen steps

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Teen steps
subtitle: Jaise WhatsApp SYN se ACK tak connection establish karke dikhaye
nodes: Syn | SynAck | Ack
captions: seq 100 | ack 101 | ack 501
pill: ok | focus
step: 1. Syn | Syn client seq=100 bhejta hai. | focus: 0
step: 2. SynAck | SynAck server seq=500 aur ack=101 deta hai. | focus: 1
step: 3. Ack | Ack client ack=501 bhejta hai, phir connection established. | focus: 2
:::

### 1.1 Handshake

:::steps
title: Handshake
subtitle: Jaise WhatsApp aur Handshake
nodes: Syn | SynAck | Ack
captions: seq 100 | ack 101 | ack 501
pill: ok | focus
step: 1. Syn | Syn client seq=100 bhejta hai. | focus: 0
step: 2. SynAck | SynAck server seq=500 aur ack=101 deta hai. | focus: 1
step: 3. Ack | Ack client ack=501 bhejta hai, phir connection established. | focus: 2
:::

TcpHandshakeDemo char line hai. client SYN seq=100. server SYN-ACK seq=500 ack=101. client ACK ack=501. connection established. ack=101 isliye hai kyunki client ka agla expected byte 100 ke baad 101 hai. ack=501 server ke 500 ke baad hai. Yahi sequence ka chhota hisaab hai. Asli TCP options, window, aur checksum yahan nahi hain. Interview mein teen naam bolo, phir yahi numbers. Capture ka dump mat gadhna.

Connection established ka matlab ab dono data bhej sakte hain. Handshake khud data nahi hai. Menu ka GET is program mein nahi hai. Woh HTTP chapter mein tha, aur URL chapter mein phir aayega. Yahan sirf teen steps ka sawal hai. Agar teesra ACK lost ho, connection adhura rehta hai. Hamne loss is print mein nahi dikhaya. UDP wale program mein loss hai. Dono ko ek kahani mat banao.

concept-model: SYN seq=100, SYN-ACK seq=500 ack=101, ACK ack=501, connection established. Socket nahi.

```java TcpHandshakeDemo.java run
public class TcpHandshakeDemo {
    public static void main(String[] args) {
        // concept-model: three steps before any payload. No socket is opened.
        System.out.println("client SYN seq=100");
        System.out.println("server SYN-ACK seq=500 ack=101");
        System.out.println("client ACK ack=501");
        System.out.println("connection established");
    }
}
```

**Expected output**

```output
client SYN seq=100
server SYN-ACK seq=500 ack=101
client ACK ack=501
connection established
```

### 1.2 Sequence number

:::steps
title: Sequence number
subtitle: Jaise WhatsApp aur Sequence number
nodes: Start | Next | Ack
captions: 100 | 101 | 501
pill: ok | focus
step: 1. Start | Start client ka pehla number 100 hai. | focus: 0
step: 2. Next | Next server 101 expect karta hai. | focus: 1
step: 3. Ack | Ack client server ke 500 ke baad 501 bolta hai. | focus: 2
:::

Sequence number byte ki ginti hai, packet ki serial nahi, is simple picture mein. Har naya byte number badhata hai. Ack batata hai mujhe is number tak chahiye ab. Isliye 100 ka ack 101 hai, 100 dubara nahi. Log yahin ulajhte hain. Yaad rakho: ack agla chahiye hua number hai, last mila hua nahi. Lesson ne 100 aur 500 isliye chune kyunki hisaab saaf dikhe. Random number nahi, taaki print har run same rahe.

ISN, initial sequence number, asli TCP mein guess karna mushkil hota hai, security ke liye. Hamne 100 aur 500 fix rakhe. Bolo: yeh ISN nahi, yeh board ke numbers hain. Agar koi poochhe real ISN kahan hai, kaho is file mein nahi. Security ka chapter alag hota. Yahan sirf teen messages ka order hai.

## 2. TCP kya vaada karta hai

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: TCP kya vaada karta hai
subtitle: Jaise WhatsApp order aur retry ko handshake se alag rakh kar dikhaye
nodes: Send | Miss | Again
captions: bytes | timeout | retransmit
pill: ok | focus
step: 1. Send | Send bytes sequence ke saath jaate hain. | focus: 0
step: 2. Miss | Miss par receiver gap dekhta hai. | focus: 1
step: 3. Again | Again sender timeout par wahi bytes bhejta hai. | focus: 2
:::

### 2.1 Order aur loss

:::steps
title: Order aur loss
subtitle: Jaise WhatsApp aur Order aur loss
nodes: Send | Miss | Again
captions: bytes | timeout | retransmit
pill: ok | focus
step: 1. Send | Send bytes sequence ke saath jaate hain. | focus: 0
step: 2. Miss | Miss par receiver gap dekhta hai. | focus: 1
step: 3. Again | Again sender timeout par wahi bytes bhejta hai. | focus: 2
:::

TCP ka vaada hai: jo bytes pahunche, woh order mein hon, ya gap bhara jaaye. Retransmit ka matlab wahi bytes dubara bhejo jab ack time par na aaye. Timeout woh der hai jitni wait kiya. Hamne timeout print nahi kiya, kyunki clock nahi hai. Handshake wala program sirf setup hai. Reliability ka code is file mein nahi. Interview mein vaada bolo, phir kaho print mein retry ki line nahi hai. Jhoot mat jodo.

Flow control window hai: receiver kehta hai itne bytes aur bhej sakte ho. Congestion control network ke bharne par speed kam karta hai. Dono is chapter mein naam hain, code nahi. Unhe handshake ke sequence se mat milao. Window byte ki ijazat hai. Sequence byte ki ginti hai. Congestion raste ka andaza hai. Teen alag sawal.

### 2.2 Band karna

:::steps
title: Band karna
subtitle: Jaise WhatsApp aur Band karna
nodes: Fin | Ack | Half
captions: close | confirm | one side
pill: ok | focus
step: 1. Fin | Fin ek side band karna chahti hai. | focus: 0
step: 2. Ack | Ack doosri side confirm karti hai. | focus: 1
step: 3. Half | Half tab hai jab ek side band ho aur doosri abhi bhej rahi ho. | focus: 2
:::

Close aksar FIN se hota hai, chaar messages tak, kyunki dono side alag band hote hain. Half-close ka matlab ek direction band, doosri khuli. Hamne FIN print nahi kiya. Handshake kholna aur band karna alag sawal hain. Interview mein bolo teen steps kholte hain, FIN band karta hai, is file mein FIN nahi. RST tab hota hai jab koi side turant tod de. RST bhi print nahi hua.

TIME_WAIT ek chhoti der hai jab port dubara use karna jaldi nahi hota, taaki purana packet nayi connection mein na ghus jaaye. Naam yaad rakho, number mat gadhna. Hamne wait print nahi kiya. Port agle chapter mein khulega. Yahan sirf itna: band karne ke baad bhi purane bytes raste par ho sakte hain.

## 3. UDP

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: UDP
subtitle: Jaise WhatsApp datagram bhej kar ack ka wait na karke dikhaye
nodes: One | Two | Lost
captions: sent | sent | no retry
pill: ok | focus
step: 1. One | One datagram 1 sent hai. | focus: 0
step: 2. Two | Two datagram 2 sent hai. | focus: 1
step: 3. Lost | Lost datagram 2 is kahani mein kho gaya, sender retry nahi karta. | focus: 2
:::

### 3.1 Bhejo aur aage badho

:::steps
title: Bhejo aur aage badho
subtitle: Jaise WhatsApp aur Bhejo aur aage badho
nodes: One | Two | Lost
captions: sent | sent | no retry
pill: ok | focus
step: 1. One | One datagram 1 sent hai. | focus: 0
step: 2. Two | Two datagram 2 sent hai. | focus: 1
step: 3. Lost | Lost datagram 2 is kahani mein kho gaya, sender retry nahi karta. | focus: 2
:::

UdpSendDemo paanch line hai. datagram 1 sent. datagram 2 sent. no ack waited. datagram 2 lost in this story. sender does not retry. Loss ko program ne khud choose kiya, random se nahi, taaki output har run same rahe. Asli network kabhi 2 ko giraaye, kabhi nahi. Lesson ek kahani fix karti hai. Bolo: yeh probability nahi, yeh ek likha hua loss hai. UDP khud retry nahi karta. App chahe to upar se retry kare.

Checksum UDP mein ho sakta hai, corrupt packet ko hataane ke liye. Hamne checksum print nahi kiya. Order ka vaada nahi: datagram 2 pehle pahunch sakta hai, 1 baad mein. Is print mein order wahi hai jis order mein send hua, loss alag line hai. Bolo: send order aur arrival order alag ho sakte hain. TCP yeh gap khud bharta hai. UDP nahi.

concept-model: do datagram sent, ack nahi, datagram 2 lost, retry nahi. Random nahi.

```java UdpSendDemo.java run
public class UdpSendDemo {
    public static void main(String[] args) {
        // concept-model: UDP sends and does not wait. A lost datagram stays lost here.
        System.out.println("datagram 1 sent");
        System.out.println("datagram 2 sent");
        System.out.println("no ack waited");
        System.out.println("datagram 2 lost in this story");
        System.out.println("sender does not retry");
    }
}
```

**Expected output**

```output
datagram 1 sent
datagram 2 sent
no ack waited
datagram 2 lost in this story
sender does not retry
```

### 3.2 Kab UDP

:::steps
title: Kab UDP
subtitle: Jaise WhatsApp aur Kab UDP
nodes: Live | File | App
captions: no wait | handshake | retry above
pill: ok | focus
step: 1. Live | Live chhoti line bina wait ke ja sakti hai. | focus: 0
step: 2. File | File ko order chahiye, isliye TCP socho. | focus: 1
step: 3. App | App UDP ke upar khud retry laga sakti hai. | focus: 2
:::

Voice aur live location aksar purana packet nahi chahte. Doosra packet naya hai, purana retry sirf der badhata hai. UDP wahan fit baithta hai. File, payment, aur menu page ko order chahiye, TCP fit baithta hai. WhatsApp jaisa system dono tarah ki line rakh sakta hai. Hum nahi jaante unki har line kaun si hai, aur number nahi likh rahe. Sawal transport ka choice hai, company ka dump nahi.

QUIC ek aur transport hai jo UDP ke upar connection jaisa vyavhaar laata hai, aksar HTTP ke saath. Naam itna kaafi hai. Hamne QUIC print nahi kiya. Use handshake wale TCP se mat milao is chapter mein. Jab koi poochhe, bolo: QUIC alag hai, yahan TCP teen steps aur UDP ka loss hai. Bas.

## 4. Choice

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Choice
subtitle: Jaise WhatsApp handshake aur loss ko alag prints mein rakh kar dikhaye
nodes: Tcp | Udp | Pick
captions: established | lost | by job
pill: ok | focus
step: 1. Tcp | Tcp connection established par rukta hai. | focus: 0
step: 2. Udp | Udp datagram 2 lost aur no retry dikhata hai. | focus: 1
step: 3. Pick | Pick kaam se hota hai, company ke naam se nahi. | focus: 2
:::

### 4.1 Do prints

:::steps
title: Do prints
subtitle: Jaise WhatsApp aur Do prints
nodes: Tcp | Udp | Pick
captions: established | lost | by job
pill: ok | focus
step: 1. Tcp | Tcp connection established par rukta hai. | focus: 0
step: 2. Udp | Udp datagram 2 lost aur no retry dikhata hai. | focus: 1
step: 3. Pick | Pick kaam se hota hai, company ke naam se nahi. | focus: 2
:::

Menu page, seat book, payment: TCP, kyunki loss chhupna nahi chahiye aur order matter karta hai. Live dot on a map, ek voice blip: UDP soch sakte ho, kyunki purana blip bekaar hai. Dono programs concept-model hain. WhatsApp ka message id is output mein nahi. Unki port list nahi. Agla bada walk URL chapter hai, jahan DNS ke baad yahi handshake aata hai, phir TLS.

Agar aap UDP par payment bhejo bina apne retry aur idempotency ke, paisa do baar ya zero baar ho sakta hai. TCP bhi exactly-once nahi hai application ke liye. Woh bytes dubara bhej sakta hai. App ko phir bhi same payment id ignore karni pad sakti hai. Woh delivery wala idea hai. Transport use akela nahi khatam karta.

### 4.2 Jo file mein nahi hai

:::steps
title: Jo file mein nahi hai
subtitle: Jaise WhatsApp aur Jo file mein nahi hai
nodes: NoSock | NoRand | NoCo
captions: local | fixed | public story
pill: ok | focus
step: 1. NoSock | NoSock koi port bind nahi hua. | focus: 0
step: 2. NoRand | NoRand loss aur sequence fix hain. | focus: 1
step: 3. NoCo | NoCo company ka protocol yahan nahi likha. | focus: 2
:::

Socket, bind, aur port number agle chapters mein aayenge, URL ke baad. Yahan 443 bhi print nahi hua. Handshake kisi address par nahi gaya, kyunki address DNS chapter mein tha aur is program ne use nahi kiya. Dono ko jodna URL wale walk ka kaam hai. Is file ko wahan copy mat samajhna. Yahan sirf teen messages aur ek lost datagram hai.

Interview ka order: TCP ka matlab, teen steps, ack agla number hai, retransmit naam hai print nahi, UDP mein wait nahi, loss likha hua hai, choice kaam se. Pachas second. Packet dump nahi. WhatsApp ka internals nahi. Bas itna kaafi hai is chapter ke liye. Aur kuch mat jodo yahan.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: TCP opens with SYN, SYN-ACK, and ACK. Then the connection is established. | TCP SYN, SYN-ACK, aur ACK se khulta hai. Phir connection established.
line: The ack is the next byte, so 100 is acked as 101. | Ack agla byte hai, isliye 100 ka ack 101 hai.
line: Retransmit is a promise I can name. It is not a line in this print. | Retransmit ek vaada hai jiska naam main bol sakta hoon. Is print mein line nahi.
line: UDP sent datagram 2 and did not retry when the story lost it. | UDP ne datagram 2 bheja aur kahani mein loss par retry nahi kiya.
line: A file wants TCP. A stale live blip can use UDP. | File TCP chahti hai. Purana live blip UDP use kar sakta hai.
line: This file did not bind a port and did not open a socket. | Is file ne port bind nahi kiya aur socket nahi khola.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen steps.** TcpHandshakeDemo char line hai. client SYN seq=100. server SYN-ACK seq=500 ack=101. client ACK ack=501. connection established. ack=101 isliye hai kyunki client ka agla expected byte 100 ke baad 101 hai. ack=501 server ke 500 ke baad hai. Yahi sequence ka chhota hisaab hai. Asli TCP options, window, aur checksum yahan nahi hain. Interview mein teen naam bolo, phir yahi numbers. Capture ka dump mat gadhna.
- **2. TCP kya vaada karta hai.** TCP ka vaada hai: jo bytes pahunche, woh order mein hon, ya gap bhara jaaye. Retransmit ka matlab wahi bytes dubara bhejo jab ack time par na aaye. Timeout woh der hai jitni wait kiya. Hamne timeout print nahi kiya, kyunki clock nahi hai. Handshake wala program sirf setup hai. Reliability ka code is file mein nahi. Interview mein vaada bolo, phir kaho print mein retry ki line nahi hai. Jhoot mat jodo.
- **3. UDP.** UdpSendDemo paanch line hai. datagram 1 sent. datagram 2 sent. no ack waited. datagram 2 lost in this story. sender does not retry. Loss ko program ne khud choose kiya, random se nahi, taaki output har run same rahe. Asli network kabhi 2 ko giraaye, kabhi nahi. Lesson ek kahani fix karti hai. Bolo: yeh probability nahi, yeh ek likha hua loss hai. UDP khud retry nahi karta. App chahe to upar se retry kare.
- **4. Choice.** Menu page, seat book, payment: TCP, kyunki loss chhupna nahi chahiye aur order matter karta hai. Live dot on a map, ek voice blip: UDP soch sakte ho, kyunki purana blip bekaar hai. Dono programs concept-model hain. WhatsApp ka message id is output mein nahi. Unki port list nahi. Agla bada walk URL chapter hai, jahan DNS ke baad yahi handshake aata hai, phir TLS.

## Practice Questions

1. Handshake ki char line kya hain?

:::answer
**Jawab:** SYN seq=100, SYN-ACK seq=500 ack=101, ACK ack=501, connection established.

1. ack 101 agla byte hai, 100 nahi.
2. Numbers lesson ke hain, capture nahi.
3. Socket nahi khula.

**Edges:** GET is print mein nahi hai.
:::

2. Ack last byte kyun nahi hota?

:::answer
**Jawab:** Ack agla chahiye hua number hai. 100 ka ack 101 hai.

1. 500 ka ack 501 hai.
2. ISN yahan fix board number hai.
3. Random nahi, print same rahe.

**Edges:** Security wala ISN is file mein nahi.
:::

3. Retransmit print mein kyun nahi?

:::answer
**Jawab:** Clock nahi hai. Vaada bolo, line mat jodo.

1. Timeout wait ki der hai.
2. Window flow control hai.
3. Congestion alag sawal hai.

**Edges:** Handshake sirf setup hai.
:::

4. UDP ki paanch line kya kehti hain?

:::answer
**Jawab:** Do sent, no ack waited, datagram 2 lost, sender does not retry.

1. Loss random nahi, likha hua hai.
2. App upar se retry kar sakti hai.
3. Order ka vaada nahi.

**Edges:** Checksum print nahi hua.
:::

5. File aur live blip alag transport kyun?

:::answer
**Jawab:** File ko order chahiye, TCP. Purana blip bekaar hai, UDP soch sakte ho.

1. WhatsApp ka protocol yahan nahi.
2. Payment UDP par khatra hai.
3. TCP bhi app ke liye exactly-once nahi.

**Edges:** Idempotency app ka kaam reh sakta hai.
:::

6. FIN is file mein kyun nahi?

:::answer
**Jawab:** Close alag sawal hai. Teen steps sirf kholte hain.

1. RST bhi nahi chhapa.
2. TIME_WAIT ka number nahi gadha.
3. Port baad mein aayega.

**Edges:** 443 is program mein nahi hai.
:::

## Assignment

TCP ki char line print karo: SYN seq=100, SYN-ACK seq=500 ack=101, ACK ack=501, connection established. Phir UDP: datagram 1 sent, datagram 2 sent, no ack waited, datagram 2 lost in this story, sender does not retry. Comment mein concept-model likho. Random aur socket mat use karna. Company ka protocol mat likhna.

## Q&A

:::qa
TCP handshake ke teen messages kya hain?
---
Client SYN seq=100, server SYN-ACK seq=500 ack=101, client ACK ack=501. Phir connection established. SYN shuruaat hai, ACK agla number hai. Yeh capture nahi, lesson ke numbers hain.

Socket nahi khula. Options, window, checksum is print mein nahi. GET bhi nahi. Agar teesra ACK lost ho to connection adhura rehta hai, woh loss yahan nahi dikhaya.
:::

:::qa
Ack 100 kyun nahi, 101 kyun?
---
Ack agla chahiye hua byte hai, last mila hua nahi. 100 ke baad 101. Server ke 500 ke baad client 501 bolta hai. Log last byte bol kar atak jaate hain.

100 aur 500 board numbers hain, security wala ISN nahi. Random nahi, taaki print same rahe. Real ISN is file mein nahi hai.
:::

:::qa
Retransmit, window, aur congestion alag kaise hain?
---
Retransmit wahi bytes dubara, jab ack late ho. Window receiver ki ijazat hai kitne bytes aur. Congestion raste ke bharne par speed. Teen sawal. Print mein koi line nahi, clock nahi.

FIN close hai, handshake open hai. RST turant todna hai. TIME_WAIT purane packet ko nayi connection se door rakhta hai. Number mat gadhna. Yahan yeh print nahi hue.
:::

:::qa
UDP is kahani mein kya karta hai?
---
Do datagram bhejta hai, ack ka wait nahi karta, datagram 2 lost rehta hai, sender retry nahi karta. Loss likha hua hai, random nahi. UDP khud retry nahi karta.

Order ka vaada nahi. App upar se retry laga sakti hai. Checksum print nahi hua. QUIC alag transport hai, is chapter ka print nahi.
:::

:::qa
File aur live blip ke liye choice kya hai?
---
File, payment, menu: TCP, order aur loss chhupna nahi chahiye. Live blip: UDP soch sakte ho, purana packet bekaar hai. WhatsApp dono rakh sakta hai. Unka protocol yahan nahi.

UDP payment bina idempotency ke do baar ya zero baar ho sakta hai. TCP bhi app level exactly-once nahi, bytes dubara ja sakte hain. Transport akela hisaab khatam nahi karta.
:::

:::qa
Is chapter ne address kyun use nahi kiya?
---
Address DNS wale map mein tha. Yahan sawal teen messages aur ek datagram tha. 443 print nahi hua. Socket bind nahi hua.

URL chapter DNS, handshake, aur TLS ko order mein jodega. Is file ko us walk ki copy mat samajhna. Company ka message id nahi hai.
:::

