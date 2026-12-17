---
title: "Test Data"
slug: test-data
section: api-testing
description: "Test data is the row REST Assured brings itself. The second test does not read the first test's id, because each row is its own card."
tags: ["test-data", "csvsource"]
code: none
template: concept
---

## Why it matters

On one shared id the first test creates a card and the second test reads that same id. If the first test is skipped, the second test is left with id 0 or an old number. The GET then asks for the wrong card, and Meera arrives where Asha was required. Each row brings its own id, its own name, and its own fee. Where you'll see this in a real job, a shared id makes the suite flaky, so the second test does not read the first test's id. An interviewer asks why a change in order should not change the result.

## Definition

Test data is the row the check compares. The English term is test data. Each case brings its own row. A shared id makes the next case depend on the first case.

On this page `@CsvSource` supplies two rows. The first row is id 1, name Meera, and fee 40. The second row is id 2, name Asha, and fee 50. REST Assured reads `/cards/` plus that id on every row. The second test does not pull an id out of the first test's response. A small example: two cards, two calls, and no static id.

## How it works

### The row arrives as method arguments

`@ParameterizedTest` runs the method once per row. `@CsvSource` keeps those rows as text. `"1, Meera, 40"` is the first row. `"2, Asha, 50"` is the second row. JUnit splits the columns into `int id`, `String name`, and `int fee`. Inside the method, `get("/cards/" + id)` asks for that row's card. `body("name", equalTo(name))` asks for that row's name. `body("fee", equalTo(fee))` asks for that row's fee.

The arguments exist because the expected value is inside the same call. Change the order of the rows and each call still checks its own card. The first row does not touch the second. Id 2 never reads the body of id 1. That independence stops the flake. A shared field does the opposite. The first test writes the id into a static field. The second test reads that static field. If the first test never ran, the static is 0 or it still holds the value from the previous run. The GET goes to the wrong path.

### Why the second test must not read the first test's id

The first test can POST and receive a new id, such as 17. That 17 exists only in that response. If you keep it in `savedId`, the second test calls `get("/cards/" + savedId)`. If the second test runs alone, `savedId` is empty. If the suite order changes, the second test can run first, and the id does not exist yet. A pass can be a lie too. You are checking card 1 while the row says card 2, and if the name happens to match, the green belongs to the wrong card.

A fail also blames the wrong test. The report says the second test broke, when the data belonged to the first test. Its own row stops that blame. The second line of the csv writes id 2 itself. It does not need the first line's response. That is why the second test does not read the first test's id. Both tests tell the truth without each other.

The fee is part of the row too. Meera comes with 40. Asha comes with 50. If both rows read one `fee` field, the second row picks up the first row's number. That is shared data as well. Keep the number in the argument, not in a field of the class. Half a row shared and half a row owned is still a dependency. Every row on this page brings all three columns.

### Do not run the static-id shape

The wrong shape keeps two `@Test` methods. The first POSTs and fills `savedId` with `extract().path("id")`. The second GETs that id and asks for the name Asha, while the first card was named Meera. Two mistakes sit together. The id is shared, and the expected value belongs to the other card. The csv shape removes both. Id, name, and fee are on one line. No extract feeds the second test.

`extract` is fine when the same test needs the id, such as a POST and a GET in one method. Do not hand that id to another test. A static shared by two methods depends on order. A parameterized method does not. Say that difference in the interview. The runner can run methods separately. Your data has to be complete without that order.

| | Own row | Shared id |
| --- | --- | --- |
| What it is | Each call brings its own id, name, and fee | The second test reads the first test's id |
| Syntax | A separate `@CsvSource` line | `static int savedId` |
| When to use | When the two cards differ | Not when a second test exists |
| Speed or memory | One method, two short calls | One static, and the next test depends on it |
| Common pitfall | Turning both fees into one number | Reading an old id when the test runs alone |

Pick the own row, because the second test still has id 2 when the first test is skipped. A shared id breaks when the first test does not run.

## Example

`@CsvSource` supplies two cards. Each row runs its own GET.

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

The result below is a sample, and this page does not call a server.

```output
row 1 name Meera fee 40
row 2 name Asha fee 50
```

The first call reads the path `/cards/1` and matches Meera with fee 40. The second call reads the path `/cards/2` and matches Asha with fee 50. The second call does not know the first call's id. Reverse the order and each path is still built from its own row.

The wrong shape gives the second test the first test's id. Do not run it.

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

`readsWhatTheFirstTestSaved` runs only after `createsFirstCard` has filled `savedId`. Alone, the path goes to the wrong id. Expected is Asha, while the first POST created Meera. The second test must not read the first test's id.

Try it yourself. The second row is id 2 and the name Asha. Why does it not take id 1 from the first row?

:::answer
Id 2 is written on that same `@CsvSource` line. The method builds `get("/cards/" + id)` from the argument, not from a static field. If the first row is skipped, the second row still has id 2. A shared `savedId` cannot do that.
:::

## Common mistakes

- Letting the second test read the first test's id from `savedId`.
- Keeping one fee for both Meera and Asha.
- Blaming the second test for a shared-id fail, when the data belonged to the first test.
- Passing `extract().path("id")` across to the second test.
- Treating a change in row order as a change in the result, when each row is complete.

## Summary

- **Row.** Test data is the id, the name, and the fee that `@CsvSource` gives each call.
- **Two cards.** Id 1 is Meera with fee 40, and id 2 is Asha with fee 50. Each has its own GET.
- **Do not take the id.** The second test does not read the first test's id, because that id is missing when the test runs alone.
- **Full line.** The fee is an argument too, not a field of the class.
- **Order.** Changing row order does not change the path, because the id is on that line.

The next chapter is API Contracts. Required keys and the allowed list of states come there.

## Practice

1. Which path does the second `@CsvSource` row read, and which name does it ask for?

:::answer
The path is `/cards/2`, because the id is 2. The name is Asha and the fee is 50. `equalTo(name)` and `equalTo(fee)` come from that row's arguments. The first row's id 1 does not enter this call.
:::

2. `savedId` comes from the first test and the second test reads it. What does the second test get wrong when it runs alone?

:::answer
It has no id of its own. The static can be 0, or it can hold a value from an old run. The GET asks for the wrong card. Expected Asha can still meet Meera from the first card, or the path can break. A row brings its own id, so this dependency is not wanted.
:::

## Interview Q&A

:::qa
How does test data arrive with REST Assured?
---
`@CsvSource` keeps each row as text, and `@ParameterizedTest` runs the method once on that row. On this page the first row is id 1, Meera, and fee 40. The second row is id 2, Asha, and fee 50. `get("/cards/" + id)` puts that id on the path. The body matchers ask for that same name and fee. There is no static id in between.
:::

:::qa
Why must the second test not read the first test's id?
---
The first test's id exists only when the first test runs. If you keep it in `savedId`, the second test depends on that field. When the second test runs alone, the id is missing or old. The GET checks the wrong card. A pass can be a lie, because you are reading card 1 while the row says card 2. The csv line writes the id itself.
:::

:::qa
Why is the fee its own column?
---
Meera's fee is 40 and Asha's fee is 50. One shared number gives the second row the first row's fee. That is a dependency too, the same kind as the id. `equalTo(fee)` reads the argument, not a field of the class. Half a row owned and half shared is still a flake. Each line keeps all three columns.
:::

:::qa
When is `extract().path("id")` fine?
---
It is fine inside the same test when the POST and the GET share one method. Do not hand that id to another test. A static shared by two `@Test` methods depends on order, and the runner can change that order. A parameterized row stays complete without the order. The shared-id second test asks for the name Asha on a card that may belong to Meera.
:::
