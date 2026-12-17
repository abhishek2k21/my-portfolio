---
title: "Auth Headers"
slug: auth-headers
section: api-testing
description: "Authorization header token ko request ke saath le jaata hai. Header gayab ho ya token galat ho, dono pe status 401 aata hai."
tags: ["auth", "header"]
code: none
template: concept
---

## Why it matters

Bina header ke request card tak pahunchti hai aur aap use 200 samajh lete ho. Server us caller ko pehchaan hi nahi paata, isliye jawab 401 hona chahiye. Galat token bhi 401 hai, kyunki trust us value pe hai jo pehle se thi. Sirf number likhoge to developer yeh nahi jaanta ki header jodna hai ya value badalni hai. Asli job mein report mein token ki copy reh jaati hai, isliye test status print karta hai aur token ki value nahi print karta. Interviewer poochta hai ki missing header 500 kyun nahi hai.

## Definition

Auth header woh line hai jo token ko request ke saath le jaati hai. English mein ise Authorization header kehte hain. Token woh value hai jise server pehle se trust karta hai. Test naya trust nahi banata. Woh dekhta hai ki header maujood hai aur value usi trusted token se milti hai.

Chhota example `.header("Authorization", "Bearer desk-40")` status 200 maangta hai. desk-40 ek lesson token hai. Header gayab ho to sample status 401 hai. Token galat ho to sample status 401 hai. Number same hai. Row alag hai. `Bearer` scheme ka shabd hai jo token se pehle aata hai.

## How it works

### Header pehle, body baad mein

`header` call `given()` pe lagti hai, kyunki header call se pehle tay hota hai. `when().get("/cards/1")` tab chalta hai jab header request pe lag chuka ho. `then().statusCode(200)` tab chalega jab server ne us token ko accept kiya ho. Header ko `then()` pe mat likho. Then response padhta hai. Header request ka hissa hai.

Naam `Authorization` hona chahiye. Koi aur naam, jaise `Auth`, server ke liye missing hai. Server us naam ko apni list mein dhundhta hai. Galat naam pe woh token padhta hi nahi. Isliye pehle naam sahi rakho, phir value. `Bearer` aur token ke beech ek space hota hai. Bina space ke server scheme aur value ko alag nahi kar pata, aur 401 aa sakta hai chahe token sahi ho. Sample mein space likha hai: `Bearer desk-40`.

Server token ko is request mein invent nahi karta. Koi pehle se us value ko trust kar chuka hai. Test woh trust check karta hai. Match ka matlab yeh nahi ki aap token ko `log()` ya `System.out` pe likho. Print log mein chali jaati hai, aur log share hota hai. Assert ko sirf itna chahiye ki status 200 aaya ya 401. Value screen pe tab likho jab aap jaan kar header ki line padha rahe ho, output fence mein nahi.

### Missing header 401 hai

Header call gayab ho to request pe `Authorization` aata hi nahi. Server caller ko pehchaan nahi paata. Status 401 hai. 401 client family hai. Server toota nahi. Client ne woh cheez nahi bheji jise server trust karta hai. 404 id ki baat hai. 500 server fail hai. 401 identity ki baat hai. Missing header ko 500 mat likho, warna developer desk ke crash ko dhundhega aur form ke header ko chhod dega.

Is row ka test `statusCode(401)` maangta hai. 401 aaye to yeh test pass hota hai, kyunki expected yahi tha. 200 aaye to yeh test fail hota hai, kyunki bina header ke card nahi milna chahiye. Pass ka matlab header theek hai, yeh nahi. Is row pe pass ka matlab server ne sahi reject diya. Dono results ko ek shabd mein mat jodo.

### Galat token bhi 401 hai, alag row

Header maujood ho aur value trusted token na ho, to status phir 401 hai. Number same hai, fix alag hai. Missing pe aap header jodte ho. Galat token pe aap value badalte ho, naam nahi. Sirf 401 likhoge to developer yeh nahi jaanta kaun si line kholen. Report mein row ka naam likho: missing header, ya wrong token. Doosra test `header("Authorization", "Bearer wrong")` ke saath `statusCode(401)` maangta hai.

`wrong` sample ka galat token hai. Use output mein mat chhodo jab log share ho. Source mein woh compare ke liye hai, taaki test ko ek alag value mile. Trusted value se match na ho to 401 sahi hai. Match ho jaaye to woh test galat hai, kyunki aapne galat value ko trusted bana diya. Dono strings ko ek variable se mat padho, warna wrong wali row bhi desk-40 bhej degi aur 401 ki jagah 200 aa jaayega.

401 aur 200 ka farak report ki pehli line hona chahiye. Tester aksar body ka naam dekh kar header bhool jaata hai. Naam Meera tab bhi aa sakta hai jab header missing ho, agar koi purani copy body mein reh gayi ho. Status 401 us copy ko pass nahi banne deta. Pehle header check karo, phir body. Galat order se aap paid card dikha doge jis request ko server jaanta hi nahi.

| | Missing header | Wrong token |
| --- | --- | --- |
| Kya hai | `Authorization` aaya hi nahi | Naam sahi hai, value trusted nahi |
| Syntax | header call nahi, `statusCode(401)` | `Bearer wrong`, `statusCode(401)` |
| Kab use karo | Jab request pe header hi na ho | Jab header ho aur value alag ho |
| Speed ya memory | Ek request, body se pehle reject | Ek request, value compare |
| Common pitfall | 401 ko 500 kehna | Token ko output mein likh dena |

Dono rows chuno, kyunki number 401 same hai aur fix alag hai. Missing pe header jodo. Galat value pe token badlo, use print mat karo.

## Example

Pehli chain header ke saath card padhti hai aur 200 maangti hai.

```java
import static io.restassured.RestAssured.given;

import org.junit.jupiter.api.Test;

class LessonHeaderTest {
    @Test
    void bearerTokenIsAccepted() {
        given().baseUri("https://example.com")
            .header("Authorization", "Bearer desk-40")
            .when().get("/cards/1")
            .then().statusCode(200);
    }
}
```

Header hatao to expected 401 hai. Token badlo to expected phir 401 hai.

```java
import static io.restassured.RestAssured.given;

import org.junit.jupiter.api.Test;

class RejectHeaderTest {
    @Test
    void missingHeader() {
        given().baseUri("https://example.com")
            .when().get("/cards/1")
            .then().statusCode(401);
    }

    @Test
    void wrongToken() {
        given().baseUri("https://example.com")
            .header("Authorization", "Bearer wrong")
            .when().get("/cards/1")
            .then().statusCode(401);
    }
}
```

Neeche ka result sample hai, aur yeh page kisi server ko call nahi karti.

```output
Bearer desk-40 -> 200
missing header -> 401
wrong token -> 401
```

Pehli line tab pass hai jab naam `Authorization` ho, scheme `Bearer` ho, aur value trusted token se mile. Doosri line header gayab hone pe 401 maangti hai. Teesri line header ke saath galat value pe 401 maangti hai. Output mein token ka poora dump nahi hai. Sirf row ka naam aur status hai. 200 wali line header ke bina nahi aani chahiye.

Khud try karo. Header null jaisa gayab ho, aur alag test mein `Bearer wrong` ho. Dono expected status kya hain, aur fix alag kyun hai?

:::answer
Dono pe expected 401 hai. Pehli row mein header jodna hai. Doosri row mein value badalni hai, naam nahi. Number same hai, isliye report mein row ka naam likho. 401 ko 500 mat kaho.
:::

## Common mistakes

- Missing header ko 500 kehna. 401 client ki pehchaan hai, server fail nahi.
- Galat token aur missing header ko ek hi row maan lena, sirf isliye ki number 401 hai.
- `Bearer` aur token ke beech ka space hata dena.
- Header ko `then()` pe likhna. Header request pe `given()` ke saath jaata hai.
- Token ko log mein print kar dena. Assert ko status chahiye, value ki copy nahi chahiye.

## Summary

- **Header.** `Authorization` token ko request ke saath le jaata hai, scheme `Bearer` ke baad.
- **200.** `Bearer desk-40` milne pe pehli chain status 200 maangti hai.
- **Missing.** Header gayab ho to test status 401 expect karta hai.
- **Wrong.** Header ho aur token galat ho to test phir 401 expect karta hai.
- **Alag row.** Number same hai aur fix alag hai, isliye report mein row ka naam likho.

Agla chapter Negative API Cases hai. Wahan jaan kar kharab body 400 expect karti hai, 200 nahi.

## Practice

1. `Bearer desk-40` wali chain kaun sa status maangti hai, aur header kis call pe lagta hai?

:::answer
Chain status 200 maangti hai. Header `given()` pe lagta hai, `header("Authorization", "Bearer desk-40")` se. `when()` uske baad GET karta hai. `then()` status check karta hai. Header then ka hissa nahi hai.
:::

2. Missing header aur `Bearer wrong` pe kaun sa status expect hota hai?

:::answer
Dono tests `statusCode(401)` likhte hain. Pehla test header call hi nahi karta. Doosra test header bhejta hai aur value trusted token nahi hai. 401 aana in rows ka pass hai. 200 aana in rows ka fail hai.
:::

## Interview Q&A

:::qa
Authorization header kya le kar jaata hai?
---
Authorization header token le kar jaata hai jise server pehle se trust karta hai. Is page pe naam `Authorization` hai aur value `Bearer desk-40` hai. Test naya trust nahi banata. Woh dekhta hai ki header maujood hai aur status 200 aata hai ya nahi. Header `given()` pe lagta hai, response pe nahi.
:::

:::qa
Missing header aur galat token dono 401 kyun hain?
---
Missing header pe server caller ko pehchaan nahi paata. Galat token pe header hai aur value trusted list mein nahi. Dono client ki galti hain, isliye 401 hai, 500 nahi. Number same hai aur fix alag hai. Missing pe header jodo. Galat value pe token badlo. Report mein row ka naam likho.
:::

:::qa
`Bearer` token se pehle kyun likhte hain?
---
`Bearer` scheme ka shabd hai. Server space pe scheme aur token ko alag karta hai. Bina space ke woh value ko padh nahi paata, aur sahi token pe bhi 401 aa sakta hai. Sample ki pehli chain `Bearer desk-40` likhti hai. Galat scheme, jaise sirf token, alag reject ho sakta hai. Naam `Authorization` bhi sahi hona chahiye.
:::

:::qa
Test token ko log mein kyun nahi likhta?
---
Log share hota hai, aur token ki copy us share mein chali jaati hai. Assert ko status chahiye: 200 ya 401. Value source mein compare ke liye rehti hai. Output fence row ka naam aur status rakhta hai, token ka dump nahi. Yahi aadat live value pe bhi chalti hai. Header tha ya nahi, yeh report ke liye kaafi hai jab status saaf ho.
:::
