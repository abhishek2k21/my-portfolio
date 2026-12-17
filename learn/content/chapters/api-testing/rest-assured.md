---
title: "REST Assured"
slug: rest-assured
section: api-testing
description: "REST Assured Java library hai jo request bhejti hai aur test method mein status aur body check karti hai. Chain given, when, aur then se padhi jaati hai."
tags: ["rest-assured", "given-when-then"]
code: none
template: concept
---

## Why it matters

Java test ko request aur uska check ek hi method mein chahiye. Setup, call, aur assert ko bina naam ke ek lambi line mein mila doge to fail ki jagah gayab ho jaati hai. Given base address rakhta hai, when path padhta hai, aur then status ke saath name check karta hai. Asli job mein tester yahi chain upar se neeche padhta hai, isliye 200 aur Meera then pe aate hain. Interviewer poochta hai ki number galat ho to blame setup pe jaata hai ya check pe.

## Definition

REST Assured ek Java library hai jo HTTP request bhejti hai aur response ko test method mein check karti hai. English mein ise REST Assured kehte hain. Teen calls ek chain banate hain. Given setup hai. When action hai. Then assert hai.

Chhota example base `https://example.com` rakhta hai, path `/cards/1` padhta hai, status 200 maangta hai, aur JSON path `name` ko Meera se milata hai. Status ek sawal hai. Naam doosra sawal hai. Dono `then()` pe likhe jaate hain, taaki galat naam wala 200 pass na ban jaaye. Path body nahi hai. Path batata hai kaun sa card maanga gaya.

## How it works

### Teen calls ek chain hain

`given()` request ki taiyari shuru karta hai. `baseUri` host aur scheme rakhta hai, jaise `https://example.com`. Path is call mein nahi hota, kyunki host kai tests mein same rehta hai aur path har card pe badalta hai. `when()` action shuru karta hai. `get("/cards/1")` us card ko padhta hai. Yeh naya card nahi banata. `then()` response aane ke baad check shuru karta hai. `statusCode(200)` exact number maangta hai. `body("name", equalTo("Meera"))` JSON path `name` padhta hai aur Hamcrest se value milata hai.

Order isliye fixed hai kyunki then ko response chahiye, response when se aata hai, aur when ko base given se chahiye. Aap then ko given se pehle nahi chala sakte. Har dot pehle wala object lautata hai, isliye aap line tod sakte ho aur padhne wala phir bhi upar se neeche chalta hai. Beech ki value tab screen pe aati hai jab aap `extract()` lagate ho. Is chapter ka check extract nahi maangta. Woh `then()` pe rukta hai, kyunki sawal result ka hai, beech ki copy ka nahi.

`equalTo` wahi value maangta hai jo aap likhte ho. Meera aur meera alag hain, kyunki letter ka case bhi value ka hissa hai. Server chhote letters bheje to matcher fail karta hai, aur yeh fail sahi hai jab contract bade M se Meera likhta hai. Path `/cards/1` ko body mat samjho. `name` response ke andar ka field hai. Dono ko ek string mein jodoge to aap address ko naam padh loge.

### 200 aur naam alag blame rakhte hain

Server 500 de to `statusCode(200)` fail hota hai. Host sahi ho sakta hai aur path sahi ho sakta hai. Fail check pe hota hai, base pe nahi. Isliye aap given ko tab blame nahi karte jab number galat ho. Server 200 de aur naam Asha ho to status wala hissa pass hota hai aur `body` wala hissa fail hota hai. Message path `name` likhta hai. Aap poori body ko aankh se mat padho jab matcher expected aur actual dikha de. Matcher Meera maangta hai aur Asha paata hai, to ticket field ka hai.

Dono checks ek hi `then()` pe isliye hain taaki pehla green doosre bug ko chhupa na sake. Sirf `statusCode(200)` likhoge to galat naam nikal jaayega. Sirf naam likhoge to 500 ke saath purana naam pass ban sakta hai, kyunki server ne purani copy bhej di aur khud fail ho gaya. Chain dono maangti hai. `log().all()` request ki copy dikha sakta hai. Woh check nahi hai. Log ko assert ki jagah mat rakho, kyunki log hamesha green nahi hota aur assert hota hai.

### Library test classpath pe aati hai

Maven do artifacts lagata hai, aur dono ka version 5.5.0 hai. `io.rest-assured:rest-assured` chain deta hai. `io.rest-assured:json-schema-validator` schema check ke liye hai, aur woh agle chapter mein kaam aayega. Scope `test` hota hai, kyunki yeh jars app ke users tak nahi jaate. Woh sirf test run mein chahiye. Dono ka version alag rakhoge to schema ki class chain ke saath compile nahi hogi. Is chapter ki chain schema class call nahi karti. Pom mein woh jar isliye hai taaki version ek jagah likha rahe.

Static import `io.restassured.RestAssured.given` ke bina `given()` compile nahi hota. Static import `org.hamcrest.Matchers.equalTo` ke bina `equalTo` compile nahi hota. Hamcrest REST Assured ke saath aata hai, isliye uska alag version mat badlo. Method `@Test` ke neeche rehta hai, taaki runner use ek baar call kare. Runner ka poora lifecycle Test Frameworks course mein aayega. Yahan itna kaafi hai ki method tab chalti hai jab test run ho, aur chain us method ke andar likhi ho.

### Fail ka pehla hissa report mein aata hai

500 aur galat naam dono fail hain, aur ticket alag hota hai. 500 pe aap server ki taraf dekhte ho. Galat naam pe aap field `name` ki taraf dekhte ho. Chain pehli tooti hui expectation likhti hai. Do checks ek saath tooten to pehli line status ki ho sakti hai aur doosri naam ki. Report mein dono lines rakho. Sirf shabd fail developer ko path nahi deta, isliye message ka path copy karo.

Host `example.com` is lesson ka address hai. Apne project mein base badal sakte ho, par is page ka sample isi host pe likha hai. Path `/cards/1` bhi lesson path hai. Assert ke letters Meera contract se aate hain, collection ke title se nahi. Title badlega to chain nahi badalti, kyunki expected value method ke andar likhi hai.

| | REST Assured chain | Manual socket |
| --- | --- | --- |
| Kya hai | Library jo request bhejti hai aur `then()` pe check karti hai | `HttpURLConnection` jisme aap status khud padhte ho |
| Syntax | `given().baseUri(...).when().get(...).then()` | `openConnection`, phir `getResponseCode` |
| Kab use karo | Jab status aur JSON path ek test mein chahiye | Jab project mein yeh library ho hi nahi |
| Speed ya memory | Ek call, phir matcher | Ek call, phir aapka compare |
| Common pitfall | `statusCode` ko `given()` pe likh dena | Number pass ho aur naam na dekha jaaye |

Is course mein chain chuno, kyunki status aur naam ek `then()` pe rehte hain aur fail field ka naam rakhta hai. Manual socket tab chuno jab jar project mein ho hi nahi.

## Example

Pom mein dono jars version 5.5.0 pe hain, aur scope test hai.

```xml
<dependency>
    <groupId>io.rest-assured</groupId>
    <artifactId>rest-assured</artifactId>
    <version>5.5.0</version>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>io.rest-assured</groupId>
    <artifactId>json-schema-validator</artifactId>
    <version>5.5.0</version>
    <scope>test</scope>
</dependency>
```

Neeche wali chain is chapter ka main example hai. `given` base rakhta hai, `when` card 1 padhta hai, aur `then` status 200 ke saath name Meera maangta hai. JUnit 5 method ko call karta hai. Us runner ka detail Test Frameworks course mein aayega.

```java
import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

import org.junit.jupiter.api.Test;

class ReadCardTest {
    @Test
    void nameIsMeera() {
        given().baseUri("https://example.com")
            .when().get("/cards/1")
            .then().statusCode(200).body("name", equalTo("Meera"));
    }
}
```

Neeche ka result sample hai, aur yeh page kisi server ko call nahi karti.

```output
status 200
name Meera
```

`baseUri` host set karta hai, isliye `get` sirf path likhta hai. `statusCode(200)` pehla assert hai. `body("name", equalTo("Meera"))` doosra assert hai. Dono pass hon to method khatam hoti hai aur runner use pass kehta hai. Naam Asha ho to doosra assert fail hota hai, chahe status 200 ho. Status 500 ho to pehla assert fail hota hai, chahe naam Meera ho.

Khud try karo. Status 200 hai aur JSON path `name` ki value Asha hai. Kaun sa matcher fail karta hai, aur given kyun blame nahi hota?

:::answer
`body("name", equalTo("Meera"))` fail hota hai, kyunki Asha Meera nahi hai. `statusCode(200)` pass rehta hai. Base aur path theek ho sakte hain. Blame `then()` ke naam wale check pe hai, `given()` pe nahi.
:::

## Common mistakes

- `given()` ke upar `statusCode` likh dena. Status response ka hissa hai, setup ka nahi.
- Sirf `statusCode(200)` rakhna aur `name` chhod dena, taaki Asha pass ban jaaye.
- Meera aur meera ko same maan lena. `equalTo` case bhi dekhta hai.
- Static import bhool jaana, phir `given` aur `equalTo` compile nahi hote.
- Dono artifacts ka version alag rakhna. Schema ki class baad mein chain se alag pad jaati hai.

## Summary

- **Library.** REST Assured request bhejti hai aur response ko test method ke `then()` pe check karti hai.
- **Teen calls.** Given base rakhta hai, when path padhta hai, aur then status aur name maangta hai.
- **Dono asserts.** Status 200 aur name Meera ek saath chahiye, warna galat field green ho jaati hai.
- **Version.** `rest-assured` aur `json-schema-validator` dono 5.5.0 hain, scope test hai.
- **Blame.** Galat number ya galat naam `then()` pe fail hota hai, base pe nahi.

Agla chapter Status and Body hai. Wahan ek chain status, name, aur fee teenon ko saath check karti hai.

## Practice

1. `get("/cards/1")` ke baad kaun se do asserts likhe jaate hain, aur woh kis call pe hain?

:::answer
`statusCode(200)` aur `body("name", equalTo("Meera"))` likhe jaate hain. Dono `then()` pe hain. Given sirf base rakhta hai. When sirf path padhta hai. Check response aane ke baad chalta hai.
:::

2. Server naam Asha bheje aur status 200 ho. Method pass hoti hai ya fail, aur wajah kya hai?

:::answer
Method fail hoti hai. `equalTo("Meera")` Asha ko accept nahi karta. Status wala assert pass ho sakta hai. Naam wala assert chain ko fail karta hai, isliye galat field chhupti nahi.
:::

## Interview Q&A

:::qa
REST Assured chain kya karti hai?
---
REST Assured HTTP request bhejti hai aur response ko test method mein check karti hai. `given()` base address rakhta hai, `when().get` path padhta hai, aur `then()` status aur JSON path check karta hai. Is lesson mein status 200 hai aur name Meera hai. Dono asserts ek hi then pe rehte hain.
:::

:::qa
Given, when, aur then alag kyun hain?
---
Given woh cheez hai jo call se pehle tay hai, jaise host. When action hai, jaise GET. Then assert hai, jo response aane ke baad chalta hai. Ek line mein teeno milenge to fail ki line yeh nahi kehti ki path galat tha ya naam galat tha. Order tabhi chalega jab response pehle aa chuka ho.
:::

:::qa
`body("name", equalTo("Meera"))` kya compare karta hai?
---
Yeh JSON path `name` ki value ko Meera se milata hai. Hamcrest `equalTo` wahi letters maangta hai, aur chhote meera ko alag maanta hai. Path `/cards/1` is compare mein nahi aata. Path batata hai kaun sa card maanga gaya. Naam response ke andar ka field hai.
:::

:::qa
Dono jars ka scope test kyun hai?
---
`rest-assured` aur `json-schema-validator` version 5.5.0 test run mein chahiye, app ke users ko nahi. Scope test unhe test classpath pe rakhta hai. Dono ka version same rakho, warna schema ki class chain ke saath match nahi karti. Is chapter ki chain schema class call nahi karti. Version pom mein ek jagah likha rehta hai.
:::
