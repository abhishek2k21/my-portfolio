---
title: "URL type karna"
slug: typing-a-url
section: cs-fundamentals
description: "Browser, DNS, TCP, TLS, HTTP, server, response. Is order mein. missing.local par TCP se pehle ruk jao."
tags: [url, dns, tcp, tls, http]
---

## Introduction

Browser woh program hai jo address bar dikhata hai aur request shuru karta hai. URL ka matlab Uniform Resource Locator hai, poora pata: scheme, host, path. Scheme https hai, matlab TLS ke saath HTTP. Host example.local hai, machine ka naam. Path /menu hai, resource. Amazon ki dukaan yeh URL nahi hai. Hum unka homepage type nahi kar rahe. example.local padhai ka naam hai. TypeUrlDemo saat line is order mein print karta hai: browser, DNS, TCP, TLS, HTTP, server, response.

DNS Domain Name System hai, naam ko IP address mein badalta hai. IP address machine ka number hai. 203.0.113.10 documentation range hai, kisi dukaan ka server nahi. TCP Transmission Control Protocol hai, connection. Handshake us connection ke teen messages hain. Port number hai jo us machine par program chunta hai. 443 HTTPS ka usual port hai. TLS Transport Layer Security hai, encryption. HTTP Hypertext Transfer Protocol hai, request aur response. Server woh program hai jo jawab banata hai. Response status aur body hai. 200 success hai. Body yahan idli hai. Koi socket nahi khulta. Comment concept-model hai.

## 1. Browser

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Browser
subtitle: Jaise Amazon address bar se pehli line padh kar dikhaye
nodes: Scheme | Host | Path
captions: https | example.local | /menu
pill: ok | focus
step: 1. Scheme | Scheme https hai, TLS wala HTTP. | focus: 0
step: 2. Host | Host example.local hai, naam. | focus: 1
step: 3. Path | Path /menu hai, resource. | focus: 2
:::

### 1.1 URL ke teen tukde

:::steps
title: URL ke teen tukde
subtitle: Jaise Amazon aur URL ke teen tukde
nodes: Scheme | Host | Path
captions: https | example.local | /menu
pill: ok | focus
step: 1. Scheme | Scheme https hai, TLS wala HTTP. | focus: 0
step: 2. Host | Host example.local hai, naam. | focus: 1
step: 3. Path | Path /menu hai, resource. | focus: 2
:::

Pehli print line hai: 1 browser reads https://example.local/menu. Browser ne abhi tak network nahi chhua. Usne string tod kar scheme, host, aur path nikaale. Query string, woh ? ke baad ka hissa, yahan nahi hai. Fragment, # ke baad, server tak jaata bhi nahi, browser ke andar rehta hai. Hamne fragment nahi likha. Amazon ka product path yahan nahi hai. Sirf /menu hai, taaki aage ki lines ek hi resource par rahein.

https aur http alag scheme hain. http port 80 sochta hai aur TLS nahi. https port 443 sochta hai aur TLS maangta hai. Browser scheme dekh kar agla kaam choose karta hai. Galat scheme se aap bina encryption ke baat kar sakte ho. Is walk mein scheme https hai, isliye line 4 TLS hai. Scheme ko host mat samjho. Host naam hai. Scheme niyam hai.

### 1.2 Saat line ka order

:::steps
title: Saat line ka order
subtitle: Jaise Amazon aur Saat line ka order
nodes: Read | Name | Rest
captions: browser | then DNS | then the rest
pill: ok | focus
step: 1. Read | Read line 1 browser hai. | focus: 0
step: 2. Name | Name line 2 DNS hai. | focus: 1
step: 3. Rest | Rest line 3 se 7 TCP, TLS, HTTP, server, response hain. | focus: 2
:::

TypeUrlDemo ka order badalna mana hai. 1 browser. 2 DNS example.local se 203.0.113.10. 3 TCP handshake us address ke port 443 par. 4 TLS handshake. 5 HTTP GET /menu. 6 server builds the menu. 7 response 200 body=idli. Agar aap TLS ko DNS se pehle karo, aapke paas abhi number hi nahi. Agar HTTP ko TLS se pehle bhejo, path wire par khula reh sakta hai. Order hi suraksha aur sahi machine hai. Amazon jaisa system bhi naam se shuru hota hai. Hum unki machine nahi chhu rahe.

Har line ek pehle wali par tikti hai. Browser URL todta hai. DNS number deta hai. TCP us number tak connection banata hai. TLS us connection ko encrypt karti hai. HTTP path maangta hai. Server body banata hai. Response client ko 200 aur idli deta hai. Is paragraph ko yaad rakho. Aage ke sections isi order ko kholte hain, ulta nahi. Koi line beech mein jump nahi karti.

concept-model: 1 browser, 2 DNS, 3 TCP port 443, 4 TLS, 5 HTTP GET /menu, 6 server, 7 response 200 body=idli.

```java TypeUrlDemo.java run
public class TypeUrlDemo {
    public static void main(String[] args) {
        // concept-model: browser, DNS, TCP, TLS, HTTP, server, response. Sample addresses only.
        System.out.println("1 browser reads https://example.local/menu");
        System.out.println("2 DNS example.local -> 203.0.113.10");
        System.out.println("3 TCP handshake with 203.0.113.10 port 443");
        System.out.println("4 TLS handshake");
        System.out.println("5 HTTP GET /menu");
        System.out.println("6 server builds the menu");
        System.out.println("7 response 200 body=idli");
    }
}
```

**Expected output**

```output
1 browser reads https://example.local/menu
2 DNS example.local -> 203.0.113.10
3 TCP handshake with 203.0.113.10 port 443
4 TLS handshake
5 HTTP GET /menu
6 server builds the menu
7 response 200 body=idli
```

## 2. DNS

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: DNS
subtitle: Jaise Amazon host ko documentation address bana kar dikhaye
nodes: Host | Ask | Ip
captions: example.local | A | 203.0.113.10
pill: ok | focus
step: 1. Host | Host example.local hai. | focus: 0
step: 2. Ask | Ask A record maangta hai, IPv4. | focus: 1
step: 3. Ip | Ip 203.0.113.10 documentation range hai. | focus: 2
:::

### 2.1 Naam se number

:::steps
title: Naam se number
subtitle: Jaise Amazon aur Naam se number
nodes: Host | Ask | Ip
captions: example.local | A | 203.0.113.10
pill: ok | focus
step: 1. Host | Host example.local hai. | focus: 0
step: 2. Ask | Ask A record maangta hai, IPv4. | focus: 1
step: 3. Ip | Ip 203.0.113.10 documentation range hai. | focus: 2
:::

Line 2 hai: 2 DNS example.local -> 203.0.113.10. A record naam ko IPv4 se jodta hai. IPv4 dotted number hai. Resolver woh hissa hai jo sawal poochhta hai. Yahan resolver ek map hai, pehle chapter jaisa, aur is file ne map dubara nahi likha. Usne jawab seedha print kiya. 203.0.113.10 test range hai. Amazon ka IP yahan nahi likha gaya. Agar number galat ho, baaki chhe line galat machine par jaayengi. Isliye DNS doosra hai, pehla network step.

Cache purana jawab rakh sakta hai. TTL uski der hai. Is walk mein cache ki line nahi hai, taaki order saaf rahe. Bolo: real browser cache dekh sakta hai, phir poochhta hai. Lesson seedha jawab dikhata hai. NXDOMAIN, matlab naam zone mein nahi, is section ka success path nahi hai. Woh aakhri section mein walk ko rokega. Yahan naam mil gaya.

### 2.2 Number ke bina aage nahi

:::steps
title: Number ke bina aage nahi
subtitle: Jaise Amazon aur Number ke bina aage nahi
nodes: Need | Have | Next
captions: IP | 203.0.113.10 | TCP
pill: ok | focus
step: 1. Need | Need TCP ko ek number chahiye. | focus: 0
step: 2. Have | Have line 2 ne number de diya. | focus: 1
step: 3. Next | Next line 3 handshake hai. | focus: 2
:::

TCP hostname se nahi, number se juda hai is picture mein. Browser pehle DNS karta hai, phir SYN bhejta hai. Agar aap line 3 ko line 2 se pehle likho, reader ko lagta hai handshake hawa mein hai. Print ne yeh order rakha. Port 443 line 3 par hai, number ke saath. Port akela kaafi nahi. Same port kai machines par hota hai. Machine IP se chunti hai, program port se.

IPv6 AAAA record hota. Is walk mein nahi hai. Bolo: lesson IPv4 dikhata hai. Dono families ko ek number mat bana dena. Amazon ke paas kai addresses ho sakte hain. Hum ek bhi unka nahi likh rahe. Documentation number kaafi hai order samajhne ke liye. Walk IPv4 par hi tikta hai.

## 3. TCP phir TLS

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: TCP phir TLS
subtitle: Jaise Amazon connection ke baad encryption laga kar dikhaye
nodes: Ip | Port | Tcp
captions: 203.0.113.10 | 443 | handshake
pill: ok | focus
step: 1. Ip | Ip line 2 wala number hai. | focus: 0
step: 2. Port | Port 443 HTTPS ka usual darwaza hai. | focus: 1
step: 3. Tcp | Tcp line 3 handshake hai, data abhi nahi. | focus: 2
:::

### 3.1 Port 443 par handshake

:::steps
title: Port 443 par handshake
subtitle: Jaise Amazon aur Port 443 par handshake
nodes: Ip | Port | Tcp
captions: 203.0.113.10 | 443 | handshake
pill: ok | focus
step: 1. Ip | Ip line 2 wala number hai. | focus: 0
step: 2. Port | Port 443 HTTPS ka usual darwaza hai. | focus: 1
step: 3. Tcp | Tcp line 3 handshake hai, data abhi nahi. | focus: 2
:::

Line 3: 3 TCP handshake with 203.0.113.10 port 443. Handshake SYN, SYN-ACK, ACK hai, pichhle chapter ke numbers ke saath. Is file ne seq=100 dubara nahi likha, taaki walk ki line chhoti rahe. Connection established ke baad hi app bytes bhejta hai. Port 443 ka matlab hai is machine par woh program jo HTTPS sunta hai. 80 HTTP hota, bina TLS. Humne 80 is walk mein nahi chuna, kyunki scheme https hai. Galat port par sahi IP bhi galat program hai.

Client ka apna port bhi hota hai, ephemeral, ek connection ke liye. Woh is line mein nahi hai. Server port 443 fix si kahani hai. Client port baad ke chapter mein 51515 bankar aayega. Yahan usse chhupaya, taaki saat line mein server ka darwaza saaf dikhe. Dono ports milkar connection identify karte hain. Ek port akela nahi.

### 3.2 TLS handshake

:::steps
title: TLS handshake
subtitle: Jaise Amazon aur TLS handshake
nodes: Tcp | Tls | Hide
captions: open | keys | path hidden
pill: ok | focus
step: 1. Tcp | Tcp pehle connection hai. | focus: 0
step: 2. Tls | Tls line 4 keys banati hai. | focus: 1
step: 3. Hide | Hide ke baad path wire par plain nahi rehta. | focus: 2
:::

Line 4: 4 TLS handshake. TLS TCP ke upar aur HTTP ke neeche baithta hai. Pehle keys, phir HTTP bytes encrypt. Certificate server ka naam check karta hai, taaki aap galat machine se baat na karo jab DNS ya koi beech wala bhatka de. Is print mein certificate nahi hai. example.local ka real cert nahi banaya. Bolo: order TCP, phir TLS, phir HTTP. Certificate ka byte dump alag sawal hai. Wire par idli nahi dikhega, pehle HTTP chapter jaisa ciphertext.

Agar TLS fail ho, HTTP line 5 shuru mat karo. Warning ignore karke aage badhna wahi galti hai jo certificate avoid karti hai. Lesson mein fail TLS print nahi hua. Success path line 4 ke baad line 5 hai. Rukna sirf tab dikhaya gaya hai jab DNS hi na mile, aakhri program mein. Do rukne alag hain: naam nahi, ya naam hai par TLS nahi mana. Unhe ek mat bolo.

## 4. HTTP, server, response

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: HTTP, server, response
subtitle: Jaise Amazon GET ke baad 200 aur body la kar dikhaye
nodes: Http | Server | Resp
captions: GET /menu | builds | 200 idli
pill: ok | focus
step: 1. Http | Http line 5 GET /menu hai. | focus: 0
step: 2. Server | Server line 6 menu banata hai. | focus: 1
step: 3. Resp | Resp line 7 status 200 aur body idli hai. | focus: 2
:::

### 4.1 Ant ki teen line

:::steps
title: Ant ki teen line
subtitle: Jaise Amazon aur Ant ki teen line
nodes: Http | Server | Resp
captions: GET /menu | builds | 200 idli
pill: ok | focus
step: 1. Http | Http line 5 GET /menu hai. | focus: 0
step: 2. Server | Server line 6 menu banata hai. | focus: 1
step: 3. Resp | Resp line 7 status 200 aur body idli hai. | focus: 2
:::

Line 5 HTTP GET /menu hai. GET method hai, padhna, body nahi bhejna. Path wahi hai jo browser ne URL se nikala. Line 6 server builds the menu. Server application hai jo request padh kar jawab banati hai. Woh TCP nahi hai. Line 7 response 200 body=idli. Status code 200 ka matlab safal. Body data hai, yahan idli. 404 hota agar path na milta. Hamne 404 is success walk mein nahi rakha. Amazon ka order page nahi hai. idli example hai.

Poora walk ek saans mein: browser URL padhta hai, DNS number deta hai, TCP 443 par connection banata hai, TLS chhupata hai, HTTP GET maangta hai, server menu banata hai, response 200 aur idli lautata hai. Saat numbers, saat kaam. Interview mein isi order mein bolo. Beech mein QUIC ya HTTP/2 ka naam tab do jab poochha jaaye. Default walk yahi saat line hai. Company ka latency number mat jodo.

### 4.2 Naam na mile to ruk jao

:::steps
title: Naam na mile to ruk jao
subtitle: Jaise Amazon aur Naam na mile to ruk jao
nodes: Browser | Nx | Stop
captions: missing.local | NXDOMAIN | no TCP
pill: ok | focus
step: 1. Browser | Browser missing.local padhta hai. | focus: 0
step: 2. Nx | Nx DNS answer NXDOMAIN hai. | focus: 1
step: 3. Stop | Stop TCP, TLS, aur HTTP shuru nahi hote. | focus: 2
:::

UrlFailDemo paanch line hai. 1 browser reads https://missing.local/menu. 2 DNS missing.local -> NXDOMAIN. stop before TCP. no TLS. no HTTP. NXDOMAIN ka matlab naam zone mein nahi. Null ko address mat banao, DNS chapter wahi kehta tha. Yahan asar dikhta hai: bina number ke handshake nahi. Log phir bhi koi purana IP try karte hain. Woh andaza hai. Andaza galat dukaan khol sakta hai. Amazon ke kisi IP par fallback mat likho. Print ruk jaata hai.

Do programs ka farq sirf naam ka milna hai. example.local saat line tak jaata hai. missing.local do line ke baad rukta hai. Dono concept-model hain. Dono example.local ko company nahi banate. Agla chapter port aur socket hai: 443, 80, 53, aur client ka 51515. Woh darwaze ka number hai. Yeh chapter un darwazon tak pahunchne ka order tha.

concept-model: missing.local NXDOMAIN, stop before TCP, no TLS, no HTTP. Koi address invent nahi.

```java UrlFailDemo.java run
public class UrlFailDemo {
    public static void main(String[] args) {
        // concept-model: DNS has no answer, so TCP, TLS, and HTTP never start.
        System.out.println("1 browser reads https://missing.local/menu");
        System.out.println("2 DNS missing.local -> NXDOMAIN");
        System.out.println("stop before TCP");
        System.out.println("no TLS");
        System.out.println("no HTTP");
    }
}
```

**Expected output**

```output
1 browser reads https://missing.local/menu
2 DNS missing.local -> NXDOMAIN
stop before TCP
no TLS
no HTTP
```

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I type a URL and I say seven steps: browser, DNS, TCP, TLS, HTTP, server, response. | Main URL type karta hoon aur saat steps bolta hoon: browser, DNS, TCP, TLS, HTTP, server, response.
line: The scheme is https, the host is example.local, and the path is /menu. | Scheme https hai, host example.local hai, aur path /menu hai.
line: DNS gives 203.0.113.10, a documentation address, before any handshake. | DNS 203.0.113.10 deta hai, documentation address, handshake se pehle.
line: TCP connects on port 443, then TLS, then HTTP GET /menu. | TCP port 443 par judta hai, phir TLS, phir HTTP GET /menu.
line: The server builds the menu and the response is 200 with body idli. | Server menu banata hai aur response 200 hai body idli ke saath.
line: On missing.local I stop at NXDOMAIN, before TCP, TLS, and HTTP. | missing.local par main NXDOMAIN par rukta hoon, TCP, TLS, aur HTTP se pehle.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Browser.** Pehli print line hai: 1 browser reads https://example.local/menu. Browser ne abhi tak network nahi chhua. Usne string tod kar scheme, host, aur path nikaale. Query string, woh ? ke baad ka hissa, yahan nahi hai. Fragment, # ke baad, server tak jaata bhi nahi, browser ke andar rehta hai. Hamne fragment nahi likha. Amazon ka product path yahan nahi hai. Sirf /menu hai, taaki aage ki lines ek hi resource par rahein.
- **2. DNS.** Line 2 hai: 2 DNS example.local -> 203.0.113.10. A record naam ko IPv4 se jodta hai. IPv4 dotted number hai. Resolver woh hissa hai jo sawal poochhta hai. Yahan resolver ek map hai, pehle chapter jaisa, aur is file ne map dubara nahi likha. Usne jawab seedha print kiya. 203.0.113.10 test range hai. Amazon ka IP yahan nahi likha gaya. Agar number galat ho, baaki chhe line galat machine par jaayengi. Isliye DNS doosra hai, pehla network step.
- **3. TCP phir TLS.** Line 3: 3 TCP handshake with 203.0.113.10 port 443. Handshake SYN, SYN-ACK, ACK hai, pichhle chapter ke numbers ke saath. Is file ne seq=100 dubara nahi likha, taaki walk ki line chhoti rahe. Connection established ke baad hi app bytes bhejta hai. Port 443 ka matlab hai is machine par woh program jo HTTPS sunta hai. 80 HTTP hota, bina TLS. Humne 80 is walk mein nahi chuna, kyunki scheme https hai. Galat port par sahi IP bhi galat program hai.
- **4. HTTP, server, response.** Line 5 HTTP GET /menu hai. GET method hai, padhna, body nahi bhejna. Path wahi hai jo browser ne URL se nikala. Line 6 server builds the menu. Server application hai jo request padh kar jawab banati hai. Woh TCP nahi hai. Line 7 response 200 body=idli. Status code 200 ka matlab safal. Body data hai, yahan idli. 404 hota agar path na milta. Hamne 404 is success walk mein nahi rakha. Amazon ka order page nahi hai. idli example hai.

## Practice Questions

1. Saat line ka order kya hai?

:::answer
**Jawab:** Browser, DNS, TCP port 443, TLS, HTTP GET /menu, server builds the menu, response 200 body=idli.

1. Scheme https hai.
2. Host example.local hai.
3. Path /menu hai.

**Edges:** Order ulta mat karo.
:::

2. URL ke tukde kya hain?

:::answer
**Jawab:** Scheme niyam, host naam, path resource. Fragment server tak nahi jaata.

1. http 80 sochta hai, https 443.
2. Query yahan nahi hai.
3. Amazon ka path nahi hai.

**Edges:** example.local padhai ka naam hai.
:::

3. DNS is walk mein kya deta hai?

:::answer
**Jawab:** example.local se 203.0.113.10. Documentation range. Company ka IP nahi.

1. A record IPv4 hai.
2. Bina number TCP nahi.
3. Cache ki line is print mein nahi.

**Edges:** Galat number baaki lines ko galat machine bhejta hai.
:::

4. TLS HTTP se pehle kyun?

:::answer
**Jawab:** Taaki path aur body wire par plain na hon. Pehle TCP, phir TLS, phir GET.

1. Certificate is print mein nahi.
2. TLS fail par GET mat chalu karo.
3. 80 is walk mein nahi, scheme https hai.

**Edges:** Ciphertext pehle HTTP chapter mein tha.
:::

5. 200 aur body kya hain?

:::answer
**Jawab:** 200 success status hai. Body data hai, idli. Server ne menu banaya.

1. GET padhta hai, body nahi bhejta.
2. 404 is success walk mein nahi.
3. Server TCP nahi hai.

**Edges:** Latency ka company number mat jodo.
:::

6. missing.local par kya rukta hai?

:::answer
**Jawab:** DNS NXDOMAIN, phir stop before TCP, no TLS, no HTTP.

1. Purana IP try mat karo.
2. Amazon IP fallback nahi.
3. Dono programs concept-model hain.

**Edges:** Naam milne aur TLS fail alag rukne hain.
:::

## Assignment

Saat line print karo: browser https://example.local/menu, DNS se 203.0.113.10, TCP port 443, TLS, HTTP GET /menu, server builds the menu, response 200 body=idli. Phir missing.local par NXDOMAIN ke baad stop before TCP, no TLS, no HTTP. Comment concept-model. Amazon ka path ya IP mat likhna. Socket mat kholna.

## Q&A

:::qa
URL type karte hi kaun se saat kaam order mein hote hain?
---
Browser URL padhta hai. DNS naam ko IP deta hai. TCP port 443 par handshake karta hai. TLS encrypt karta hai. HTTP GET /menu bhejta hai. Server menu banata hai. Response 200 aur body idli deta hai.

Order mat badlo. TLS se pehle number chahiye. HTTP se pehle TLS, warna path khula reh sakta hai. example.local Amazon ki dukaan nahi hai. Address documentation range hai.
:::

:::qa
Scheme, host, path, aur fragment alag kya hain?
---
Scheme niyam hai, https ya http. Host naam hai, example.local. Path resource hai, /menu. Fragment # ke baad browser ke andar rehta hai, server tak nahi jaata.

http port 80 aur bina TLS. https port 443 aur TLS. Query ? yahan nahi hai. Amazon ka product path is string mein nahi hai.
:::

:::qa
Line 2 aur line 3 ek doosre par kaise tikte hain?
---
Line 2 DNS se 203.0.113.10 deta hai. Line 3 usi number par port 443 se handshake karti hai. Bina number handshake hawa mein hai. Port akela machine nahi chunta.

A record IPv4 hai. IPv6 is walk mein nahi. Galat IP baaki lines ko galat machine bhejta hai. Company ka address likha nahi gaya.
:::

:::qa
TLS is walk mein kahan baithta hai?
---
TCP ke baad aur HTTP se pehle, line 4. Keys, phir GET encrypt. Certificate naam check karta hai, par is print mein certificate nahi hai.

TLS fail ho to GET shuru mat karo. Woh rukna NXDOMAIN wale rukne se alag hai. NXDOMAIN par TCP hi nahi banta. Wire par idli plain nahi dikhta.
:::

:::qa
Server aur response ka matlab kya hai?
---
Server application hai jo menu banati hai, line 6. Woh TCP nahi hai. Response line 7 status 200 aur body idli hai. 200 safal hai. GET ne body nahi bheji.

404 success walk mein nahi hai. QUIC ya HTTP/2 tab bolo jab poochha jaaye. Company ka latency mat jodo. idli example hai.
:::

:::qa
missing.local walk ko kahan kaat-ta hai?
---
Browser URL padhta hai, DNS NXDOMAIN deta hai, phir stop before TCP, no TLS, no HTTP. Naam nahi mila to number nahi, to handshake nahi.

Purana IP try mat karo aur kisi company ke address par fallback mat likho. example.local wala program saat line tak jaata hai. Dono concept-model hain.
:::

