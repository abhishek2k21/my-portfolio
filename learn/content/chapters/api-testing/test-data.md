---
title: "Test Data"
slug: test-data
section: api-testing
description: "Test data woh row hai jo REST Assured khud laati hai. Doosra test pehle test ka id nahi padhta, kyunki har row apna card hai."
tags: ["test-data", "csvsource"]
code: none
template: concept
---

## Why it matters

Ek shared id pe pehla test card banata hai aur doosra test wahi id padh leta hai. Pehla test skip ho to doosre ke paas id 0 ya purana number reh jaata hai. Phir GET galat card maangta hai, aur naam Asha ki jagah Meera aa jaati hai. Har row apna id, apna name, aur apna fee laati hai. Asli job mein shared id suite ko flaky bana deti hai, isliye doosra test pehle test ka id nahi padhta. Interviewer poochta hai ki order badalne se result kyun nahi badalna chahiye.

## Definition

Test data woh row hai jise check compare karta hai. English mein ise test data kehte hain. Har case apni row lata hai. Shared id agle case ko pehle case pe tika deta hai.

Is page pe `@CsvSource` do rows deta hai. Pehli row id 1, name Meera, aur fee 40 hai. Doosri row id 2, name Asha, aur fee 50 hai. REST Assured har row pe `/cards/` usi id se padhti hai. Doosra test pehle test ke response se id nahi nikalta. Chhota example do cards aur do calls dikhata hai, aur static id nahi rakhta.

## How it works

### Row method ke argument mein aati hai

`@ParameterizedTest` method ko har row pe ek baar chalata hai. `@CsvSource` woh rows text mein rakhta hai. `"1, Meera, 40"` pehli row hai. `"2, Asha, 50"` doosri row hai. JUnit columns ko `int id`, `String name`, aur `int fee` mein baantta hai. Method ke andar `get("/cards/" + id)` usi row ka card maangta hai. `body("name", equalTo(name))` usi row ka naam maangta hai. `body("fee", equalTo(fee))` usi row ka fee maangta hai.

Arguments isliye hain kyunki expected usi call ke andar hai. Aap rows ka order badal do to har call phir bhi apna card check karti hai. Pehli row doosri ko chhuti nahi. Id 2 kabhi id 1 ki body nahi padhti. Yahi azadi flake rokti hai. Shared field ulta karta hai. Pehla test id ko static mein likh deta hai. Doosra test us static ko padhta hai. Pehla test chala hi nahi, to static 0 hota hai ya pichhli run ki value rehti hai. GET galat path pe chali jaati hai.

### Doosra test pehle test ka id kyun nahi padhta

Pehla test POST karke naya id pa sakta hai, jaise 17. Woh 17 sirf us response mein hai. Use `savedId` mein rakhoge to doosra test `get("/cards/" + savedId)` karega. Doosra test akela chale to `savedId` khali hota hai. Suite ka order badle to doosra test pehle chal sakta hai, aur id abhi bani hi nahi. Pass bhi jhoot ho sakta hai. Aap card 1 check kar rahe ho jab row card 2 kehti hai, aur naam kebhi mil jaaye to green galat card ka hota hai.

Fail bhi galat test ko blame karta hai. Report kehti hai doosra test toota, asal mein data pehle test ka tha. Apni row yeh blame rokti hai. Csv ki doosri line id 2 khud likhti hai. Use pehli line ke response ki zaroorat nahi hoti. Isliye doosra test pehle test ka id nahi padhta. Dono tests ek dusre ke bina sach bolte hain.

Fee bhi row ka hissa hai. Meera ke saath 40 hai. Asha ke saath 50 hai. Ek hi `fee` field dono rows padhen to doosri row pehli ka number le aayegi. Woh bhi shared data hai. Number ko argument mein rakho, class ke field mein nahi rakhte. Aadhi row shared aur aadhi apni, yeh bhi dependence hai. Is page ki har row teen columns poori laati hai.

### Static id wala shape mat chalao

Galat shape do `@Test` methods rakhta hai. Pehla POST karta hai aur `extract().path("id")` se `savedId` bharta hai. Doosra us id pe GET karta hai aur naam Asha maangta hai, jab pehle card ka naam Meera tha. Do galtiyan ek saath hain. Id shared hai, aur expected doosre card ka hai. Csv shape in dono ko hata deta hai. Id, name, aur fee ek line mein hain. Koi extract doosre test ko khila nahi raha.

`extract` tab theek hai jab usi test ko id chahiye, jaise pehle POST karo aur usi method mein GET karo. Doosre test ko woh id mat do. Do methods ka shared static order pe tika hai. Parameterized method order pe nahi tikta. Yahi farak interview mein bolo. Runner methods ko alag alag chala sakta hai. Aapka data us order ke bina poora hona chahiye.

| | Apni row | Shared id |
| --- | --- | --- |
| Kya hai | Har call apna id, name, aur fee laati hai | Doosra test pehle test ka id padhta hai |
| Syntax | `@CsvSource` ki alag line | `static int savedId` |
| Kab use karo | Jab do cards alag hon | Kabhi nahi, jab doosra test ho |
| Speed ya memory | Ek method, do chhoti calls | Ek static, agla test uspe tika |
| Common pitfall | Dono fees ko ek number banana | Akela chalne pe purana id padh lena |

Apni row chuno, kyunki doosra test pehle test ke skip hone pe bhi id 2 rakhta hai. Shared id tab tootti hai jab pehla test na chale.

## Example

`@CsvSource` do cards deta hai. Har row apni GET chalati hai.

```java
import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class CardRowsTest {
    @ParameterizedTest
    @CsvSource({
        "1, Meera, 40",
        "2, Asha, 50"
    })
    void eachRowIsItsOwnCard(int id, String name, int fee) {
        given().baseUri("https://example.com")
            .when().get("/cards/" + id)
            .then().statusCode(200)
                .body("name", equalTo(name))
                .body("fee", equalTo(fee));
    }
}
```

Neeche ka result sample hai, aur yeh page kisi server ko call nahi karti.

```output
row 1 name Meera fee 40
row 2 name Asha fee 50
```

Pehli call path `/cards/1` padhti hai aur Meera ke saath fee 40 milati hai. Doosri call path `/cards/2` padhti hai aur Asha ke saath fee 50 milati hai. Doosri call pehli call ka id nahi janti. Order ulat do to bhi har path apni row se banta hai.

Galat shape doosre test ko pehle test ka id deta hai. Ise mat chalao.

```java
static int savedId;

@Test
void createsFirstCard() {
    savedId = given().baseUri("https://example.com")
        .contentType("application/json")
        .body("{\"name\":\"Meera\",\"fee\":40}")
        .when().post("/cards")
        .then().statusCode(201)
        .extract().path("id");
}

@Test
void readsWhatTheFirstTestSaved() {
    given().baseUri("https://example.com")
        .when().get("/cards/" + savedId)
        .then().body("name", equalTo("Asha"));
}
```

`readsWhatTheFirstTestSaved` tab chalti hai jab `createsFirstCard` pehle `savedId` bhar de. Akela chale to path galat id pe jaata hai. Expected Asha hai, jabki pehle POST ne Meera banaya. Doosra test pehle test ka id isliye nahi padhna chahiye.

Khud try karo. Doosri row id 2 aur name Asha hai. Woh pehli row ka id 1 kyun nahi leti?

:::answer
Id 2 usi `@CsvSource` line mein likha hai. Method `get("/cards/" + id)` argument se path banata hai, static se nahi banata. Pehli row skip ho to doosri row phir bhi id 2 rakhti hai. Shared `savedId` yeh nahi kar pata.
:::

## Common mistakes

- Doosre test ko `savedId` se pehle test ka id padhane dena.
- Meera aur Asha ke liye ek hi fee rakhna.
- Shared id ke fail ko doosre test ki galti kehna, jab data pehle test ka hai.
- `extract().path("id")` ko doosre test tak pahuncha dena.
- Row ka order badalne ko result ka badalna samajhna, jab har row poori ho.

## Summary

- **Row.** Test data id, name, aur fee hai jo `@CsvSource` har call ko deta hai.
- **Do cards.** Id 1 Meera fee 40 hai, aur id 2 Asha fee 50 hai. Dono apni GET hain.
- **Id mat lo.** Doosra test pehle test ka id nahi padhta, kyunki akela chalne pe woh id gayab hoti hai.
- **Poori line.** Fee bhi argument hai, class ka field nahi hota.
- **Order.** Rows ka order badalne se path nahi badalta, kyunki id usi line mein hai.

Agla chapter API Contracts hai. Wahan required keys aur state ki allowed list aati hai.

## Practice

1. `@CsvSource` ki doosri row kaun sa path padhti hai, aur kaun sa naam maangti hai?

:::answer
Path `/cards/2` hai, kyunki id 2 hai. Naam Asha hai aur fee 50 hai. `equalTo(name)` aur `equalTo(fee)` usi row ke arguments se aate hain. Pehli row ka id 1 is call mein nahi aata.
:::

2. `savedId` pehle test se aaye aur doosra test use padhe. Akela doosra test kya galat karta hai?

:::answer
Uske paas apna id nahi hota. Static 0 ho sakta hai ya purani run ki value ho sakti hai. GET galat card maangti hai. Expected Asha tab bhi pehle card ke Meera se mil sakta hai, ya path toot sakta hai. Row apna id khud laati hai, isliye yeh dependence nahi chahiye.
:::

## Interview Q&A

:::qa
Test data REST Assured ke saath kaise aata hai?
---
`@CsvSource` har row ko text mein rakhta hai, aur `@ParameterizedTest` method ko us row pe ek baar chalata hai. Is page pe pehli row id 1, Meera, fee 40 hai. Doosri row id 2, Asha, fee 50 hai. `get("/cards/" + id)` usi id ko path mein lagata hai. Body matchers usi name aur fee ko maangte hain. Koi static id beech mein nahi hai.
:::

:::qa
Doosra test pehle test ka id kyun nahi padhta?
---
Pehle test ka id tab banta hai jab pehla test chalta hai. Use `savedId` mein rakhoge to doosra test us field pe tik jaata hai. Doosra test akela chale to id gayab hota hai ya purana hota hai. GET galat card check karti hai. Pass jhoot ho sakta hai, kyunki aap card 1 padh rahe ho aur row card 2 kehti hai. Csv ki line id khud likhti hai.
:::

:::qa
Fee alag column kyun hai?
---
Meera ka fee 40 hai aur Asha ka fee 50 hai. Ek shared number doosri row ko pehli ka fee de deta hai. Woh bhi dependence hai, sirf id jaisi. `equalTo(fee)` argument padhta hai, class ka field nahi hota. Aadhi row apni aur aadhi shared, yeh bhi flake hai. Har line teen columns poori rakhti hai.
:::

:::qa
`extract().path("id")` kab theek hai?
---
Woh usi test mein theek hai jab POST aur GET ek hi method mein hon. Doosre test ko woh id mat do. Do `@Test` methods ka static order pe tikta hai, aur runner order badal sakta hai. Parameterized row order ke bina poori rehti hai. Shared id wala doosra test naam Asha maangta hai us card pe jo Meera ka ho sakta hai.
:::
