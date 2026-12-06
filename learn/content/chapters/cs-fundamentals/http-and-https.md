---
title: "HTTP aur HTTPS"
slug: http-and-https
section: cs-fundamentals
description: "GET request aur 200 response. HTTPS wahi HTTP hai TLS ke baad. Wire par idli cipher hai."
tags: [http, https, tls, status]
---

## Introduction

HTTP ek application protocol hai. Client request bhejta hai, server response deta hai. Request line method, path, aur version hai, jaise GET /menu HTTP/1.1. Header extra jaankari hai, jaise Host. Body tab hota hai jab data bhejna ho. GET mein body nahi. Response status line se shuru hota hai, jaise 200 OK. LinkedIn ka feed yeh file nahi hai. Path /menu example hai.

HTTPS HTTP hai TLS ke upar. TLS pehle handshake karti hai, phir HTTP bytes encrypt hote hain. Wire par idli shabd nahi dikhta, ciphertext dikhta hai. Pehla program plain HTTP print karta hai: request, Host example.local, 200, body idli. Doosra program TCP, TLS, phir HTTP, phir status 200, phir wire ciphertext. example.local sachchi company nahi hai. Koi socket nahi khulta.

## 1. Request

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Request
subtitle: Jaise LinkedIn GET line aur Host header likh kar dikhaye
nodes: Line | Header | Body
captions: GET | Host | none
pill: ok | focus
step: 1. Line | Line method path version hai. | focus: 0
step: 2. Header | Header Host example.local hai. | focus: 1
step: 3. Body | Body GET par khali hai. | focus: 2
:::

### 1.1 Teen hisse

:::steps
title: Teen hisse
subtitle: Jaise LinkedIn aur Teen hisse
nodes: Line | Header | Body
captions: GET | Host | none
pill: ok | focus
step: 1. Line | Line method path version hai. | focus: 0
step: 2. Header | Header Host example.local hai. | focus: 1
step: 3. Body | Body GET par khali hai. | focus: 2
:::

Method batata hai kya karna hai. GET padho, POST bhejo, PUT badlo, DELETE hatao. Path resource hai, /menu. Version HTTP/1.1. Host header batata hai kaun si site, kyunki ek IP par kai naam ho sakte hain. Bina Host ke server galat site chun sakta hai. HttpTraceDemo yahi line aur header print karta hai. Body nahi, kyunki GET data nahi bhej raha. POST par body hoti, jaise form. Yahan nahi.

Safe method ka matlab hai server ki state na badle. GET safe maana jaata hai. POST nahi. Idempotent ka matlab hai ek baar ya kai baar, same effect. PUT aur DELETE aksar idempotent hote hain. POST nahi, do baar do orders. Yeh delivery wale idempotent se milta hai. HTTP method choose karte waqt yeh do shabd bolo. Galat method do baar click par do orders bana deta hai.

Plain HTTP: GET /menu HTTP/1.1, Host example.local, status 200, body idli. Koi socket nahi.

```java HttpTraceDemo.java run
public class HttpTraceDemo {
    public static void main(String[] args) {
        // A minimal HTTP request and the status line that answers it.
        System.out.println("request GET /menu HTTP/1.1");
        System.out.println("header Host example.local");
        System.out.println("response HTTP/1.1 200 OK");
        System.out.println("body idli");
    }
}
```

**Expected output**

```output
request GET /menu HTTP/1.1
header Host example.local
response HTTP/1.1 200 OK
body idli
```

### 1.2 Status code

:::steps
title: Status code
subtitle: Jaise LinkedIn aur Status code
nodes: 200 | 404 | 500
captions: ok | missing | server
pill: ok | focus
step: 1. 200 | 200 kaam ho gaya. | focus: 0
step: 2. 404 | 404 resource nahi mila. | focus: 1
step: 3. 500 | 500 server ke andar galti. | focus: 2
:::

Status teen families hain. 2xx safal, 200 OK, 201 created. 4xx client ki galti, 400 bad request, 401 login nahi, 403 mana, 404 nahi mila, 429 bahut requests. 5xx server ki galti. Hamara print 200 hai kyunki menu mil gaya. 404 tab hota jab path galat ho. 500 tab jab server exception le. Client ko 500 par retry sochna, 404 par path theek karna. Dono par andha retry mat karo.

Body response ka data hai, yahan idli. Header Content-Type batata hai yeh text hai ya JSON. Hamne woh header print nahi kiya, taaki line chhoti rahe. Interview mein bolo: status pehle, phir headers, phir body. Galat order parser tod deta hai. HTTP/1.1 text hai. HTTP/2 binary frames hain, idea same. Yahan 1.1 ka text hai.

## 2. HTTPS

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: HTTPS
subtitle: Jaise LinkedIn TLS handshake ke baad HTTP chhupa kar dikhaye
nodes: Tcp | Tls | Http
captions: connected | handshake | inside
pill: ok | focus
step: 1. Tcp | Tcp connection pehle banti hai. | focus: 0
step: 2. Tls | Tls handshake keys banati hai. | focus: 1
step: 3. Http | Http GET uske andar chalta hai. | focus: 2
:::

### 2.1 Pehle TLS

:::steps
title: Pehle TLS
subtitle: Jaise LinkedIn aur Pehle TLS
nodes: Tcp | Tls | Http
captions: connected | handshake | inside
pill: ok | focus
step: 1. Tcp | Tcp connection pehle banti hai. | focus: 0
step: 2. Tls | Tls handshake keys banati hai. | focus: 1
step: 3. Http | Http GET uske andar chalta hai. | focus: 2
:::

HttpsExtraDemo order yeh hai: TCP connected, TLS handshake done, HTTP GET /menu inside TLS, status 200, wire shows ciphertext. Bina TLS ke pehla program idli dikhata hai. TLS ke saath wire idli nahi dikhati. Beech ka router path nahi padh sakta. Yahi end to end tha OSI chapter mein. Certificate server ka naam sach karta hai. example.local ka certificate yahan nahi hai. Handshake ka byte bhi nahi. Order kaafi hai.

TLS version aur cipher suite yahan nahi hain. Purana SSL naam ab TLS hai. SSL bolte waqt TLS ka matlab rakho, purana broken protocol nahi. Certificate expire ho to browser warning deta hai. Hamne warning print nahi ki. Bolo: naam match hona chahiye, warna aap galat server se baat kar sakte ho. LinkedIn jaisa system HTTPS use karta hai publicly. Hum unka certificate nahi dikha rahe.

TCP, phir TLS, phir HTTP. Status 200. Wire par ciphertext, idli nahi.

```java HttpsExtraDemo.java run
public class HttpsExtraDemo {
    public static void main(String[] args) {
        // HTTPS is HTTP after TLS. The wire carries ciphertext, not the word idli.
        System.out.println("TCP connected");
        System.out.println("TLS handshake done");
        System.out.println("HTTP GET /menu inside TLS");
        System.out.println("status 200");
        System.out.println("wire shows ciphertext");
    }
}
```

**Expected output**

```output
TCP connected
TLS handshake done
HTTP GET /menu inside TLS
status 200
wire shows ciphertext
```

### 2.2 Cookie aur cache

:::steps
title: Cookie aur cache
subtitle: Jaise LinkedIn aur Cookie aur cache
nodes: Cookie | Cache | Care
captions: session | 304 | private
pill: ok | focus
step: 1. Cookie | Cookie client ke paas chhota token hai. | focus: 0
step: 2. Cache | Cache purana response dubara use kar sakta hai. | focus: 1
step: 3. Care | Care private data cache mein mat chhodo. | focus: 2
:::

Cookie server ka chhota data hai jo browser agle request par wapas bhejta hai. Session id yahin rakhi jaati hai. HttpOnly flag JavaScript ko cookie padhne se rokta hai. Secure flag sirf HTTPS par bhejta hai. Hamne cookie print nahi ki. Naam itne hain. Session ko URL mein mat daalo, log mein leak hota hai. Cookie header mein rakho.

Cache-Control batata hai response kitni der rakha jaaye. 304 Not Modified kehta hai body dobara mat bhejo, purana theek hai. Yeh bandwidth bachata hai. Private page par public cache mat lagao, warna doosra user aapka menu dekh sakta hai. Redis wala cache alag tha, server ke paas. Yahan browser cache hai. Dono stale ho sakte hain. Dono ko ek mat bolo.

## 3. Galat status

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Galat status
subtitle: Jaise LinkedIn 200 aur error ko alag rakh kar dikhaye
nodes: Ok | Empty | Lie
captions: 200 | body | error inside
pill: ok | focus
step: 1. Ok | Ok 200 tab bolo jab kaam sach mein hua. | focus: 0
step: 2. Empty | Empty body 200 par bhi ho sakta hai, lekin error nahi. | focus: 1
step: 3. Lie | Lie tab hai jab 200 ke andar error JSON ho. | focus: 2
:::

### 3.1 200 ka matlab data

:::steps
title: 200 ka matlab data
subtitle: Jaise LinkedIn aur 200 ka matlab data
nodes: Ok | Empty | Lie
captions: 200 | body | error inside
pill: ok | focus
step: 1. Ok | Ok 200 tab bolo jab kaam sach mein hua. | focus: 0
step: 2. Empty | Empty body 200 par bhi ho sakta hai, lekin error nahi. | focus: 1
step: 3. Lie | Lie tab hai jab 200 ke andar error JSON ho. | focus: 2
:::

Kai APIs 200 ke body mein error chhupa deti hain. Client sochta hai safal, phir field missing. Status ko sach rakho. 4xx client theek kare. 5xx server theek kare. 200 tab jab menu idli jaisa data ho. Hamara body idli hai, error nahi. Yeh chhoti imaandari badi debugging bachati hai.

Redirect 301 ya 302 doosra URL deta hai. Browser khud naya request karta hai. Hamne redirect nahi dikhaya. Loop tab banta hai jab do URL ek doosre ko bhejen. Ek redirect kaafi hai example ke liye, code mein nahi. Bolo: 3xx ka matlab yahan nahi, wahan jao. Loop se browser atak jaata hai.

### 3.2 Timeout

:::steps
title: Timeout
subtitle: Jaise LinkedIn aur Timeout
nodes: Wait | Retry | Stop
captions: slow | once | limit
pill: ok | focus
step: 1. Wait | Wait server jawab na de to client ruk jaaye. | focus: 0
step: 2. Retry | Retry sirf safe method par, ya idempotent par. | focus: 1
step: 3. Stop | Stop unlimited retry se server aur bimaar hota hai. | focus: 2
:::

Timeout ek number hai jitni der client wait kare. Uske baad error. GET ko ek baar retry kar sakte ho. POST ko nahi, jab tak idempotency key na ho. Warna do orders. Rate limit 429 aaye to turant retry mat karo. Thoda ruko. Yeh Redis wale rate se milta hai. Yahan HTTP ka shabd hai. Clock is program mein nahi, isliye timeout print nahi hua.

Connection reuse HTTP/1.1 keep-alive hai. Ek TCP par kai requests. Handshake ki cost bachti hai. HTTP/2 ek connection par kai streams. Idea: TCP baar baar mat kholo. Hamne ek hi request dikhayi. Doosri request same connection par ho sakti hai. Code mein nahi. Naam kaafi hai. Naya handshake har request par mehnga padta hai.

## 4. Agla DNS hai

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Agla DNS hai
subtitle: Jaise LinkedIn Host naam ko address se pehle rakh kar dikhaye
nodes: Name | Not | Next
captions: host | a company | dns
pill: ok | focus
step: 1. Name | Name Host header mein hai. | focus: 0
step: 2. Not | Not yeh kisi company ki site nahi. | focus: 1
step: 3. Next | Next DNS is naam ko address banayega. | focus: 2
:::

### 4.1 example.local

:::steps
title: example.local
subtitle: Jaise LinkedIn aur example.local
nodes: Name | Not | Next
captions: host | a company | dns
pill: ok | focus
step: 1. Name | Name Host header mein hai. | focus: 0
step: 2. Not | Not yeh kisi company ki site nahi. | focus: 1
step: 3. Next | Next DNS is naam ko address banayega. | focus: 2
:::

HTTP chapter ka hisaab: GET /menu HTTP/1.1, Host example.local, 200, body idli. HTTPS par wahi request TLS ke andar, wire ciphertext. 200 ka matlab sach mein data. Cookie aur cache naam hain, print nahi. LinkedIn jaisa system HTTPS dikha sakta hai. Hum unka path nahi likh rahe. Fingerprint bhi nahi hai.

Agla chapter DNS hai. Browser Host naam ko IP mein badalta hai, phir TCP. Bina DNS ke GET kis machine par jaaye, pata nahi. example.local ka address agle program mein documentation range hoga. Abhi sirf naam hai. Koi live lookup is file mein nahi chalti. Socket bhi yahan nahi khulta.

### 4.2 Jo wire par hai

:::steps
title: Jo wire par hai
subtitle: Jaise LinkedIn aur Jo wire par hai
nodes: Plain | Cipher | Same
captions: idli | hidden | 200
pill: ok | focus
step: 1. Plain | Plain HTTP body idli dikhata hai. | focus: 0
step: 2. Cipher | Cipher HTTPS use chhupata hai. | focus: 1
step: 3. Same | Same status 200 dono mein hai. | focus: 2
:::

Do programs ka farq sirf TLS hai. Request same hai. Status same hai. Wire alag hai. Interview mein yeh do prints ek saath dikhao. Phir bolo certificate naam match kare. Phir bolo 200 ke andar error mat chhupao. Teen points. Company ka certificate fingerprint yahan nahi hai. Path bhi unka nahi hai.

Method GET safe hai is example mein. POST hota to body hoti aur do baar click do orders. Idempotency key tab zaroori. Yahan menu padh rahe hain, likh nahi rahe. Isliye GET. Galat method se demo mat badalna. Body khali rehti hai. Status 200 isi GET ke saath aata hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The request line is GET /menu HTTP/1.1, and the Host is example.local. | Request line GET /menu HTTP/1.1 hai, aur Host example.local hai.
line: Status 200 means the body idli is real data, not a hidden error. | Status 200 ka matlab body idli sachcha data hai, chhupa error nahi.
line: HTTPS is HTTP after TLS. The wire shows ciphertext, not idli. | HTTPS HTTP hai TLS ke baad. Wire ciphertext dikhati hai, idli nahi.
line: I retry GET. I do not retry POST without an idempotency key. | Main GET retry karta hoon. POST ko bina idempotency key retry nahi karta.
line: A cookie is not a session in the URL. URLs leak into logs. | Cookie URL mein session nahi hai. URL logs mein leak hota hai.
line: example.local is a study name. It is not a company's path. | example.local padhai ka naam hai. Yeh kisi company ka path nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Request.** Method batata hai kya karna hai. GET padho, POST bhejo, PUT badlo, DELETE hatao. Path resource hai, /menu. Version HTTP/1.1. Host header batata hai kaun si site, kyunki ek IP par kai naam ho sakte hain. Bina Host ke server galat site chun sakta hai. HttpTraceDemo yahi line aur header print karta hai. Body nahi, kyunki GET data nahi bhej raha. POST par body hoti, jaise form. Yahan nahi.
- **2. HTTPS.** HttpsExtraDemo order yeh hai: TCP connected, TLS handshake done, HTTP GET /menu inside TLS, status 200, wire shows ciphertext. Bina TLS ke pehla program idli dikhata hai. TLS ke saath wire idli nahi dikhati. Beech ka router path nahi padh sakta. Yahi end to end tha OSI chapter mein. Certificate server ka naam sach karta hai. example.local ka certificate yahan nahi hai. Handshake ka byte bhi nahi. Order kaafi hai.
- **3. Galat status.** Kai APIs 200 ke body mein error chhupa deti hain. Client sochta hai safal, phir field missing. Status ko sach rakho. 4xx client theek kare. 5xx server theek kare. 200 tab jab menu idli jaisa data ho. Hamara body idli hai, error nahi. Yeh chhoti imaandari badi debugging bachati hai.
- **4. Agla DNS hai.** HTTP chapter ka hisaab: GET /menu HTTP/1.1, Host example.local, 200, body idli. HTTPS par wahi request TLS ke andar, wire ciphertext. 200 ka matlab sach mein data. Cookie aur cache naam hain, print nahi. LinkedIn jaisa system HTTPS dikha sakta hai. Hum unka path nahi likh rahe. Fingerprint bhi nahi hai.

## Practice Questions

1. GET /menu ki request line kya hai?

:::answer
**Jawab:** GET /menu HTTP/1.1, Host example.local, body nahi.

1. Method GET hai.
2. Path /menu hai.
3. Host ke bina galat site chun sakti hai.

**Edges:** POST par body hoti. Yahan nahi.
:::

2. 200 aur 404 mein farq?

:::answer
**Jawab:** 200 data mil gaya. 404 path nahi mila. 500 server ki galti.

1. Body idli 200 ke saath hai.
2. 404 par path theek karo.
3. 200 ke andar error mat chhupao.

**Edges:** 4xx client, 5xx server.
:::

3. HTTPS par wire kya dikhati hai?

:::answer
**Jawab:** Ciphertext, idli nahi. Status 200 phir bhi hai.

1. Pehle TCP, phir TLS, phir HTTP.
2. Router path nahi padh sakta.
3. Certificate naam match kare.

**Edges:** SSL purana naam hai. Matlab TLS rakho.
:::

4. GET retry safe kyun hai?

:::answer
**Jawab:** GET state nahi badalta. POST do baar do orders bana sakta hai.

1. Idempotent same effect kai baar.
2. PUT aksar idempotent hota hai.
3. 429 par turant retry mat karo.

**Edges:** Timeout is program mein print nahi hua.
:::

5. Cookie URL mein session se behtar kyun?

:::answer
**Jawab:** URL log mein leak hota hai. Cookie header mein rehta hai.

1. HttpOnly JavaScript ko rokta hai.
2. Secure sirf HTTPS.
3. Print mein cookie nahi hai.

**Edges:** Public cache private page par mat lagao.
:::

6. example.local company kyun nahi hai?

:::answer
**Jawab:** Yeh padhai ka naam hai. LinkedIn ka path nahi.

1. Address agle chapter mein aayega.
2. Koi socket nahi khula.
3. Body idli example hai.

**Edges:** Certificate yahan nahi dikhaya.
:::

## Assignment

Plain HTTP print karo: GET /menu HTTP/1.1, Host example.local, 200, body idli. Phir HTTPS order: TCP, TLS, GET inside TLS, 200, wire ciphertext. Comment mein likho 200 ke body mein error mat chhupana, aur POST ko bina idempotency key ke retry mat karna. Socket mat kholna.

## Q&A

:::qa
HTTP request ke teen hisse kya hain?
---
Request line: method, path, version. Headers, jaise Host. Body, jab data ho. GET mein body nahi. Host ke bina ek IP par galat site chun sakti hai.

Response status se shuru hota hai, phir headers, phir body. 200 par idli. 404 path. 500 server. 200 ke andar error mat chhupao.
:::

:::qa
HTTPS HTTP se alag kya karta hai?
---
TLS handshake pehle, phir HTTP encrypt. Wire par idli nahi, ciphertext. Status 200 same reh sakta hai. Beech ka router path nahi padh sakta.

Certificate server ka naam sach karta hai. Expire ya mismatch par warning. Purana SSL naam TLS ka matlab rakho. Certificate yahan print nahi hua.
:::

:::qa
GET aur POST retry mein farq?
---
GET safe hai, state nahi badalta, ek retry chal sakta hai. POST do baar do orders bana sakta hai jab tak idempotency key na ho.

429 par turant retry mat karo. Thoda ruko. Timeout clock maangta hai, is program mein print nahi. Andha retry server ko aur bimaar karta hai.
:::

:::qa
Cookie aur browser cache alag kaise hain?
---
Cookie chhota token hai jo agle request par wapas jaata hai, session ke liye. Cache purana response dubara use karta hai, 304 se body bacha kar.

HttpOnly aur Secure flags cookie ko kam expose karte hain. Session URL mein mat daalo. Private page par public cache mat lagao. Redis cache server ke paas tha. Yeh browser hai.
:::

:::qa
Status families ka matlab kya hai?
---
2xx safal. 3xx kahin aur jao. 4xx client theek kare, 404 path, 429 rate. 5xx server theek kare. 200 tab jab data sach ho.

Redirect loop do URL ka ek doosre ko bhejna hai. Hamne 3xx print nahi kiya. Client ko family dekh kar action choose karna chahiye, andha retry nahi.
:::

:::qa
example.local ko company kyun nahi maante?
---
Yeh padhai ka Host hai. LinkedIn ka path nahi. Body idli example hai. Koi socket nahi khula aur koi certificate nahi dikhaya.

Agla chapter is naam ko address dega, documentation range mein. Abhi sirf HTTP ka shape hai. Company ka fingerprint yahan nahi hai.
:::

