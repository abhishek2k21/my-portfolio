---
title: "Data-Driven Tests"
slug: data-driven
section: test-frameworks
description: "ParameterizedTest ek method ko teen CsvSource rows deta hai: 2,2,4 aur 0,5,5 aur 3,3,6. Har row alag invocation hai."
tags: ["parameterized", "rows", "junit"]
code: none
template: concept
---

## Why it matters

Agar aap wahi jod teen alag methods mein copy karoge, to ek jagah expected value update hogi aur doosri jagah purana number chhoot sakta hai—aur aapko teen copies sambhalni padengi. Interviews mein `@ParameterizedTest` aur `@CsvSource` ka farq poochha jaata hai, kyunki asli job mein fee ya discount table ek hi shared method se chalti hai jahan har row apna alag pass ya fail dikhati hai.

## Definition

Data-driven (parameterized) test ek aisa test method hai jo alag-alag data rows ke liye baar-baar chalta hai. `@ParameterizedTest` runner ko batata hai ki method ek baar nahi balki har row ke liye chalega, aur `@CsvSource` comma-separated rows supply karta hai.

Chhota example: `"2,2,4"`, `"0,5,5"`, aur `"3,3,6"` teen rows hain jo `adds(int left, int right, int sum)` mein jaati hain aur `assertEquals(sum, left + right)` check karti hain. Har row alag invocation hai, isliye ek galat row baaki rows ko nahi rokti.

## How it works

### Ek method, teen invocations

Jahan `@Test` ek method ko sirf ek baar chalata hai, wahin `@ParameterizedTest` har data row ke liye ek alag invocation banata hai—teen rows ka matlab hai method teen baar alag arguments ke saath chalega. Kyunki har row apni alag invocation hai, `"0,5,5"` fail hone par bhi `"3,3,6"` chalta rahega (jabki ek hi method mein teen `assertEquals` likhne par pehle fail pe ruk jaata hai), aur report har row ke arguments dikha kar batati hai ki kaun sa case toota.

Test ka logic ek hi jagah rehta hai: aap `assertEquals(sum, left + right)` ek baar likhte ho, aur agar kabhi kisi row ka expected badalna ho to sirf uski string badalte ho—teen copied methods mein alag-alag edit karne ka jhanjhat khatam ho jaata hai.

### CsvSource comma se values banata hai

`@CsvSource({"2,2,4", "0,5,5", "3,3,6"})` strings ka ek array hai jahan har string ek row hai. JUnit har string ko comma pe tod kar values ko seedha method parameters `int left`, `int right`, aur `int sum` ke position ke hisaab se pass karta hai, isliye parameter order sahi rakhna zaroori hai. Har row ko quotes mein rakhna zaroori hai taaki woh ek Java string bane, aur khali row mat daalo kyunki khali string teen ints mein parse nahi ho sakti.

Dhyan rakho ki `@ParameterizedTest` aur `@CsvSource` `junit-jupiter-params` jar mein aate hain—`junit-jupiter` (`5.11.4`) aggregator dependency mein yeh apne aap mil jaata hai, par agar aap sirf `junit-jupiter-api` lagao ge to yeh imports nahi milenge.

### Fail row ka naam kehta hai

Method ke andar wahi `assertEquals(sum, left + right)` chalta hai: agar koi row `"2,2,5"` galat ho, to sirf us invocation ka message `expected: <5> but was: <4>` dikhata hai jabki baaki rows pass rehti hain. Default mein JUnit test ke naam mein row ke arguments dikha deta hai—jo `2, 2, 4` ke liye pehle se clear hai, isliye alag display name likhne ki zaroorat nahi padti.

| | ParameterizedTest | Teen copy methods |
| --- | --- | --- |
| Kya hai | Ek method, kai rows | Wahi rule teen jagah |
| Syntax | `@CsvSource({"2,2,4", "0,5,5", "3,3,6"})` | Teen `@Test` methods |
| Kab use karo | Inputs badlen, rule same ho | Har method ka fact alag ho |
| Speed ya memory | Teen invocations, ek body | Teen bodies, teen edits |
| Common pitfall | Column ka order ulta kar dena | Ek copy mein purana expected chhod dena |

Rows ke liye `@ParameterizedTest` chuno, kyunki rule ek jagah rehta hai aur har row apna result laati hai. Alag fact ho to alag `@Test` rakho, jaisa jod aur exception alag the.

## Example

Method neeche hai. Teen rows `CsvSource` mein hain.

```java
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import static org.junit.jupiter.api.Assertions.assertEquals;

class AddRows {
    @ParameterizedTest
    @CsvSource({"2,2,4", "0,5,5", "3,3,6"})
    void adds(int left, int right, int sum) {
        assertEquals(sum, left + right);
    }
}
```

Pehli row 2 aur 2 ko 4 se milati hai. Doosri 0 aur 5 ko 5 se. Teesri 3 aur 3 ko 6 se. Body teenon ke liye wahi hai.

Neeche wali lines ek lesson sample hain. Teesri row ka sum kya hai, yeh guess karo.

```output
adds(2, 2, 4): pass
adds(0, 5, 5): pass
adds(3, 3, 6): pass
```

Teen invocations pass hain, is lesson sample mein. Har line arguments dikhati hai, isliye row ka naam alag hai. Yeh kisi company ki table nahi hai. Ek row ka expected galat ho to sirf us line ka result fail hota hai.

Khud try karo. Teesri row ko `"3,3,7"` kar do. Kaun si invocation fail hoti hai, aur pehli do kyun chalti rehti hain?

:::answer
adds(3, 3, 7) fail hoti hai, kyunki 3 + 3 actual 6 hai aur expected 7 hai. Pehli do rows alag invocations hain. Unka assert apna hai, isliye woh pass rehti hain. Body ek hi hai. Sirf us ek string ka sum badla.
:::

## Common mistakes

- Teen methods copy karke ek mein purana expected chhod dena.
- `@CsvSource` ki row se quotes hata dena.
- `left`, `right`, aur `sum` ka order method se alag soch lena.
- Sirf `junit-jupiter-api` lagana aur params ke imports bhool jaana.
- Ek row ke fail ko poori table ka rukna samajh lena.

## Summary

- **Ek method.** `adds` rule ek baar likhta hai: sum left plus right hai.
- **Rows.** `@CsvSource({"2,2,4", "0,5,5", "3,3,6"})` teen invocations deta hai.
- **Order.** Pehli value left hai, doosri right, teesri expected sum.
- **Alag result.** Ek row fail ho to doosri row phir bhi chalti hai.
- **Library.** `junit-jupiter` `5.11.4` params jar bhi laata hai, jahan yeh annotations rehte hain.

Agla chapter Parallel Runs hai. Wahan har test apna result store karta hai, shared counter nahi.

## Practice

1. `"0,5,5"` method ke teen parameters mein kaise baant-ti hai?

:::answer
CsvSource comma pe kaat kar teen values banata hai. left 0 hai, right 5 hai, sum 5 hai. assertEquals(5, 0 + 5) check karta hai. Order method ke signature se aata hai. Quotes isliye hain kyunki poori row ek string hai. Yeh teen copy methods nahi hain.
:::

2. Row `"2,2,5"` fail ho to `"3,3,6"` kyun rukti nahi?

:::answer
Har row alag invocation hai. 2 + 2 actual 4 hai aur expected 5 hai, isliye sirf woh invocation fail hoti hai. 3 + 3 expected 6 se milta hai, isliye woh pass rehti hai. Ek hi method ke andar doosra assert pehli failure pe ruk jaata. Rows par yeh rukna nahi lagta.
:::

## Interview Q&A

:::qa
ParameterizedTest aur CsvSource alag kya karte hain?
---
ParameterizedTest runner ko kehta hai ki method har row pe chale, ek baar nahi. CsvSource woh rows deta hai. Is example mein rows 2,2,4 aur 0,5,5 aur 3,3,6 hain. Method adds left, right, aur sum leta hai. assertEquals(sum, left + right) har invocation pe chalta hai. Rule body mein ek baar hai.
:::

:::qa
Teen copy methods ki jagah parameterized test kab chunte ho?
---
Jab rule same ho aur inputs badlen. Ek body mein left plus right likha rehta hai. Expected sirf row ki string mein badalta hai. Teen copies mein ek jagah purana number reh sakta hai. Jab facts alag hon, jaise fee aur exception, tab alag Test methods rehne chahiye. Rows us case ke liye hain jahan sirf numbers badalte hain.
:::

:::qa
Column ka order galat ho to kaun si value sum ban jaati hai?
---
Method ke parameters ka order hi column ka order hai. left pehle hai, right doosra hai, sum teesra hai. Row 2,2,4 mein teesri value expected sum hai. Agar aap sum ko pehli jagah padho, to 2 expected ban jaata hai aur assert galat compare karta hai. CsvSource heading nahi likhta. Order aap signature se padhte ho.
:::

:::qa
junit-jupiter-api akela in annotations ke liye kyun kaafi nahi?
---
ParameterizedTest aur CsvSource junit-jupiter-params jar mein rehte hain. Sirf api lagane se woh imports milte nahi. junit-jupiter 5.11.4 aggregator api, engine, aur params ek saath laata hai. Scope test rehta hai. Aggregator isliye likhte hain taaki params alag se bhool na jaaye.
:::