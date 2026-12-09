---
title: "DNS, TCP/UDP, HTTP and TLS"
slug: networking-http-tls
section: system-design
description: "Char hops 20, 30, 40, aur 10 ka yog 100 ms hai, aur 18 requests HTTP/1.1 pe 3 waves leti hain jab HTTP/2 pe wave 1 hai."
tags: ["dns","tcp","tls"]
template: concept
code: java
---

## Why it matters

Fee page khulte hi fresher sochta hai ki server slow hai. Aksar rukawat screen se pehle hoti hai. Browser ke paas naam hai, address nahi. Woh pehle naam ko address mein badalta hai. Uske baad TCP connection kholta hai. TLS keys set karta hai. Tab HTTP byte nikalta hai. Is lesson mein yeh char hops 20, 30, 40, aur 10 millisecond hain, aur unka yog 100 hai. Interviewer poochta hai ki 18 chhoti files kitni waves mein jaati hain. Asli job mein fee page ki CSS, photo, aur script alag requests hoti hain. HTTP/1.1 unhe lagbhag 6 connections pe ek response ek waqt pe bhejta hai, isliye 18 requests 3 waves leti hain. HTTP/2 unhe ek connection pe saath chalata hai, isliye is lesson ki wave 1 hai. Yeh kisi app ka naapa hua time nahi hai.

## Definition

Browser request tab server tak pahunchti hai jab naam address ban jaye, connection khul jaye, keys set ho jayein, aur HTTP byte nikal jaye. DNS naam ko address mein badalta hai. TCP ek reliable ordered stream hai, matlab bytes order mein pahunchte hain, aur yeh handshake ka daam deta hai. UDP datagram bhejta hai. Datagram ek akele packet ko kehte hain. UDP handshake nahi karta, aur packet gir sakta hai. HTTP un bytes ka sawal-jawab hai. TLS keys pehle agree karta hai, tab HTTP bytes chalte hain.

Fee receipt haath mein dene jaisi baat socho. Pehle kamre ka number dhundhte ho. Phir darwaza knock karke intezar karte ho. Phir yeh tay karte ho ki kagaz raaste mein padhe na jaye. Postcard ko knock ki zaroorat nahi, aur hawa use le ja sakti hai.

Chhota example: is lesson ke char hops 20, 30, 40, aur 10 millisecond hain. `RequestHops` unka yog print karta hai, 100.

## How it works

### DNS pehla hop kyun hai

Router packet ko naam se nahi, address se aage badhata hai. Insaan naam yaad rakhta hai, jaise fees.college.example. DNS woh lookup hai jo naam ko address mein badalta hai. Pehli lookup ek round trip hai. Is lesson mein uska daam 20 ms hai. Usi host ki baad ki files address dobara nahi dhundhti, isliye 18 requests ka matlab 18 baar 20 ms nahi hai. Is 20 ko campus ka measured time mat kaho.

### TCP handshake, aur UDP alag kyun hai

TCP wada karta hai ki bytes order mein aayengi aur khoi hui byte dobara maangi jayegi. Dono taraf sequence number pehle set karte hain. Us agreement ko handshake kehte hain. Teen packets, SYN, SYN-ACK, aur ACK, fee ke HTML se pehle nikalte hain. Is lesson mein daam 30 ms hai. Bina agreement ke TCP loss pakad hi nahi sakta.

UDP yeh wada nahi karta. Har datagram akela jaata hai, handshake nahi hota. Packet gir jaye to UDP khud bhejne wale ko nahi batata. Live score ka ek tick miss ho to agla tick kaam chala leta hai. Fee receipt aise nahi ja sakti. Giri hui receipt ka matlab adhoora paisa hai, isliye receipt TCP pe jaati hai.

### TLS ka 40 yog ke andar hai

TCP bytes pahunchata hai, chhupata nahi. Keys na hon to campus wifi pe fee ki rashi padhi ja sakti hai. TLS woh handshake hai jo HTTP byte se pehle keys agree karta hai. Is lesson mein daam 40 ms hai, aur yeh 40 yog ke bahar nahi hai. Char hops 20, 30, 40, aur 10 hain. `RequestHops` inka yog 100 print karta hai. 100 ke upar TLS phir se jodoge to 140 banega, jo double count hai. HTTP byte khud chautha hop hai, 10 ms. DNS 50 ho aur baaki 30, 40, 10 rahein to yog 130 hai. File mein 20 likha hai, isliye print 100 rehta hai.

### HTTP/1.1 pe 3 waves

Practical HTTP/1.1 ek connection pe ek response ek waqt pe bhejta hai. Spec pipeline allow karti hai. Browsers ne use isliye chhoda kyunki ek dheemi response baaki ko rok deti thi, aur ek host pe lagbhag 6 connections khol liye. Wave us round ko kehte hain jisme har connection ek response khatam kare. Ek wave 6 requests niptati hai. 18 requests ko teen round chahiye.

`ConnectionWaves` ceiling nikalta hai. `(requests + http11 - 1) / http11` remainder nahi girata. 18 + 6 - 1 = 23, aur 23 / 6 = 3. Extra hissa tab kaam aata hai jab remainder bache. 19 pe 19 / 6 integer mein 3 hai aur ek request bhool jaata hai. (19 + 6 - 1) / 6 = 4. File 18 use karti hai, isliye waves 3 hain.

### HTTP/2 ki ek wave, aur head-of-line

HTTP/2 kai streams ko ek TCP connection pe multiplex karta hai. Stream connection ke andar ek ordered byte sequence hai, apni id ke saath. Is lesson mein wave 1 hai, kyunki ek connection alag rounds ka intezar nahi karta. Code `waves2 = 1` seedha likhta hai. Woh 18 ko divide nahi karta.

TCP phir bhi ek hi ordered byte stream hai. Beech ka packet gir jaye to baad ki bytes tab tak nahi padhi jaatin. Saari streams usi byte stream mein hain, isliye ek loss sabko rok deta hai. Ise head-of-line blocking kehte hain. HTTP/1.1 mein loss sirf usi connection ko rokta tha. HTTP/2 ne HTTP wala stall hata diya aur TCP wala stall rakh liya.

### HTTP/3 QUIC pe

HTTP/3 QUIC pe chalta hai. QUIC UDP use karta hai, isliye ek TCP byte stream nahi thopta, aur har stream ka order alag hai. Jo stream khoi byte ka intezar kar rahi hai, woh rukti hai. Jis stream ka data us packet mein nahi tha, woh chalti rehti hai. Ek loss baaki streams ko freeze nahi karta. Is lesson ka 100 ms HTTP/3 ke handshake se retune nahi hota. 100 pehli path ka time hai. 3 rounds ki ginti hai. Dono ko ek doosre se mat guna karo.

:::diagram
title: Fee byte se pehle char hops
caption: Is lesson ke char hops DNS, TCP handshake, TLS, aur HTTP byte hain, aur unka yog 100 ms hai.
lane: browser | DNS | TLS | origin
:::

| | TCP | UDP | QUIC |
| --- | --- | --- | --- |
| Kya hai | Reliable ordered stream | Akela datagram, order ka wada nahi | UDP pe transport, har stream ki apni reliability |
| Handshake | Haan, sequence pehle set hota hai | Nahi, pehla packet seedha jaata hai | Apna handshake, TCP wala nahi |
| Loss | Packet dobara maangta hai aur stream rok sakta hai | Packet gir sakta hai, UDP khud nahi batata | Ek stream rukti hai, baaki chalti rehti hain |
| Kab use karo | Fee page aur receipt, jahan har byte chahiye | Chhoti update jahan ek miss theek ho | HTTP/3, jahan ek loss sab streams ko na roke |
| Common pitfall | Ek loss HTTP/2 ki saari streams rok deta hai | Receipt UDP pe rakh dena | 100 ms wale TCP sum ko HTTP/3 ka bill samajhna |

Kaun sa chunoon? Fee page aur receipt ke liye TCP. Jab ek lost packet baaki streams ko nahi rokna, QUIC. UDP tab jab gira hua datagram kaam na bigade.


## Example

Pehle hops ka yog. Phir waves. Guess: 100, phir 3 1.

```java RequestHops.java run
public class RequestHops {
    public static void main(String[] args) {
        // lesson assumption: DNS, TCP handshake, TLS, then the HTTP byte, in ms
        int[] hops = {20, 30, 40, 10};
        int sum = 0;
        for (int hop : hops) sum += hop;
        System.out.println(sum);
    }
}
```

**Expected output**

```output
100
```

`hops` mein 20, 30, 40, aur 10 hain. `sum` 0 se shuru hota hai. Loop har hop ko `sum` mein jodta hai. 20 ke baad 50, 40 ke baad 90, 10 ke baad 100. `println` 100 likhta hai. Yeh DNS, TCP handshake, TLS, aur HTTP byte ka lesson yog hai.

```java ConnectionWaves.java run
public class ConnectionWaves {
    public static void main(String[] args) {
        // 18 requests, 6 HTTP/1.1 connections, and 1 HTTP/2 connection
        int requests = 18;
        int http11 = 6;
        int waves11 = (requests + http11 - 1) / http11;
        int waves2 = 1;
        System.out.println(waves11 + " " + waves2);
    }
}
```

**Expected output**

```output
3 1
```

`requests` 18 hai aur `http11` 6 hai. `(18 + 6 - 1) / 6` integer division mein 23 / 6 hai, matlab 3. `waves2` divide nahi hota. Code use 1 likhta hai, kyunki is lesson mein HTTP/2 ek hi wave hai. Print `3 1` hai, beech mein ek space.

Khud try karo. DNS 50 ms ho aur baaki hops 30, 40, aur 10 hi rahein, to yog kya hoga?

:::answer
130. 50 + 30 + 40 + 10. File ke `hops` mein abhi 20 hai, isliye `RequestHops` 100 hi print karta hai. Naya input file mein likho tab print badlega.
:::


## Common mistakes

- 100 ms ko kisi app ka measured time kehna. Yeh char lesson hops ka yog hai.
- TLS ko 100 ke upar phir se jodna. 40 pehle se us yog ke andar hai.
- 18 requests ko HTTP/1.1 pe ek wave maan lena. 6 connections pe 3 waves hain.
- HTTP/2 ki ek wave ko loss se free samajhna. Ek TCP packet saari streams rok sakta hai.
- 100 ko 3 waves se guna kar dena. Pehla path ka time hai, doosra rounds ki ginti hai.

## Summary

- **Pehli path.** DNS 20, TCP 30, TLS 40, aur HTTP byte 10 ka yog 100 ms hai.
- **Waves.** 18 requests aur 6 HTTP/1.1 connections se 3 waves banti hain, ceiling se.
- **HTTP/2.** Is lesson mein wave 1 hai, lekin ek lost TCP packet har stream ko rok sakta hai.
- **QUIC.** HTTP/3 UDP pe har stream ki reliability rakhta hai, isliye ek loss baaki ko freeze nahi karta.
- **Do model.** 100 time hai aur 3 rounds hain. Dono ko ek doosre se mat guna karo.

Agla chapter Estimation (back-of-the-envelope) hai. Woh rates ko daily requests aur bytes mein badalta hai.

## Practice

1. `RequestHops` kya print karta hai, aur 100 kin char numbers ka yog hai?

:::answer
100. Array 20, 30, 40, aur 10 hai. DNS, TCP handshake, TLS, aur HTTP byte. 40 yog ke andar hai. Use dubara jodoge to 140 banega, aur woh is lesson ka hisaab nahi hai.
:::


2. 18 requests aur 6 connections pe HTTP/1.1 ki waves 3 kyun hain?

:::answer
Ek connection ek waqt pe ek response niptata hai. Ek wave 6 requests khatam karti hai. Teen waves 18 khatam karti hain. Code `(18 + 6 - 1) / 6` karta hai, jo 3 hai. HTTP/2 ki wave is file mein seedha 1 hai.
:::


## Interview Q&A

:::qa
100 ms kis cheez ka yog hai?
---
Is lesson ki pehli path ka yog hai: DNS 20, TCP handshake 30, TLS 40, aur HTTP byte 10. `RequestHops` yahi char numbers jod kar 100 print karta hai. TLS us 100 ke bahar nahi hai. Yeh kisi app ka naapa hua time nahi hai. DNS 50 ho to yog 130 hota, lekin file tab bhi 100 print karti hai.
:::


:::qa
HTTP/1.1 pe 18 requests 3 waves kyun leti hain?
---
Practical HTTP/1.1 ek connection pe ek response ek waqt pe rakhta hai. Browser ek host pe lagbhag 6 connections kholta hai. Har wave 6 requests niptati hai, isliye 18 ke liye 3 waves chahiye. `ConnectionWaves` ceiling `(18 + 6 - 1) / 6` se 3 nikalta hai. 19 pe yahi formula 4 deta, seedhi integer division ek request gira deti.
:::


:::qa
HTTP/2 ki wave 1 hone ke baad loss kya bigadta hai?
---
HTTP/2 kai streams ko ek TCP connection pe chalata hai, isliye is lesson ki wave 1 hai. TCP phir bhi ek ordered byte stream hai. Ek packet gir jaye to baad ki bytes tab tak nahi padhi jaatin. Saari streams usi stream mein hain, isliye sab ruk jaati hain. Ise head-of-line blocking kehte hain. HTTP/1.1 ki alag connection pe loss sirf usi connection ko rokta tha.
:::


:::qa
HTTP/3 ek lost packet pe baaki streams kyun nahi rokta?
---
HTTP/3 QUIC pe chalta hai, aur QUIC UDP use karta hai. Har stream ki reliability alag hai. Jo stream khoi byte ka intezar kar rahi hai woh rukti hai. Jis stream ka data us packet mein nahi tha woh chalti rehti hai. Is lesson ka 100 ms is transport ka naya bill nahi hai. Woh DNS, TCP, TLS, aur HTTP byte ka pehla rasta hai.
:::
