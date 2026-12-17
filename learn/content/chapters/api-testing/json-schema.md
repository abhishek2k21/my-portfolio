---
title: "JSON Schema"
slug: json-schema
section: api-testing
description: "JSON schema required fields aur unke types ka naam hai. Name ho aur fee missing ho, to body schema pe fail hoti hai."
tags: ["schema", "json"]
code: none
template: concept
---

## Why it matters

Status 200 aur name Meera dikh sakte hain, phir bhi fee gayab ho sakti hai. Client fee ko number samajh kar padhega aur null pe ruk jaayega. Ek-ek path ka `equalTo` type bhool sakta hai, kyunki aap sirf value likhte ho. Schema pehle list likhti hai: name string hai, fee integer hai. Asli job mein 200 ke peeche toota hua shape chhup jaata hai, isliye checker fields aur types dekhta hai. Interviewer poochta hai ki extra field fail kyun nahi hota.

## Definition

JSON schema woh document hai jo required fields aur unke types ka naam leta hai. English mein ise JSON schema kehte hain. Response ka status 200 ho sakta hai aur schema phir bhi fail ho sakti hai.

Is page pe `card-schema.json` name ko string maanti hai aur fee ko integer maanti hai. Dono required hain. `additionalProperties` true hai, isliye extra city schema ko nahi todti. Chhota example: name Meera aur fee 40 schema se milte hain. Body mein sirf name ho aur fee missing ho, to schema fail hoti hai. Yeh hand-rolled key loop nahi hai. Yeh `matchesJsonSchemaInClasspath` hai.

## How it works

### Schema response se pehle likhi jaati hai

Schema body dekh kar nahi banti. Woh pehle kehti hai kaun si key aani hi hai aur uska type kya hai. `required` array mein `name` aur `fee` hain. `properties` un keys ka type rakhti hai. Name ka type `string` hai, kyunki screen pe word chahiye. Fee ka type `integer` hai, kyunki amount add hota hai. String `"40"` integer nahi hai. Client use number se jodega to hisaab galat ho jaayega, isliye schema us shape ko test mein rok deti hai.

`additionalProperties` true isliye hai kyunki client har nayi key pe nahi tikta. Server `city` jod de, jaise Pune, to client nahi tootta. Extra key ko fail kehna galat list hai. Required list chhoti rakho: sirf woh keys jinpe agla step chalta hai. True ka matlab extra key allowed hai. Ise false kar doge to city wala body fail ho jaayega, chahe name aur fee sahi hon. Woh alag contract hai. Is lesson mein extra allowed hai.

200 is list ko replace nahi karta. Server request accept kar sakta hai aur fee bhool sakta hai. Status check green reh sakta hai. Schema check missing fee kehta hai. Dono checks alag hain. Sirf status assert karoge to gayab fee nikal jaayegi. Sirf `body("name", equalTo("Meera"))` likhoge to fee gayab reh sakti hai, kyunki woh line name ke baahar nahi dekhti. Schema poori body ko list se milati hai.

### Classpath ki file, loop nahi

`body(matchesJsonSchemaInClasspath("card-schema.json"))` test classpath se file padhta hai. Maven mein woh file `src/test/resources/card-schema.json` hoti hai. Naam method ke argument se milna chahiye. Galat folder mein rakhoge to matcher file nahi dhundhega aur test file-not-found pe fail hoga, shape pe nahi hoga. Static import `io.restassured.module.jsv.JsonSchemaValidator.matchesJsonSchemaInClasspath` hai. Yeh class `json-schema-validator` 5.5.0 se aati hai, jo REST Assured chapter ke pom mein hai. Alag version mat lagana.

Hand-rolled loop sirf key ka naam dekhta hai. Fee ki key maujood ho aur value `"40"` text ho, to loop pass keh sakta hai. Schema integer maangti hai, isliye text fail hota hai. Loop type bhoolta hai. Schema type ko list mein rakhti hai. Isliye main example loop nahi hai. Matcher schema file ko body se milata hai. Aap keys ko Java `if` mein mat likho jab file pehle se required aur type rakh chuki ho.

Missing fee aur galat type alag tickets hain. Missing pe `required` tootta hai, kyunki array mein fee hai aur body mein key nahi hai. Galat type pe `properties.fee.type` tootta hai, kyunki key hai aur value integer nahi hai. Dono ko ek shabd invalid mat do. Sample is page pe missing fee dikhata hai, taaki required ka fail saaf rahe. Name Meera us fail ko nahi rokta. City extra ho to bhi missing fee fail hi rehta hai, kyunki extra key required key ko wapas nahi laati.

### Status schema ki jagah nahi leta

Schema status code nahi padhti. Woh body ka shape padhti hai. Aap `statusCode(200)` ko usi `then()` pe rakh sakte ho jab dono sawal chahiye. Schema akeli yeh nahi kehti ki server ne request accept ki. Status akela yeh nahi kehta ki fee integer hai. Pichhle chapter ne number aur path alag rakhe the. Yahan list un paths ke types ko ek file mein rakhti hai, taaki har test apna `equalTo` dobara na likhe.

File ko response ki copy mat banao. Aaj ki body mein city ho sakti hai aur kal nahi hoti. Schema required ko stable rakhti hai. Agar aap sample JSON ko schema ki jagah save karoge, to extra city required ban jaayegi aur agla response bina city fail ho jaayega. `additionalProperties` true us jhoot ko rokta hai. Required array sirf name aur fee rakhta hai.

| | Schema file | Sirf name ka equalTo |
| --- | --- | --- |
| Kya hai | Required keys aur unke types ki list | Ek path ki ek value |
| Syntax | `matchesJsonSchemaInClasspath("card-schema.json")` | `body("name", equalTo("Meera"))` |
| Kab use karo | Jab kai fields aur types ek saath chahiye | Jab ek value ka exact match chahiye |
| Speed ya memory | Ek file, poori body ek matcher | Ek path, baaki body gayab |
| Common pitfall | Extra city ko required bana dena | Fee missing ko pass chhod dena |

Shape ke liye schema chuno, kyunki missing fee aur galat type dono file se pakde jaate hain. Ek value ke exact match ke liye `equalTo` chuno. Dono ek `then()` pe saath reh sakte hain.

## Example

Schema file name ko string, fee ko integer, aur extra keys ko allowed rakhti hai.

```json
{
  "type": "object",
  "required": ["name", "fee"],
  "properties": {
    "name": { "type": "string" },
    "fee": { "type": "integer" }
  },
  "additionalProperties": true
}
```

Check classpath ki usi file ko poori body se milata hai. File ka naam `card-schema.json` hai.

```java
import static io.restassured.RestAssured.given;
import static io.restassured.module.jsv.JsonSchemaValidator.matchesJsonSchemaInClasspath;

import org.junit.jupiter.api.Test;

class CardSchemaTest {
    @Test
    void bodyMatchesCardSchema() {
        given().baseUri("https://example.com")
            .when().get("/cards/1")
            .then().body(matchesJsonSchemaInClasspath("card-schema.json"));
    }
}
```

Neeche ki body sample hai, aur yeh page kisi server ko call nahi karti. Is body mein fee missing hai. Name Meera hai. Schema is body pe fail hoti hai.

```json
{
  "name": "Meera"
}
```

```output
1 expectation failed.
Response body doesn't match expectation.
Expected: the content to match the given JSON schema.
error: object has missing required properties (["fee"])
missing: ["fee"]
```

`required` mein fee hai, body mein fee nahi hai, isliye keyword required fail hota hai. Name sahi hone se yeh line nahi bachti. `additionalProperties` true city ko allow karta hai, fee ki jagah nahi leta. Hand-rolled loop yahan nahi hai. Matcher schema file padhta hai.

Khud try karo. Body `{"name":"Meera","fee":40,"city":"Pune"}` ho. Schema pass hoti hai ya fail, aur fee gayab ho to kya badalta hai?

:::answer
City extra hai aur `additionalProperties` true hai, fee integer hai, name string hai, isliye schema pass hoti hai. Fee gayab ho to required fail hota hai, chahe city maujood ho. Extra key missing fee ko theek nahi karti.
:::

## Common mistakes

- Status 200 ko schema pass maan lena jab fee missing ho.
- Extra city ko fail kehna jab `additionalProperties` true ho.
- Fee ki string `"40"` ko integer maan lena.
- Schema file ko `src/test/resources` ke bahar rakhna, taaki classpath use na dhundhe.
- Keys ka hand-rolled loop likhna aur type check chhod dena.

## Summary

- **Schema.** Required fields aur unke types ka document hai. Name string hai, fee integer hai.
- **Matcher.** `matchesJsonSchemaInClasspath("card-schema.json")` classpath ki file se poori body milata hai.
- **Extra.** `additionalProperties` true hai, isliye city pass rehti hai.
- **Missing fee.** Sirf name wali body required pe fail hoti hai.
- **Loop nahi.** Type file mein rehta hai. Key ka naam akela shape prove nahi karta.

Agla chapter Auth Headers hai. Wahan Authorization header aur 401 aate hain.

## Practice

1. `card-schema.json` name aur fee ko kaun se types deti hai, aur extra city kyun pass hoti hai?

:::answer
Name string hai aur fee integer hai. Dono `required` mein hain. `additionalProperties` true hai, isliye city required list mein na hokar bhi pass hoti hai. Extra key tab fail hoti jab yeh flag false ho.
:::

2. Body mein sirf `{"name":"Meera"}` ho. Schema kya kehti hai?

:::answer
Schema fail hoti hai, kyunki fee required hai aur body mein fee nahi hai. Message missing fee dikhata hai. Name Meera is fail ko nahi rokta. Status 200 bhi is shape ko pass nahi banata.
:::

## Interview Q&A

:::qa
JSON schema kya naam leti hai?
---
JSON schema required fields aur unke types ka naam leti hai. Is page pe name string hai aur fee integer hai. Dono required hain. `additionalProperties` true hai, isliye extra city fail nahi hoti. Schema response dekh kar nahi likhi jaati. Woh pehle likhi jaati hai, taaki gayab field test mein dikhe.
:::

:::qa
`matchesJsonSchemaInClasspath` file kahan se padhta hai?
---
Yeh test classpath se `card-schema.json` padhta hai. Maven mein file `src/test/resources/card-schema.json` hoti hai. Class `io.restassured.module.jsv.JsonSchemaValidator` hai, aur jar `json-schema-validator` 5.5.0 hai. Galat folder pe test shape se pehle file na milne pe fail hota hai. Matcher poori body ko us file se milata hai.
:::

:::qa
Missing fee, name Meera ke saath, fail kyun hai?
---
`required` array mein fee hai. Sample body mein sirf name hai. Keyword required tootta hai, aur message missing fee likhta hai. Name ka type string sahi ho sakta hai. Ek sahi field doosri required key ki jagah nahi leti. Status 200 body ke shape ko prove nahi karta.
:::

:::qa
Hand-rolled key check schema kyun nahi hai?
---
Loop yeh dekh sakta hai ki fee ki key maujood hai, aur value `"40"` text hone pe bhi pass keh sakta hai. Schema integer maangti hai, isliye text fail hota hai. Type aur presence alag sawal hain. File dono ko ek jagah rakhti hai. Java `if` us list ko adhoora chhod deta hai jab aap sirf key ka naam compare karte ho.
:::
