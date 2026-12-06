---
title: "Auth Headers"
slug: auth-headers
section: api-testing
description: "Authorization demo-token pass hai. Khali token fail. Galat naam fail. 401 missing header ka naam hai. Koi request nahi."
tags: [auth, header, token]
---

## Introduction

Auth header ka naam Authorization hai aur value ek token hai. Lesson value demo-token hai. HeaderCheck teen cases print karta hai: pass demo token, fail empty token, fail wrong header. AuthMissing header present pe pass aur missing pe fail 401 missing header. Yeh IRCTC ki live login nahi hai. Yeh classroom ticket API hai. Koi request nahi jaati. 401 yahan ek naam hai jo aap tab use karte ho jab header gayab ho. Server ne yeh 401 nahi bheja. Aapne condition likhi. Real key is file mein nahi hai.

Fresher token ko URL mein chipka deta hai ya report mein paste kar deta hai. Dono galat hain. Header mein naam rakho. Report mein sirf present ya missing likho, value tabhi jab woh lesson word ho. IRCTC jaisi site ki session id bahut sensitive hoti hai. Aap classroom word se seekhte ho. Galat header naam X-Other fail hai kyunki contract Authorization maangta hai. Koi bhi custom naam tab tak theek nahi jab tak lesson contract use na kahe. Yahan contract Authorization hai.

## 1. Naam aur value

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Naam aur value
subtitle: Jaise IRCTC Authorization demo-token dikhaye
nodes: Ok | Empty | Wrong | Stop
captions: pass | blank | name | no call
pill: ok | focus
step: 1. Ok | Sahi naam aur demo-token pass hai. | focus: 0
step: 2. Empty | Khali value fail empty token hai. | focus: 1
step: 3. Wrong | X-Other fail wrong header hai. | focus: 2
step: 4. Stop | Koi request nahi jaati. | focus: 3
:::

### 1.1 Teen results

:::steps
title: Teen results
subtitle: Jaise IRCTC aur Teen results
nodes: Ok | Empty | Wrong | Stop
captions: pass | blank | name | no call
pill: ok | focus
step: 1. Ok | Sahi naam aur demo-token pass hai. | focus: 0
step: 2. Empty | Khali value fail empty token hai. | focus: 1
step: 3. Wrong | X-Other fail wrong header hai. | focus: 2
step: 4. Stop | Koi request nahi jaati. | focus: 3
:::

HeaderCheck pehle naam dekhta hai. Authorization na ho to fail wrong header, value sahi hone pe bhi. Naam sahi ho aur value khaali ho to fail empty token. Naam sahi aur value demo-token ho to pass. Teesri shart unexpected value ko fail unexpected deti hai, sample mein nahi chalti. IRCTC jaisa client token bhejta hoga. Aap demo-token ke alawa kuch print nahi karte. Order of checks matter karta hai: naam pehle, khali baad, exact value aakhir. Ulta order empty ko wrong header bol sakta hai. Message galat ho jayega.

Bearer shabd is lesson mein nahi hai. Value sirf demo-token hai. Asli scheme baad mein padhna, jab project ho. IRCTC ka header format claim nahi karte. Aap naam Authorization lock karte ho. Scheme mix karne se sample tootega. Assignment mein Bearer demo-token ko alag class mein pass kar sakte ho agar aap expected badal do. Purani file mein Bearer mat jodna. Output teen lines locked hain. Naya scheme naya test hai.

Authorization demo-token pass hai. Khali token fail hai. Galat naam fail hai. Token lesson hai.

```java HeaderCheck.java run
public class HeaderCheck {
    static String check(String name, String value) {
        if (!name.equals("Authorization")) {
            return "fail wrong header";
        }
        if (value.isEmpty()) {
            return "fail empty token";
        }
        if (value.equals("demo-token")) {
            return "pass demo token";
        }
        return "fail unexpected";
    }

    public static void main(String[] args) {
        // The token is a lesson word. No request leaves this program.
        System.out.println(check("Authorization", "demo-token"));
        System.out.println(check("Authorization", ""));
        System.out.println(check("X-Other", "demo-token"));
    }
}
```

**Expected output**

```output
pass demo token
fail empty token
fail wrong header
```

### 1.2 Missing

:::steps
title: Missing
subtitle: Jaise IRCTC aur Missing
nodes: Present | Absent | Code | Body
captions: pass | 401 | name | skip
pill: ok | focus
step: 1. Present | Header ho to pass header present. | focus: 0
step: 2. Absent | Na ho to fail 401 missing header. | focus: 1
step: 3. Code | 401 client family hai. | focus: 2
step: 4. Body | 401 pe body skip. | focus: 3
:::

AuthMissing boolean leta hai. true pass header present. false fail 401 missing header. 401 HTTP chapter ki client family hai. Aap body nahi padhte. IRCTC ki error HTML ho sakti hai. Skip likho. Yeh status ka naam hai jo aap condition se dete ho, socket se nahi. Program mein koi URL nahi. Aap present ko value se alag rakhte ho. Present ka matlab naam aaya. Value sahi hai ya nahi, HeaderCheck ka kaam hai. Do programs, do sawal. Ek sawal: hai ya nahi. Doosra: value theek hai ya nahi.

401 ko 403 se mat milao. 401 matlab aap kaun ho yeh nahi pata, header missing ya token kharab. 403 matlab pata hai aur ijazat nahi. Lesson mein 403 nahi hai. IRCTC jaisa system dono use karta hoga. Aap sirf 401 ko missing se jodte ho. Galat token ko HeaderCheck unexpected maan sakta hai, sample mein nahi. Report mein exact shabd likho: missing header, not forbidden. Forbidden 403 ka area hai. Galat shabd galat team ko ticket bhejta hai.

Header ho to pass. Na ho to fail 401. Yeh status ka naam hai, asal HTTP response nahi.

```java AuthMissing.java run
public class AuthMissing {
    static String gate(boolean present) {
        if (present) {
            return "pass header present";
        }
        return "fail 401 missing header";
    }

    public static void main(String[] args) {
        // No Authorization header is sent anywhere.
        System.out.println(gate(true));
        System.out.println(gate(false));
    }
}
```

**Expected output**

```output
pass header present
fail 401 missing header
```

## 2. Secret

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Secret
subtitle: Jaise IRCTC value report mein nahi dikhaye
nodes: Code | Report | Log | Note
captions: lesson | present | no | team
pill: ok | focus
step: 1. Code | Code mein sirf demo-token. | focus: 0
step: 2. Report | Report mein present ya missing. | focus: 1
step: 3. Log | Log mein value nahi. | focus: 2
step: 4. Note | Real key team note mein. | focus: 3
:::

### 2.1 Kahan likhein

:::steps
title: Kahan likhein
subtitle: Jaise IRCTC aur Kahan likhein
nodes: Code | Report | Log | Note
captions: lesson | present | no | team
pill: ok | focus
step: 1. Code | Code mein sirf demo-token. | focus: 0
step: 2. Report | Report mein present ya missing. | focus: 1
step: 3. Log | Log mein value nahi. | focus: 2
step: 4. Note | Real key team note mein. | focus: 3
:::

demo-token isliye print ho sakta hai kyunki woh jhoothi hai. Real IRCTC session print nahi honi chahiye. Aap galti se dekh lo to line se hatao aur rotate kauno. Classroom mein rotate karne ko kuch hai hi nahi. Habit likho. Report mein pass header present kaafi hai. Value dobara likhna leak hai. Log bhi leak hai. Test output CI mein save hota hai. CI is course mein header nahi bhejta, phir bhi aap output ko saaf rakhte ho. Program ka output saaf hai. Use kharab mat karo assignment mein real key laga kar.

URL mein token query mat banao. ?token=demo-token logs mein chhap jata hai. Header behtar hai kyunki kai servers query ko alag log karte hain. IRCTC jaisi site pe yeh common mistake hai. Aap classroom mein bhi query token nahi rakhte. HeaderCheck query dekhta hi nahi. Agar koi query bheje to woh is test ka scope nahi. Alag bug: token in query. Use header bug se mat milao. Do leaks, do tickets.

### 2.2 Kis request pe

:::steps
title: Kis request pe
subtitle: Jaise IRCTC aur Kis request pe
nodes: Login | Create | Fetch | Neg
captions: issues | sends | sends | maybe
pill: ok | focus
step: 1. Login | Login token banata hai, header nahi maangta. | focus: 0
step: 2. Create | Create header bhejta hai. | focus: 1
step: 3. Fetch | Fetch bhi bhejta hai. | focus: 2
step: 4. Neg | Negative pe header alag case hai. | focus: 3
:::

Har request pe header zaroori nahi. Login token deta hai. Create aur fetch use karte hain. Negative folder mein ek request bina header ke 401 expect karti hai. IRCTC jaisi booking pe login alag hota hai, ticket alag. Aap classroom mein yahi split rakhte ho. Collection ke folders yahi kehte the: auth, orders, negative. Header test orders pe hai, login pe nahi. Galat request pe assert galat fail dega. Naam likho: request create, header Authorization.

Token expire ho to naya login, purana header nahi. Lesson mein expire nahi hai. IRCTC session expire hoti hogi. Aap clock nahi chalate. Aap ek line likhte ho: expired token is a later case, not this sample. Sample teen lines time pe depend nahi karti. Time aaya to flaky. Header check deterministic hai kyunki string compare hai. Date.now mat lagana. Woh output badal dega.

## 3. 401 ka report

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: 401 ka report
subtitle: Jaise IRCTC missing ka naam dikhaye
nodes: Request | Header | Code | Skip
captions: create | absent | 401 | body
pill: ok | focus
step: 1. Request | Request create hai. | focus: 0
step: 2. Header | Authorization missing hai. | focus: 1
step: 3. Code | Expected 401 hai is negative mein. | focus: 2
step: 4. Skip | Body skip hai. | focus: 3
:::

### 3.1 Facts

:::steps
title: Facts
subtitle: Jaise IRCTC aur Facts
nodes: Request | Header | Code | Skip
captions: create | absent | 401 | body
pill: ok | focus
step: 1. Request | Request create hai. | focus: 0
step: 2. Header | Authorization missing hai. | focus: 1
step: 3. Code | Expected 401 hai is negative mein. | focus: 2
step: 4. Skip | Body skip hai. | focus: 3
:::

401 report: request create, header Authorization missing, expected 401, actual 401, body skipped. Agar actual 200 aaye bina header ke to fail: expected 401 actual 200, server ne open chhod diya. IRCTC jaisi API ko bina token ke ticket nahi dena chahiye. Aap classroom mein yahi expect karte ho. 200 bina header ke security bug hai, success nahi. Use pass mat kaho. Family success hone ke baad bhi expected 401 tha. Exact code jeetta hai.

Value report mein mat likho chahe fail ho. fail empty token kaafi hai. demo-token bhi sirf is lesson ke pass line mein hai kyunki woh public classroom word hai. IRCTC ka real cookie nahi. Aap assignment mein apna word choose karo, jaise lesson-token-2, aur use pass line mein rakho. Real booking id mat rakho. Program ko string compare karne do. Network mat dena.

### 3.2 Galat jagah

:::steps
title: Galat jagah
subtitle: Jaise IRCTC aur Galat jagah
nodes: Query | Body | Header | Pick
captions: leak | maybe | yes | one
pill: ok | focus
step: 1. Query | Query leak hai. | focus: 0
step: 2. Body | Body tab jab contract kahe. | focus: 1
step: 3. Header | Header lesson ka ghar hai. | focus: 2
step: 4. Pick | Ek jagah choose karo. | focus: 3
:::

Token ki ek jagah honi chahiye. Lesson mein header. Query nahi. Body tab jab koi contract clearly kahe ki login body mein password hai, token nahi. Password aur token alag hain. IRCTC login password body mein ho sakta hai aur baad ki calls header mein. Aap dono ko ek field mat banao. Login request header test nahi hai. Create request header test hai. Collection folders yeh yaad dilate hain. Galat folder galat assert hai.

Do headers ek saath, Authorization aur X-Other, tab pass nahi jab contract ek maange. Extra header ignore ho sakta hai ya nahi, contract kahe. Lesson mein extra ko alag case mat banao. Sample X-Other ko akela bhejta hai aur fail karta hai. Dono saath nayi class mein. IRCTC ke extra headers ka claim nahi. Aap ek required naam seekhte ho. Required missing hai to 401. Required present hai aur value theek hai to pass. Extra baad ki baat.

## 4. Negative se pehle

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Negative se pehle
subtitle: Jaise IRCTC header alag row dikhaye
nodes: Happy | Miss | Empty | Type
captions: token | 401 | blank | later
pill: ok | focus
step: 1. Happy | demo-token happy path hai. | focus: 0
step: 2. Miss | Missing 401 hai. | focus: 1
step: 3. Empty | Empty alag fail hai. | focus: 2
step: 4. Type | Amount type agle chapter mein hai. | focus: 3
:::

### 4.1 Alag case

:::steps
title: Alag case
subtitle: Jaise IRCTC aur Alag case
nodes: Happy | Miss | Empty | Type
captions: token | 401 | blank | later
pill: ok | focus
step: 1. Happy | demo-token happy path hai. | focus: 0
step: 2. Miss | Missing 401 hai. | focus: 1
step: 3. Empty | Empty alag fail hai. | focus: 2
step: 4. Type | Amount type agle chapter mein hai. | focus: 3
:::

Header ke teen results negative folder ki shuruaat hain, lekin amount ke negative alag hain. Mat milao. IRCTC ticket amount galat ho to 400. Header missing ho to 401. Ek request mein dono galat hon to do bugs chhup jaate hain. Ek galat cheez ek request. Happy path ek. Missing ek. Empty ek. Agle chapter amount required, type, aur range. Aap pehle header saaf karo. Phir body ke negatives. Order se debug hota hai.

Assignment: nayi class jo lesson-token-2 pe pass kare, khali pe fail empty, aur naam Cookie pe fail wrong header. Concept-model nahi, seedha Java. IRCTC URL nahi. HeaderCheck.java mat badalna. Teen lines. Real PNR mat likhna. Cookie is lesson mein required nahi hai. Fail theek hai. Aap dekhoge ki naam match exact hai. cookie aur Cookie alag ho sakte hain. Sample exact Authorization maangta hai. Case bhi exact rakho.

### 4.2 Yaad

:::steps
title: Yaad
subtitle: Jaise IRCTC aur Yaad
nodes: Name | Value | 401 | Out
captions: auth | demo | missing | report
pill: ok | focus
step: 1. Name | Authorization exact hai. | focus: 0
step: 2. Value | demo-token lesson word hai. | focus: 1
step: 3. 401 | Missing ka naam 401 hai. | focus: 2
step: 4. Out | Value report mein nahi. | focus: 3
:::

Char lines: naam exact, value lesson, missing ka code 401, value report se bahar. IRCTC story hai. Call nahi. Yahi auth chapter hai. Aap negative chapter mein body ke galat values padhoge, header ko wahan dobara mat samjho. Ek baar yahan lock karo. Phir amount. Phir contract jo kehta hai kaun si keys honi chahiye. Header bhi ek required key hai, body se alag.

Interview mein bolo: I send Authorization only on the calls that need it, I expect 401 when it is missing, and I never print a real token. The lesson word is demo-token. I did not call IRCTC. Phir teen lines dikhao. Bearer ka syntax tab bolo jab aapne use project mein dekha ho. Yahan nahi dekha. Sach chhota hai aur kaafi hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The header name is Authorization. | Header ka naam Authorization hai.
line: The lesson token is demo-token. | Lesson token demo-token hai.
line: A missing header expects 401. | Missing header 401 expect karta hai.
line: I do not put the token in the URL. | Token URL mein nahi rakhta.
line: I do not print a real session. | Real session print nahi karta.
line: I did not call IRCTC. | Maine IRCTC ko call nahi kiya.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Naam aur value.** HeaderCheck pehle naam dekhta hai. Authorization na ho to fail wrong header, value sahi hone pe bhi. Naam sahi ho aur value khaali ho to fail empty token. Naam sahi aur value demo-token ho to pass. Teesri shart unexpected value ko fail unexpected deti hai, sample mein nahi chalti. IRCTC jaisa client token bhejta hoga. Aap demo-token ke alawa kuch print nahi karte. Order of checks matter karta hai: naam pehle, khali baad, exact value aakhir. Ulta order empty ko wrong header bol sakta hai. Message galat ho jayega.
- **2. Secret.** demo-token isliye print ho sakta hai kyunki woh jhoothi hai. Real IRCTC session print nahi honi chahiye. Aap galti se dekh lo to line se hatao aur rotate kauno. Classroom mein rotate karne ko kuch hai hi nahi. Habit likho. Report mein pass header present kaafi hai. Value dobara likhna leak hai. Log bhi leak hai. Test output CI mein save hota hai. CI is course mein header nahi bhejta, phir bhi aap output ko saaf rakhte ho. Program ka output saaf hai. Use kharab mat karo assignment mein real key laga kar.
- **3. 401 ka report.** 401 report: request create, header Authorization missing, expected 401, actual 401, body skipped. Agar actual 200 aaye bina header ke to fail: expected 401 actual 200, server ne open chhod diya. IRCTC jaisi API ko bina token ke ticket nahi dena chahiye. Aap classroom mein yahi expect karte ho. 200 bina header ke security bug hai, success nahi. Use pass mat kaho. Family success hone ke baad bhi expected 401 tha. Exact code jeetta hai.
- **4. Negative se pehle.** Header ke teen results negative folder ki shuruaat hain, lekin amount ke negative alag hain. Mat milao. IRCTC ticket amount galat ho to 400. Header missing ho to 401. Ek request mein dono galat hon to do bugs chhup jaate hain. Ek galat cheez ek request. Happy path ek. Missing ek. Empty ek. Agle chapter amount required, type, aur range. Aap pehle header saaf karo. Phir body ke negatives. Order se debug hota hai.

## Practice Questions

1. HeaderCheck teen lines kya hain?

:::answer
**Jawab:** pass demo token, fail empty token, fail wrong header.

1. Naam pehle check hota hai.
2. X-Other value sahi hone pe bhi fail hai.
3. Bearer is sample mein nahi hai.
4. Request nahi jaati.

**Edges:** IRCTC ka header format claim nahi hai.
:::

2. Missing header ka status naam kya hai?

:::answer
**Jawab:** 401. Body skip. Yeh socket ka jawab nahi, aapka condition hai.

1. 401 client family hai.
2. 403 forbidden alag hai.
3. Present aur value do sawal hain.
4. URL program mein nahi hai.

**Edges:** 200 bina header ke security bug hai.
:::

3. Token URL mein kyun nahi?

:::answer
**Jawab:** Query logs mein chhap jata hai. Header behtar ghar hai.

1. Do leaks do tickets.
2. Report mein value mat likho.
3. demo-token jhoothi hai isliye print ho sakti hai.
4. Real session print nahi honi chahiye.

**Edges:** CI output saaf rakho.
:::

4. Login request pe yeh test kyun nahi?

:::answer
**Jawab:** Login token banata hai. Create aur fetch use karte hain. Galat request galat fail hai.

1. Folders auth orders negative hain.
2. Naam likho request create.
3. Expire is sample mein nahi hai.
4. Current time mat lagao.

**Edges:** Negative bina header 401 expect karta hai.
:::

5. 401 aur 403 mein farq kya hai?

:::answer
**Jawab:** 401 kaun ho yeh nahi pata. 403 pata hai aur ijazat nahi. Lesson mein 403 nahi hai.

1. missing header likho, forbidden nahi.
2. Galat shabd galat team.
3. IRCTC dono use kar sakta hai, claim nahi.
4. Exact shabd rakho.

**Edges:** Forbidden 403 ka area hai.
:::

6. Cookie naam pass kyun nahi?

:::answer
**Jawab:** Contract Authorization maangta hai. Cookie exact match nahi hai.

1. Case match exact hona chahiye.
2. Nayi class mein Cookie fail dikhao.
3. Purani teen lines mat todna.
4. PNR mat likhna.

**Edges:** Required naam ek hai.
:::

## Assignment

Nayi class: lesson-token-2 pe pass, khali value pe fail empty, naam Cookie pe fail wrong header. Seedha Java, concept-model nahi, koi URL nahi, koi real PNR nahi. HeaderCheck.java mat badalna. Teen lines ka output likho.

## Q&A

:::qa
Authorization header ka lesson check kya hai?
---
Naam Authorization ho aur value demo-token ho to pass. Khali value fail empty. Galat naam fail wrong header.

Koi request nahi jaati. IRCTC login nahi hai. Real key file mein nahi hai.
:::

:::qa
Missing header pe aap kya expect karte ho?
---
401. Body skip. 200 bina header ke security bug hai, pass nahi.

401 client family hai. 403 alag hai. Report mein missing header likho.
:::

:::qa
Token ko URL mein kyun nahi rakhte?
---
Query logs mein chhapta hai. Header usse behtar ghar hai. Do jagah do tickets.

Report mein real value nahi. demo-token sirf isliye print hota hai kyunki woh jhoothi hai.
:::

:::qa
Login aur create pe header same kyun nahi?
---
Login token banata hai. Create use karta hai. Galat request pe assert galat fail hai.

Folders yeh yaad dilate hain. Expire is sample mein nahi. Clock mat chalao.
:::

:::qa
401 aur 403 ka farq kya hai?
---
401 identity nahi pata. 403 identity pata hai aur ijazat nahi. Lesson sirf 401 ko missing se jodta hai.

Forbidden shabd 403 ke liye rakho. Galat shabd galat team ko bhejta hai.
:::

:::qa
Bearer is page pe kyun nahi?
---
Scheme mix sample tod deta hai. Naya scheme nayi class hai. Project mein dekho tab bolo.

Yahan value sirf demo-token hai. Interview mein syntax mat ratto jo aapne chalaya nahi.
:::

