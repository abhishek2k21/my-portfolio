---
title: "OSI aur TCP/IP"
slug: osi-and-tcpip
section: cs-fundamentals
description: "Saat OSI layers aur chaar TCP/IP layers. Packet neeche jaata hai aur upar wapas. Koi wire nahi."
tags: [osi, tcpip, layers, network]
---

## Introduction

OSI ek model hai, saat layers ke naam, taaki log packet ki yatra alag alag kaam mein baant saken. Layer ek kaam ka hissa hai, poori app nahi. TCP/IP wahi yatra kam naam mein karta hai: application, transport, internet, link. Google Maps ka tile server yeh file nahi hai. Program lines print karta hai. Koi socket nahi khulta. Wire par bits nahi jaate.

Pehla program hello ko saat layers se neeche le jaata hai: application, presentation, session, transport, network, data link, physical. Phir bits on the wire, phir upar wapas application hello. Doosra program wahi GET /menu ko chaar TCP/IP naam se neeche dikhata hai aur peer application tak pahunchata hai. Menu yahan ek example path hai, kisi company ka private API nahi.

## 1. Saat naam

:::company
name: Google Maps
url: https://www.google.com/maps
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Saat naam
subtitle: Jaise Google Maps hello ko neeche aur upar le ja kar dikhaye
nodes: App | Mid | Wire
captions: hello | headers | bits
pill: ok | focus
step: 1. App | App message hello se shuru hota hai. | focus: 0
step: 2. Mid | Mid layers header jodti hain, har kaam alag. | focus: 1
step: 3. Wire | Wire physical par bits hain. | focus: 2
:::

### 1.1 Neeche ka order

:::steps
title: Neeche ka order
subtitle: Jaise Google Maps aur Neeche ka order
nodes: App | Mid | Wire
captions: hello | headers | bits
pill: ok | focus
step: 1. App | App message hello se shuru hota hai. | focus: 0
step: 2. Mid | Mid layers header jodti hain, har kaam alag. | focus: 1
step: 3. Wire | Wire physical par bits hain. | focus: 2
:::

Application woh hai jo user dekhta hai, jaise GET ya hello. Presentation format aur encryption ki purani jagah hai. Session connection ki baat ko naam deti hai. Transport port aur reliability, TCP yahan baithta hai. Network IP address se machine dhoondhti hai. Data link ek hop, MAC, frame. Physical bit, cable ya radio. Saat naam ratna kaafi nahi. Har naam ka ek kaam bolo. LayerWalkDemo yahi order print karta hai, down 1 se down 7.

Neeche jaate waqt har layer apna header jodti hai. Upar aate waqt utarti hai. Isliye receiver ulta order chalata hai: physical pehle, application aakhir mein. Program upar sirf ek line print karta hai, up physical then application hello, taaki aap ulta order yaad rakho. Har header ka byte dump yahan nahi hai. Idea encapsulation of headers hai, OOP wala encapsulation nahi. Naam same, matlab packet ke andar chhupana.

Hello saat layers se neeche jaata hai, bits, phir upar application tak.

```java LayerWalkDemo.java run
public class LayerWalkDemo {
    public static void main(String[] args) {
        // A short hello walks down seven OSI layers. The peer walks back up.
        String[] layers = {"application", "presentation", "session", "transport", "network", "data link", "physical"};
        for (int i = 0; i < layers.length; i++) {
            System.out.println("down " + (i + 1) + " " + layers[i]);
        }
        System.out.println("bits on the wire");
        System.out.println("up physical then application hello");
    }
}
```

**Expected output**

```output
down 1 application
down 2 presentation
down 3 session
down 4 transport
down 5 network
down 6 data link
down 7 physical
bits on the wire
up physical then application hello
```

### 1.2 Kaun si aaj zinda hai

:::steps
title: Kaun si aaj zinda hai
subtitle: Jaise Google Maps aur Kaun si aaj zinda hai
nodes: Used | Folded | Name
captions: TCP IP | session | still say
pill: ok | focus
step: 1. Used | Used transport aur network roz ke naam hain. | focus: 0
step: 2. Folded | Folded session aksar application mein chhup jaati hai. | focus: 1
step: 3. Name | Name phir bhi saat bolo jab model poochha jaaye. | focus: 2
:::

Aaj ki applications TCP aur IP seedhe bolti hain. Presentation aur session alag products kam hain. Unka kaam TLS aur app ke andar chala gaya. Phir bhi OSI poochha jaaye to saat naam sahi order mein hone chahiye. Galat order, jaise network ko physical se neeche, packet ko tod deta hai. Order yaad rakho: application se physical tak neeche. Upar ulta.

Map tile request bhi yahi layers use karti hai. App tile maangti hai. Transport usko TCP mein rakhta hai. Network IP se server tak le jaata hai. Link ek hop. Physical radio ya cable. Google Maps jaisa system aise tile la sakta hai. Hum unka tile size nahi likh rahe. Path /menu example hai, unka URL nahi.

## 2. Chaar naam

:::company
name: Google Maps
url: https://www.google.com/maps
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Chaar naam
subtitle: Jaise Google Maps GET /menu ko TCP/IP se neeche le ja kar dikhaye
nodes: App | TCP | IP
captions: GET | transport | internet
pill: ok | focus
step: 1. App | App HTTP GET /menu hai. | focus: 0
step: 2. TCP | TCP transport hai, port aur reliability. | focus: 1
step: 3. IP | IP internet hai, machine ka address. | focus: 2
:::

### 2.1 Application se link

:::steps
title: Application se link
subtitle: Jaise Google Maps aur Application se link
nodes: App | TCP | IP
captions: GET | transport | internet
pill: ok | focus
step: 1. App | App HTTP GET /menu hai. | focus: 0
step: 2. TCP | TCP transport hai, port aur reliability. | focus: 1
step: 3. IP | IP internet hai, machine ka address. | focus: 2
:::

TcpIpWalkDemo chaar lines neeche karta hai: application HTTP GET /menu, transport TCP, internet IP, link ethernet. Phir peer application receives GET /menu. Link yahan ethernet likha hai, ek example. Wi-Fi bhi link hai. Internet layer ka naam network layer se milta hai OSI mein. Transport wahi TCP. Application mein HTTP, DNS, aur bahut kuch aata hai. Chaar naam saat ka summary hain, replacement nahi jab koi saat poochhe.

Peer ka matlab doosri side ka wahi layer. Application peer application se baat karti hai, beech ki layers unke liye chhupi hoti hain. Isliye aap HTTP likhte ho aur cable nahi. Cable phir bhi zaroori hai. Model yeh chhupata hai taaki aap ek layer badal sako. Ethernet ko Wi-Fi se badlo, GET same reh sakta hai. Yahi layering ka fayda hai.

GET /menu application, TCP, IP, ethernet se neeche jaata hai aur peer application tak pahunchta hai.

```java TcpIpWalkDemo.java run
public class TcpIpWalkDemo {
    public static void main(String[] args) {
        // TCP/IP uses fewer names for the same trip down the stack.
        System.out.println("application HTTP GET /menu");
        System.out.println("transport TCP");
        System.out.println("internet IP");
        System.out.println("link ethernet");
        System.out.println("peer application receives GET /menu");
    }
}
```

**Expected output**

```output
application HTTP GET /menu
transport TCP
internet IP
link ethernet
peer application receives GET /menu
```

### 2.2 Header alag kaam

:::steps
title: Header alag kaam
subtitle: Jaise Google Maps aur Header alag kaam
nodes: Port | Ip | Mac
captions: which app | which machine | which hop
pill: ok | focus
step: 1. Port | Port batata hai machine par kaun si application. | focus: 0
step: 2. Ip | Ip batata hai kaun si machine. | focus: 1
step: 3. Mac | Mac batata hai is hop par kaun sa NIC. | focus: 2
:::

Teen addresses mix mat karo. Port 443 application ko chunta hai, TLS wali. IP machine ko chunta hai, jaise documentation address baad ke chapter mein. MAC ek local hop ka hardware address hai, router ke baad badal jaata hai. Packet har hop par naya MAC le sakta hai aur IP same rakh sakta hai. Isliye MAC ko end to end mat bolo. IP end to end hai is simple picture mein. Port bhi end to end hai, application tak.

PDU ka naam exam mein aata hai. Application data, transport segment, network packet, link frame, physical bits. Naam yaad rakhna kaam se kam zaroori hai. Kaam yeh hai ki neeche jaate header badhta hai. Hamne PDU print nahi kiya. Agar poochha jaaye: segment TCP ka hai, packet IP ka, frame link ka. Teen shabd.

## 3. Kya model nahi karta

:::company
name: Google Maps
url: https://www.google.com/maps
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Kya model nahi karta
subtitle: Jaise Google Maps layers ko company ka design mat keh kar dikhaye
nodes: Print | Socket | Real
captions: lines | closed | later
pill: ok | focus
step: 1. Print | Print order dikhata hai. | focus: 0
step: 2. Socket | Socket nahi khula. | focus: 1
step: 3. Real | Real TCP baad ke chapter mein teen steps hai. | focus: 2
:::

### 3.1 Koi packet nahi gaya

:::steps
title: Koi packet nahi gaya
subtitle: Jaise Google Maps aur Koi packet nahi gaya
nodes: Print | Socket | Real
captions: lines | closed | later
pill: ok | focus
step: 1. Print | Print order dikhata hai. | focus: 0
step: 2. Socket | Socket nahi khula. | focus: 1
step: 3. Real | Real TCP baad ke chapter mein teen steps hai. | focus: 2
:::

Yeh programs network interface use nahi karte. Koi DNS lookup nahi, koi TCP handshake nahi. Woh agle chapters hain. Yahan sirf naam ka order hai. Agar aap socho ki hello kisi server tak gaya, woh galat hai. Print local hai. Concept itna hai ki neeche header jodna aur upar hatana. Implementation baad mein.

OSI ko kabhi kabhi protocol suite samajh liya jaata hai. Woh model hai. TCP/IP suite sach mein chalti hai. Dono ko ek product mat bolo. Model sawal poochhne ke liye hai: yeh kaam kis layer ka hai? Suite code hai. Interview mein yeh farq aapko galat byte dump se bachata hai.

### 3.2 Security kahan hai

:::steps
title: Security kahan hai
subtitle: Jaise Google Maps aur Security kahan hai
nodes: Tls | App | Not
captions: transport ke upar | http | link only
pill: ok | focus
step: 1. Tls | Tls application aur TCP ke beech baithta hai, practical taur par. | focus: 0
step: 2. App | App HTTP TLS ke upar chalti hai jab HTTPS ho. | focus: 1
step: 3. Not | Not link encryption end to end nahi hoti. | focus: 2
:::

HTTPS agle chapter mein khulega. Yahan itna: TLS application data ko encrypt karti hai TCP ko dene se pehle. Link layer encryption, jaise Wi-Fi password, sirf ek hop hai. Router ke baad woh khul sakti hai. End to end ke liye TLS chahiye. OSI mein log ise presentation ke paas rakhte hain. TCP/IP mein yeh application ke neeche, transport ke upar, ek practical jagah hai. Naam se ladna kam, jagah sahi rakhna zyada.

Firewall aksar transport ya network par filter karta hai, port aur IP se. Woh application ka poora matlab nahi dekhata jab TLS ho, kyunki bytes cipher hain. Isliye sirf port 443 allow karna HTTP path nahi dekh sakta. Yeh limit bolo. Security layer ek hi nahi hai. Har layer par alag sawal hai.

## 4. Agla HTTP hai

:::company
name: Google Maps
url: https://www.google.com/maps
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Agla HTTP hai
subtitle: Jaise Google Maps layers ke upar request aur response rakh kar dikhaye
nodes: Seven | Four | Same
captions: OSI | TCP/IP | trip
pill: ok | focus
step: 1. Seven | Seven application se physical tak. | focus: 0
step: 2. Four | Four application, transport, internet, link. | focus: 1
step: 3. Same | Same trip hai, kam naam. | focus: 2
:::

### 4.1 Naam ka order

:::steps
title: Naam ka order
subtitle: Jaise Google Maps aur Naam ka order
nodes: Seven | Four | Same
captions: OSI | TCP/IP | trip
pill: ok | focus
step: 1. Seven | Seven application se physical tak. | focus: 0
step: 2. Four | Four application, transport, internet, link. | focus: 1
step: 3. Same | Same trip hai, kam naam. | focus: 2
:::

Dono programs ek hi trip hain. Saat naam model hai. Chaar naam suite ki bhasha hai. GET /menu neeche gaya aur peer tak wapas aaya, print mein. Koi tile download nahi hua. Google Maps jaisa system layers use kar sakta hai. Hum unka server nahi bula rahe. Agla chapter HTTP request aur HTTPS ka TLS hai.

Interview mein saat naam ek saans mein, phir har ek ka ek kaam, phir chaar naam ka map. Port, IP, aur MAC ko teen alag addresses bolo. End to end IP aur port. MAC ek hop. Yeh pachas second ka jawab hai. Byte dump mat shuru karo jab tak poochha na jaaye.

### 4.2 Jo abhi nahi hua

:::steps
title: Jo abhi nahi hua
subtitle: Jaise Google Maps aur Jo abhi nahi hua
nodes: Dns | Tcp | Http
captions: later | later | next
pill: ok | focus
step: 1. Dns | Dns naam se address abhi nahi dhunda. | focus: 0
step: 2. Tcp | Tcp teen steps abhi print nahi hue. | focus: 1
step: 3. Http | Http request line agle chapter mein khulegi. | focus: 2
:::

Is chapter ne sirf order diya. DNS, TCP handshake, aur HTTP status baaki hain. Unhe yahin mat ghusa dena. Har chapter ek sawal. Yahan sawal: layer ka naam aur uska kaam. Agla sawal: request kaisi dikhti hai aur TLS kahan baithta hai. Phir DNS. Phir TCP aur UDP. Phir poora URL. Phir port aur socket. Ek sawal ko doosre chapter mein mat phenko.

Path /menu aur hello dono examples hain. Kisi company ka internal path nahi. Documentation address bhi abhi nahi aaya. Jab aaye, 203.0.113 jaise test range hoga, sachchi machine nahi. Abhi sirf naam hain. Agla chapter request line kholega, aur uske baad DNS address dega. Yahan packet bahar nahi gaya, kisi server tak nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: OSI goes down from application to physical, seven names. | OSI application se physical tak neeche jaata hai, saat naam.
line: TCP/IP says application, transport, internet, and link. | TCP/IP application, transport, internet, aur link kehta hai.
line: A port chooses the app. An IP address chooses the machine. A MAC address is one hop. | Port app chunta hai. IP machine chunta hai. MAC ek hop hai.
line: TLS is end to end. A Wi-Fi password is one hop. | TLS end to end hai. Wi-Fi password ek hop hai.
line: OSI is a model. TCP/IP is the suite that runs. | OSI model hai. TCP/IP suite hai jo chalti hai.
line: This print did not open a socket. | Is print ne socket nahi khola.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Saat naam.** Application woh hai jo user dekhta hai, jaise GET ya hello. Presentation format aur encryption ki purani jagah hai. Session connection ki baat ko naam deti hai. Transport port aur reliability, TCP yahan baithta hai. Network IP address se machine dhoondhti hai. Data link ek hop, MAC, frame. Physical bit, cable ya radio. Saat naam ratna kaafi nahi. Har naam ka ek kaam bolo. LayerWalkDemo yahi order print karta hai, down 1 se down 7.
- **2. Chaar naam.** TcpIpWalkDemo chaar lines neeche karta hai: application HTTP GET /menu, transport TCP, internet IP, link ethernet. Phir peer application receives GET /menu. Link yahan ethernet likha hai, ek example. Wi-Fi bhi link hai. Internet layer ka naam network layer se milta hai OSI mein. Transport wahi TCP. Application mein HTTP, DNS, aur bahut kuch aata hai. Chaar naam saat ka summary hain, replacement nahi jab koi saat poochhe.
- **3. Kya model nahi karta.** Yeh programs network interface use nahi karte. Koi DNS lookup nahi, koi TCP handshake nahi. Woh agle chapters hain. Yahan sirf naam ka order hai. Agar aap socho ki hello kisi server tak gaya, woh galat hai. Print local hai. Concept itna hai ki neeche header jodna aur upar hatana. Implementation baad mein.
- **4. Agla HTTP hai.** Dono programs ek hi trip hain. Saat naam model hai. Chaar naam suite ki bhasha hai. GET /menu neeche gaya aur peer tak wapas aaya, print mein. Koi tile download nahi hua. Google Maps jaisa system layers use kar sakta hai. Hum unka server nahi bula rahe. Agla chapter HTTP request aur HTTPS ka TLS hai.

## Practice Questions

1. OSI ke saat naam neeche kis order mein hain?

:::answer
**Jawab:** Application, presentation, session, transport, network, data link, physical.

1. Upar aate waqt ulta.
2. Har layer header jodti hai.
3. Physical bits hain.

**Edges:** Galat order packet ko tod deta hai.
:::

2. TCP/IP ke chaar naam kya hain?

:::answer
**Jawab:** Application, transport, internet, link.

1. GET /menu application hai.
2. TCP transport hai.
3. Ethernet link ka ek example hai.

**Edges:** Chaar saat ka summary hain, jab koi saat poochhe tab bhi saat bolo.
:::

3. Port, IP, aur MAC alag kaise hain?

:::answer
**Jawab:** Port application. IP machine. MAC ek hop, router ke baad badal sakta hai.

1. 443 TLS wali application hai.
2. IP end to end is simple picture mein.
3. MAC end to end nahi.

**Edges:** Teen addresses ek mat bolo.
:::

4. TLS kis jagah baithta hai?

:::answer
**Jawab:** Application data ko TCP se pehle encrypt. Link encryption ek hop hai.

1. HTTPS agle chapter mein hai.
2. Wi-Fi password end to end nahi.
3. Firewall port dekhta hai, path nahi jab cipher ho.

**Edges:** Security ek layer nahi hai.
:::

5. OSI suite kyun nahi hai?

:::answer
**Jawab:** Woh model hai. TCP/IP suite chalti hai. Model sawal poochhta hai, suite code hai.

1. Session aaj aksar app mein chhupi hai.
2. Naam phir bhi saat hone chahiye.
3. Byte dump yahan nahi hai.

**Edges:** GET /menu kisi company ka private path nahi.
:::

6. Is program ne socket kyun nahi khola?

:::answer
**Jawab:** Sirf naam ka order chahiye tha. Packet bahar nahi gaya.

1. DNS aur handshake agle chapters hain.
2. Print local hai.
3. Tile download nahi hua.

**Edges:** Company ka tile size nahi likha.
:::

## Assignment

Saat OSI naam neeche ke order mein print karo, phir ek line upar wapas application tak. Phir GET /menu ko application, TCP, IP, ethernet se neeche dikhao. Comment mein likho port, IP, aur MAC teen alag addresses hain, aur koi socket nahi khula. Company ka URL path mat likhna.

## Q&A

:::qa
OSI ki saat layers ka kaam ek ek line mein kya hai?
---
Application user ka message. Presentation format. Session baat ka naam. Transport port aur reliability. Network machine tak IP. Data link ek hop. Physical bits.

Neeche har layer header jodti hai. Upar hatati hai. Order application se physical tak hai. Ulta order packet ko tod deta hai. Saat naam model hain, suite nahi.
:::

:::qa
TCP/IP saat ko chaar mein kaise samet-ta hai?
---
Application mein HTTP aur DNS. Transport TCP. Internet IP, OSI network jaisa. Link ethernet ya Wi-Fi, data link aur physical ka hissa. Session aur presentation aksar app aur TLS mein chhup jaate hain.

Chaar naam summary hain. Koi saat poochhe to saat bolo. GET /menu neeche jaakar peer application tak pahunchta hai, print mein. Koi socket nahi khula.
:::

:::qa
Port, IP, aur MAC ko ek address kyun nahi kehte?
---
Port application chunta hai, jaise 443. IP machine chunta hai. MAC sirf is hop ka hardware hai aur router ke baad badal sakta hai. IP aur port end to end hain is picture mein. MAC nahi.

Packet naya MAC le sakta hai aur IP same rakh sakta hai. Isliye MAC ko end to end mat bolo. Teen sawal, teen numbers.
:::

:::qa
TLS link encryption se alag kaise hai?
---
TLS application data ko TCP se pehle encrypt karti hai, end to end. Wi-Fi password ek hop hai. Router ke baad woh khul sakti hai. End to end ke liye TLS chahiye.

Firewall port 443 dekhta hai aur cipher ke andar ka path nahi. Security ek layer nahi. HTTPS agle chapter mein khulega.
:::

:::qa
PDU ke teen naam kya hain?
---
Segment TCP ka hai. Packet IP ka. Frame link ka. Neeche jaate header badhta hai. Naam kaam se kam zaroori hai, phir bhi exam mein aata hai.

Hamne byte dump nahi diya. Idea header jodna aur hatana hai. OOP wala encapsulation yahan packet ke andar chhupana hai, class ka private field nahi.
:::

:::qa
Is chapter ne network kyun nahi chhua?
---
Sawaal naam ka order tha. DNS, handshake, aur HTTP status agle chapters hain. Print local hai. Hello kisi server tak nahi gaya.

Google Maps jaisa system layers use kar sakta hai. Tile size aur unka path yahan nahi hai. /menu example hai.
:::

