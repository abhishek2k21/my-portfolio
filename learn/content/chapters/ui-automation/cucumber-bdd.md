---
title: "Cucumber aur BDD"
slug: cucumber-bdd
section: ui-automation
description: "Feature ki har line ek Java method se milti hai. @Given, @When, aur @Then Cart ko call karte hain, aur assertEquals size S check karta hai."
tags: ["cucumber", "gherkin", "scenario"]
code: none
template: concept
---

## Why it matters

Java method ek non-programmer ko seedha nahi padhti, isliye scenario teen lines mein likha jaata hai. Line ka text method se ek akshar bhi alag ho to step undefined reh jaata hai, aur `assertEquals` chalta hi nahi. Interviewer poochta hai ki `@Given` line ko method se kaise jodta hai. Asli job mein cart ki khaali state aur size S aisi story hai jo product wala bhi padh sake, aur fail par expected S aur actual size dono dikhte hain. Glue ke bina teen lines sirf text hain.

## Definition

Cucumber woh tool hai jo Gherkin ki ek line ko Java method se jodta hai. English mein line ki bhasha ko Gherkin kehte hain, aur jodne ko glue. `@Given`, `@When`, aur `@Then` `io.cucumber.java.en` se aate hain. Annotation ka string feature ki line ke barabar hota hai.

Chhota example cart hai. Given cart ko khaali karta hai. When size `S` add karta hai. Then `assertEquals("S", cart.size())` check karta hai. Teen methods ek hi step object par chalte hain, isliye When ka add Then ko dikhta hai.

## How it works

### Teen lines teen kaam hain

Given shuru ki state hai. Is scenario mein cart khaali hona chahiye, isliye line `Given the cart is empty` hai. When kaam hai. Shopper size S add karta hai, isliye line `When the shopper adds size S` hai. Then result hai. Cart par size S hona chahiye, isliye line `Then the cart holds size S` hai. Non-programmer teen lines padh leta hai. Programmer method padhta hai. Dono ko ek hi paragraph mein ulajhna nahi chahiye. Feature file `.feature` hoti hai. Step class `.java` hoti hai.

Order matter karta hai kyunki Then ko woh size chahiye jo When ne rakha. Given ke bina When purana size dekh sakta hai. When ke bina Then khaali cart ko S maan lega aur fail ho jaayega. Teen shabd teen sawal hain: shuruat kya thi, kaam kya hua, result kya hona chahiye.

### Annotation ka text line ke barabar hai

`@Given("the cart is empty")` tabhi chalti hai jab feature ki line bilkul wahi ho. Ek extra word, ya `empty` ki jagah `blank`, step ko undefined bana deta hai. Cucumber method call nahi karta. Report mein undefined likha aata hai, assert ki failure nahi. Yeh farak isliye hai taaki aap glue ki galti ko product ki galti na kaho. `assertEquals` tab chalta hai jab Then ki line match kar jaaye aur method ke andar pahunch jaaye.

`io.cucumber.java.en` wahi package hai jahan yeh teen annotations rehte hain. Version `7.20.1` pom mein `cucumber-java` hai. Dusre package se `Given` import karoge to feature use dekhegi hi nahi. Method public hota hai, kyunki Cucumber use reflection se call karta hai. Private method glue mein nahi aata.

### Ek step object scenario ki yaad hai

Cucumber scenario ke liye `CartSteps` ka ek object banata hai aur teen methods usi object par, order mein, call karta hai. `cart` field us object par hai. Given `clear` karta hai, When `add("S")` karta hai, Then `size()` padhta hai. Naya `Cart` Then ke andar banaoge to add gayab ho jaayega aur size khaali milega. `assertEquals` tab fail karega, chahe When sahi ho. Field isliye scenario ki yaad hai. Static cart do scenarios ko ek hi size de dega. Use mat karo. Har scenario ko apna object milta hai.

`Cart` chhoti class hai. `clear` size ko khaali string karta hai. `add` size ko next value se badalta hai. `size` wahi string lautaata hai. `Cart` size ki string rakhta hai. UI baad mein isi step ke andar page call kar sakti hai. Yahan size seedha cart se aata hai, taaki glue saaf dikhe.

### assertEquals size S maangta hai

`assertEquals("S", cart.size())` expected pehle rakhta hai. Cart ne `S` rakha ho to method chup rehta hai aur step pass hota hai. Cart ne `M` rakh diya ho to JUnit `AssertionFailedError` deta hai, expected S aur actual M. Woh fail tabhi hai jab method chala ho. Undefined step is fail se alag hai, kyunki method chala hi nahi. Interview mein dono ko alag bolo.

Kai sizes ek hi method se baad mein likhi jaati hain. Is scenario mein line aur annotation dono size S par atke hain, taaki match aankh se dikhe. M wali line abhi undefined hi rahegi, jab tak uske liye annotation na ho.

| | Feature line | Step method |
| --- | --- | --- |
| Kya hai | Woh text jo non-programmer padhta hai | Woh Java jo Cart ko call karta hai |
| Syntax | `Then the cart holds size S` | `@Then("the cart holds size S")` |
| Kab use karo | Jab story badle | Jab size ka rule badle |
| Speed ya memory | File chhoti, koi jar nahi | Ek object, teen methods, ek field |
| Common pitfall | Ek word badal kar line chhod dena | Then ke andar naya Cart bana dena |

Line ke liye feature file chuno, aur kaam ke liye step method, kyunki padhne wala aur chalane wala alag hain. Annotation ka string dono ko jodta hai.

## Example

`cucumber-java` 7.20.1 annotations laata hai.

```xml
<dependency>
  <groupId>io.cucumber</groupId>
  <artifactId>cucumber-java</artifactId>
  <version>7.20.1</version>
  <scope>test</scope>
</dependency>
```

Feature file yeh hai.

```gherkin
Feature: Cart size

  Scenario: Shopper adds one shirt
    Given the cart is empty
    When the shopper adds size S
    Then the cart holds size S
```

Steps wahi lines methods se jodte hain. `assertEquals` size S check karta hai.

```java
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class CartSteps {
    private final Cart cart = new Cart();

    @Given("the cart is empty")
    public void theCartIsEmpty() {
        cart.clear();
    }

    @When("the shopper adds size S")
    public void theShopperAddsSizeS() {
        cart.add("S");
    }

    @Then("the cart holds size S")
    public void theCartHoldsSizeS() {
        assertEquals("S", cart.size());
    }
}

class Cart {
    private String size = "";

    void clear() {
        size = "";
    }

    void add(String next) {
        size = next;
    }

    String size() {
        return size;
    }
}
```

Teen steps pass hon to report kya dikhati hai? Pehle guess karo. Neeche ka text sample hai.

```output
Scenario: Shopper adds one shirt
Given the cart is empty
When the shopper adds size S
Then the cart holds size S
1 Scenarios (1 passed)
3 Steps (3 passed)
```

Cucumber ne ek `CartSteps` banaya. Given ne `clear` kiya, When ne `add("S")` kiya, aur Then ne `assertEquals("S", cart.size())` chala kar chup raha. Teen steps pass hain, isliye scenario pass hai. Line `Then the cart holds size M` hoti to yeh Then method call hota hi nahi, kyunki annotation ka text match nahi karta. Cart mein `M` hota aur line S rehti to `assertEquals` fail karta, expected S aur actual M.

Khud try karo. Then ke andar `new Cart()` bana kar `size()` padho. Assert kya karega?

:::answer
Naya `Cart` khaali size rakhta hai. When wale object ka `S` is naye cart par nahi hai. `assertEquals("S", cart.size())` fail karega, kyunki actual khaali string hai. Field wahi `cart` rakho jo class par bana tha, taaki Given, When, aur Then ek yaad share karen.
:::

## Common mistakes

- Feature ki line mein ek word badal dena aur purana `@Then` chhod dena, taaki step undefined rahe.
- Then ke andar naya `Cart` bana dena, taaki When ka `S` gayab ho jaaye.
- `Given` ko `io.cucumber.java.en` ke bajaye kisi aur package se import karna.
- Step method ko private rakhna, taaki Cucumber use call na kar sake.
- Undefined step ko `assertEquals` ki failure keh dena. Method chala hi nahi.

## Summary

- **Gherkin.** Teen lines state, action, aur result bolti hain, Java method nahi.
- **Glue.** Annotation ka string line ke barabar hota hai, warna step undefined rehta hai.
- **Cart.** `@When` `cart.add("S")` karta hai aur `@Then` `assertEquals("S", cart.size())` karta hai.
- **Ek object.** Scenario ka ek `CartSteps` teen methods ko ek field deta hai.
- **Fail.** Galat size par assert expected S aur actual size likhta hai.

Agle chapter mein Flaky Tests aayega, jahan fixed sleep result ko hila deta hai.

## Practice

1. `Then the cart holds size S` kis method se milti hai, aur method kya check karta hai?

:::answer
Line `@Then("the cart holds size S")` se `theCartHoldsSizeS` se milti hai. Method `assertEquals("S", cart.size())` chalata hai. Cart mein `S` ho to step pass hota hai. Text ek word se alag ho to method call hota hi nahi aur step undefined rehta hai.
:::

2. Given aur Then alag `Cart` objects kyun nahi hone chahiye?

:::answer
Cucumber scenario ke liye ek `CartSteps` banata hai. `cart` usi object ki field hai. Given `clear` karta hai aur When `add("S")` karta hai. Then usi field ko padhta hai. Naya `Cart` Then mein ho to size khaali milta hai aur `assertEquals` fail ho jaata hai, chahe When ne `S` sahi rakha ho.
:::

## Interview Q&A

:::qa
Cucumber line ko method se kaise jodta hai?
---
Feature ki line aur annotation ka string barabar hone chahiye. `@Given("the cart is empty")` usi line par `theCartIsEmpty` chalata hai. `@When` `cart.add("S")` karta hai aur `@Then("the cart holds size S")` `assertEquals("S", cart.size())` karta hai. Annotations `io.cucumber.java.en` se aate hain. Ek word ka farak step ko undefined chhod deta hai.
:::

:::qa
Given, When, aur Then alag kyun hain?
---
Given shuru ki state hai, yahan khaali cart. When kaam hai, yahan size S add karna. Then result hai, yahan size S hona. Teen methods isliye alag hain taaki fail yeh bataye ki state galat thi, kaam galat tha, ya assert galat tha. Non-programmer teen lines padh leta hai. Programmer `Cart` padhta hai.
:::

:::qa
Step object ki field kyun zaroori hai?
---
Cucumber ek scenario ke liye ek `CartSteps` banata hai aur teen methods usi par call karta hai. `cart` field Given se Then tak zinda rehti hai, isliye `add("S")` assert ko dikhta hai. Then ke andar naya `Cart` purana add mita deta hai. Static cart do scenarios ko ek hi size de dega, isliye field instance par rehti hai.
:::

:::qa
Undefined step aur assert ka fail alag kaise hain?
---
Undefined step tab hota hai jab feature ki line kisi annotation se match na kare. Method chalta hi nahi, isliye `assertEquals` ka message aata hi nahi. Assert ka fail tab hota hai jab line match kare aur `cart.size()` `S` na ho. Message expected S aur actual size likhta hai. Pehli galti glue ki hai. Doosri galti cart ke data ki hai.
:::
