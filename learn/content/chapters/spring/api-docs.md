---
title: "OpenAPI docs"
slug: api-docs
section: spring
description: "OpenAPI path, method, aur required field likhta hai. Swagger UI us document ko draw karta hai. Document server nahi hai."
tags: ["openapi", "swagger", "contract"]
code: java
template: concept
---

## Why it matters

Doosri team aapka method tab tak check nahi kar sakti jab tak path, HTTP method, aur required field ek file mein na hon. README ka paragraph insaan padhta hai, aur usme se shabd required gir sakta hai, kisi tool ke notice ke bina. Swagger UI us file ko form bana kar dikhata hai, aur woh drawing chal rahe server ka proof nahi hai. Interviewer contract aur method ke beech ka farak sunna chahta hai. Asli job mein GET `/cards` name required kehta hai, khali naam 400 hai, aur Meera 200 hai.

## Definition

OpenAPI ek aisa document hai jise machine padh sakti hai. Usme path, HTTP method, aur required fields likhe hote hain. English mein is document ko OpenAPI contract kehte hain. Swagger UI usi document ko page pe draw karta hai. Document chal raha server nahi hai. Server woh method hai jo request pe chalti hai. File badlo aur method na badlo, to drawing purani reh jaati hai.

Chhota example: contract `GET /cards` kehta hai, aur field `name` required hai.

## How it works

### Teen facts file mein hain

Contract teen cheezein lock karta hai. Path `/cards` hai. HTTP method GET hai. Field `name` required hai. Neeche ka JSON OpenAPI `3.0.3` ka chhota document hai. Yeh kisi chal rahe server ka response nahi hai. Yeh woh text hai jo tool padhta hai.

```json
{
  "openapi": "3.0.3",
  "info": { "title": "Cards", "version": "1" },
  "paths": {
    "/cards": {
      "get": {
        "parameters": [
          { "name": "name", "in": "query", "required": true, "schema": { "type": "string" } }
        ],
        "responses": { "200": { "description": "one card" } }
      }
    }
  }
}
```

`openapi` version batata hai. `paths` ke neeche `/cards` hai. `get` HTTP method hai. `parameters` mein `name` query pe hai aur `required` true hai. Tool us call ko reject kar sakta hai jisme name na ho. README ki line "name chahiye" edit ho sakti hai, aur koi parser us giravat ko nahi pakadta. Program 1 yahi do facts print karta hai: `GET /cards`, phir `name required`. Woh file ko socket pe serve nahi karta.

Program 2 us required rule ko do naam pe lagata hai. Khali string 400 hai. `Meera` 200 hai. Yeh wahi numbers hain jo validation chapter khali naam aur asli naam pe print karta hai. Yahan reason contract hai. Chal rahe method ki annotation validation wale chapter mein hai. Yeh chapter us annotation ko dobara nahi likhta. Document kehta hai name required, aur method check na kare, to UI ab bhi required dikhata hai aur server 200 de sakta hai. Woh farak hi bug hai.

### Swagger UI drawing hai

`springdoc-openapi` document publish karta hai, aksar path `/v3/api-docs` pe. Swagger UI us file ko padh kar form draw karta hai. Method pe asli annotations `io.swagger.v3.oas.annotations.Operation` aur `@Parameter(required = true)` hain. Yahan woh import nahi hote, kyunki program plain JDK hai aur server start nahi hota.

Drawing utni hi sach hai jitni file. Method hata do aur document chhod do, to UI ab bhi GET `/cards` dikhata hai. Method mein check jod do aur document purana chhod do, to UI name ko optional dikhata hai jabki server 400 de sakta hai. UI ka try button asli call hai. Yeh programs woh button nahi dabaate. Woh contract ki line aur rule ka status print karte hain.

### README, document, aur page

README ek paragraph hai. Shabd hil sakte hain. OpenAPI woh contract hai jise doosra program padh sakta hai. Swagger UI us contract ki tasveer hai. Tasveer method ko chalaati nahi. Isliye UI khol kar yeh mat kehna ki server wahi karta hai jo form dikha raha hai. Proof tab hai jab document ka required field aur method ka check ek hi naam `name` bolein.

| | README paragraph | OpenAPI document | Swagger UI |
| --- | --- | --- | --- |
| Kya hai | Insaan ke liye paragraph | Machine jo path, method, field padhe | Us document ka page |
| Syntax | seedhi lines | `openapi` `3.0.3` JSON | page jo JSON padhe |
| Kab use karo | Kahani ek insaan ko | Doosra program check kare | Contract dekhna ho |
| Speed ya memory | Koi parse nahi | Chhoti JSON file | File draw karta hai, method nahi chalata |
| Common pitfall | required gir jaaye, tool na dekhe | File method se alag ho jaaye | Drawing ko server maan lena |

Kaun sa chunoon? Doosre program ke liye OpenAPI document chuno kyunki path, method, aur required field usme likhe hain, README insaan ki kahani ke liye rakho, aur Swagger UI sirf dekhne ke liye kholo.

## Example

Contract ki do lines. Output se pehle guess karo.

```java ReadContract.java run
public class ReadContract {
    public static void main(String[] args) {
        // the contract records method, path, and that name is required
        String method = "GET";
        String path = "/cards";
        boolean nameRequired = true;
        System.out.println(method + " " + path);
        System.out.println(nameRequired ? "name required" : "name optional");
    }
}
```

**Expected output**

```output
GET /cards
name required
```

Pehli line method aur path hai. Doosri line required field hai. `nameRequired` true hai, isliye optional wali line nahi aati. Yeh print document ke facts hain. Koi port open nahi hota, aur Swagger UI yahan draw nahi hota.

Ab khali naam, phir Meera. Dono status guess karo.

```java NameStatus.java run
public class NameStatus {
    public static void main(String[] args) {
        // a blank name fails the contract; Meera passes it
        System.out.println(status(""));
        System.out.println(status("Meera"));
    }

    static int status(String name) {
        if (name == null || name.isBlank()) {
            return 400;
        }
        return 200;
    }
}
```

**Expected output**

```output
400
200
```

Khali string blank hai, isliye 400 hai. `Meera` mein letter hain, isliye 200 hai. Yeh rule wahi hai jo document `name` required se kehta hai. Yeh live server ka status code nahi hai. Method `status` number return karti hai, aur `main` use print karti hai. Spaces bhi blank hain, kyunki `isBlank` unhe bhi fail karta hai. Yeh program khali string bhejta hai.

Khud try karo. Document name required kehta hai, aur method check nahi karti. UI kya dikhata hai, aur server kya de sakta hai?

:::answer
UI required dikhata hai, kyunki woh document padhta hai, method nahi. Server 200 de sakta hai jab method khali naam ko jaane de. Document aur method alag ho sakte hain. Proof tab hai jab dono `name` ko required bolein. Drawing akeli server ko 400 nahi banati.
:::

## Common mistakes

- README ki line ko contract maan lena. Tool us paragraph ko required field ki tarah nahi padhta.
- Swagger UI ko yeh samajhna ki method sach mein maujood hai. UI file draw karta hai.
- Document mein name required likhna aur method mein check na lagana. UI required dikhata hai, server 200 de sakta hai.
- Method mein check laga kar document purana chhod dena. UI optional dikhata hai, server 400 de sakta hai.
- In programs ke print ko live HTTP call samajhna. Yahan koi server start nahi hota.

## Summary

- **Contract.** OpenAPI path, HTTP method, aur required field ek file mein likhta hai.
- **Machine.** Doosra program us JSON ko padh sakta hai. README ka paragraph tool nahi padhta.
- **Drawing.** Swagger UI document ko form banata hai aur method ko khud nahi chalata.
- **Gap.** Document aur method alag ho sakte hain. UI purani file dikhata rehta hai.
- **Name.** Khali naam is rule pe 400 hai, aur Meera 200 hai, bina live server ke.

Agla chapter API versioning hai.

## Practice

1. `ReadContract` kya print karta hai, aur woh server ka response kyun nahi hai?

:::answer
Pehli line `GET /cards` hai. Doosri line `name required` hai. Dono contract ke facts hain, `nameRequired` true hone se. Koi socket nahi khulta aur koi UI draw nahi hota. OpenAPI JSON wahi facts file ke roop mein rakhta hai. Print us file ka chhota padhna hai.
:::

2. `NameStatus` khali naam aur Meera pe kya print karta hai?

:::answer
Pehle `400`, phir `200`. Khali string `isBlank` pe fail hoti hai, isliye status 400 hai. `Meera` mein letter hain, isliye status 200 hai. Yeh wahi required rule hai jo document name pe kehta hai. Number `main` ka print hai, kisi chal rahe server ka HTTP status nahi.
:::

## Interview Q&A

:::qa
OpenAPI document kya lock karta hai?
---
Woh path, HTTP method, aur required fields lock karta hai. Is chapter mein path /cards hai, method GET hai, aur name required hai. JSON openapi 3.0.3 hai, aur woh chal rahe server ka response nahi hai. Doosra program us file ko padh kar call check kar sakta hai. README ka paragraph wahi lock nahi hai, kyunki shabd gir sakte hain.
:::

:::qa
Swagger UI server kyun nahi hai?
---
Swagger UI OpenAPI file ko padh kar form draw karta hai. springdoc-openapi aksar /v3/api-docs pe woh file deta hai. Method hat jaaye aur file reh jaaye, to UI purana GET dikhata rehta hai. Try button asli call ho sakti hai. Is chapter ke programs woh button nahi dabaate. Woh contract ki line aur rule ka status print karte hain.
:::

:::qa
Khali naam 400 aur Meera 200 yahan kya kehte hain?
---
Yeh contract ke required name ka natija hai. Khali string fail hai, isliye 400. Meera pass hai, isliye 200. Validation chapter wahi numbers khali naam aur asli naam pe print karta hai. Yahan annotation dobara nahi likha gaya. Print ek method ka return hai, live server ka packet nahi.
:::

:::qa
Document required kahe aur method check na kare, to kya dikhta hai?
---
Swagger UI document padhta hai, isliye name required dikhta hai. Server method chalata hai, isliye woh 200 de sakta hai jab check ho hi nahi. Dono ka farak bug hai. Proof tab hai jab document aur method dono name ko required bolein. UI akela method ko badal nahi deta.
:::
