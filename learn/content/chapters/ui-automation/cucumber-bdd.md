---
title: "Cucumber"
slug: cucumber-bdd
section: ui-automation
description: "Scenario teen lines hain: Given state, When action, Then result. Har line ek method call karti hai. Jar yahan nahi hai."
tags: ["cucumber", "gherkin", "scenario"]
code: java
template: concept
---

## Why it matters

Java method ek non-programmer ko seedha nahi padhti, isliye scenario teen chhoti lines mein likha jaata hai. Given state batati hai, When action batata hai, aur Then result batata hai. Interviewer poochta hai ki har line method ko kaise milti hai aur Cucumber kya jodta hai. Asli job mein cart ki khali state aur size S aisi story hai jo product wala bhi padh sake. Is chapter mein koi browser start nahi hota, aur Cucumber ka jar yahan hai hi nahi.

## Definition

Scenario teen lines hain jo ek non-programmer padh sake: Given ek state, When ek action, Then ek result. English mein in lines ko scenario kehte hain, aur file ki bhasha ko Gherkin. Har line ek method call karti hai. Cucumber woh tool hai jo line ko method se jodta hai.

Chhota example cart hai. Program `given:cart-empty`, `when:add-S`, `then:line-S`, aur `pass` print karta hai. Jab Then size M maange aur line S ho to print `fail` hai. Jar is build mein nahi hai.

## How it works

### Teen lines, teen method

Given shuru ki state hai. Is lesson mein cart khaali hai, isliye pehli line `given:cart-empty` hai. When kaam hai. Shopper size S add karta hai, isliye `when:add-S`. Then result hai. Line par size S hai, isliye `then:line-S`. Pass tab hai jab line wahi size ho jo Then ne manga. Pehle program mein manga hua size S hai aur line S hai, isliye `pass`.

Har line ka method alag hai. `givenCart` pehli string deta hai. `whenAdd` doosri. `thenLine` size jod kar teesri string deta hai. Test in methods ko call karta hai. Woh locator nahi likhta. Non-programmer teen lines padhta hai. Programmer method padhta hai. Dono ko ek hi file mein ulajhna nahi chahiye. Is chapter mein koi browser start nahi hota. Koi command output nahi hai. Print fixed hai.

### Cucumber line ko method se jodta hai

Cucumber woh tool hai jo Gherkin ki line ko Java method par map karta hai. Map ka matlab yeh hai ki line ka pattern method ka naam ban jaata hai. Aap line likhte ho. Tool method dhoondhta hai. Is build mein woh jar hai hi nahi, isliye koi import nahi hai. Program methods ko seedha call karta hai aur wahi teen strings print karta hai. Yeh stand-in hai. Asli annotation text fence mein nahi, Gherkin fence mein scenario hai. Annotation ka naam yahan compile nahi hota.

Neeche wali fence ek scenario hai. Yeh command output nahi hai. Yeh file ka shape hai. Is build ne Cucumber nahi chalaya. Aap apni machine par jar ke saath ise chalaoge. Yahan nahi.

```text
Feature: Cart size
  Scenario: Add a small shirt
    Given the cart is empty
    When the shopper adds size S
    Then the line shows size S
```

Feature naam hai. Scenario ek case hai. Teen lines usi order mein hain jo program print karta hai, bas insaan wali bhasha mein. `cart-empty` Given ka lesson naam hai. `add-S` When ka naam hai. `line-S` Then ka naam hai. Program chhota karta hai taaki output ek line mein sama jaaye. Arth wahi hai.

### Then galat size par fail

Doosra program line S rakhta hai aur expected M rakhta hai. `then:line-S` phir bhi print hota hai, kyunki line par S hai. `equals` M se match nahi karta, isliye aakhri line `fail` hai. Then jhooth bol raha hai, ya action ne galat size rakha. Pehle actual line dekho. Yahan actual S hai aur manga M hai. Dono alag hain. Pass tab hota jab dono S hon, jaise pehle program mein.

Fail ko skip mat banao. Scenario chala. Result galat nikla. Woh ek fail row hai. Given aur When phir bhi dikhte hain, taaki pata chale state khaali thi aur add S hua. Sirf fail chhupa dega ki kaun si line tooti. Isliye doosra program teen naam bhi print karta hai, phir fail.

### Non-programmer locator nahi padhta

Scenario isliye likha jaata hai taaki product wala, tester, aur programmer ek hi teen lines padhein. Locator `css #size` un lines mein nahi aata. Woh method ke andar rehta hai, page class mein. Yahan methods sirf naam return karte hain, kyunki koi browser start nahi hota. Idea yahi hai ki line padhne wale ko string na dikhe. Method ke andar ka html baad ka kaam hai. Use scenario mein mat lao.

Teen lines ka order pakka hai. Then se pehle When nahi hua to result kis action ka hai, yeh saaf nahi. Given ke bina shuru ki state gayab hai. Isliye print hamesha given, when, then hai. Cucumber bhi isi order ko padhta hai. Jar ke bina bhi order seekh lo. Tool baad mein line ko method se jodega.

| | Scenario line | Sirf Java method |
| --- | --- | --- |
| Kya hai | Given, When, Then jo non-programmer padhe | Method ka naam aur locator |
| Syntax | Teen lines, phir pass ya fail | `signIn` jaisi call |
| Kab use karo | Jab story saath padhni ho | Jab sirf programmer test padhe |
| Speed ya memory | Line chhoti hai, kaam method mein hai | Same kaam, par story gayab |
| Common pitfall | Line likhna aur method bhool jaana | Non-programmer ko locator dikha dena |

Scenario line chuno jab story saath padhni ho. Har line ek method call karti hai. Bina method ke line kuch nahi karti.

## Example

Pehla program size S ko S se milata hai. Aakhri line se pehle guess karo.

```java SizePass.java run
public class SizePass {
    static String givenCart() {
        return "given:cart-empty";
    }

    static String whenAdd() {
        return "when:add-S";
    }

    static String thenLine(String size) {
        return "then:line-" + size;
    }

    public static void main(String[] args) {
        // Given empty, When add S, Then the line is S
        String line = "S";
        System.out.println(givenCart());
        System.out.println(whenAdd());
        System.out.println(thenLine(line));
        if (line.equals("S")) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
given:cart-empty
when:add-S
then:line-S
pass
```

Teen methods teen lines dete hain. Line `S` expected `S` se milti hai, isliye `pass` hai. Koi browser start nahi hua. Cucumber yahan nahi chala. Yeh command output nahi hai.

Doosra program Then mein M maangta hai aur line S hai. Aakhri line se pehle guess karo.

```java SizeFail.java run
public class SizeFail {
    static String givenCart() {
        return "given:cart-empty";
    }

    static String whenAdd() {
        return "when:add-S";
    }

    static String thenLine(String size) {
        return "then:line-" + size;
    }

    public static void main(String[] args) {
        // Then expects M, but the line is S
        String line = "S";
        String expected = "M";
        System.out.println(givenCart());
        System.out.println(whenAdd());
        System.out.println(thenLine(line));
        if (line.equals(expected)) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
given:cart-empty
when:add-S
then:line-S
fail
```

Then line ab bhi `then:line-S` hai, kyunki cart par S hai. Expected `M` hai, isliye `fail` hai. Given aur When gayab nahi hue. Koi browser start nahi hota. Jar is file mein import nahi hui.

Khud try karo. Line `M` ho aur expected bhi `M` ho. Aakhri do lines kya hongi?

:::answer
`then:line-M` aur `pass`. Then ab line se milta hai. Pehli do lines `given:cart-empty` aur `when:add-S` rehengi jab tak add ka size method mein S likha ho. Is doosre program ka fail isliye hai kyunki line S hai aur expected M hai.
:::

## Common mistakes

- Scenario ki line likh dena aur uske peeche method na rakhna. Line khud nahi chalti.
- Locator `css` ko Given ya Then mein dikha dena.
- Then galat ho to poora scenario skip kar dena. Woh fail hai.
- Cucumber ke jar ko is build mein import karna. Woh yahan hai hi nahi.
- Given, When, aur Then ka order ulta kar dena.

## Summary

- **Teen lines.** Given state hai, When action hai, Then result hai. Non-programmer yeh padh sakta hai.
- **Method.** Har line ek method call karti hai. Bina method ke line kaam nahi karti.
- **Pass.** `given:cart-empty`, `when:add-S`, `then:line-S`, phir `pass` jab size S ho.
- **Fail.** Then M maange aur line S ho to wahi teen lines ke baad `fail` aata hai.
- **Jar nahi.** Cucumber yahan nahi chalta. Gherkin fence shape hai. Koi browser start nahi hota.

Agla chapter Flaky Tests hai. Wahan ek check bina product badle pass aur fail hoti hai.

## Practice

1. Cart khaali hai, size S add hota hai, aur line S hai. Chaar print kya hain?

:::answer
`given:cart-empty`, `when:add-S`, `then:line-S`, aur `pass`. Teen methods teen lines dete hain. Pass isliye hai kyunki line expected S se milti hai. Locator in lines mein nahi hai. Koi browser start nahi hota.
:::

2. Line S hai aur Then M maangta hai. Result kya hai, aur pehli teen lines kyun rehti hain?

:::answer
Aakhri line `fail` hai. `then:line-S` isliye rehti hai kyunki actual size S hai. Given aur When batate hain ki state khaali thi aur add S hua. Unhe hata doge to pata nahi chalega kaun si line tooti. Fail skip nahi hai.
:::

## Interview Q&A

:::qa
Scenario kya hai?
---
Scenario teen lines hain jo ek non-programmer padh sake. Given shuru ki state hai, When action hai, aur Then result hai. Har line ek method call karti hai. Locator un lines mein nahi aata. Woh method ke andar rehta hai. Is lesson mein cart empty, add S, aur line S yahi teen lines hain.
:::

:::qa
Cucumber kya karta hai?
---
Cucumber woh tool hai jo Gherkin ki line ko Java method se jodta hai. Aap line likhte ho. Tool matching method dhoondhta hai. Is build mein jar nahi hai, isliye program methods ko seedha call karta hai aur given, when, then print karta hai. Asli map aap apni machine par chalate ho. Yeh chapter nahi.
:::

:::qa
Then M aur line S par fail kyun hai?
---
Then woh size maangta hai jo check ko chahiye. Line woh size hai jo cart par hai. S aur M alag hain, isliye equals fail deta hai. Then line phir bhi then:line-S print hoti hai, taaki actual dikhe. Given aur When isliye rehte hain ki state aur action gayab na hon. Yeh skip nahi hai.
:::

:::qa
Yeh chapter browser ya Cucumber kyun nahi chalata?
---
Classpath par Cucumber ka jar nahi hai, isliye import yahan compile nahi hoga. Gherkin fence scenario ka shape hai, command output nahi. Program plain Java mein teen methods call karta hai. Koi browser start nahi hota. Aap jar apni machine par laate ho. Yeh build nahi laati.
:::
