---
title: "The Test Pyramid"
slug: test-pyramid
section: testing-cicd
description: "Pyramid kehta hai zyada checks chhote aur tez hon, kam API se guzrein, aur sab se kam UI chalayein. 70, 20, 10 lesson shape hai, law nahi."
tags: ["pyramid", "unit", "ui"]
code: java
template: concept
---

## Why it matters

Agar zyada checks UI chalayein, to ek chhoti change pe poori screen dubara chalani padti hai, aur suite dheemi ho jaati hai. Chhota check ek method ko seedha poochta hai, aur UI check poori screen ko. Interviewer poochta hai unit, API, aur UI mein se kaun sa hissa sab se bada hona chahiye, aur 70 ko law kyun nahi kehte. Asli job mein suite ka mix review hota hai: bahut se chhote checks, kam API checks, aur kuch UI checks. Is page ka 70, 20, 10 lesson shape hai, kisi company ka measured mix nahi.

## Definition

Test pyramid yeh kehta hai ki zyada checks chhote aur tez hon, kam checks API se guzrein, aur sab se kam checks UI chalayein. English mein ise test pyramid kehte hain. Picture 70, 20, 10 ek lesson shape hai, law nahi.

Chhota example: program `unit 70`, `api 20`, `ui 10`, aur word `lesson` print karta hai. UI 70 aur unit 10 ho to word `warn` hai. 70, 20, aur 10 lesson numbers hain, measurement nahi.

## How it works

### Unit chhote aur tez kyun hain

Unit check ek method ko seedha call karta hai. Screen nahi khulti, server nahi jaagta. Isliye yeh tez hota hai aur roz kai baar chal sakta hai. Pyramid is hisse ko sab se bada isliye rakhta hai kyunki yahi checks bug ko us method ke paas pakadte hain jahan woh bana. Is lesson mein unit 70 hai. 70 percent nahi, ek picture ka number hai, aur word lesson uske saath hai. Aap 70 ko "hamari team ka rule" nahi kehte. Aap kehte ho lesson shape. Jab team apna mix de, number badal sakta hai. Shape ka idea rehta hai: chhote checks zyada hon.

### API beech mein hai

API check request bhejta hai aur response padhta hai. Woh unit se bada rasta hai, kyunki do hisse milte hain. Woh UI se chhota rasta hai, kyunki screen ke buttons nahi chalte. Isliye pyramid beech ka hissa API ko deta hai. Is lesson mein woh 20 hai. 20 bhi lesson number hai. API checks isliye kam hain unit se, zyada hain UI se, is picture mein. Har API ko unit se replace nahi kar sakte, kyunki milne ka bug unit mein nahi dikhta. Har API ko UI bhi nahi banana, kyunki screen dheemi hai. Beech ka hissa wahi balance hai.

### UI sab se kam kyun

UI check screen chalata hai. Woh sab se mehnga time hai, kyunki window, click, aur wait sab aate hain. Is page pe koi browser nahi khulta. Aap sirf count ka idea padhte ho. Lesson mein UI 10 hai. Agar UI 70 ho aur unit 10, to picture ulti ho gayi. Program `warn` kehta hai. Warn law ka fine nahi hai. Warn yeh kehta hai ki shape lesson se ulti hai: dheeme checks zyada hain, tez checks kam. Aap phir bhi 70, 20, 10 ko company ka target nahi kehte. Woh lesson picture hai. Koi team 60, 30, 10 chun sakti hai. Idea yahi rehta hai ki UI sab se chhota hissa ho.

### 70 quota nahi hai

Koi 70 ko quota maan kar API checks mita de, taaki unit ka hissa badh jaaye, to shape jeet gayi aur suite kamzor ho gayi. Milne wala bug unit mein nahi dikhta. API ka hissa isliye beech mein hai. Picture quota nahi hai jise aap number ke peeche bhaag kar poora karo. 60, 30, 10 bhi tab theek picture hai jab UI sab se chhota ho aur unit sab se bada. Warn tab hai jab UI 70 ho aur unit 10. Matlab dheema hissa bada ho gaya. Aap 70 ko company ke dashboard se match nahi karte. Aap shape bolte ho, percent ka ilm nahi. Is page pe koi suite itni checks chala kar 70 measure nahi karti. Program numbers print karta hai aur word lesson laga deta hai.

| | Unit | API | UI |
| --- | --- | --- | --- |
| Kya hai | Seedha method check | Request aur response | Screen chalaane wala check |
| Syntax | `unit 70` | `api 20` | `ui 10` |
| Kab use karo | Roz, kai baar | Do hisse milte hon | Poora rasta dekhna ho |
| Speed ya memory | Chhota aur tez | Beech ka rasta | Sab se dheema |
| Common pitfall | 70 ko law keh dena | Har milne ko UI bana dena | UI 70 pe warn na padhna |

Unit ko sab se bada hissa chuno, kyunki woh tez hai aur bug ko method ke paas pakadta hai. 70 lesson shape hai, law nahi. UI 10 isliye chhota hai kyunki screen ka time bada hai, chahe check ki ginti kam ho. Kam ginti aur bada time, yahi wajah hai warn ki jab ginti ulti ho jaaye.

70, 20, aur 10 lesson numbers hain. Yeh kisi company ka measured mix nahi hai.

## Example

Pehla program lesson shape print karta hai. Aakhri line kya hogi?

```java PyramidLesson.java run
public class PyramidLesson {
    public static void main(String[] args) {
        // lesson shape: many unit checks, fewer API, fewest UI
        System.out.println("unit 70");
        System.out.println("api 20");
        System.out.println("ui 10");
        System.out.println("lesson");
    }
}
```

**Expected output**

```output
unit 70
api 20
ui 10
lesson
```

Unit 70 sab se bada hai. API 20 beech mein hai. UI 10 sab se chhota hai. Word `lesson` kehta hai ki yeh picture hai, law nahi. 70, 20, aur 10 lesson numbers hain, kisi company ka mix nahi.

Doosra program UI 70 aur unit 10 dekhta hai. Word kya hoga?

```java PyramidWarn.java run
public class PyramidWarn {
    public static void main(String[] args) {
        // a UI-heavy count warns in this lesson
        int ui = 70;
        int unit = 10;
        if (ui == 70 && unit == 10) {
            System.out.println("warn");
        } else {
            System.out.println("lesson");
        }
    }
}
```

**Expected output**

```output
warn
```

UI 70 hai aur unit 10 hai, isliye line `warn` hai. Picture ulti hai: dheema hissa bada hai, tez hissa chhota. Yeh law todne ka fine nahi hai. Yeh lesson ka signal hai. Koi browser nahi khula.

Khud try karo. Unit 70, API 20, UI 10 pe doosra program `warn` kyun nahi kehta?

:::answer
Doosra program tab warn kehta hai jab ui 70 ho aur unit 10 ho. Lesson shape mein ui 10 hai aur unit 70 hai, isliye woh condition true nahi hoti. Pehla program word lesson print karta hai. 70, 20, 10 lesson numbers hain, law nahi.
:::

## Common mistakes

- 70, 20, 10 ko law ya kisi company ka target keh dena.
- UI checks ko sab se bada hissa bana dena. Program us pair pe `warn` kehta hai.
- Har API check ko UI check bana dena. Screen dheemi hai.
- Unit ko zero rakh dena aur sirf screen pe bharosa karna.
- Word lesson hata dena. Number akela measurement jaisa dikhta hai.

## Summary

- **Pyramid.** Zyada checks chhote aur tez, kam API, sab se kam UI.
- **Lesson shape.** Unit 70, API 20, UI 10, aur word lesson. Yeh law nahi hai.
- **Unit.** Seedha method, screen nahi. Isliye yeh sab se bada hissa hai is picture mein.
- **API.** Beech ka rasta hai. Do hisse milte hain, screen nahi chalti.
- **Warn.** UI 70 aur unit 10 pe program `warn` kehta hai. Picture ulti hai.

Agla chapter Quality Gates hai. Wahan merge tab rukta hai jab chuna hua check pass na ho, aur not-run ko pass nahi kahenge.

## Practice

1. 70, 20, 10 law kyun nahi hai?

:::answer
Yeh lesson shape hai. Unit sab se bada, API beech mein, UI sab se chhota, yeh idea hai. Number 70 kisi company ne measure nahi kiya is page pe. Team doosra mix chun sakti hai. Word lesson har baar yeh yaad dilata hai. UI 70 aur unit 10 pe warn hai, kyunki picture ulti hai.
:::

2. UI check unit check se dheema kyun maana jaata hai?

:::answer
UI check screen chalata hai, isliye window aur click ka time aata hai. Unit check method ko seedha poochta hai, screen nahi kholta. Is page pe browser khulta nahi. Aap sirf count ka idea padhte ho. Lesson mein UI 10 hai, unit 70.
:::

## Interview Q&A

:::qa
Test pyramid kya kehta hai?
---
Zyada checks chhote aur tez hon, kam checks API se guzrein, aur sab se kam checks UI chalayein. Is lesson ki picture unit 70, api 20, ui 10 hai, aur word lesson saath hai. Yeh law nahi hai aur kisi company ka measured mix nahi hai. UI 70 aur unit 10 pe program warn kehta hai.
:::

:::qa
Unit ko sab se bada hissa kyun rakhte hain?
---
Unit check ek method ko seedha call karta hai. Screen nahi khulti aur server nahi jaagta, isliye yeh tez hai aur roz kai baar chal sakta hai. Bug us method ke paas pakda jaata hai. API aur UI lambe raste hain. Picture unhe chhota hissa deti hai. 70 lesson number hai, team ka measured percent nahi.
:::

:::qa
API beech mein kyun hai?
---
API check request aur response dekhta hai. Woh unit se lamba hai, kyunki do hisse milte hain. Woh UI se chhota hai, kyunki screen ke buttons nahi chalte. Isliye lesson mein api 20 hai, unit 70 aur ui 10 ke beech. Har milne ko UI mat banao. Har milne ko sirf unit se bhi mat chhupao.
:::

:::qa
Warn ka matlab law toda?
---
Nahi. Warn ka matlab picture ulti hai: ui 70 aur unit 10. Dheema hissa bada ho gaya, tez hissa chhota. Yeh lesson ka signal hai, kisi company ka fine nahi. 70, 20, 10 khud law nahi hai. Word lesson wahi yaad dilata hai. Koi browser is page pe nahi khulta.
:::
