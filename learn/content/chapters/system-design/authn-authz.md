---
title: "AuthN and AuthZ"
slug: authn-authz
section: system-design
description: "Session 12 hatne ke baad 2 rows bachte hain, aur clerk ke list mein refund nahi hai isliye allow 0 hai."
tags: ["authn","authz","jwt"]
template: concept
code: java
---

## Why it matters

Fresher college login kholta hai taaki fee page dikhe. Login yeh batata hai ki yeh kaun hai. Refund ka button yeh poochta hai ki yeh kya kar sakta hai. Dono sawal ek nahi hain. Jo clerk login kar sake, woh refund bhi kar sake, yeh galat design hai. Session server pe ek row rakhta hai aur cookie mein sirf id. Is lesson ki sessions 11, 12, aur 13 hain. 12 hatane pe 2 bachti hain. Clerk role ke paas read aur pay hai. refund us list mein nahi hai, isliye allow 0 hai. Interviewer poochta hai ki token bhoolna kab possible nahi. Asli job mein fee login, clerk ka counter, aur gateway ka pehla check isi farq pe chalte hain. Yeh kisi app ka naapa hua login count nahi hai.

## Definition

AuthN, poora naam authentication, yeh jawab deta hai ki aap kaun ho. AuthZ, poora naam authorization, yeh jawab deta hai ki aap kya kar sakte ho. Session server pe ek row hai, cookie mein sirf us row ki id. JWT ek signed token hai jo claims le kar chalta hai. Claim token ke andar ki ek baat hai, jaise user id. OAuth 2.0 woh grant hai jisme user app ko authorization server pe approve karta hai. RBAC mein role permissions rakhta hai aur user roles rakhta hai.

Counter ki diary socho. Diary mein row hai, haath pe sirf slip number hai. Row faad do to slip khatam. JWT us slip pe signed stamp hai, jo koi bhi counter bina diary ke padh sake.

Chhota example: sessions 11, 12, 13. `SessionLeft` 12 hata kar 2 print karta hai.

## How it works

### Session row kyun, aur cookie mein sirf id

Login sach maanne ke baad server ek row likhta hai. Browser ko poori row nahi milti. Cookie mein sirf id jaati hai. Cookie woh chhoti value hai jo browser agle request ke saath wapas bhejta hai. Server id se row dhundhta hai. Row mein user, expiry, aur extra baat reh sakti hai. Revoke ka matlab row delete karna hai. Delete ke baad wahi cookie aaye to row nahi milti, login gayab hai.

Is lesson ki rows 11, 12, aur 13 hain. Revoke 12 hai. `SessionLeft` har id dekhta hai. Jo id 12 nahi, uspe `left` ek badhta hai. 11 ginta hai, 12 chhodta hai, 13 ginta hai. Print 2 hai. Code nayi array nahi banata. Woh sirf ginti karta hai. Ids print nahi hoti.

Kai machines hon to row shared store mein honi chahiye. Agli request us machine pe ja sakti hai jisne login dekha hi nahi. Local row wahan dikhti nahi. Student logout jaisa lagta hai, ya machine missing row ko anonymous maan leti hai. Dono kharab hain. Shared row har machine ko wahi login dikhati hai. Delete bhi har machine ko dikhta hai. Isliye revoke ek jagah kaam karta hai.

### JWT lookup kyun nahi karta, aur bhoolta kyun nahi

JWT ek signed token hai. Signature yeh check hai ki token badla nahi gaya. Koi bhi machine public key se signature padh sakti hai. Row dhundhne ki zaroorat nahi. Kai machines pe yahi wajah JWT ko suit karti hai. Session jaisa shared lookup nahi chahiye.

Daam yeh hai ki aap token ko expiry se pehle bhool nahi sakte. Signature sahi hai aur time abhi andar hai, to machine use maan leti hai. Denylist, matlab woh list jisme revoked token ids hon, lookup wapas le aati hai. Har request pe list dekho, tab hi chori hua token turant marta hai. List ke bina "lookup nahi" wala fayda rehta hai, aur chori hua token expiry tak jeeta rehta hai. Dono ek saath nahi milte. Chhoti expiry window chhoti karti hai. Woh abhi haath mein maujood token ko ghadi ke pehle nahi maarti.

Claims mein permission bhi rakh sakte ho. Purani permission token ke andar tab tak rehti hai jab tak token mare. Role badla aur token purana hai, to user purana hak le jaata hai. Session row update hote hi naya hak dikhta hai. Yahi wajah se session revoke tez hai aur JWT scale tez hai.

### OAuth 2.0 password store nahi hai

OAuth 2.0 ek grant hai. User authorization server pe app ko approve karta hai. App ko token milta hai. App password ka ghar nahi banta. Fee app ko college password rakhne ki zaroorat nahi. Woh token dikhata hai. Authorization server woh jagah hai jo user se haan maangta hai. App alag hai. User ka password app ke database mein likh doge to ek leak poore college login ko khol degi. Grant isliye beech mein hai. Token baad mein AuthN ke kaam aata hai. Token milne ka matlab yeh nahi ki app har action kar sakti hai. AuthZ alag se permissions dekhta hai.

### RBAC naam nahi, permission dekhta hai

RBAC ka matlab role-based access control hai. Role permissions ka bundle hai. User roles rakhta hai. Clerk role ke paas read aur pay hai. refund us list mein nahi. `RoleAllow` `allowed` pe chalta hai. `action` refund hai. `allow` 0 se shuru hota hai. Naam barabar ho to `allow` 1 hota hai. read barabar nahi, pay barabar nahi, isliye print 0 rehta hai. Action pay hota to print 1 hota. File mein action refund hai, isliye file 0 print karti hai.

Naam se check mat karo. Naye clerk ka naam har if mein likhna padega. Role do, permission list ek jagah rakho. Do logon ka naam clerk hai, yeh hak nahi deta. Hak list mein hona chahiye. refund missing hai, isliye allow 0 hai.

### Gateway ek baar check karta hai

API gateway services ke aage ka darwaza hai. Woh token ya session id ek baar check kar sakta hai, taaki har service parse na dohraye. Is lesson ki tasveer yahi hai: client, gateway, session row. Andar ki service bina check wali call pe bharosa na kare, yeh alag savdhani hai. Pehle ek process mein check rakh sakte ho. Services alag hon tab gateway pe shift hota hai. Agla chapter wahi baat karta hai.

:::diagram
title: Gateway session row padhta hai
caption: Client sirf session id bhejta hai, aur gateway shared session row check karta hai, service tak pahunchne se pehle.
lane: client | gateway | session row
:::

| | session | JWT |
| --- | --- | --- |
| Kya hai | Server ki row, cookie mein sirf id | Signed token jisme claims hain |
| State kahan rehti hai | Shared store, taaki har machine row dekhe | Token ke andar, signature se check |
| Revoke kaise | Row delete, agla request 2 mein se nahi, 12 hat gayi | Expiry tak nahi, jab tak denylist lookup na laaye |
| Kab use karo | Turant bhoolna ho, jaise logout | Kai machines, bina har baar row ke |
| Common pitfall | Row ko ek machine ki local memory mein rakhna | Denylist laga kar bhi "lookup nahi" kehna |

Kaun sa chunoon? Logout aur turant revoke chahiye to session, row shared store mein. Kai machines bina lookup ke token padhein to JWT, aur chhoti expiry rakho. Denylist lagaoge to lookup wapas aa jayegi.

Dobara. Sessions 11, 12, 13. 12 delete, left 2. Clerk ke paas read aur pay hai. refund missing hai, allow 0. `SessionLeft` 2 print karta hai. `RoleAllow` 0 print karta hai.


## Example

Pehle bachi hui sessions. Phir permission. Guess: 2, phir 0.

```java SessionLeft.java run
public class SessionLeft {
    public static void main(String[] args) {
        // revoke session 12 and count the rows that remain
        int[] sessions = {11, 12, 13};
        int revoke = 12;
        int left = 0;
        for (int id : sessions) if (id != revoke) left += 1;
        System.out.println(left);
    }
}
```

**Expected output**

```output
2
```

`sessions` 11, 12, aur 13 hai. `revoke` 12 hai. `left` 0 se shuru hota hai. Loop 11 pe `left` 1 karta hai, 12 ko chhodta hai, 13 pe `left` 2 karta hai. `println` 2 likhta hai. Ids print nahi hoti. Sirf bachi hui ginti hoti hai.

```java RoleAllow.java run
public class RoleAllow {
    public static void main(String[] args) {
        // clerk may read and pay, and refund is absent
        String[] allowed = {"read", "pay"};
        String action = "refund";
        int allow = 0;
        for (String name : allowed) if (name.equals(action)) allow = 1;
        System.out.println(allow);
    }
}
```

**Expected output**

```output
0
```

`allowed` mein read aur pay hain. `action` refund hai. `allow` 0 hai. Loop tab 1 karta hai jab naam barabar ho. refund kisi se barabar nahi. Print 0 rehta hai. Code return nahi karta. Woh poori list chalata hai.

Khud try karo. Action pay hota to print kya hota?

:::answer
1. pay list mein hai, isliye `equals` ek baar sach hota aur `allow` 1 ho jaata. File mein action refund hai, isliye `RoleAllow` 0 print karta hai.
:::


## Common mistakes

- Login ko permission samajhna. AuthN kaun hai. AuthZ kya kar sakta hai.
- Session row ko ek machine ki local memory mein rakhna. Agli machine login nahi dekhegi.
- JWT ko delete karke revoke samajhna. Expiry se pehle woh valid rehta hai, denylist ke bina.
- Denylist laga kar "lookup nahi" wala fayda rakh lena. Denylist lookup wapas laati hai.
- Clerk ka naam check karna. Permission check karo. refund list mein nahi, print 0 hai.

## Summary

- **Do sawal.** AuthN batata hai kaun ho. AuthZ batata hai kaun sa action allowed hai.
- **Session.** Cookie mein sirf id hai. Row delete karo. 12 hatne pe 11 aur 13 bachti hain, ginti 2.
- **JWT.** Signature bina lookup ke padhi jaati hai, aur expiry se pehle token bhoolta nahi.
- **RBAC.** Clerk ke paas read aur pay hai. refund missing hai, isliye allow 0 hai.
- **Gateway.** Token ek baar aage check ho sakta hai. Row kai machines ke liye shared honi chahiye.

Agla chapter Monolith and services hai. Check pehle ek process mein baith sakta hai, aur services alag hone pe gateway pe chala jaata hai.

## Practice

1. `SessionLeft` 2 kyun print karta hai?

:::answer
Rows 11, 12, aur 13 hain. Revoke 12 hai. Loop un ids ko ginta hai jo 12 nahi. 11 aur 13 bachte hain, isliye left 2 hai. Code ids print nahi karta. Kai machines pe yeh row shared store mein honi chahiye, warna doosri machine login nahi dekhegi.
:::


2. Clerk refund pe `RoleAllow` 0 kyun print karta hai?

:::answer
Allowed list read aur pay hai. Action refund hai. Koi naam barabar nahi hota, isliye allow 0 rehta hai. Action pay hota to print 1 hota. File refund hi rakhti hai. Naam se nahi, permission se check hota hai.
:::


## Interview Q&A

:::qa
AuthN aur AuthZ mein farq kya hai?
---
AuthN yeh batata hai ki aap kaun ho. Login usi ka kaam hai. AuthZ yeh batata hai ki aap kya kar sakte ho. Refund ka button doosra sawal hai. Jo clerk login kar sake use refund de dena galat hai. Clerk ke paas read aur pay hai. refund missing hai, isliye `RoleAllow` 0 print karta hai. Dono checks alag rehte hain.
:::


:::qa
Session 12 revoke karne pe kya bachta hai?
---
Rows 11, 12, aur 13 hain. Cookie mein sirf id hoti hai, poori row nahi. Revoke row delete karta hai. `SessionLeft` 12 ko chhod kar baaki ko ginta hai, isliye print 2 hai. Kai machines hon to row shared store mein rehni chahiye. Local row agle machine pe dikhti nahi, aur logout ya anonymous dono galat ho sakte hain.
:::


:::qa
JWT ko turant bhoolna kyun mushkil hai?
---
JWT signed token hai. Koi bhi machine signature public key se padh leti hai, row ke bina. Jab tak expiry na aaye aur signature sahi ho, token valid rehta hai. Denylist revoked ids rakhti hai aur lookup wapas le aati hai. List lagaoge to "bina lookup" wala fayda chala jaata hai. Chhoti expiry window chhoti karti hai, ghadi se pehle token nahi maarti.
:::


:::qa
OAuth 2.0 app ko password kyun nahi deta?
---
OAuth 2.0 grant hai. User authorization server pe app ko approve karta hai, aur app ko token milta hai. App password ka store nahi banta. Fee app ke database mein college password likh doge to ek leak poora login khol degi. Token AuthN ke kaam aata hai. Har action ki ijaazat alag se RBAC dekhta hai. Gateway us token ko services ke aage ek baar check kar sakta hai.
:::
