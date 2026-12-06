---
title: "DNS: naam se address"
slug: dns
section: cs-fundamentals
description: "example.local ka A record 203.0.113.10 hai. missing.local par NXDOMAIN. Koi live lookup nahi."
tags: [dns, a-record, nxdomain, ttl]
---

## Introduction

DNS ka matlab Domain Name System hai. Yeh naam ko address mein badalta hai. example.local ek naam hai. IP address machine ka number hai. IPv4 dotted form hai, jaise 203.0.113.10. A record woh row hai jo naam ko IPv4 se jodti hai. Zone un rows ka table hai. Resolver woh program hai jo sawal poochhta hai. Is chapter ka program resolver nahi hai. Woh ek local map hai, comment mein concept-model likha hai, kyunki koi DNS server nahi chal raha.

203.0.113.10 documentation range se hai, jise test networks kehte hain. Yeh kisi dukaan ka address nahi hai aur Google ka server nahi hai. Pehla program sawal A example.local poochhta hai aur answer 203.0.113.10 deta hai. Doosra program missing.local poochhta hai aur answer NXDOMAIN deta hai. NXDOMAIN ka matlab Non-Existent Domain hai: zone mein yeh naam nahi hai. Hum koi naya address nahi banate. Google jaisa system naam resolve kar sakta hai. Hum unka resolver nahi chala rahe.

## 1. A record

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: A record
subtitle: Jaise Google ek naam ko ek dotted address se jod kar dikhaye
nodes: Ask | Zone | Answer
captions: A example.local | map | 203.0.113.10
pill: ok | focus
step: 1. Ask | Ask line question A example.local hai. | focus: 0
step: 2. Zone | Zone map mein naam se address pada hai. | focus: 1
step: 3. Answer | Answer 203.0.113.10 print hota hai. | focus: 2
:::

### 1.1 Sawal aur jawab

:::steps
title: Sawal aur jawab
subtitle: Jaise Google aur Sawal aur jawab
nodes: Ask | Zone | Answer
captions: A example.local | map | 203.0.113.10
pill: ok | focus
step: 1. Ask | Ask line question A example.local hai. | focus: 0
step: 2. Zone | Zone map mein naam se address pada hai. | focus: 1
step: 3. Answer | Answer 203.0.113.10 print hota hai. | focus: 2
:::

DnsLookupDemo do line print karta hai: question A example.local, phir answer 203.0.113.10. A ka matlab IPv4 address chahiye. AAAA IPv6 ke liye hota, yahan nahi. Map LinkedHashMap hai taaki order stable rahe. Get seedha key se value deta hai. Yeh recursive resolver nahi hai. Recursive ka matlab hota resolver aage ke servers se poochhta rahe jab tak jawab na mile. Hamne poora zone ek map mein rakh diya, isliye doosra round nahi hai. Packet laptop se bahar nahi jaata.

Naam case aur dot ke saath exact hona chahiye is map mein. example.local aur Example.Local alag keys honge, kyunki Java string compare case dekhta hai. Asli DNS aksar case ko ignore karta hai. Hum woh rule nahi chala rahe. Interview mein bolo: lesson ka map case-sensitive hai, zone aksar nahi. Dono ko ek mat samjho. Galat key null degi, aur agla program us null ko NXDOMAIN banata hai.

concept-model: map zone hai. question A example.local, answer 203.0.113.10. Live lookup nahi.

```java DnsLookupDemo.java run
public class DnsLookupDemo {
    public static void main(String[] args) {
        // concept-model: a map stands in for a DNS zone. No live lookup.
        java.util.Map<String, String> zone = new java.util.LinkedHashMap<>();
        zone.put("example.local", "203.0.113.10");
        String name = "example.local";
        System.out.println("question A " + name);
        System.out.println("answer " + zone.get(name));
    }
}
```

**Expected output**

```output
question A example.local
answer 203.0.113.10
```

### 1.2 Documentation range

:::steps
title: Documentation range
subtitle: Jaise Google aur Documentation range
nodes: Range | Not | Safe
captions: 203.0.113 | not a shop | example
pill: ok | focus
step: 1. Range | Range 203.0.113 examples ke liye rakha gaya hai. | focus: 0
step: 2. Not | Not yeh Google ka machine nahi hai. | focus: 1
step: 3. Safe | Safe isliye hai kyunki koi sachchi site nahi chhui. | focus: 2
:::

Test networks woh addresses hain jo examples mein likhe jaate hain taaki koi asli machine target na bane. 203.0.113.10 usi family se hai. Agar aap is number par packet bhejo, woh kisi lesson ki dukaan tak nahi pahunchega. Hamne packet bheja bhi nahi. Google ke homepage ka address yahan nahi hai. Company ka naam sirf yeh batane ke liye hai ki ek bada system naam resolve karta hai. Unka zone file is repo mein nahi hai.

CNAME ek naam ko doosre naam par bhejta hai, address par nahi. MX mail ke liye hota hai. NS zone ke servers ke naam hain. TXT chhoti text rows hain. Hamne sirf A record rakha, kyunki sawal IP tha. Interview mein yeh char naam ek line mein bolo, phir kaho is program mein sirf A hai. Extra types ka code mat banao jab question A ho.

## 2. NXDOMAIN

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: NXDOMAIN
subtitle: Jaise Google gayab naam par koi address na bana kar dikhaye
nodes: Ask | Null | Nx
captions: missing.local | no row | NXDOMAIN
pill: ok | focus
step: 1. Ask | Ask missing.local hai. | focus: 0
step: 2. Null | Null map.get se aata hai. | focus: 1
step: 3. Nx | Nx line answer NXDOMAIN hai. | focus: 2
:::

### 2.1 Naam nahi mila

:::steps
title: Naam nahi mila
subtitle: Jaise Google aur Naam nahi mila
nodes: Ask | Null | Nx
captions: missing.local | no row | NXDOMAIN
pill: ok | focus
step: 1. Ask | Ask missing.local hai. | focus: 0
step: 2. Null | Null map.get se aata hai. | focus: 1
step: 3. Nx | Nx line answer NXDOMAIN hai. | focus: 2
:::

DnsMissDemo zone mein example.local rakhta hai, phir missing.local poochhta hai. map.get null deta hai. Null ko address mat banao. Program null ko answer NXDOMAIN print karta hai. NXDOMAIN ka matlab naam exist nahi karta, server down nahi. SERVFAIL tab hota jab resolver khud fail ho. Hum SERVFAIL print nahi karte, kyunki map ne kaam kiya aur row gayab thi. Yeh farq interview mein clear rakho. Galat code null ko 0.0.0.0 bana deta hai, jo jhoot hai.

Browser NXDOMAIN par TCP shuru nahi karta. URL chapter yahi rok dikhayega. Yahan sirf DNS ka jawab hai. Agar aap phir bhi connect karo, aap andaza laga rahe ho. Andaza galat machine ho sakti hai. Isliye missing name par ruko. example.local mil gaya tha, missing.local nahi. Dono programs alag sawal hain. Ek ko doosre ke output se mat milao.

concept-model: missing.local par null, print answer NXDOMAIN. Koi address invent nahi.

```java DnsMissDemo.java run
public class DnsMissDemo {
    public static void main(String[] args) {
        // concept-model: an unknown name gets NXDOMAIN. No address is invented.
        java.util.Map<String, String> zone = new java.util.LinkedHashMap<>();
        zone.put("example.local", "203.0.113.10");
        String name = "missing.local";
        String answer = zone.get(name);
        System.out.println("question A " + name);
        System.out.println(answer == null ? "answer NXDOMAIN" : "answer " + answer);
    }
}
```

**Expected output**

```output
question A missing.local
answer NXDOMAIN
```

### 2.2 Negative cache

:::steps
title: Negative cache
subtitle: Jaise Google aur Negative cache
nodes: Miss | Remember | Ask
captions: NXDOMAIN | for a while | again later
pill: ok | focus
step: 1. Miss | Miss ek baar NXDOMAIN hai. | focus: 0
step: 2. Remember | Remember cache us miss ko thodi der rakh sakta hai. | focus: 1
step: 3. Ask | Ask baad mein phir hona chahiye jab record aa jaye. | focus: 2
:::

Negative cache ka matlab hai galat naam ka jawab bhi thodi der yaad rakho, taaki har click par poora sawal na jaaye. TTL, time to live, woh seconds hain jitni der cache answer rakhe. NXDOMAIN ka bhi TTL ho sakta hai. Hamne TTL print nahi kiya, kyunki map mein time nahi hai. Bolo: lesson mein cache nahi, sirf ek get. Asli resolver TTL ke baad dubara poochhta hai. Purana NXDOMAIN hamesha ke liye mat chipkao.

Agar koi naam baad mein add ho aur aapka cache purana NXDOMAIN pakde, aapko site nahi dikhegi jab tak TTL khatam na ho. Yeh bug lagta hai, par design hai. Debug mein pehle cache flush socho, phir zone. Hamara program har run fresh map hai, isliye yeh bug yahan nahi aata. Interview mein example do, code mat badlo. Clock ke bina TTL jhoot hota.

## 3. Cache aur TTL

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Cache aur TTL
subtitle: Jaise Google jawab ko seconds ke hisaab se rakh kar dikhaye
nodes: Row | Seconds | Stale
captions: A record | TTL | old
pill: ok | focus
step: 1. Row | Row A record hai. | focus: 0
step: 2. Seconds | Seconds TTL batata hai kitni der rakhna hai. | focus: 1
step: 3. Stale | Stale tab hai jab seconds khatam ho chuke hon. | focus: 2
:::

### 3.1 TTL kya hai

:::steps
title: TTL kya hai
subtitle: Jaise Google aur TTL kya hai
nodes: Row | Seconds | Stale
captions: A record | TTL | old
pill: ok | focus
step: 1. Row | Row A record hai. | focus: 0
step: 2. Seconds | Seconds TTL batata hai kitni der rakhna hai. | focus: 1
step: 3. Stale | Stale tab hai jab seconds khatam ho chuke hon. | focus: 2
:::

Resolver jawab ko cache mein rakhta hai taaki agla page jaldi khule. TTL chhota ho to badlav jaldi dikhe, sawal zyada hon. TTL lamba ho to sawal kam, purana address der tak chale. Lesson mein hum TTL choose nahi karte. Google jaisa system apna TTL rakh sakta hai. Hum unka number nahi likh rahe, kyunki woh private ya badalta rehta hai. Bolo: TTL ek tradeoff hai, koi ek sahi second nahi.

Authoritative server woh hai jiske paas zone ki asli copy hai. Cache server copy rakhta hai. Hamara map authoritative jaisa behave karta hai, kyunki yahi ek copy hai, par yeh server nahi hai. Comment concept-model yahi kehta hai. Agar do copy alag hon, cache stale hai. Debug mein authoritative se compare karo. Yahan compare nahi, ek hi map hai.

### 3.2 Resolver kahan baithta hai

:::steps
title: Resolver kahan baithta hai
subtitle: Jaise Google aur Resolver kahan baithta hai
nodes: App | Stub | Full
captions: browser | asks | walks
pill: ok | focus
step: 1. App | App browser naam deta hai. | focus: 0
step: 2. Stub | Stub chhota resolver OS ke paas hota hai. | focus: 1
step: 3. Full | Full recursive resolver aage servers se poochhta hai. | focus: 2
:::

Browser khud zone file nahi rakhta. Woh stub se poochhta hai, stub recursive resolver se, resolver root se shuru karke zone tak ja sakta hai. Root, TLD jaise .com, phir authoritative. Yeh walk hamne print nahi kiya. Ek get kaafi hai lesson ke sawal ke liye. Interview mein walk ke naam bolo, phir kaho code mein sirf map.get hai. Poora walk banana alag project hai, aur server chahiye jo yahan nahi hai.

Hosts file ek local override hai jo DNS se pehle mil sakta hai. Agar example.local hosts mein kisi aur number par ho, map ka 203.0.113.10 use nahi hoga. Hamne hosts file nahi chhui. Bolo: lesson ka source of truth yeh Java map hai, machine ki file nahi. Dono ko mix karoge to print aur browser alag jawab denge.

## 4. Yeh server nahi hai

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Yeh server nahi hai
subtitle: Jaise Google map ko resolver se alag rakh kar dikhaye
nodes: Hit | Miss | Stop
captions: 203.0.113.10 | NXDOMAIN | no TCP
pill: ok | focus
step: 1. Hit | Hit example.local ka address hai. | focus: 0
step: 2. Miss | Miss missing.local ka NXDOMAIN hai. | focus: 1
step: 3. Stop | Stop yahan hai, TCP is chapter mein nahi khulta. | focus: 2
:::

### 4.1 Kya print hua

:::steps
title: Kya print hua
subtitle: Jaise Google aur Kya print hua
nodes: Hit | Miss | Stop
captions: 203.0.113.10 | NXDOMAIN | no TCP
pill: ok | focus
step: 1. Hit | Hit example.local ka address hai. | focus: 0
step: 2. Miss | Miss missing.local ka NXDOMAIN hai. | focus: 1
step: 3. Stop | Stop yahan hai, TCP is chapter mein nahi khulta. | focus: 2
:::

Do prints yaad rakho. Hit: question A example.local, answer 203.0.113.10. Miss: question A missing.local, answer NXDOMAIN. Dono concept-model hain. Google ka public naam is output mein nahi hai. Unka TTL nahi hai. Agla chapter TCP aur UDP hai, jahan connection aur datagram alag hain. DNS ka jawab TCP se pehle aana chahiye, warna aap number ke bina handshake shuru karoge.

Agar interviewer poochhe recursive walk, naam bolo: stub, recursive, root, TLD, authoritative, cache, TTL, NXDOMAIN, SERVFAIL. Phir kaho is file ne sirf map.get dikhaya. Zyada code us sawal ko dhundla karta hai. Chhota print, saaf farq. Yahi chapter ka hisaab hai. Pehle naam, phir ek line code ki, yaad rakho.

### 4.2 Jo nahi karna

:::steps
title: Jo nahi karna
subtitle: Jaise Google aur Jo nahi karna
nodes: Invent | Live | Mix
captions: no 0.0.0.0 | no socket | no company zone
pill: ok | focus
step: 1. Invent | Invent null ko address mat banao. | focus: 0
step: 2. Live | Live DNS server mat chalao is lesson mein. | focus: 1
step: 3. Mix | Mix company ke zone ko is map se mat jodo. | focus: 2
:::

0.0.0.0 aur 127.0.0.1 ko missing name ka jawab mat banao. 127.0.0.1 loopback hai, aapki apni machine. Woh NXDOMAIN nahi hai. Galat mapping aapko khud se baat karwa deti hai jab aap soch rahe the door door ki site. Is program ne yeh nahi kiya. Null seedha NXDOMAIN bana. Yeh line interview mein dohrao.

Company ke andar ka DNS, split horizon, private zone, yeh sab yahan nahi hai. Split horizon ka matlab andar aur bahar alag jawab. Humne ek hi map rakha. Google ke liye bhi ek hi public story: naam resolve ho sakta hai. Andar ka design nahi. Agla sawal TCP ka handshake hai, teen packets, sequence numbers jo lesson ke hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: DNS turns example.local into 203.0.113.10 with an A record. | DNS example.local ko A record se 203.0.113.10 banata hai.
line: NXDOMAIN means the name is missing. I do not invent an address. | NXDOMAIN ka matlab naam gayab hai. Main address invent nahi karta.
line: 203.0.113.10 is a documentation address, not a Google server. | 203.0.113.10 documentation address hai, Google ka server nahi.
line: TTL is a tradeoff. This program has no clock, so no TTL printed. | TTL tradeoff hai. Is program mein clock nahi, isliye TTL nahi chhapa.
line: The code is map.get. The recursive walk is only names I can say. | Code map.get hai. Recursive walk sirf naam hain jo main bol sakta hoon.
line: A hosts file is not the source of this lesson. | Hosts file is lesson ka source nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. A record.** DnsLookupDemo do line print karta hai: question A example.local, phir answer 203.0.113.10. A ka matlab IPv4 address chahiye. AAAA IPv6 ke liye hota, yahan nahi. Map LinkedHashMap hai taaki order stable rahe. Get seedha key se value deta hai. Yeh recursive resolver nahi hai. Recursive ka matlab hota resolver aage ke servers se poochhta rahe jab tak jawab na mile. Hamne poora zone ek map mein rakh diya, isliye doosra round nahi hai. Packet laptop se bahar nahi jaata.
- **2. NXDOMAIN.** DnsMissDemo zone mein example.local rakhta hai, phir missing.local poochhta hai. map.get null deta hai. Null ko address mat banao. Program null ko answer NXDOMAIN print karta hai. NXDOMAIN ka matlab naam exist nahi karta, server down nahi. SERVFAIL tab hota jab resolver khud fail ho. Hum SERVFAIL print nahi karte, kyunki map ne kaam kiya aur row gayab thi. Yeh farq interview mein clear rakho. Galat code null ko 0.0.0.0 bana deta hai, jo jhoot hai.
- **3. Cache aur TTL.** Resolver jawab ko cache mein rakhta hai taaki agla page jaldi khule. TTL chhota ho to badlav jaldi dikhe, sawal zyada hon. TTL lamba ho to sawal kam, purana address der tak chale. Lesson mein hum TTL choose nahi karte. Google jaisa system apna TTL rakh sakta hai. Hum unka number nahi likh rahe, kyunki woh private ya badalta rehta hai. Bolo: TTL ek tradeoff hai, koi ek sahi second nahi.
- **4. Yeh server nahi hai.** Do prints yaad rakho. Hit: question A example.local, answer 203.0.113.10. Miss: question A missing.local, answer NXDOMAIN. Dono concept-model hain. Google ka public naam is output mein nahi hai. Unka TTL nahi hai. Agla chapter TCP aur UDP hai, jahan connection aur datagram alag hain. DNS ka jawab TCP se pehle aana chahiye, warna aap number ke bina handshake shuru karoge.

## Practice Questions

1. A record kya rakhta hai?

:::answer
**Jawab:** Naam se IPv4 address. example.local se 203.0.113.10.

1. AAAA IPv6 hota, yahan nahi.
2. CNAME doosra naam hai, address nahi.
3. Map get se value aati hai.

**Edges:** Yeh recursive walk nahi hai.
:::

2. NXDOMAIN aur SERVFAIL mein farq?

:::answer
**Jawab:** NXDOMAIN naam nahi hai. SERVFAIL resolver fail hua. Hum sirf NXDOMAIN print karte hain.

1. null ko 0.0.0.0 mat banao.
2. missing.local zone mein nahi hai.
3. example.local milta hai.

**Edges:** Browser NXDOMAIN par TCP nahi kholta.
:::

3. 203.0.113.10 kyun chuna?

:::answer
**Jawab:** Documentation range hai. Dukaan nahi, Google ka server nahi.

1. Packet bheja nahi gaya.
2. Homepage ka address yahan nahi.
3. Zone file company ki nahi hai.

**Edges:** Test range example ke liye hoti hai.
:::

4. TTL kya tradeoff hai?

:::answer
**Jawab:** Chhota TTL jaldi badlav, zyada sawal. Lamba TTL kam sawal, purana address.

1. Program mein clock nahi hai.
2. Company ka second nahi likha.
3. Negative cache NXDOMAIN ko bhi rakhti hai.

**Edges:** TTL ke bina number jhoot hota.
:::

5. Stub aur authoritative alag kaise hain?

:::answer
**Jawab:** Stub chhota poochhne wala hai. Authoritative zone ki asli copy rakhta hai.

1. Browser zone file nahi rakhta.
2. Hamara map server nahi hai.
3. Walk print nahi hui.

**Edges:** Hosts file is lesson ka source nahi.
:::

6. Case lesson aur DNS mein alag kyun hai?

:::answer
**Jawab:** Java key case dekhti hai. Asli DNS aksar nahi. Dono ko ek mat bolo.

1. example.local exact hona chahiye.
2. Galat key null hai.
3. Null NXDOMAIN banta hai.

**Edges:** Rule code mein nahi badla.
:::

## Assignment

Ek map mein example.local ko 203.0.113.10 do. question A example.local aur answer print karo. Phir missing.local par null ko answer NXDOMAIN banao, 0.0.0.0 nahi. Comment mein concept-model likho aur likho yeh Google ka zone nahi hai. Koi socket mat kholna.

## Q&A

:::qa
DNS, A record, aur zone ka matlab kya hai?
---
DNS naam ko address banata hai. A record naam ko IPv4 se jodta hai. Zone un rows ka table hai. Resolver sawal poochhta hai. Hamara program resolver nahi, ek map hai.

203.0.113.10 documentation range hai. Google ka server nahi. Comment concept-model hai kyunki koi DNS server nahi chal raha. Packet bahar nahi jaata.
:::

:::qa
NXDOMAIN kab print hota hai?
---
Jab map.get null de, jaise missing.local. Matlab naam zone mein nahi. SERVFAIL nahi, kyunki map ne kaam kiya. Null ko 0.0.0.0 ya 127.0.0.1 mat banao.

127.0.0.1 loopback hai, aapki machine. Woh missing name ka jawab nahi. Browser is jawab par TCP nahi kholta. URL chapter woh rukna dikhayega.
:::

:::qa
TTL aur negative cache kya karte hain?
---
TTL seconds hain jitni der cache answer rakhe. Chhota TTL jaldi badlav, zyada sawal. Lamba ulta. Negative cache NXDOMAIN ko bhi thodi der rakhta hai.

Program mein clock nahi, isliye TTL print nahi hua. Company ka second nahi likha. Purana NXDOMAIN hamesha ke liye mat chipkao. Flush, phir zone.
:::

:::qa
Recursive walk ko code se alag kaise bolun?
---
Naam: stub, recursive resolver, root, TLD, authoritative. Browser zone nahi rakhta. Code sirf map.get hai. Poora walk server maangta hai jo yahan nahi hai.

Authoritative asli copy hai. Cache copy hai. Do copy alag hon to stale. Yahan ek hi map hai, compare nahi. Hosts file chhui nahi gayi.
:::

:::qa
CNAME, MX, NS, TXT ka ek line kya hai?
---
CNAME doosra naam. MX mail. NS zone ke servers. TXT chhoti text. Program mein sirf A hai, kyunki sawal IP tha.

Extra type ka code mat banao jab question A ho. Case Java mein matter karti hai, asli DNS aksar nahi. Yeh farq bolo.
:::

:::qa
Is map ko Google ka DNS kyun nahi kehte?
---
Output mein unka naam nahi, unka TTL nahi, unka zone file nahi. Company sirf yeh kehti hai ki bada system resolve kar sakta hai. Address documentation hai.

Split horizon aur private zone yahan nahi. Ek map, ek jawab. Agla chapter TCP handshake hai. DNS ka number usse pehle chahiye.
:::

