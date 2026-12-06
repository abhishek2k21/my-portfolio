---
title: "Port aur socket"
slug: ports-and-sockets
section: cs-fundamentals
description: "53 DNS, 80 HTTP, 443 HTTPS, client port 51515. Socket IP aur port ka pair hai. Koi bind nahi."
tags: [port, socket, listen, ephemeral]
---

## Introduction

Port ek number hai jo us machine par program chunta hai. Range 0 se 65535 tak hoti hai, kyunki number 16 bit ka hai. Well-known ports chhote numbers hain jin ka matlab log maan chuke hain: 53 DNS, 80 HTTP, 443 HTTPS. Ephemeral port woh ooncha number hai jo client ek connection ke liye leta hai. Is lesson mein woh 51515 fix hai, taaki print badle nahi. Asli operating system koi free ooncha port chunega aur number har run badal sakta hai. Zerodha ka login port yahan nahi hai. Hum unke server se connect nahi kar rahe.

Socket ek kinara hai: IP address, port, aur protocol. Protocol TCP ya UDP hota hai. Connection do sockets ka pair hai, client aur server. Listen ka matlab server ka socket wait karta hai. Accept ka matlab ek aane wali connection pakdi gayi aur ab padhna likhna chalu. Bind ka matlab socket ko address aur port se chipkana. Is chapter mein bind nahi hota. SocketTraceDemo comment mein concept-model kehta hai, kyunki koi real port nahi khulta. PortMapDemo sirf naam print karta hai. 203.0.113.10 aur 198.51.100.20 dono documentation ranges hain.

## 1. Well-known ports

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Well-known ports
subtitle: Jaise Zerodha 53, 80, aur 443 ka naam likh kar dikhaye
nodes: Dns | Http | Https
captions: 53 | 80 | 443
pill: ok | focus
step: 1. Dns | Dns port 53 hai. | focus: 0
step: 2. Http | Http port 80 hai. | focus: 1
step: 3. Https | Https port 443 hai. | focus: 2
:::

### 1.1 Teen darwaze

:::steps
title: Teen darwaze
subtitle: Jaise Zerodha aur Teen darwaze
nodes: Dns | Http | Https
captions: 53 | 80 | 443
pill: ok | focus
step: 1. Dns | Dns port 53 hai. | focus: 0
step: 2. Http | Http port 80 hai. | focus: 1
step: 3. Https | Https port 443 hai. | focus: 2
:::

PortMapDemo char line print karta hai: port 53 DNS, port 80 HTTP, port 443 HTTPS, ephemeral client port 51515. Yeh program server ka natak nahi karta. Comment kehta hai yeh in ports ko kholta nahi. 53 par DNS sawal aata hai, aksar UDP, kabhi TCP. 80 par plain HTTP. 443 par HTTPS, matlab TLS ke baad HTTP. Scheme ne URL chapter mein port choose kiya tha. Yahan wahi number akela khada hai, taaki aap use yaad rakho. Zerodha in teen ko use kar sakta hai publicly. Unka extra port hum nahi jaante aur likh nahi rahe.

0 se 1023 tak ke ports aksar privileged maane jaate hain. Unhe bind karne ke liye machine par extra ijazat chahiye hoti hai. Hamne bind kiya hi nahi, isliye ijazat ka sawal nahi uthta. 8080 jaisa ooncha number aksar bina us ijazat ke app ke liye use hota hai, development mein. Lesson ka server number 443 hai, story mein. 8080 print nahi hua. Galat port par sahi IP phir bhi galat program hai, URL wale walk ka hi point.

Sirf naam: 53 DNS, 80 HTTP, 443 HTTPS, client 51515. Koi port open nahi hota.

```java PortMapDemo.java run
public class PortMapDemo {
    public static void main(String[] args) {
        // Names of well-known ports. This program does not open any of them.
        System.out.println("port 53 DNS");
        System.out.println("port 80 HTTP");
        System.out.println("port 443 HTTPS");
        System.out.println("ephemeral client port 51515");
    }
}
```

**Expected output**

```output
port 53 DNS
port 80 HTTP
port 443 HTTPS
ephemeral client port 51515
```

### 1.2 Client ka port

:::steps
title: Client ka port
subtitle: Jaise Zerodha aur Client ka port
nodes: High | Fixed | Real
captions: 51515 | lesson | OS picks
pill: ok | focus
step: 1. High | High ephemeral number ooncha hota hai. | focus: 0
step: 2. Fixed | Fixed lesson mein 51515 hai. | focus: 1
step: 3. Real | Real OS har run naya free port chun sakta hai. | focus: 2
:::

Client jab server se baat karta hai, uska apna port hota hai. Server 443 sunta hai. Client 51515 se bhejta hai is print mein. Dono milkar connection alag pehchaan dete hain. Do browsers same server 443 par alag client ports se ja sakte hain. Tab server unhe alag rakhta hai. Agar dono ka client port bhi same ho aur IP bhi same, woh ek hi connection hai. Lesson ne 51515 isliye likha kyunki random se print badal jaata. Bolo: number frozen hai, OS frozen nahi hai.

Ephemeral ka matlab chhota jeewan. Connection band hote hi woh number wapas pool mein ja sakta hai, TIME_WAIT ke baad, jo TCP chapter ka naam tha. Yahan wait print nahi hota. 51515 ko hamesha ka client port mat samajh lena. Agli connection 51516 ho sakti hai asli machine par. Interview mein farq bolo: well-known server ka hai, ephemeral client ka hai.

## 2. Socket

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Socket
subtitle: Jaise Zerodha IP aur port ko ek kinare par likh kar dikhaye
nodes: Server | Client | Pair
captions: 203.0.113.10:443 | 198.51.100.20:51515 | connection
pill: ok | focus
step: 1. Server | Server socket 203.0.113.10 port 443 hai. | focus: 0
step: 2. Client | Client socket 198.51.100.20 port 51515 hai. | focus: 1
step: 3. Pair | Pair in dono ka connection hai. | focus: 2
:::

### 2.1 Do kinare

:::steps
title: Do kinare
subtitle: Jaise Zerodha aur Do kinare
nodes: Server | Client | Pair
captions: 203.0.113.10:443 | 198.51.100.20:51515 | connection
pill: ok | focus
step: 1. Server | Server socket 203.0.113.10 port 443 hai. | focus: 0
step: 2. Client | Client socket 198.51.100.20 port 51515 hai. | focus: 1
step: 3. Pair | Pair in dono ka connection hai. | focus: 2
:::

SocketTraceDemo pehli do line yeh hain: server socket 203.0.113.10:443 listen, client socket 198.51.100.20:51515. Colon IP aur port ko jodta hai. 203.0.113.10 wahi documentation server hai jo URL walk mein tha. 198.51.100.20 doosri documentation range hai, client ke liye. Dono asli Zerodha machines nahi hain. Protocol is line mein TCP maan lo, kyunki baad mein GET padha jaata hai. UDP socket bhi ho sakta hai, par woh is trace mein nahi. Char cheezen pehchaan hain: do IP, do port. Protocol paanchvi hai.

File descriptor operating system ka number hai jo process ke andar socket ko point karta hai. Hamne woh number print nahi kiya. Java mein Socket aur ServerSocket classes hoti hain jo sach mein bind karti hain. Humne unhe use nahi kiya. Print string hai. Agar aap un classes ko yahan bulaoge, program port par ruk sakta hai ya permission maang sakta hai. Lesson deterministic rehti hai kyunki string hai, network nahi.

concept-model: server 203.0.113.10:443 listen, client 198.51.100.20:51515, accept, read GET /menu, write 200. Bind nahi.

```java SocketTraceDemo.java run
public class SocketTraceDemo {
    public static void main(String[] args) {
        // concept-model: sockets named as ip and port. Nothing binds a real port.
        System.out.println("server socket 203.0.113.10:443 listen");
        System.out.println("client socket 198.51.100.20:51515");
        System.out.println("accept connection");
        System.out.println("read GET /menu");
        System.out.println("write 200");
    }
}
```

**Expected output**

```output
server socket 203.0.113.10:443 listen
client socket 198.51.100.20:51515
accept connection
read GET /menu
write 200
```

### 2.2 Listen aur accept

:::steps
title: Listen aur accept
subtitle: Jaise Zerodha aur Listen aur accept
nodes: Listen | Accept | Io
captions: wait | one connection | GET then 200
pill: ok | focus
step: 1. Listen | Listen server wait karta hai. | focus: 0
step: 2. Accept | Accept ek connection pakadta hai. | focus: 1
step: 3. Io | Io read GET /menu aur write 200 hai. | focus: 2
:::

Aakhri teen line: accept connection, read GET /menu, write 200. Listen socket wahi rehta hai, aur accept naya connected socket deta hai is picture mein. Kai clients hon to listen socket baar baar accept karta hai. Hamne ek client dikhaya. Backlog un connections ki line hai jo accept ka wait kar rahi hain. Backlog ka number print nahi hua, kyunki koi queue nahi hai. Bolo: listen darwaza hai, accept ek mehmaan hai. Dono ko ek object mat samjho.

Read aur write connected socket par hote hain, listen socket par nahi. GET /menu wahi request hai jo URL walk ki line 5 thi. 200 wahi success status hai. Body idli is trace mein nahi likhi, taaki socket ka sawal alag rahe. Poora page chahiye to URL wala program dekho. Yahan sawal hai kaun sa IP aur kaun sa port. Data ka swad pehle aa chuka hai.

## 3. Kya bind nahi hua

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Kya bind nahi hua
subtitle: Jaise Zerodha string ko socket class se alag rakh kar dikhaye
nodes: Name | Class | Risk
captions: print | not used | block
pill: ok | focus
step: 1. Name | Name string mein IP aur port hain. | focus: 0
step: 2. Class | Class ServerSocket use nahi hui. | focus: 1
step: 3. Risk | Risk bind se program atak sakta hai. | focus: 2
:::

### 3.1 Concept model

:::steps
title: Concept model
subtitle: Jaise Zerodha aur Concept model
nodes: Name | Class | Risk
captions: print | not used | block
pill: ok | focus
step: 1. Name | Name string mein IP aur port hain. | focus: 0
step: 2. Class | Class ServerSocket use nahi hui. | focus: 1
step: 3. Risk | Risk bind se program atak sakta hai. | focus: 2
:::

Concept-model isliye likha hai kyunki print server jaisa dikhta hai aur server nahi hai. Koi thread accept par soya nahi. Koi firewall rule nahi badla. Koi port conflict nahi, kyunki port liya hi nahi. Agar do students same machine par sachcha 443 bind karen, doosra fail hoga. Lesson mein dono ka print same rehna chahiye. String woh guarantee hai. Zerodha ke 443 par yeh program nahi jaata. Address documentation hai.

localhost, 127.0.0.1, aapki apni machine hai. Humne use bhi nahi chuna, taaki koi soch kar na kahe program ne aapke laptop ka port liya. Documentation range packet bhejne par bhi lesson ki dukaan nahi hai. Aur humne packet bheja nahi. Dono baat bolo: address fake target hai, aur call hui hi nahi.

### 3.2 UDP socket alag hai

:::steps
title: UDP socket alag hai
subtitle: Jaise Zerodha aur UDP socket alag hai
nodes: Tcp | Udp | Same
captions: listen accept | send | port number
pill: ok | focus
step: 1. Tcp | Tcp listen aur accept dikhata hai. | focus: 0
step: 2. Udp | Udp connection ke bina datagram bhej sakta hai. | focus: 1
step: 3. Same | Same port number dono protocols par alag socket ho sakta hai. | focus: 2
:::

TCP socket connection ka kinara hai. UDP socket ek number hai jahan datagram aata hai, bina handshake ke. Port 53 aksar UDP hai. Port 443 is trace mein TCP hai, kyunki HTTPS connection maangta hai. Same number 53 TCP par bhi DNS ke liye khul sakta hai, bade jawab ke liye. Protocol ke bina port adhura hai. Interview mein paanch cheez bolo: client IP, client port, server IP, server port, protocol.

NAT, network address translation, ghar ke router par private address ko ek public address mein badal deta hai aur port bhi badal sakta hai. Hamne NAT print nahi kiya. Documentation addresses already public-looking test numbers hain, private 10.x nahi. Bolo: NAT asli path par hota hai, is string mein nahi. Use socket ke definition mein mat ghusa dena.

## 4. Interview

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Interview
subtitle: Jaise Zerodha darwaza, kinara, aur bind ko alag bol kar dikhaye
nodes: Port | Socket | Bind
captions: number | pair | not done
pill: ok | focus
step: 1. Port | Port program chunta hai. | focus: 0
step: 2. Socket | Socket IP plus port plus protocol hai. | focus: 1
step: 3. Bind | Bind is lesson mein hua hi nahi. | focus: 2
:::

### 4.1 Tees second

:::steps
title: Tees second
subtitle: Jaise Zerodha aur Tees second
nodes: Port | Socket | Bind
captions: number | pair | not done
pill: ok | focus
step: 1. Port | Port program chunta hai. | focus: 0
step: 2. Socket | Socket IP plus port plus protocol hai. | focus: 1
step: 3. Bind | Bind is lesson mein hua hi nahi. | focus: 2
:::

Bolne ka order: port 16-bit number hai. 53, 80, 443 well-known hain. 51515 ephemeral lesson number hai. Socket ek kinara hai. Connection do sockets hain. Listen wait hai. Accept ek client hai. Read aur write connected socket par hain. Phir kaho print string hai, ServerSocket class nahi, concept-model wahan hai jahan server jaisa dikhta hai. Zerodha ka host nahi chhua. Itna pachaas second se kam hai agar aap examples na badlo.

Galat jawab yeh hai ki socket sirf port hai, ya 443 hamesha khula hai aapki machine par, ya 51515 har client ka permanent number hai. Teeno galat hain. Port akela socket nahi. 443 tabhi khula hai jab koi bind kare. 51515 lesson ki choice hai. Yeh teen corrections yaad rakho. Unke bina diagram adhura lagta hai.

### 4.2 Poori journey

:::steps
title: Poori journey
subtitle: Jaise Zerodha aur Poori journey
nodes: Url | Port | Stop
captions: seven lines | two sockets | no packet
pill: ok | focus
step: 1. Url | Url chapter saat line ka order tha. | focus: 0
step: 2. Port | Port chapter un darwazon ka number hai. | focus: 1
step: 3. Stop | Stop packet bahar nahi gaya. | focus: 2
:::

URL walk ne browser se response tak order diya. DNS ne naam ko 203.0.113.10 diya. TCP ne teen messages diye. HTTP ne GET aur 200 diye. Yeh chapter unhe socket par baithata hai: server 203.0.113.10:443, client 198.51.100.20:51515, accept, GET, 200. Ek kahani, alag sawal. Sawal mat mila dena. Jo poochha jaaye wahi print dikhao.

Aage koi live lab nahi hai is module mein. Agar kabhi sachcha server likho, tab ServerSocket, bind, aur ek port jo free ho, aur sirf apni machine par. Documentation address par packet mat bhejo aur kisi company ke 443 ko test target mat banao. Yahan tak string kaafi thi. Print deterministic hai. Wahi exam ka hisaab hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Port 53 is DNS, 80 is HTTP, and 443 is HTTPS. | Port 53 DNS hai, 80 HTTP hai, aur 443 HTTPS hai.
line: 51515 is a fixed ephemeral client port for this lesson. | 51515 is lesson ka fixed ephemeral client port hai.
line: A socket is an IP address, a port, and a protocol. A connection is two sockets. | Socket IP, port, aur protocol hai. Connection do sockets hain.
line: Listen is the door. Accept is one guest. Read is on the connected socket. | Listen darwaza hai. Accept ek mehmaan hai. Read connected socket par hai.
line: I did not bind. The trace is a concept model, a string, not ServerSocket. | Maine bind nahi kiya. Trace concept model hai, string, ServerSocket nahi.
line: Five words: client IP, client port, server IP, server port, protocol. | Paanch shabd: client IP, client port, server IP, server port, protocol.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Well-known ports.** PortMapDemo char line print karta hai: port 53 DNS, port 80 HTTP, port 443 HTTPS, ephemeral client port 51515. Yeh program server ka natak nahi karta. Comment kehta hai yeh in ports ko kholta nahi. 53 par DNS sawal aata hai, aksar UDP, kabhi TCP. 80 par plain HTTP. 443 par HTTPS, matlab TLS ke baad HTTP. Scheme ne URL chapter mein port choose kiya tha. Yahan wahi number akela khada hai, taaki aap use yaad rakho. Zerodha in teen ko use kar sakta hai publicly. Unka extra port hum nahi jaante aur likh nahi rahe.
- **2. Socket.** SocketTraceDemo pehli do line yeh hain: server socket 203.0.113.10:443 listen, client socket 198.51.100.20:51515. Colon IP aur port ko jodta hai. 203.0.113.10 wahi documentation server hai jo URL walk mein tha. 198.51.100.20 doosri documentation range hai, client ke liye. Dono asli Zerodha machines nahi hain. Protocol is line mein TCP maan lo, kyunki baad mein GET padha jaata hai. UDP socket bhi ho sakta hai, par woh is trace mein nahi. Char cheezen pehchaan hain: do IP, do port. Protocol paanchvi hai.
- **3. Kya bind nahi hua.** Concept-model isliye likha hai kyunki print server jaisa dikhta hai aur server nahi hai. Koi thread accept par soya nahi. Koi firewall rule nahi badla. Koi port conflict nahi, kyunki port liya hi nahi. Agar do students same machine par sachcha 443 bind karen, doosra fail hoga. Lesson mein dono ka print same rehna chahiye. String woh guarantee hai. Zerodha ke 443 par yeh program nahi jaata. Address documentation hai.
- **4. Interview.** Bolne ka order: port 16-bit number hai. 53, 80, 443 well-known hain. 51515 ephemeral lesson number hai. Socket ek kinara hai. Connection do sockets hain. Listen wait hai. Accept ek client hai. Read aur write connected socket par hain. Phir kaho print string hai, ServerSocket class nahi, concept-model wahan hai jahan server jaisa dikhta hai. Zerodha ka host nahi chhua. Itna pachaas second se kam hai agar aap examples na badlo.

## Practice Questions

1. 53, 80, aur 443 kis kaam ke hain?

:::answer
**Jawab:** 53 DNS, 80 HTTP, 443 HTTPS. Client lesson port 51515 hai.

1. Program port kholta nahi.
2. 53 aksar UDP hota hai.
3. 443 TCP connection maangta hai.

**Edges:** Extra company port nahi likha.
:::

2. Socket ki pehchaan kya hai?

:::answer
**Jawab:** IP, port, aur protocol. Connection do sockets ka pair hai.

1. Server 203.0.113.10:443.
2. Client 198.51.100.20:51515.
3. Dono documentation hain.

**Edges:** File descriptor print nahi hua.
:::

3. Listen aur accept alag kyun hain?

:::answer
**Jawab:** Listen darwaza hai. Accept ek client hai. Read connected socket par hota hai.

1. Backlog ka number nahi chhapa.
2. Ek client dikhaya.
3. GET /menu URL walk ki line hai.

**Edges:** Body idli is trace mein nahi.
:::

4. 51515 ephemeral kyun hai?

:::answer
**Jawab:** Client ka ooncha port, lesson mein fix. OS asli run par badal sakta hai.

1. Random print badal deta.
2. Well-known server ka hota hai.
3. Do clients alag ports se same 443 ja sakte hain.

**Edges:** TIME_WAIT yahan print nahi hua.
:::

5. Bind kyun nahi kiya?

:::answer
**Jawab:** String deterministic hai. Sachcha 443 conflict aur permission laata hai.

1. ServerSocket class use nahi hui.
2. Firewall nahi badla.
3. Zerodha par gaye nahi.

**Edges:** 127.0.0.1 bhi nahi chuna.
:::

6. Paanch cheez connection ki kya hain?

:::answer
**Jawab:** Client IP, client port, server IP, server port, protocol.

1. UDP par handshake nahi.
2. NAT is string mein nahi.
3. Same port TCP aur UDP par alag ho sakta hai.

**Edges:** Private 10.x use nahi hua.
:::

## Assignment

Char port line print karo: 53 DNS, 80 HTTP, 443 HTTPS, ephemeral client port 51515. Phir socket trace: server 203.0.113.10:443 listen, client 198.51.100.20:51515, accept, read GET /menu, write 200. Jis program mein server jaisa dikhe usme concept-model likho. ServerSocket mat bulao. Zerodha ka host mat likho.

## Q&A

:::qa
Port aur well-known numbers ka matlab kya hai?
---
Port 16-bit number hai, 0 se 65535, jo program chunta hai. 53 DNS, 80 HTTP, 443 HTTPS. 51515 is lesson ka client port hai, ephemeral, fix isliye taaki print same rahe.

0 se 1023 privileged hote hain. Hamne bind nahi kiya, isliye ijazat nahi chahiye. 8080 print nahi hua. Zerodha ka extra port nahi likha.
:::

:::qa
Socket aur connection ka farq kya hai?
---
Socket ek kinara hai: IP, port, protocol. Connection do sockets ka pair hai. Server 203.0.113.10:443 aur client 198.51.100.20:51515. Dono documentation addresses hain.

File descriptor OS ka number hota hai, print nahi hua. Java ki Socket class use nahi hui. UDP socket is trace mein nahi, GET TCP maanta hai.
:::

:::qa
Listen, accept, read alag kaise hain?
---
Listen wait hai, darwaza. Accept ek client pakadta hai aur connected socket deta hai. Read aur write us connected socket par hain, listen socket par nahi.

Backlog ka number nahi hai. Ek client hai. GET /menu aur 200 pehle ke chapters ke hain. Body idli is trace mein jaan boojh kar nahi hai.
:::

:::qa
concept-model socket trace par kyun hai?
---
Print server jaisa dikhta hai aur server nahi hai. Koi thread nahi soya, koi port liya nahi, koi firewall nahi badla. String se print har run same rehta hai.

Do log sachcha 443 bind karen to doosra fail hota hai. Lesson woh conflict nahi chahta. Program Zerodha ke 443 par nahi jaata. 127.0.0.1 bhi nahi chuna.
:::

:::qa
TCP socket aur UDP socket ek port par kaise alag hain?
---
TCP connection ka kinara hai, listen aur accept. UDP datagram ka number hai, bina handshake. Same number 53 dono protocols par alag socket ho sakta hai.

Paanch cheez: client IP, client port, server IP, server port, protocol. NAT port badal sakta hai asli path par. Is string mein NAT nahi hai.
:::

:::qa
URL walk aur yeh chapter alag kyun rehne chahiye?
---
URL saat line ka order hai, browser se response tak. Yeh chapter darwaze ka number aur do sockets hai. Ek kahani hai, sawal alag hain.

Jo poochha jaaye wahi print dikhao. Aage live lab nahi. Sachcha server ho to apni machine, free port, company ka 443 target nahi.
:::

