---
title: "Data-Driven Tests"
slug: data-driven
section: test-frameworks
description: "Ek method teen rows chalata hai: 2+2=4, 0+5=5, aur 3+3=6. Teen lines pass hain. Copy kiye hue teen methods wahi rule teen jagah rakhte hain."
tags: ["parameterized", "rows", "junit"]
code: java
template: concept
---

## Why it matters

Teen copy kiye methods mein ek hi rule teen jagah rehta hai. Check badlo to ek copy chhoot jati hai aur do pass rehte hain. Interviewer poochta hai ki ek method kai rows kyun chalata hai aur har row alag fact kyun hai. Asli job mein fee ki teen rows ek hi jod ka check share karti hain, aur buri row apni line pe fail hoti hai, poore method ko andha kiye bina.

## Definition

Data-driven test ek method hai jo har row pe ek baar chalta hai. Har row inputs aur expected result hai. English mein ise parameterized test kehte hain. JUnit 5 `@ParameterizedTest` aur `@CsvSource` se rows deta hai. Is page pe rows ek array mein hain, kyunki woh jar classpath pe nahi hai. Method ek hai. Rows teen hain.

Chhota example: `2 + 2` expected 4, `0 + 5` expected 5, `3 + 3` expected 6. Teen lines `pass` hain. Rule jod hai. Numbers badalte hain.

## How it works

### Rule rehta hai, numbers badalte hain

Method woh fact hai jo nahi badalta: left aur right ka jod expected ke barabar hai. Row woh fact hai jo badalta hai: kaun se numbers. `2, 2, 4` pehli row hai. `0, 5, 5` doosri. `3, 3, 6` teesri. Zero alag method isliye nahi hai kyunki zero koi naya rule nahi hai. Woh sirf ek row hai. Teen rows isliye hain taaki aap dekh sako ki chhote numbers, zero, aur barabar jod ek hi check se guzarte hain. Naya rule, jaise text ka compare, is table mein mat daalo. Alag rule ka shape alag hota hai. Ek table ek sawal.

### Teen copies alag ho jati hain

Teen methods `twoPlusTwo`, `zeroPlusFive`, aur `threePlusThree` wahi `if` dohraate hain. Output bhi teen `pass` hai. Dikhta wahi hai. Farq tab aata hai jab check badle. Aap teen jagah edit karte ho aur ek chhoot jati hai. Chhoti copy pass rehti hai, naya rule fail hona chahiye tha. Ek method ka matlab ek jagah. Row ka number badlo, `if` ek baar badlo. Copy isliye shuru hoti hai kyunki pehli do tests chhoti lagti hain. Teesri aate aate rule fisal chuka hota hai. Page doosra program wahi copies dikhata hai, taaki aap output same dekho aur jagah teen dekho.

### Buri row sirf apni line fail karti hai

Is sample ki teenon rows sahi hain, isliye teen `pass` hain. Tarika phir bhi alag rakhta hai. Agar doosri row expected 9 hota aur jod 5 hota, doosri line `fail` kehti aur pehli aur teesri `pass` rehti. Wajah yeh hai ki loop har row ko alag call karta hai. Ek return poori table ko nahi rokta, kyunki agla row agla `println` hai. Copy wale teen methods bhi alag fail de sakte hain, par aapko teen bodies padhni padti hain yeh dekhne ke liye ki rule wahi hai. Rows mein rule ek baar likha hai. Fail ki line row ka number ya numbers dikha sakti hai. Is page pe sab `pass` hain, isliye numbers print nahi hue. Alag line phir bhi har row ki hai.

### `@CsvSource` asli list hai

Asli JUnit rows ko text mein likhta hai. `@ParameterizedTest` method ko har row pe chalata hai. `@CsvSource` woh rows hai: `"2, 2, 4"` aur uske saath do aur. Annotation Java file mein import nahi hai. Text fence mein hai. Array uska stand-in hai jo `javac` se chalta hai. Print ka order rows ka order hai, taaki output tikka rahe. Seekh order nahi hai. Seekh yeh hai ki har row usi rule ka ek case hai. Row ulta karoge to lines ka order badlega aur sample tootega. Nayi class mein naya order likh sakte ho. Yahan teen rows isi order mein band hain.

| | Teen copy methods | Ek method aur rows |
| --- | --- | --- |
| Kya hai | Wahi if teen jagah | Ek if, teen rows |
| Syntax | Teen method, teen naam | `@ParameterizedTest` aur `@CsvSource` |
| Kab use karo | Jab rule sach mein alag ho | Jab sirf numbers badlen |
| Speed ya memory | Teen bodies, ek edit chhoot sakti hai | Ek body, har row ek line |
| Common pitfall | Teesri copy purana rule reh jaye | Do alag rules ek table mein |

Ek method aur rows chuno jab rule wahi ho aur numbers badlen, kyunki ek edit har row ko theek karti hai. Alag rule ko copy mat kaho. Uske liye alag method hai.

## Example

Pehla program ek method se teen rows chalata hai. Output se pehle guess karo: teen lines kya hongi.

```java RowChecks.java run
public class RowChecks {
    static String check(int left, int right, int expected) {
        int actual = left + right;
        if (actual == expected) {
            return "pass";
        }
        return "fail: expected " + expected + " got " + actual;
    }

    public static void main(String[] args) {
        // one method runs three rows: 2+2, 0+5, and 3+3
        int[][] rows = {
            {2, 2, 4},
            {0, 5, 5},
            {3, 3, 6}
        };
        for (int[] row : rows) {
            System.out.println(check(row[0], row[1], row[2]));
        }
    }
}
```

**Expected output**

```output
pass
pass
pass
```

Pehli row `2 + 2` aur 4 hai. Doosri `0 + 5` aur 5 hai. Teesri `3 + 3` aur 6 hai. Teenon `pass` hain kyunki jod expected se milta hai. Asli annotations text mein yeh hain.

```text
@ParameterizedTest
@CsvSource({
  "2, 2, 4",
  "0, 5, 5",
  "3, 3, 6"
})
void adds(int left, int right, int expected) {
}
```

Doosra program wahi teen facts teen methods mein rakhta hai. Output se pehle guess karo: kya lines phir bhi teen `pass` hain.

```java CopiedChecks.java run
public class CopiedChecks {
    static String twoPlusTwo() {
        if (2 + 2 == 4) {
            return "pass";
        }
        return "fail";
    }

    static String zeroPlusFive() {
        if (0 + 5 == 5) {
            return "pass";
        }
        return "fail";
    }

    static String threePlusThree() {
        if (3 + 3 == 6) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // three copied methods repeat the same kind of check
        System.out.println(twoPlusTwo());
        System.out.println(zeroPlusFive());
        System.out.println(threePlusThree());
    }
}
```

**Expected output**

```output
pass
pass
pass
```

Output milta hai. Jagah nahi milti. Teen bodies hain, teen jagah galti chhoot sakti hai. Rows wale program mein `if` ek hai. Yahi farak hai. `pass` same hone se copies sahi tarika nahi ban jati.

Khud try karo. Doosri row expected 9 ho aur jod 5 rahe. Teen lines kya hongi?

:::answer
Pehli `pass`, doosri `fail: expected 9 got 5`, teesri `pass`. Loop agli row ko nahi rokta. Copy wale program mein sirf `zeroPlusFive` badlega, aur doosri body chhoot sakti hai. Ek method mein expected 9 ek hi jagah likha jata hai.
:::

## Common mistakes

- Wahi `if` teen methods mein copy karna, phir ek edit chhod dena.
- Jod aur text compare ko ek hi row table mein daalna.
- Zero ko alag rule maan kar alag method bana dena.
- Buri row pe poori table ka loop rok dena, taaki baaki rows chhup jayein.
- `@CsvSource` ko Java import bana dena jab jar classpath pe nahi hai.

## Summary

- **Ek method.** Rule ek baar likha hai. Rows numbers badalti hain.
- **Teen rows.** `2+2=4`, `0+5=5`, aur `3+3=6` teen `pass` dete hain.
- **Alag line.** Buri row sirf apni line fail karti hai. Baaki `pass` rehte hain.
- **Copy.** Teen methods wahi output de sakte hain aur teen jagah fisal sakte hain.
- **`@CsvSource`.** Asli list text mein hoti hai. Yahan array woh list hai.

Agla chapter Parallel Runs hai. Wahan do checks ek saath chalte hain, apna result alag rakhte hain, aur print `a` phir `b` hota hai.

## Practice

1. Teen copy methods `pass` dete hain. Phir bhi rows wala method kyun rakhen?

:::answer
Output ab milta hai. Kal check badlega to teen bodies mein se ek purani reh sakti hai. Rows mein `if` ek hai, isliye ek edit har row ko lagti hai. `0 + 5` naya rule nahi, sirf ek row hai.
:::

2. `@CsvSource` ki teesri row `3, 3, 6` hai. Method kitni baar chalti hai, aur har baar kya same hai?

:::answer
Method teen baar chalti hai, har row pe ek baar. Jo same hai woh rule hai: jod expected ke barabar ho. Jo badalta hai woh left, right, aur expected hain. Teeno rows `pass` kehti hain kyunki `3 + 3` 6 hai, `2 + 2` 4 hai, aur `0 + 5` 5 hai.
:::

## Interview Q&A

:::qa
Data-driven test kya hai?
---
Ek method hai jo har row pe ek baar chalta hai. Row inputs aur expected result hai. JUnit 5 ise `@ParameterizedTest` aur `@CsvSource` se likhta hai. Is page pe array wahi rows hai, kyunki jar nahi hai. `2+2=4`, `0+5=5`, aur `3+3=6` teen `pass` dete hain. Rule ek hai, numbers teen hain.
:::

:::qa
Teen copy methods same output de to bura kya hai?
---
Aaj output milta hai, isliye galti chhupi rehti hai. Kal `if` badlega to teen jagah edit karni padegi aur ek chhoot sakti hai. Chhoti copy pass rehti hai jab naya rule fail maangta hai. Ek method ek jagah hai. Row sirf numbers badalti hai.
:::

:::qa
Buri row baaki rows ko kyun nahi rokti?
---
Loop har row ko alag call karta hai aur alag line print karta hai. Doosri row fail ho to pehli aur teesri `pass` reh sakti hain. Poora method ek return pe ruk jaye to baaki cases chhup jaate hain. Is sample mein teenon sahi hain, isliye teen `pass` dikhte hain. Tarika phir bhi har row ko alag rakhta hai.
:::

:::qa
Zero wali row alag method kyun nahi hai?
---
`0 + 5` wahi rule hai jo `2 + 2` hai. Zero koi naya sawal nahi hai. Alag method tab banta hai jab rule badle, jaise exception ya text. Yahan expected 5 hai aur jod 5 hai, isliye line `pass` hai. Teen rows ek table mein isliye hain taaki zero bhi usi check se guzre.
:::
