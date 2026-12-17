---
title: "The Desk Suite"
slug: desk-suite
section: sdet-project
description: "The Desk suite is a project you can copy: LoginPage, a headless LoginTest, CardApiTest, and a workflow that runs mvn -B test on push."
tags: ["sdet", "selenium", "rest-assured"]
code: none
template: concept
---

## Why it matters

You have already read the page object, the API check, and the workflow on separate pages, and an interviewer asks for one repo where the three meet. Without this project you talk about each idea as a separate file. Where you'll see this in a real job: a small suite travels with a resume, a login page object, a UI test of the heading, and an API test of the card. This page does not launch the browser.

## Definition

The Desk suite is a portfolio project you can copy into a repo. The English name is Desk suite. `LoginPage` takes a `WebDriver` and `signIn` fills the fields. `LoginTest` opens headless Chrome and asserts the heading text. `CardApiTest` requires status 200 and the name Meera on `GET /cards/1`. The workflow runs `mvn -B test` on push. `signIn` does not return the string `"Meera"`. It is `void`, and the heading text stays in a separate assert.

## How it works

### The folder keeps the test code apart

There is no production code here. Everything lives under `src/test`, because this is a suite, not a product. The page class is in `desk.pages`. The UI test is in `desk.ui`. The API test is in `desk.api`. The schema is in `src/test/resources`. `pom.xml` is at the root. The workflow is at `.github/workflows/tests.yml`. The packages are separate so the UI test does not learn the page's buttons and the API test does not learn the driver. A reader recognizes the question from the folder.

```text
src/test/java/desk/pages/LoginPage.java
src/test/java/desk/ui/LoginTest.java
src/test/java/desk/api/CardApiTest.java
src/test/resources/card-schema.json
pom.xml
.github/workflows/tests.yml
```

`card-schema.json` says a card is an object and `name` is a required string. The API test checks that name with `equalTo("Meera")`. The schema file is the shape of the contract. The test asserts that field.

### LoginPage takes a driver and does not return Meera

The constructor takes a `WebDriver` and stores it in a field. The page does not build the browser itself. The test builds the driver and hands it to the page. You can then use the same page with another driver in another test. `signIn` is `void`. It makes three `By.id` calls: `email`, `password`, and `sign-in`. The first two fill text with `sendKeys`. The third is a `click`. There is no returned string, so `"Meera"` does not come from this method. The name Meera is a fact of the API body, not a return value of the page object. The page object knows the buttons. The test knows the result. Fold both into one method and the page object starts hiding the assert.

`By.id` is the locator because an id is unique on the page. An XPath is long and breaks when the layout changes. An id stays put when the front end keeps it on purpose. `sendKeys` writes after any text that is already there. On an empty field it fills the whole email. If text is already present you also call `clear`. In this lesson the field is empty, so `clear` is not written.

### LoginTest keeps headless options and a heading assert

`--headless=new` is set on `ChromeOptions`. Headless means no picture of a window is drawn, but Chrome still runs the page. A CI machine has no window, so this argument belongs there. `new ChromeDriver(options)` builds the driver. `driver.get` opens the login URL. `new LoginPage(driver).signIn(...)` hands that same driver to the page. The test then reads the text of `By.id("heading")` and requires `assertEquals("Cards", heading)`. The heading is `"Cards"`, not `"Meera"`. Meera is the API name. The UI fact is the title on the screen. `driver.quit()` sits in `finally`, so the process stops on a fail too. Without `quit`, a Chrome process can keep hanging.

### CardApiTest requires the status and the name

```java
given().baseUri("https://example.com").when().get("/cards/1").then().statusCode(200).body("name", equalTo("Meera"));
```

`given` stores the base URI. `when` sends GET. `then` requires status 200 and the body `name` Meera. The three parts are separate so a fail can say whether the status was wrong or the name was wrong. `equalTo` comes from Hamcrest, which REST Assured brings along. The required field in the schema is this same `name`. The test reads that field.

`pom.xml` pins four things: `selenium-java` `4.27.0`, `rest-assured` `5.5.0`, `junit-jupiter` `5.11.4`, and `maven-surefire-plugin` `3.5.2`. The scope is test, because this is not a production jar. Surefire `3.5.2` finds JUnit 5 on the test classpath and runs it. The versions are pinned so today and tomorrow keep the same API.

The workflow `.github/workflows/tests.yml` checks out the repo on push, installs Temurin 21, and runs `mvn -B test`. `-B` is batch mode, so no prompt appears. You can run that same command on a laptop. The job and the laptop see one suite.

| | LoginTest | CardApiTest |
| --- | --- | --- |
| What it is | A check of the heading on the screen | Status and name of the card API |
| Syntax | `ChromeOptions` and `assertEquals("Cards", heading)` | `given().baseUri(...).when().get("/cards/1")` |
| When to use | You need the title after login | The body name should be Meera |
| Speed or memory | The browser startup | One HTTP call |
| Common pitfall | Returning `"Meera"` from `signIn` | Treating status 200 as a pass for the name |

Keep both, because the title on the screen and the name in the API are different facts. A pass on one does not make the other a pass.

## Example

`LoginPage` takes the driver in the constructor. `signIn` sends keys and returns nothing.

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

`LoginTest` builds headless options and requires the heading `"Cards"`.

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

`CardApiTest` checks the status and the name.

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

The schema and the pom are below.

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

The workflow runs that same Maven command on push.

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

The line below is a lesson sample. Guess what the UI heading requires.

```output
LoginTest heading Cards: pass
CardApiTest name Meera status 200: pass
```

The heading is `Cards`. The API name is `Meera` and the status is 200. `signIn` did not return `"Meera"`. This is not a live run from a company.

Try it yourself. Change `signIn` so it `return "Meera"`. What goes wrong in the page object's job?

:::answer
The page object starts hiding an assert or a name. The test no longer reads the heading itself, and Meera starts coming from the page even though Meera is a fact of the API body. signIn should stay void. It uses By.id with sendKeys and click. The heading assert stays in LoginTest.
:::

## Common mistakes

- Returning the string `"Meera"` from `signIn`.
- Turning the heading assert into `"Meera"`, when the UI fact is `"Cards"`.
- Leaving `driver.quit()` outside `finally`.
- Treating status 200 as a substitute for a pass on the name.
- Running some local class in the workflow instead of `mvn -B test`.

## Summary

- **Folders.** The page, the UI test, the API test, the schema, the pom, and the workflow sit on separate paths.
- **LoginPage.** The constructor takes `WebDriver`. `signIn` uses `By.id` and `sendKeys`, and it does not return `"Meera"`.
- **LoginTest.** `ChromeOptions` is headless. The assert requires the heading text `"Cards"`.
- **CardApiTest.** `given().baseUri("https://example.com").when().get("/cards/1")` requires status 200 and the name Meera.
- **Workflow.** On push, `mvn -B test` runs. Surefire `3.5.2` finds the tests.

This is the end of the SDET track.

## Practice

1. Why does `signIn` not return `"Meera"`?

:::answer
signIn is void. It sends the email and the password with By.id and sendKeys, then clicks sign-in. Meera is the name in the API response, not a return value of the page object. The UI test asserts the heading Cards. The page object knows the buttons. The test knows the result.
:::

2. Which command does the workflow run on push, and which versions does the pom pin?

:::answer
The command is mvn -B test. -B is batch mode. selenium-java is 4.27.0, rest-assured is 5.5.0, junit-jupiter is 5.11.4, and maven-surefire-plugin is 3.5.2. Checkout and Temurin 21 come before that command. Surefire finds these tests on the classpath and runs them.
:::

## Interview Q&A

:::qa
What lives in the Desk suite folders?
---
src/test/java/desk/pages/LoginPage.java is the page object. desk/ui/LoginTest.java is the headless UI test. desk/api/CardApiTest.java is the API test. src/test/resources/card-schema.json says name is a required string. pom.xml pins the versions. .github/workflows/tests.yml runs mvn -B test on push.
:::

:::qa
What does LoginPage signIn do, and what does it not return?
---
The constructor takes a WebDriver. signIn uses sendKeys on the email and password By.id, then clicks sign-in. The method is void. It does not return the string Meera. Meera is the name in the API body. The UI test asserts the heading text Cards. The page object and the assert stay apart.
:::

:::qa
How does LoginTest make Chrome headless?
---
You build ChromeOptions and call addArguments("--headless=new"). new ChromeDriver(options) builds the driver from those options. Headless means no picture of a window is drawn. driver.quit() in finally stops the process, including on a fail. The assert is assertEquals("Cards", heading). The heading is not Meera.
:::

:::qa
Which chain does CardApiTest require?
---
given().baseUri("https://example.com").when().get("/cards/1").then().statusCode(200).body("name", equalTo("Meera")). given is the setup, when is the GET, and then holds the checks. Status 200 alone does not pass the name. equalTo Meera checks the field the schema marks as required. Both asserts sit on then.
:::
