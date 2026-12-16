---
title: "JUnit 5 Structure"
slug: junit5-structure
section: test-frameworks
description: "Ek test ek method hai jo ek fact check karta hai. Doosre test ke order pe nahi tikta. Yahan plain Java pass aur pass print karti hai."
tags: ["junit", "test", "method"]
code: java
template: concept
---

## Why it matters

Do facts ek method mein hon to fail yeh nahi batata kaun sa fact toota. Doosra check pehle wale ke order pe tike to shuffle bug chhupa deta hai. Aankh se padha hua print 4 ko 5 chhod sakta hai, kyunki koi naam nahi kehta kaun sa check tha. Interviewer poochta hai ki test alag method kyun hai aur order pe kyun nahi tikta. Asli job mein refund ka check aur fee ka check do methods mein rehte hain, taaki red line toote hue fact ka naam bole.

## Definition

Unit test ek method hai jo ek fact check karta hai aur apne aap pass ya fail lautaata hai. English mein ise test method kehte hain. JUnit 5 us method pe `@Test` lagata hai. Is page pe JUnit ka jar classpath pe nahi hai, isliye plain Java method khud `pass` lautaata hai. Idea wahi hai. Doosra test is method ka result nahi padhta.

Chhota example: `2 + 2` ka fact 4 hai, alag method. `2 + 0` ka fact 2 hai, doosra method. Dono `pass` kehte hain, chahe doosra pehle chale.

## How it works

### Ek fact, ek method

Ek method ek sawal pakde. `addsToFour` sirf yeh poochta hai ki `2 + 2` 4 hai. `addsZero` sirf yeh poochta hai ki `2 + 0` 2 hai. Dono `if` ek method mein daaloge to pehla fail doosre fact ko chhupa deta hai. Naam bhi nahi bata sakta kaun sa toota, kyunki naam ek hi hai. Alag method ka matlab alag report hai. Runner, ya yahan `main`, sirf method ko call karta hai aur jo word aaya use print karta hai. Logic method ke andar rehta hai. Isliye naya fact naya method hai, purane method mein ek aur `if` nahi.

### Order pe mat tiko

Har method apne numbers khud rakhta hai. Woh doosre method ki likhi hui field nahi padhta. Wajah yeh hai ki JUnit 5 methods ko kisi bhi order mein chala sakta hai jab tak aap order maango nahi. Jo test sirf tab pass ho jab woh doosra chale, woh test toota hua hai. Is page ka doosra program zero wala check pehle chalata hai. Output phir bhi `pass` phir `pass` hai. Order badla, result nahi. TestNG ka priority number baad ke chapter ka topic hai. Yahan rule yeh hai ki fact akele khada ho. Aap order isliye maangoge taaki output padhna aasaan ho, yeh alag baat hai. Fact ko us order ki zaroorat nahi honi chahiye.

### Class ek subject ka folder hai

Class ka naam subject bole. `TwoChecks` jodne ke checks rakhta hai. Login ke checks isi class mein mat daalo. Reader class ke naam se subject dhoondhta hai. Real JUnit har test pe naya object banata hai, taaki fields share na hon. Is page pe fields nahi hain, isliye methods static hain aur `main` bina object ke call karta hai. Jab aap field jodoge, use test ke beech share mat karna. Shared field wahi order wali bimari hai. Helper tab banao jab dono methods use karen aur helper fact na badle. Abhi helper ki zaroorat nahi, dono methods seedhe hain.

### Asli mark `@Test` hai

Asli runner `@Test` wali methods dhoondh kar call karta hai. Hamara `main` us runner ki jagah khada hai, kyunki `org.junit.jupiter.api.Test` is classpath pe nahi hai. Annotation ko Java file mein import nahi kiya. Neeche text fence mein wahi mark hai. Naam fact bole, `test1` nahi. `addsToFour` padhte hi pata chalta hai kya toota. `test1` pe aap body kholte ho. Display name aur tags baad ki cheezein hain. Yahan method ka naam hi report hai, aur print `pass` ya `fail` hai. Lifecycle, jaise har test se pehle setup, is do checks ke liye zaroori nahi. Aap use baad mein seekhoge. Yahan setup code nahi hai.

| | Ek test method | Aankh se padha main | TestNG |
| --- | --- | --- | --- |
| Kya hai | Ek method, ek fact, pass ya fail | Ek `main` jise aap aankh se padho | Doosra framework, test phir bhi method |
| Syntax | `@Test` ek method pe | `System.out.println` aur aap faisla karo | `@Test` ek method pe, baad ke knobs ke saath |
| Kab use karo | Jab fact ka naam report mein chahiye | Kabhi nahi, jab tak runner na ho | Jab yahi ek-fact rule doosre tool pe chahiye |
| Speed ya memory | Fail turant naam ke saath | Aapko poora print padhna padta hai | Method chhota rehta hai, order ka knob alag hai |
| Common pitfall | Do facts ek method mein | 4 ko dekh kar 5 maan lena | Order pe fact tikana |

Test method chuno, kyunki naam aur `pass` ya `fail` report hai. Aankh se padha `main` tab galat ho jata hai jab aap galat number chhod do. TestNG baad mein aayega. Woh ek-fact wale rule ko nahi badalta.

## Example

Pehle program mein do methods hain. Output se pehle guess karo: dono lines kya hongi.

```java TwoChecks.java run
public class TwoChecks {
    static String addsToFour() {
        int actual = 2 + 2;
        if (actual == 4) {
            return "pass";
        }
        return "fail";
    }

    static String addsZero() {
        int actual = 2 + 0;
        if (actual == 2) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // two independent checks, each returns pass or fail on its own
        System.out.println(addsToFour());
        System.out.println(addsZero());
    }
}
```

**Expected output**

```output
pass
pass
```

`addsToFour` actual 4 dekhta hai aur `pass` lautaata hai. `addsZero` actual 2 dekhta hai aur `pass` lautaata hai. `main` sirf woh words print karta hai. Asli annotation text mein yeh hai, import nahi.

```text
@Test
void addsToFour() {
}

@Test
void addsZero() {
}
```

Doosra program zero wala fact pehle chalata hai. Output se pehle guess karo: kya lines ab bhi `pass` hain.

```java OwnFacts.java run
public class OwnFacts {
    static String addsToFour() {
        if (2 + 2 == 4) {
            return "pass";
        }
        return "fail";
    }

    static String addsZero() {
        if (2 + 0 == 2) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // the second fact runs first and still passes on its own
        System.out.println(addsZero());
        System.out.println(addsToFour());
    }
}
```

**Expected output**

```output
pass
pass
```

Order ulta hai aur words wahi hain. Zero wala method four wale ka result nahi padhta. Isliye shuffle unhe nahi todta. Agar zero wala method four wale ki field padhta, pehli line order pe tik jati.

Khud try karo. Dono facts ek method mein hon aur pehla `if` fail ho jaye. Doosre fact ka kya hoga?

:::answer
Doosra fact chhup jayega, kyunki method pehle hi fail word le kar laut sakta hai. Naam bhi ek hi rahega, isliye report nahi kahegi kaun sa jod toota. Alag method alag `pass` ya `fail` deta hai, chahe call ka order badal jaye.
:::

## Common mistakes

- Do facts ek method mein daalna, taaki pehla fail doosre ko chhupa de.
- Doosre test ko pehle test ki field padhne dena, taaki order badalne pe result badle.
- Method ka naam `test1` rakhna, jisse report fact na bole.
- `@Test` ko Java file mein import karna jab jar classpath pe nahi hai.
- Poore `main` ke print ko aankh se padh kar pass maan lena.

## Summary

- **Ek fact.** Ek method ek sawal check karta hai aur `pass` ya `fail` lautaata hai.
- **Akele.** Doosra test pehle wale ka result nahi padhta, isliye order matter nahi karta.
- **Naam.** `addsToFour` fact bolta hai. `test1` body kholne pe majboor karta hai.
- **`@Test`.** Asli mark yahi hai. Is page pe `main` runner ki jagah khada hai.
- **Class.** Ek subject ek class. Login aur jod ek folder mein nahi rehte.

Agla chapter Assertions hai. Wahan check expected aur actual ko compare karta hai aur galat number pe message likhta hai.

## Practice

1. `addsToFour` aur `addsZero` ek hi method mein hain. Pehla jod 5 expect karta hai aur fail ho jata hai. Doosre fact ka report kya kahega?

:::answer
Kuch nahi, agar method pehle fail pe laut jaye. Doosra fact chalta hi nahi, ya chale to uska naam alag line pe nahi aata. Dono facts alag methods hone chahiye, taaki zero wala check apna `pass` ya `fail` khud lautaaye.
:::

2. Zero wala test tabhi pass hota hai jab four wala pehle chal kar ek field set kare. Ismein kya galat hai?

:::answer
Test order pe tik raha hai. JUnit 5 order ka wada nahi karta jab tak aap maango nahi. Shuffle pe yeh test fail ho jayega, code sahi hone pe bhi. Zero wala method apna `2 + 0` khud rakhe, kisi field ke bina.
:::

## Interview Q&A

:::qa
JUnit 5 mein ek test kya hota hai?
---
Ek test ek method hai jo ek fact check karta hai aur doosre test ke order pe nahi tikta. JUnit 5 uspe `@Test` lagata hai aur runner use call karta hai. Is page pe jar nahi hai, isliye method `pass` lautaata hai aur `main` use print karta hai. Do facts do methods hain, taaki fail ka naam saaf ho.
:::

:::qa
Tests independent kyun hone chahiye?
---
Runner methods ko kisi bhi order mein chala sakta hai. Jo test doosre ki field padhe, woh shuffle pe fail hota hai chahe logic sahi ho. Har method apne numbers khud rakhta hai. Is page pe zero wala check pehle chala aur phir bhi `pass` bola. Order report ke liye ho sakta hai. Fact ke liye nahi.
:::

:::qa
Class aur method ka farak kya hai?
---
Class subject ka folder hai, jaise jodne ke checks. Method ek fact hai, jaise `2 + 2` 4 hai. Do subjects ek class mein mat daalo. Real runner har test pe naya object banata hai taaki fields share na hon. Is page pe fields nahi hain, isliye methods static hain. Shared field order wali bimari wapas laati hai.
:::

:::qa
`@Test` is page ke Java mein kyun nahi hai?
---
`org.junit.jupiter.api.Test` is classpath pe nahi hai, isliye import compile nahi hota. Annotation text fence mein dikhaya gaya hai. `main` do methods ko call karke `pass` print karta hai. Yeh runner ka chhota model hai. Jab jar ho, wahi methods `@Test` se mark honge aur naam wahi fact bolega.
:::
