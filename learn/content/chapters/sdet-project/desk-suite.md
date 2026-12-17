---
title: "The Desk Suite"
slug: desk-suite
section: sdet-project
description: "Desk suite ek copy karne layak project hai: LoginPage, headless LoginTest, CardApiTest, aur workflow jo push pe mvn -B test chalati hai."
tags: ["sdet", "selenium", "rest-assured"]
code: none
template: concept
---

## Why it matters

Alag pages pe page object, API check, aur workflow padh chuke ho, aur interviewer ek hi repo maangta hai jismein teeno juden. Bina is project ke aap har idea ko alag file ki tarah bolte ho. Asli job mein chhoti suite resume ke saath jaati hai: login ka page object, heading ka UI test, aur card ka API test. Review wahi `pom.xml` kholta hai jo versions pin karti hai. Yeh page browser launch nahi karta.

## Definition

Desk suite ek portfolio project hai jo aap repo mein copy kar sakte ho. English mein ise Desk suite kehte hain. `LoginPage` `WebDriver` leta hai aur `signIn` fields bharta hai. `LoginTest` headless Chrome kholta hai aur heading ka text assert karta hai. `CardApiTest` `GET /cards/1` pe status 200 aur name Meera maangta hai. Workflow push pe `mvn -B test` chalati hai. `signIn` string `"Meera"` return nahi karta. Woh `void` hai, aur heading ka text alag assert mein rehta hai.

## How it works

### Folder test code ko alag rakhta hai

Production code yahan nahi hai. Sab `src/test` ke andar hai, kyunki yeh suite hai, product nahi. Pages ka class `desk.pages` mein hai. UI test `desk.ui` mein hai. API test `desk.api` mein hai. Schema `src/test/resources` mein hai. `pom.xml` root pe hai. Workflow `.github/workflows/tests.yml` pe hai. Package alag isliye hain taaki UI test page ke buttons na jaane aur API test driver na jaane. Reader folder se sawal pehchaan leta hai.

```text
src/test/java/desk/pages/LoginPage.java
src/test/java/desk/ui/LoginTest.java
src/test/java/desk/api/CardApiTest.java
src/test/resources/card-schema.json
pom.xml
.github/workflows/tests.yml
```

`card-schema.json` kehta hai ki card ek object hai aur `name` required string hai. API test us name ko `equalTo("Meera")` se check karta hai. Schema file contract ka shape hai. Test us field ko assert karta hai.

### LoginPage driver leti hai aur Meera return nahi karti

Constructor `WebDriver` leta hai aur use field mein rakhta hai. Page khud browser nahi banati. Test driver banata hai aur page ko deta hai. Isse aap wahi page doosre test mein doosre driver ke saath use kar sakte ho. `signIn` `void` hai. Woh teen `By.id` calls karti hai: `email`, `password`, aur `sign-in`. Pehli do pe `sendKeys` text bharta hai. Teesri pe `click` hota hai. Return string nahi hai, isliye `"Meera"` is method se nahi aata. Naam Meera API body ka fact hai, page object ka return nahi. Page object buttons jaanta hai. Test result jaanta hai. Dono ek method mein milenge to page object assert chhupane lagega.

`By.id` isliye hai kyunki id page pe ek hoti hai. XPath lambi hoti hai aur layout badalte hi toot jaati hai. Id stable rehti hai jab front-end use jaan boojh kar rakhe. `sendKeys` existing text ke aage likhta hai. Khali field pe yeh poora email bharta hai. Pehle se text ho to aap `clear` bhi karte ho. Is lesson mein field khali hai, isliye `clear` nahi likha.

### LoginTest headless options aur heading assert rakhta hai

`ChromeOptions` pe `--headless=new` lagta hai. Headless ka matlab window ka picture nahi banta, par Chrome phir bhi page chalata hai. CI machine pe window hota hi nahi, isliye yeh argument wahan zaroori hai. `new ChromeDriver(options)` driver banata hai. `driver.get` login URL kholta hai. `new LoginPage(driver).signIn(...)` page ko wahi driver deta hai. Phir test `By.id("heading")` ka text padhta hai aur `assertEquals("Cards", heading)` maangta hai. Heading `"Cards"` hai, `"Meera"` nahi. Meera API ka name hai. UI ka fact screen ka title hai. `finally` mein `driver.quit()` hai, taaki fail pe bhi process band ho. Bina `quit` ke Chrome process latak sakta hai.

### CardApiTest status aur name maangta hai

```java
given().baseUri("https://example.com").when().get("/cards/1").then().statusCode(200).body("name", equalTo("Meera"));
```

`given` base URI rakhta hai. `when` GET karta hai. `then` status 200 aur body ka `name` Meera maangta hai. Teen hisse isliye alag hain taaki fail yeh kahe ki status galat tha ya name galat tha. `equalTo` Hamcrest se aata hai, jo REST Assured saath laati hai. Schema ki required field yahi `name` hai. Test usi field ko padhta hai.

`pom.xml` chaar cheezein pin karti hai: `selenium-java` `4.27.0`, `rest-assured` `5.5.0`, `junit-jupiter` `5.11.4`, aur `maven-surefire-plugin` `3.5.2`. Scope test hai, kyunki yeh production jar nahi hai. Surefire `3.5.2` JUnit 5 ko test classpath pe dhoondh kar chalata hai. Version pin isliye hai taaki aaj aur kal same API rahe.

Workflow `.github/workflows/tests.yml` push pe checkout karti hai, Temurin 21 lagati hai, aur `mvn -B test` chalati hai. `-B` batch mode hai, taaki koi prompt na aaye. Wahi command aap laptop pe chala sakte ho. Job aur laptop ek suite dekhte hain.

| | LoginTest | CardApiTest |
| --- | --- | --- |
| Kya hai | Screen ka heading check | Card API ka status aur name |
| Syntax | `ChromeOptions` aur `assertEquals("Cards", heading)` | `given().baseUri(...).when().get("/cards/1")` |
| Kab use karo | Login ke baad title dekhna ho | Body ka name Meera hona chahiye |
| Speed ya memory | Browser ka start | Ek HTTP call |
| Common pitfall | `signIn` se `"Meera"` return karana | Status 200 ko name ka pass maan lena |

`mvn -B test` dono tests ek saath dhoondhti hai. Surefire `LoginTest` aur `CardApiTest` dono ko classpath pe dekhti hai, kyunki dono `@Test` hain. Ek fail ho to command non-zero exit deti hai aur workflow ki job fail hoti hai. Doosra test phir bhi apni report line likh sakta hai, kyunki Surefire methods ko alag chalata hai. Headless argument CI ke liye hai. Laptop pe aap wahi options rakh sakte ho, taaki local run aur job ek jaise Chrome se guzre.

Dono rakho, kyunki screen ka title aur API ka name alag facts hain. Ek ke pass hone se doosra pass nahi banta.

## Example

`LoginPage` constructor driver leti hai. `signIn` keys bhejti hai aur kuch return nahi karti.

```java
package desk.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LoginPage {
    private final WebDriver driver;

    public LoginPage(WebDriver driver) {
        this.driver = driver;
    }

    public void signIn(String email, String password) {
        driver.findElement(By.id("email")).sendKeys(email);
        driver.findElement(By.id("password")).sendKeys(password);
        driver.findElement(By.id("sign-in")).click();
    }
}
```

`LoginTest` headless options banata hai aur heading `"Cards"` maangta hai.

```java
package desk.ui;

import desk.pages.LoginPage;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

import static org.junit.jupiter.api.Assertions.assertEquals;

class LoginTest {
    @Test
    void headingAfterSignIn() {
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless=new");
        WebDriver driver = new ChromeDriver(options);
        try {
            driver.get("https://example.com/login");
            new LoginPage(driver).signIn("meera@example.com", "desk-pass");
            String heading = driver.findElement(By.id("heading")).getText();
            assertEquals("Cards", heading);
        } finally {
            driver.quit();
        }
    }
}
```

`CardApiTest` status aur name check karta hai.

```java
package desk.api;

import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

class CardApiTest {
    @Test
    void cardNameIsMeera() {
        given()
            .baseUri("https://example.com")
        .when()
            .get("/cards/1")
        .then()
            .statusCode(200)
            .body("name", equalTo("Meera"));
    }
}
```

Schema aur pom neeche hain.

```json
{
  "type": "object",
  "required": ["name"],
  "properties": {
    "name": { "type": "string" }
  }
}
```

```xml
<project>
  <modelVersion>4.0.0</modelVersion>
  <groupId>desk</groupId>
  <artifactId>desk-suite</artifactId>
  <version>1.0.0</version>
  <dependencies>
    <dependency>
      <groupId>org.seleniumhq.selenium</groupId>
      <artifactId>selenium-java</artifactId>
      <version>4.27.0</version>
      <scope>test</scope>
    </dependency>
    <dependency>
      <groupId>io.rest-assured</groupId>
      <artifactId>rest-assured</artifactId>
      <version>5.5.0</version>
      <scope>test</scope>
    </dependency>
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter</artifactId>
      <version>5.11.4</version>
      <scope>test</scope>
    </dependency>
  </dependencies>
  <build>
    <plugins>
      <plugin>
        <groupId>org.apache.maven.plugins</groupId>
        <artifactId>maven-surefire-plugin</artifactId>
        <version>3.5.2</version>
      </plugin>
    </plugins>
  </build>
</project>
```

Workflow push pe wahi Maven command chalati hai.

```yaml
name: tests
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: "21"
      - run: mvn -B test
```

Neeche wali line ek lesson sample hai. UI heading kya maangta hai, yeh guess karo.

```output
LoginTest heading Cards: pass
CardApiTest name Meera status 200: pass
```

Heading `Cards` hai. API name `Meera` hai aur status 200 hai. `signIn` ne `"Meera"` return nahi kiya. Yeh kisi company ka live run nahi hai.

Khud try karo. `signIn` ko `return "Meera"` kar do. Page object ka kaam kya bigadta hai?

:::answer
Page object assert ya naam chhupane lagta hai. Test heading khud nahi padhta, aur Meera page se aane lagti hai jabki Meera API body ka fact hai. signIn void rehna chahiye. Woh By.id se sendKeys aur click karta hai. Heading ka assert LoginTest mein rehta hai.
:::

## Common mistakes

- `signIn` se string `"Meera"` return karana.
- Heading assert ko `"Meera"` bana dena, jabki UI fact `"Cards"` hai.
- `driver.quit()` ko `finally` se bahar chhod dena.
- Status 200 ko name ke pass ka substitute maan lena.
- Workflow mein `mvn -B test` ki jagah koi local class chalana.

## Summary

- **Folders.** Page, UI test, API test, schema, pom, aur workflow alag path pe hain.
- **LoginPage.** Constructor `WebDriver` leta hai. `signIn` `By.id` aur `sendKeys` use karta hai, aur `"Meera"` return nahi karta.
- **LoginTest.** `ChromeOptions` headless hai. Assert heading text `"Cards"` maangta hai.
- **CardApiTest.** `given().baseUri("https://example.com").when().get("/cards/1")` status 200 aur name Meera maangta hai.
- **Workflow.** Push pe `mvn -B test` chalti hai. Surefire `3.5.2` tests dhoondhti hai.

Yeh SDET track yahin khatam hota hai.

## Practice

1. `signIn` `"Meera"` kyun return nahi karta?

:::answer
signIn void hai. Woh email aur password By.id se sendKeys karta hai, phir sign-in click karta hai. Meera API response ka name hai, page object ka return nahi. UI test heading Cards assert karta hai. Page object buttons jaanta hai. Test result jaanta hai.
:::

2. Workflow push pe kaun si command chalati hai, aur pom kaun se versions pin karti hai?

:::answer
Command mvn -B test hai. -B batch mode hai. selenium-java 4.27.0 hai, rest-assured 5.5.0 hai, junit-jupiter 5.11.4 hai, aur maven-surefire-plugin 3.5.2 hai. Checkout aur Temurin 21 us command se pehle aate hain. Surefire in tests ko classpath pe dhoondh kar chalata hai.
:::

## Interview Q&A

:::qa
Desk suite ke folders mein kya rehta hai?
---
src/test/java/desk/pages/LoginPage.java page object hai. desk/ui/LoginTest.java headless UI test hai. desk/api/CardApiTest.java API test hai. src/test/resources/card-schema.json name ko required string kehta hai. pom.xml versions pin karti hai. .github/workflows/tests.yml push pe mvn -B test chalati hai.
:::

:::qa
LoginPage signIn kya karti hai, aur kya return nahi karti?
---
Constructor WebDriver leta hai. signIn By.id se email aur password par sendKeys karti hai, phir sign-in par click karti hai. Method void hai. Woh string Meera return nahi karti. Meera API body ka name hai. UI test heading ka text Cards assert karta hai. Page object aur assert alag rehte hain.
:::

:::qa
LoginTest Chrome ko kaise headless banata hai?
---
ChromeOptions banate ho aur addArguments("--headless=new") lagate ho. new ChromeDriver(options) usi options se driver banata hai. Headless ka matlab window ka picture nahi banta. finally mein driver.quit() process band karta hai, fail pe bhi. Assert assertEquals("Cards", heading) hai. Heading Meera nahi hai.
:::

:::qa
CardApiTest kaun si chain maangti hai?
---
given().baseUri("https://example.com").when().get("/cards/1").then().statusCode(200).body("name", equalTo("Meera")). given setup hai, when GET hai, then checks hain. Status 200 akela name ko pass nahi karta. equalTo Meera schema ki required field ko check karta hai. Dono asserts then pe hain.
:::
