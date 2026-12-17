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

Wahi jod teen methods mein copy karoge to ek row ka expected badlega aur doosri row purana number pakde rahegi. Report teen jagah same fact dikhati hai, aur aap bhool jaate ho kaun si copy update hui. Interviewer poochta hai ki `@ParameterizedTest` aur `@CsvSource` alag kya karte hain. Asli job mein fee ki table ek method se chalti hai, aur har row apna pass ya fail laati hai, aur yeh page in tests ko start nahi karta.

## Definition

Data-driven test ek method hai jo kai rows se chalta hai. English mein ise parameterized test kehte hain. `@ParameterizedTest` runner ko kehta hai ki yeh method ek baar nahi, har row pe chale. `@CsvSource` woh rows deta hai. Chhota example: `"2,2,4"`, `"0,5,5"`, aur `"3,3,6"` teen rows hain. Method `adds` left, right, aur sum leta hai aur `assertEquals(sum, left + right)` check karta hai. Har row apni invocation hai, isliye ek galat sum doosri row ko nahi rokta.

## How it works

### Ek method, teen invocations

`@Test` ek method ko ek baar chalata hai. `@ParameterizedTest` use har row ke liye alag invocation banata hai. Teen rows ka matlab teen dafe method chalta hai, teen alag arguments ke saath. Har invocation ka result alag hota hai. Ek row fail ho to doosri row phir bhi chalti hai, kyunki woh alag invocation hai. Ek hi method ke andar doosra `assertEquals` pehli failure pe ruk jaata hai. Row alag hone se yeh rukna sirf usi row tak rehta hai. Report row ke arguments dikhati hai, isliye aap dekhte ho ki `0,5,5` toota ya `3,3,6`.

Method ka body ek hi rehta hai. Aap rule ek jagah likhte ho: sum `left + right` hona chahiye. Teesri row ka expected badalna ho to aap string badalte ho, body nahi. Copy kiye hue teen methods mein aap teen jagah `+` rakhte ho. Ek jagah koi `-` likh de to do rows naye rule pe hon aur teesri purane pe. Parameterized test yeh phatne se bachata hai.

### CsvSource comma se values banata hai

`@CsvSource({"2,2,4", "0,5,5", "3,3,6"})` ek array of strings hai. Har string ek row hai. JUnit comma pe kaat kar teen values banata hai aur unhe method ke parameters mein daalta hai. `int left`, `int right`, `int sum` usi order mein hain. Pehli value left hai, doosri right, teesri sum. Order method ke signature se aata hai, naam se nahi. Aap columns ki heading nahi likhte, isliye order yaad rakhna padta hai. `"2,2,4"` ka matlab left 2, right 2, sum 4 hai. `"0,5,5"` zero plus five hai. `"3,3,6"` teen plus teen hai.

Quotes isliye hain kyunki poori row ek Java string hai. Comma string ke andar hai, array ke separator ki tarah nahi. Bina quotes ke annotation compile nahi hota. Khali row mat daalna. Khali string teen ints nahi banati aur invocation fail hoti hai, fact galat hone se pehle hi.

`junit-jupiter` `5.11.4` aggregator `junit-jupiter-params` bhi laata hai. `@ParameterizedTest` aur `@CsvSource` us params jar mein rehte hain. Sirf `junit-jupiter-api` lagao ge to yeh do imports nahi milenge. Aggregator isliye kaafi hai kyunki woh api, engine, aur params ek saath laata hai. Scope test rehta hai.

### Fail row ka naam kehta hai

Assertion wahi `assertEquals` hai jo pichhle chapter mein tha. Expected `sum` hai, actual `left + right` hai. Row `"2,2,4"` pe 4 aur 4 barabar hain. Row galat ho, jaise `"2,2,5"`, to us invocation ka message expected 5 aur actual 4 dikhata hai. Doosri rows isse nahi rukti. Yahi fayda hai teen alag methods se. Teen methods mein bhi aap teen results dekh sakte ho, par rule teen jagah hota hai. Yahan rule ek hai aur results teen hain.

Runner har invocation ko alag test ki tarah report karta hai. Ek row ka fail poori class ko red karta hai, par doosri rows ki line pass rehti hai. Aap sirf fail wali row ka string badalte ho. Body tab chhedte ho jab rule badle, jaise plus ki jagah koi aur hisaab. Teen rows is chapter ke liye kaafi hain. Das rows bhi isi method mein aa sakti hain, jab tak har string teen ints banaye.

Display name default mein arguments dikhata hai. Aap alag naam tab likhte ho jab columns ka matlab arguments se saaf na ho. Is chapter mein 2, 2, aur 4 khud saaf hain. Extra naam zaroori nahi.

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