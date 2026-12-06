---
title: "HTTP for Testers"
slug: http-for-testers
section: api-testing
description: "Method, path, status, aur body. 2xx success, 4xx client, 5xx server. Koi request nahi jaati."
tags: [http, status, api]
---

## Introduction

HTTP tester ke liye char shabd hain: method, path, status, body. Method batata hai kya karna hai, jaise POST. Path batata hai kahan, jaise /lesson/orders. Status number batata hai server ne kya kaha. Body andar ka data hai, jaise amount=100. StatusFamily 200 aur 201 ko success, 400 401 404 ko client, aur 500 ko server print karta hai. RequestLine teen hisse print karti hai. Dono programs socket nahi kholte. Yeh Razorpay ka live payment API nahi hai. Yeh classroom order hai. Code data hai, response nahi.

Fresher sirf 200 ko pass maanta hai aur 201 ko fail. 201 created bhi success family hai. 401 client family hai, matlab aapki request mein kuch missing hai, server toota nahi. 500 server family hai. Family se aap pehle yeh decide karte ho ki bug kiski taraf hai. Razorpay jaisi payment API in families ko use karti hogi. Aap unka exact code list claim nahi karte. Aap six lesson codes seekhte ho. Program unhe fixed order mein print karta hai. Koi HttpURLConnection nahi hai. Import karoge to bhi call mat karna. Yahan call hai hi nahi.

## 1. Status family

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Status family
subtitle: Jaise Razorpay number ka group dikhaye
nodes: Success | Client | Server | Other
captions: 2xx | 4xx | 5xx | rest
pill: ok | focus
step: 1. Success | 200 aur 201 success hain. | focus: 0
step: 2. Client | 400, 401, aur 404 client hain. | focus: 1
step: 3. Server | 500 server hai. | focus: 2
step: 4. Other | Baqi other hain. | focus: 3
:::

### 1.1 Teen groups

:::steps
title: Teen groups
subtitle: Jaise Razorpay aur Teen groups
nodes: Success | Client | Server | Other
captions: 2xx | 4xx | 5xx | rest
pill: ok | focus
step: 1. Success | 200 aur 201 success hain. | focus: 0
step: 2. Client | 400, 401, aur 404 client hain. | focus: 1
step: 3. Server | 500 server hai. | focus: 2
step: 4. Other | Baqi other hain. | focus: 3
:::

StatusFamily method family number ko group mein daalta hai. 200 se 299 success. 400 se 499 client. 500 se 599 server. Baaki other. Main six codes chalata hai. Output wahi six lines hain. Aap 201 ko success dekh kar samajh jaate ho ki create bhi pass ho sakta hai. Razorpay jaisa create order aksar 201 deta hoga. Aap unka contract claim nahi karte. Aap lesson mein 201 ko success rakhte ho jab expected create ho. Agar expected 200 ho aur 201 aaye to woh alag case hai, family same hone ke baad bhi. Family pehla filter hai. Exact code doosra.

401 aur 404 dono client hain aur dono ka bug alag hai. 401 matlab auth missing ya galat. 404 matlab path galat ya resource nahi. Ek hi ticket mein mat likho. Razorpay jaisi API pe 401 aksar header ki baat hoti hai. 404 path ki. Aap header chapter mein 401 ko naam doge. Yahan sirf family hai. Program dono ko client print karta hai. Aapka report exact code bhi likhe: 401 client, not 404. Exact code ke bina developer galat file kholta hai. Family se shuru karo, code pe khatam karo.

Yeh asli Java hai. Status code data hai. Koi socket nahi khulta. 2xx success, 4xx client, 5xx server.

```java StatusFamily.java run
public class StatusFamily {
    static String family(int code) {
        if (code >= 200 && code <= 299) {
            return "success";
        }
        if (code >= 400 && code <= 499) {
            return "client";
        }
        if (code >= 500 && code <= 599) {
            return "server";
        }
        return "other";
    }

    public static void main(String[] args) {
        // Lesson codes only. No request is sent.
        int[] codes = {200, 201, 400, 401, 404, 500};
        for (int code : codes) {
            System.out.println(code + " " + family(code));
        }
    }
}
```

**Expected output**

```output
200 success
201 success
400 client
401 client
404 client
500 server
```

### 1.2 Request ke hisse

:::steps
title: Request ke hisse
subtitle: Jaise Razorpay aur Request ke hisse
nodes: Method | Path | Body | Send
captions: POST | orders | 100 | none
pill: ok | focus
step: 1. Method | POST create ke liye hai. | focus: 0
step: 2. Path | Path /lesson/orders hai. | focus: 1
step: 3. Body | Body amount=100 hai. | focus: 2
step: 4. Send | Kuch send nahi hota. | focus: 3
:::

RequestLine teen println karti hai. method POST, path /lesson/orders, body amount=100. Yeh ek create ka classroom shape hai. GET body nahi maangta. POST maangta hai. Aap method aur body ko milao: GET with a body is a different lesson, not this one. Razorpay jaisa charge POST hoga. Aap unka path guess nahi karte. /lesson/orders aapka hai. Amount 100 classroom hai, real paise nahi. Program comment kehta hai nothing is sent. Agar aap URL open karoge to woh is chapter ka rule tod dega. String print karo. Socket mat kholo.

Path mein query aur body mein field alag hain. amount=100 body hai. ?amount=100 query hota. Dono ko ek test mein mat milao jab tak contract na kahe. Razorpay jaisi API ek style choose karti hai. Aap classroom mein body choose karte ho kyunki create ka data body mein hota hai. Query baad ke read ke liye ho sakti hai. Abhi ek style. Request line ko status se jodoge to poora check banta hai: POST this path, expect 201, body contains id. StatusFamily aur RequestLine alag programs hain taaki aap hisse alag dekh sako.

Method, path, aur body teen lines hain. Kuch bheja nahi jata. Yeh HTTP line ka classroom hai.

```java RequestLine.java run
public class RequestLine {
    public static void main(String[] args) {
        // Lesson request parts. Nothing is sent.
        System.out.println("method POST");
        System.out.println("path /lesson/orders");
        System.out.println("body amount=100");
    }
}
```

**Expected output**

```output
method POST
path /lesson/orders
body amount=100
```

## 2. Pass ka matlab

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Pass ka matlab
subtitle: Jaise Razorpay expected status dikhaye
nodes: Family | Exact | Case | Write
captions: group | number | one | both
pill: ok | focus
step: 1. Family | Pehle group dekho. | focus: 0
step: 2. Exact | Phir expected number. | focus: 1
step: 3. Case | 201 aur 200 alag cases ho sakte hain. | focus: 2
step: 4. Write | Report mein dono likho. | focus: 3
:::

### 2.1 Exact code

:::steps
title: Exact code
subtitle: Jaise Razorpay aur Exact code
nodes: Family | Exact | Case | Write
captions: group | number | one | both
pill: ok | focus
step: 1. Family | Pehle group dekho. | focus: 0
step: 2. Exact | Phir expected number. | focus: 1
step: 3. Case | 201 aur 200 alag cases ho sakte hain. | focus: 2
step: 4. Write | Report mein dono likho. | focus: 3
:::

Family pass ka poora matlab nahi hai. Create ka expected 201 ho to 200 bhi success hai lekin case fail ho sakta hai. Aap expected number likho. Family sirf yeh batati hai ki 500 ko 400 jaisa mat samjho. Razorpay jaisa API docs expected code likhte hain. Aap docs ka private page claim nahi karte. Aap lesson expected likhte ho: POST /lesson/orders expects 201. 200 aaye to fail expected 201 actual 200. Woh line baad ke StatusMatch jaisi hai. Yahan aap family se start karte ho taaki 500 ko client bug na kaho.

Body ke bina status adhoora ho sakta hai. 200 aur body error=true ek bura pattern hai. Aap usse pass mat kaho. Lesson mein body amount=100 hai aur status alag line hai. Dono match hone chahiye. Razorpay jaisi response mein id hota hoga. Aap id=10 classroom rakhte ho jab body chapter aayega. Abhi request line body ko input maanti hai, response nahi. Shabd clear rakho. Request body aap bhejte ho. Response body aap padhte ho. Is chapter mein aap bhejte nahi, sirf likhte ho.

### 2.2 Koi socket nahi

:::steps
title: Koi socket nahi
subtitle: Jaise Razorpay aur Koi socket nahi
nodes: Data | Print | Import | Later
captions: codes | lines | none | tool
pill: ok | focus
step: 1. Data | Codes array mein hain. | focus: 0
step: 2. Print | Print hi result hai. | focus: 1
step: 3. Import | java.net import nahi hai. | focus: 2
step: 4. Later | Postman agle chapter mein model hai. | focus: 3
:::

Is chapter ka sabse kara rule: network call nahi. StatusFamily ke codes array ke andar hain. Koi URL nahi. Koi HttpURLConnection nahi. Razorpay ke server tak pahunchna is page ka kaam nahi hai. Aap apne ghar se unka API mat chhedna homework mein bhi, jab tak aapke paas test key aur permission na ho. Classroom mein permission nahi hai. Print kaafi hai. Agar aap assignment mein real host likhoge to main use galat maanoonga. Lesson host shabd ho sakta hai. Call nahi.

Tool baad mein aayega. Postman collection agle chapter mein concept-model hai kyunki Postman yahan nahi chalega. REST Assured bhi baad mein model hai. Abhi aap HTTP ke shabd bina tool ke bol sakte ho. Yeh fresher ka asli skill hai. Razorpay ke dashboard ka screenshot interview mein mat dikhao jab tak woh aapka test account na ho. Dikhao six lines. Bolo 401 client hai aur 500 server hai. Bolo 201 success ho sakta hai. Itna kaafi hai.

## 3. Report

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Report
subtitle: Jaise Razorpay code aur family dikhaye
nodes: Method | Path | Status | Body
captions: POST | path | code | text
pill: ok | focus
step: 1. Method | Method likho. | focus: 0
step: 2. Path | Path likho. | focus: 1
step: 3. Status | Actual aur expected status. | focus: 2
step: 4. Body | Body ka relevant hissa. | focus: 3
:::

### 3.1 Char facts

:::steps
title: Char facts
subtitle: Jaise Razorpay aur Char facts
nodes: Method | Path | Status | Body
captions: POST | path | code | text
pill: ok | focus
step: 1. Method | Method likho. | focus: 0
step: 2. Path | Path likho. | focus: 1
step: 3. Status | Actual aur expected status. | focus: 2
step: 4. Body | Body ka relevant hissa. | focus: 3
:::

API bug ki line UI bug se chhoti hoti hai aur zyada exact. Method POST, path /lesson/orders, expected 201, actual 500, body amount=100. Razorpay jaisi payment pe aap card number is line mein nahi daalte. Classroom amount kaafi hai. 500 family server hai, isliye aap apna payload pehle check karte ho phir server. Agar payload amount=abc ho to pehle client case likho, 500 ko blame mat karo. Family aapko yeh order deti hai. Report mein family ka shabd bhi likho: actual 500 server.

Header is line mein tab aata hai jab 401 ho. Abhi header ka chapter alag hai. 401 pe likho header present ya missing, value mat likho. demo-token bhi tab likho jab woh lesson word ho, real key nahi. Razorpay ki live key is report mein kabhi nahi. Agar aap galti se dekh lo to line se hatao aur key rotate karne ko bolo. Classroom mein key hai hi nahi. Aap status aur path se kaam chala sakte ho. Yeh safety HTTP testing ka hissa hai, extra nahi.

### 3.2 Idempotent shabd

:::steps
title: Idempotent shabd
subtitle: Jaise Razorpay aur Idempotent shabd
nodes: POST | GET | Again | Care
captions: create | read | twice | row
pill: ok | focus
step: 1. POST | POST do baar do orders bana sakta hai. | focus: 0
step: 2. GET | GET do baar same read hai. | focus: 1
step: 3. Again | Dobara chalana method pe depend karta hai. | focus: 2
step: 4. Care | Shared id flaky jaisa hai. | focus: 3
:::

POST ko do baar chalana do lesson orders bana sakta hai. GET do baar padhta hai. Aap test data ko is farq se bachao. Har POST apna amount ya apna lesson id laye, warna doosra test pehle ka order padh lega. Yeh UI ke shared coupon jaisa hai. Razorpay jaisa charge do baar lagna bura hoga, isliye aap classroom mein bhi do baar POST nahi karte bina nayi key ke. Yahan call hai hi nahi, lekin habit abhi banao. RequestLine ek baar print karti hai. Loop baad mein data-driven API mein aayega.

GET ko safe padho. Phir bhi path galat ho to 404 aayega. Safe ka matlab data nahi badalta, status hamesha 200 hai yeh nahi. Aap expected likho. Razorpay jaisa fetch 200 aur body id de sakta hai. 404 bhi valid expected ho sakta hai jab resource na ho. Negative case baad mein hai. Abhi yahi yaad rakho: method batata hai side effect. Status batata hai result. Body batata hai detail. Teen alag columns. Ek cell mein mat likho.

## 4. Aage collection

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Aage collection
subtitle: Jaise Razorpay requests ka group dikhaye
nodes: Tool | Model | Names | No
captions: postman | print | three | ui
pill: ok | focus
step: 1. Tool | Postman agla chapter hai. | focus: 0
step: 2. Model | Woh concept-model hoga. | focus: 1
step: 3. Names | Teen request names print honge. | focus: 2
step: 4. No | UI nahi khulegi. | focus: 3
:::

### 4.1 Kya aayega

:::steps
title: Kya aayega
subtitle: Jaise Razorpay aur Kya aayega
nodes: Tool | Model | Names | No
captions: postman | print | three | ui
pill: ok | focus
step: 1. Tool | Postman agla chapter hai. | focus: 0
step: 2. Model | Woh concept-model hoga. | focus: 1
step: 3. Names | Teen request names print honge. | focus: 2
step: 4. No | UI nahi khulegi. | focus: 3
:::

Agle chapter mein aap requests ko collection mein rakhoge. Login, create, fetch. Order fixed. Postman software nahi chalegi. Java array chalega aur concept-model comment hoga. Razorpay jaisi team collection rakhti hogi. Aap unki file claim nahi karte. Aap teen naam seekhte ho. HTTP ka status abhi aapka hai. Collection sirf un requests ka folder hai. Bina status samjhe collection ek sundar list hai. Pehle family, phir folder.

Interview mein abhi itna bolo: I group status codes into success, client, and server, then I still assert the exact code. 201 can be success. 401 is client. 500 is server. I do not call the network in this lesson. Amount 100 is a classroom value, not a Razorpay charge. Phir six lines dikhao. Agar woh live call maangein to kaho aapke paas test key nahi hai aur aap bina permission ke call nahi karte. Yeh refusal bhi skill hai.

### 4.2 Checklist

:::steps
title: Checklist
subtitle: Jaise Razorpay aur Checklist
nodes: Code | Family | Exact | Safe
captions: number | group | expect | no call
pill: ok | focus
step: 1. Code | Actual code likho. | focus: 0
step: 2. Family | Family likho. | focus: 1
step: 3. Exact | Expected code likho. | focus: 2
step: 4. Safe | Key aur card mat likho. | focus: 3
:::

Har API note mein char cheezein. Actual code, family, expected code, aur body ka classroom hissa. Card number nahi. Key nahi. Razorpay ke test card ko bhi yahan mat copy karo. Lesson amount=100 kaafi hai. StatusFamily ki line actual hai. Aapka expected aap likhte ho. Dono alag hain. Jab woh match karein tab pass. Yahi agle tools ka bhi rule rahega. Tool change hoga. Char cheezein nahi.

Assignment: nayi class jo 204 ko success, 403 ko client, aur 503 ko server print kare. HttpURLConnection mat use karna. Razorpay ka URL mat likhna. Output teen lines. StatusFamily.java mat badalna. Phir ek line mein likho 204 success hone ke baad bhi expected 201 se fail kyun ho sakta hai. Dono ideas ek saath. Family aur exact code.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: 201 can still be a success. | 201 success ho sakta hai.
line: 401 is a client problem. 500 is a server problem. | 401 client hai. 500 server hai.
line: I write the method, the path, and the body. | Main method, path, aur body likhta hoon.
line: I do not send a request in this lesson. | Is lesson mein request nahi bhejta.
line: I will not put a live key in the report. | Live key report mein nahi aayegi.
line: Family first, then the exact code. | Pehle family, phir exact code.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Status family.** StatusFamily method family number ko group mein daalta hai. 200 se 299 success. 400 se 499 client. 500 se 599 server. Baaki other. Main six codes chalata hai. Output wahi six lines hain. Aap 201 ko success dekh kar samajh jaate ho ki create bhi pass ho sakta hai. Razorpay jaisa create order aksar 201 deta hoga. Aap unka contract claim nahi karte. Aap lesson mein 201 ko success rakhte ho jab expected create ho. Agar expected 200 ho aur 201 aaye to woh alag case hai, family same hone ke baad bhi. Family pehla filter hai. Exact code doosra.
- **2. Pass ka matlab.** Family pass ka poora matlab nahi hai. Create ka expected 201 ho to 200 bhi success hai lekin case fail ho sakta hai. Aap expected number likho. Family sirf yeh batati hai ki 500 ko 400 jaisa mat samjho. Razorpay jaisa API docs expected code likhte hain. Aap docs ka private page claim nahi karte. Aap lesson expected likhte ho: POST /lesson/orders expects 201. 200 aaye to fail expected 201 actual 200. Woh line baad ke StatusMatch jaisi hai. Yahan aap family se start karte ho taaki 500 ko client bug na kaho.
- **3. Report.** API bug ki line UI bug se chhoti hoti hai aur zyada exact. Method POST, path /lesson/orders, expected 201, actual 500, body amount=100. Razorpay jaisi payment pe aap card number is line mein nahi daalte. Classroom amount kaafi hai. 500 family server hai, isliye aap apna payload pehle check karte ho phir server. Agar payload amount=abc ho to pehle client case likho, 500 ko blame mat karo. Family aapko yeh order deti hai. Report mein family ka shabd bhi likho: actual 500 server.
- **4. Aage collection.** Agle chapter mein aap requests ko collection mein rakhoge. Login, create, fetch. Order fixed. Postman software nahi chalegi. Java array chalega aur concept-model comment hoga. Razorpay jaisi team collection rakhti hogi. Aap unki file claim nahi karte. Aap teen naam seekhte ho. HTTP ka status abhi aapka hai. Collection sirf un requests ka folder hai. Bina status samjhe collection ek sundar list hai. Pehle family, phir folder.

## Practice Questions

1. 200, 201, 401, aur 500 kis family mein hain?

:::answer
**Jawab:** 200 aur 201 success. 401 client. 500 server.

1. Program six lines print karta hai.
2. 404 bhi client hai.
3. Family exact code nahi hai.
4. Socket nahi khulta.

**Edges:** 201 ko fail mat samjho sirf isliye ki woh 200 nahi.
:::

2. Request line ke teen hisse kya hain?

:::answer
**Jawab:** method POST, path /lesson/orders, body amount=100. Kuch send nahi hota.

1. GET is lesson ka body nahi maangta.
2. Query aur body alag hain.
3. 100 classroom amount hai.
4. Razorpay ka path guess nahi karte.

**Edges:** URL open karna rule todta hai.
:::

3. 401 aur 404 ek ticket kyun nahi?

:::answer
**Jawab:** 401 auth hai. 404 path ya resource hai. Dono client hain, bug alag hai.

1. Report mein exact code likho.
2. Family pehle, code baad mein.
3. Header value 401 pe mat likho.
4. Live key kabhi report mein nahi.

**Edges:** 500 ko client bug mat kaho.
:::

4. POST do baar kyun khatarnak hai?

:::answer
**Jawab:** Do orders ban sakte hain. Har call apni key laye. GET do baar read hai.

1. Yeh shared coupon jaisa hai.
2. Yahan call hai hi nahi.
3. Habit abhi banao.
4. Loop baad mein aayega.

**Edges:** Real charge do baar nahi lagana.
:::

5. 200 aur error=true pass kyun nahi?

:::answer
**Jawab:** Status aur body dono match hone chahiye. Bura pattern pass nahi hai.

1. Request body aur response body alag hain.
2. Is chapter mein send nahi hota.
3. id=10 baad mein aayega.
4. Expected likho.

**Edges:** Family pehla filter hai.
:::

6. Live API call kyun nahi karte?

:::answer
**Jawab:** Permission aur test key nahi hai. Classroom print kaafi hai. Real host assignment mein galat hai.

1. HttpURLConnection yahan nahi hai.
2. Razorpay server target nahi hai.
3. Refusal bhi skill hai.
4. Six lines dikhao.

**Edges:** Lesson host shabd ho sakta hai, call nahi.
:::

## Assignment

Nayi class likho jo 204 success, 403 client, aur 503 server print kare. Koi network import nahi. Razorpay URL nahi. StatusFamily.java mat badalna. Saath mein ek paragraph likho: 204 success family mein hai phir bhi expected 201 wala case fail kyun ho sakta hai. Card number mat likhna.

## Q&A

:::qa
Status code ki family kya batati hai?
---
2xx success, 4xx client, 5xx server. 201 success ho sakta hai. 401 client hai, 500 server hai. Family pehla filter hai.

Exact expected code alag se likho. 200 jab 201 chahiye ho to fail ho sakta hai. Koi socket nahi khulta. Yeh Razorpay ka live API nahi hai.
:::

:::qa
401 aur 500 mein farq kya hai?
---
401 client hai, request mein auth ki problem. 500 server hai. Dono ko ek ticket mein mat likho. 404 bhi client hai lekin path ka bug hai.

Report mein exact code aur family dono likho. Header ki value mat likho.
:::

:::qa
Request ke kaun se hisse likhte ho?
---
Method, path, aur body. Lesson POST /lesson/orders amount=100. Kuch send nahi hota. GET is lesson mein body nahi maangta.

Query alag hai. Real path guess nahi karte. Amount classroom hai.
:::

:::qa
POST ko do baar chalana kyun alag hai GET se?
---
POST do orders bana sakta hai. GET dobara padhta hai. Har POST apni key laye. Yeh shared data jaisa flaky hai.

Is chapter mein call hai hi nahi. Habit likhne se shuru hoti hai.
:::

:::qa
Network call is lesson mein kyun mana hai?
---
Permission aur test key nahi hai. Codes array mein hain. Razorpay ke server tak jaana page ka kaam nahi.

Bina permission ke homework mein bhi call nahi. Refusal skill hai. Print kaafi hai.
:::

:::qa
200 with error=true ko aap kya kahoge?
---
Pass nahi. Status aur body dono ka expected hona chahiye. Bura pattern alag bug hai.

Request body aur response body ke shabd alag rakho. Is chapter mein aap send nahi karte.
:::

